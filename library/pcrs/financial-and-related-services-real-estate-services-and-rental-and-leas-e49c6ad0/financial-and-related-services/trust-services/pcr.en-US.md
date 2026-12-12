---
pcr_id: pcr.financial-and-related-services-real-estate-services-and-rental-and-leas-e49c6ad0.financial-and-related-services.trust-services
language: en-US
status: candidate
sync_with: pcr.zh-CN.md
---

# Fiduciary administration of a non-operating statutory royalty trust

## 1. Scope and Applicability

Use this PCR for the contracted administrative trustee of an existing, publicly reporting U.S. statutory royalty trust that holds a contractual right to proceeds and has no operational control of the underlying production assets. The trust receives the administrative service. The trustee maintains trust accounts and rights records, reconciles receipts, liabilities and cash reserves, administers decisions on distributions to beneficiaries, and is responsible for the applicable periodic reporting and fiscal-year close. The functional unit covers an entire fiscal year under one effective administrative appointment, including attributable work to complete the reporting cycle after the year ends.

In the documented case, The Bank of New York Mellon Trust Company, N.A. served as the administrative trustee of Permianville Royalty Trust. Item 11 of its FY2025 Form 10-K reports that the trust paid the trustee USD 200,000 in administrative fees and reimbursable expenses in each of 2024 and 2025. The annual filing includes audited financial statements and records of cash reserves and distributions. EDGAR records acceptance of the fiscal-year filing on 23 March 2026. Financial statement Note 5 records, for example, the distribution paid on 15 December 2025 following the 28 November record date. The Item 7 results table separately records computation periods with no distribution because the net profits interest calculation was negative. The sponsor's net-profits computation period, trust accounting period and payment date can differ. The original signed agreement and its amendments distinguish the administrative appointment, the sponsor and operators, and the separate Delaware trustee. The filings establish service performance and remuneration. Actual office, computing and vendor resource quantities require foreground collection [pvl-trust-agreement-2011, pvl-trust-amendment-2017, pvl-trust-amendment-2018, pvl-10k-2025, sec-pvl-filing-2026].

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.financial-and-related-services-real-estate-services-and-rental-and-leas-e49c6ad0.financial-and-related-services.trust-services |
| classification_refs | This service is narrower than CPC 3.0 71541 Trust services, which includes estate and trust administration and trustee services for funds or securities. This PCR covers recurring administration of an eligible statutory royalty trust. Ordinary instructed safekeeping and custody accounting fall under 71542, and discretionary investment allocation under 71530 or the relevant pension category [unsd-cpc3-2025]. |
| covered_products | Remunerated third-party administrative trusteeship of an existing publicly reporting U.S. non-operating statutory royalty trust for a full fiscal year, including trust accounting, distributions or authorized holds, and the required annual close and reporting. |
| excluded_products | Formation, issuance, termination, stand-alone Delaware statutory representation, stand-alone custody or transfer agency, investment management, separately commissioned advice and sponsor or operator activities. |
| representative_product | One completed and evidenced fiscal-year administration service for a defined trust and continuous administrative appointment. |
| production_route | Verify mandate and opening state, maintain the fiduciary ledger, reconcile receipts and liabilities, control beneficiary distributions and cash reserves, then close and deliver mandatory reports. |
| market_state | Contracted fiduciary administration delivered through a closed and reconciled fiscal-year reporting package. |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Administrative trusteeship of one qualifying trust through its complete fiscal-year fiduciary close and reporting cycle. |
| How much | One completed trust fiscal year under one continuous in-scope appointment. Count once across subaccounts, individual unitholders, notices, periodic decisions, amendments and delivery channels. |
| How well | Verify the effective appointment, full-period opening-to-closing reconciliation, distribution instructions and outcomes or authorized reasons for withholding or zero distribution, authorization of the closing reports, and evidence of required delivery and filing. Retain the documented status of any remaining items allowed by the mandate. A filing receipt evidences submission. Where separate approval or delivery is required, obtain the corresponding evidence. |
| How long or cycle | One complete fiscal year with declared start and end dates and time zone, including linked preparation, close, corrections and delivery. Attribute work after the end date to its originating fiscal year and account for required retention separately within that service's boundary. |
| reference_flow_link | `closed_trust_year` |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Completed fiduciary administration fiscal-year service for one non-operating statutory royalty trust |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | item |
| Required qualifiers | Pseudonymous trust and appointment identifiers; trust form and jurisdiction as well as trustee duties and authority; financial period and time zone; rights and cash reserve arrangement; periodic reconciliation and reporting schedule; delivery and closing evidence and dates; status of distributions and authorized holds and unresolved exceptions; relationships with the sponsor and Delaware trustee and agents; workload bands and control frequency; physical sites and hosting regions with the retention period. |

One item is the complete service described above. Use the native unit Item(s) for this count.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| count_trust_year | reference product | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` | item | Use cp_close to count distinct completed trust fiscal years with continuous administration and the prescribed close. Use the same year across all delivery formats and records. A partial appointment or an unclosed year does not count. |
| electricity_basis | metered electricity | Energy | kWh | Preserve invoice or meter boundaries. Multiply kWh by 3.6 when converting to MJ. Reconcile dedicated, IT-only and whole-facility records before combining quantities. |
| hosted_usage_basis | hosted compute and storage | Activity | vCPU·h or GiB·h | Preserve provider definitions, workload attribution, configuration and region. Use vCPU count times matched workload hours and occupied capacity times matching duration. Identify binary and decimal units before conversion. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | The administrative trustee's appointment is effective at the opening of the fiscal year. An existing trust holds a contractual royalty or net-profits interest, and opening accounts, entitlement records and outstanding obligations are identified. |
| starting_condition_role | Record the trust's identity, authority, rights, opening balances and exceptions as evidence of the mandate and opening state. |
| product_classification_scope | Regular fiduciary accounting, decision administration and reporting by the contracted administrative trustee of an eligible non-operating statutory royalty trust. |
| recursive_input_rule | For a delegated in-scope task, verify the actual supplier activity, units, dates and role. Link a documented task-specific process with matched coverage. Reject circular or overlapping links and a second whole trust-year input for a component task. A separately commissioned activity outside the trustee's deliverable stays outside this boundary. |
| upstream_dataset_requirement | Match electricity delivery, materials, equipment manufacture and retirement, hosting, data transmission, mandated supplier tasks and treatment to evidenced quantities, time, geography, technology and covered life-cycle stages. |
| disclosure | Record scope, service and reporting dates, limits of control, outsourced and shared activity, delivery media, retention horizon, exclusions, uncertainty, and unmeasured or overlapping resources. |

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| fiduciary_execution | Trust administration | Include the trustee's actual work to verify authority and entitlement records, reconcile cash receipts and outstanding liabilities, approve reserve changes, verify beneficiary eligibility at record date, authorize payments or document justified holds, and record the outcome. Trace input evidence to the sponsor or agent, and keep royalty computation, trust cash recognition, entitlement record and payment dates distinguishable. | pvl-trust-agreement-2011, pvl-10k-2025 |
| close_and_retention | Reporting, delivery and archive | Include trust-account close and sign-off, preparation and delivery of required filings and reports, trustee coordination of assurance or specialist work required for those products, documented corrections, security and retention over the declared required term. Count digital submission and physical delivery resources where used, including attributable activity after year-end. | pvl-trust-agreement-2011, pvl-10k-2025, itu-l1410-2024 |
| roles_and_vendors | Trustee, sponsor, operators, Delaware trustee and agents | Exclude exploration, extraction, processing and transport of the underlying production, sponsor investment or exploitation decisions, stand-alone Delaware statutory representation, custody, advice, portfolio decisions, transfer or settlement services separately provided outside the trustee's work, and unrelated work a vendor happens to perform. Distinguish issuer administration and required trust tax information from advice to unitholders. Include only the trustee side of relevant interfaces and separately evidenced tasks needed to deliver that trustee's obligations, for example a contracted audit of the trust financial statements. A combined invoice does not establish the scope of the supplier's activity. | unsd-cpc3-2025, pvl-trust-agreement-2011, pvl-trust-amendment-2017, pvl-trust-amendment-2018, pvl-10k-2025 |
| entitlement_and_money | Trust records | Use receipts, liabilities, fees, ownership interests, reserves and distributions to establish rights, obligations and reconciliation. Restrict environmental exchanges to actual resource use and releases attributable to the trustee's service. The physical output or emissions of the underlying production and capital values are excluded. | pvl-10k-2025, ec-pef-2021 |
| physical_coverage | Office, ICT and suppliers | Include material operational electricity, space-conditioning energy, equipment manufacture and retirement, operated and purchased IT, storage, backups and networking, required delivery and evidenced materials and waste. Trace other observed material carriers, gases, water and releases as separate exchanges. Test the materiality of infrastructure and other exclusions. Check supplier coverage for electricity, cooling, hardware, network and disposal before adding direct or upstream quantities. Quantify each resource once. | ec-pef-2021, itu-l1410-2024 |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| maintain_records | Verify authority and maintain fiduciary records | required | Effective appointment and opening records | Maintain the mandate, trust accounts, rights and audit trail | One trust fiscal year |
| reconcile_cash | Reconcile accounts and administer distributions | required | Contractual control cycles across the full year | Reconcile receipts, liabilities, reserve movements and beneficiary outcomes, including zero distributions and holds | Same trust fiscal year |
| close_reporting | Close, authorize and deliver reports | required | Complete fiscal year with reconciled close and required delivery | Close the ledger, obtain requisite approvals and evidence delivery | 1 completed trust fiscal year |
| support_operations | Office, ICT and contracted support | required | Include attributable support for the above activities | Meter and allocate operational and supplier resources across the service | per reference flow |

### Process: Verify authority and maintain fiduciary records (`maintain_records`)

Record the effective appointment and maintain evidence of authority and entitlement at each control point. Trace changes to the applicable instrument and leave the separately observed operating resources in `support_operations`.

### Process: Reconcile accounts and administer distributions (`reconcile_cash`)

Reconcile opening and closing cash and reserves against the period's receipts, obligations, charges and authorized movements. Match beneficiary payments to the trustee's instructions and the relevant record date. For zero distributions and holds retain the governing provision, authorization, reconciliation outcome and disposition. Keep payment processing by independent providers distinct from the trustee's review and instructions.

### Process: Close, authorize and deliver reports (`close_reporting`)

#### Outputs

##### Product flows

###### Completed fiduciary administration fiscal year (`closed_trust_year`)

Record the completed trust-year once the reconciliation and close are complete and all required filing and delivery conditions are met.

- Selected flow: Completed fiduciary administration fiscal-year service for one non-operating statutory royalty trust
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / item
- Amount rule: 1 item
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_close`
- Sources: `pvl-trust-agreement-2011`, `pvl-10k-2025`

### Process: Office, ICT and contracted support (`support_operations`)

#### Inputs

##### Product flows

###### Office electricity (`office_electricity`)

Record electricity delivered at low voltage to the offices used for this service. Match other actual delivery voltages separately.

- Selected flow: Low-voltage electricity
- Flow property / unit: Energy / kWh
- Amount rule: Add attributable measured desk and shared office electricity. Count facility electric conditioning only where covered by the meter.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_office`
- Sources: `ec-pef-2021`, `itu-l1410-2024`

###### Trustee-operated data centre electricity (`datacentre_electricity`)

Apply when the trustee operates a data centre with recorded medium-voltage delivery. Represent other actual carriers or voltages separately.

- Selected flow: Medium-voltage grid electricity
- Flow property / unit: Energy / kWh
- Amount rule: Attribute the matched facility meter total or its separate IT and facility-electric shares. Include facility overhead once.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_datacentre`
- Sources: `itu-l1410-2024`, `ec-pef-2021`

###### Desktop computer manufacture share (`office_computer`)

For actual desktop use, link equipment manufacture for the matching model or a documented equivalent.

- Selected flow: Desktop computer
- Flow property / unit: Device count / item
- Amount rule: Divide attributable device service hours by its supported lifetime service hours. Track retirement separately if it is outside the equipment profile.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`, `ec-pef-2021`

###### Purchased virtual-machine compute (`hosted_compute`)

Use for an evidenced, attributable hosted virtual-machine workload.

- Selected flow: Hosted virtual-machine compute service
- Flow property / unit: Compute activity / vCPU·h
- Amount rule: Sum attributable configuration vCPU counts times the matching supplied hours. Use the linked supplier profile only for covered resources.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_hosting`
- Sources: `itu-l1410-2024`, `ec-pef-2021`

###### Purchased block storage (`hosted_storage`)

Use when the declared trustee workload uses supplier block storage. Represent other types of storage separately when material.

- Selected flow: Hosted block storage service
- Flow property / unit: Storage activity / GiB·h
- Amount rule: Sum attributable occupied capacity times duration by interval, including distinct replica or backup capacity only when additional and evidenced.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_hosting`
- Sources: `itu-l1410-2024`, `ec-pef-2021`

###### Separate data transmission (`data_transmission`)

Use for evidenced fixed-network transmission outside the scope of connected hosting or facility records.

- Selected flow: Fixed-network data transmission service
- Flow property / unit: Data volume / GB
- Amount rule: Use measured attributable volume and the supplier's byte definition and route. Include filing and data delivery transfers once.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_hosting`
- Sources: `itu-l1410-2024`, `ec-pef-2021`

###### Dedicated financial statement audit (`statutory_audit`)

Use where the trustee engages an independent audit of the trust financial statements required for closing and reporting. Keep other work on the same fee schedule separate.

- Selected flow: Audit of trust financial statements
- Flow property / unit: Service activity / audit-hour
- Amount rule: Link attributable audit hours only to a compatible supplier activity profile. Document and retain any unmet material coverage, including attributable travel, when supplier quantities or profile boundaries are missing.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_audit`
- Sources: `pvl-trust-agreement-2011`, `pvl-10k-2025`, `ec-pef-2021`

###### Office copy paper (`copy_paper`)

Use when the trustee consumes this paper type in its own filings or record work.

- Selected flow: Uncoated office copy paper
- Flow property / unit: Mass / kg
- Amount rule: Use attributable weighed consumption or count sheets and multiply by the measured or specified sheet mass. Reconcile spoilage, stock and delivered copies.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_delivery`
- Sources: `pvl-trust-agreement-2011`, `ec-pef-2021`

###### Contracted ordinary letter delivery (`letter_delivery`)

Apply to actual posted letters where delivery is required. Link only the supplier stages within the actual shipment scope.

- Selected flow: Ordinary letter delivery service
- Flow property / unit: Shipment count / letter
- Amount rule: Count attributable sent letters by weight band, origin, destination and delivery class. Count replacement dispatches as observed activity and track separately measured envelope and paper inputs when outside the supplier profile.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_delivery`
- Sources: `pvl-trust-agreement-2011`, `ec-pef-2021`

#### Outputs

##### Waste flows

###### Segregated waste copy paper (`waste_copy_paper`)

Use when this paper is separately collected for destruction or recovery.

- Selected flow: Source-separated waste office copy paper
- Flow property / unit: Mass / kg
- Amount rule: Use attributable measured collected mass and link the actual collection and treatment route. Count destruction and recovery only within observed supplier coverage.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_delivery`
- Sources: `itu-l1410-2024`, `ec-pef-2021`

For other material resources, add a separate exchange for each observed input, waste stream or release. Examples of distinct routes include purchased heat, envelope manufacture, printing by a supplier, on-premises ICT devices and their end-of-life treatment. Link independent assessment or reserve reporting work only where its defined service is required for and attributable to the trustee's reporting obligation. Establish each supplier route and amount from service and physical-activity evidence. Record the coverage gap if material activity cannot be resolved. A public filing date or financial charge provides no resource estimate.

## 7. Allocation and Co-product Handling

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| attribute_direct | Identifiable resources | Subdivide shared sites or suppliers where activity can be observed separately. Assign dedicated measurements or attributed supplier activities directly to the originating trust-year, including linked corrections and work after year-end. Closings, reports, communications, distributions and balances are evidence or components of one service output. | pvl-trust-agreement-2011, ec-pef-2021 |
| allocate_shared | Shared office, IT and supplier resources | Allocate remaining measured activity using the resource-specific driver. Use matched workspace area-time for base office supply where it reflects occupancy, metered or power-weighted device use for variable electricity, workload or reserved capacity-time for attributable IT capacity, and occupied capacity-time for storage. Use posted letter counts within matched weight and route groups or evidenced task-hours for shared supplier work where these drivers explain resource use. Include all users in the driver total and reconcile assigned, excluded and residual burdens to each pool. Disclose the basis and test material proxy or driver uncertainty. | ec-pef-2021, itu-l1410-2024 |
| cohort_and_retention | Service cohorts and archived records | Define comparable trust form and authority, work and reporting intensity, sites and delivery before selecting results. Count completed trust-years once. In a multi-trust cohort include closed unsuccessful full-period work of the same stratum in the numerator with zero output. Track partial, out-of-scope and open cases separately and assign late work to its originating record. Assign shared archive and backup use with measured capacity-time for the stated required retention term. Where material future usage must be estimated, document the supporting capacity, term and coverage, then reconcile the estimate with recorded activity when updating. | ec-pef-2021, itu-l1410-2024, pvl-10k-2025 |
| exclude_financial_drivers | Financial and governance outputs | Use no fees, capital, net profit, number or value of beneficiary units, distributions or underlying production volumes as allocation keys or burden credits. A retained cash reserve or change in ownership does not create a co-product. | pvl-trust-agreement-2011, pvl-10k-2025, ec-pef-2021 |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_close | close_reporting | Service output, rights, decisions and completion | Appointment and source agreements, trust ledger, control logs, approvals and filing or delivery receipts | Pseudonymous trust and appointment, authority, fiscal year, time zone, opening and closing balances, receipt and expense reconciliation, reserve and eligibility decisions, computation, accounting, record and payment dates, exception disposition, report version, approval and receipt | Compare full-period cash and entitlement records against the appointment, payment evidence and requisite decisions. Verify closing, delivery and filing of the required package under the applicable mandate. Retain authorized zero-distribution and hold records and deduplicate report versions. | item | Each control interval, filing or disposition and final close | Full fiscal year plus linked work through reporting close and corrections | Administrative trustee and actual agent reporting sites | per reference flow | Effective authority and linked control, ledger, instruction and receipt evidence |
| cp_office | support_operations | Office electricity | Meter, bill, device use and occupancy records | Supply and meter, geography, dates, dedicated load, shared total, office or workstation usage, applicable driver and all users | Match meter to supply and period. Assign dedicated load and reconcile the remaining shared electricity using the selected driver. | kWh | Each metering interval | Fiscal-year work and linked late service work | Actual offices and delivery points | per reference flow | Meter reconciliation and verified workload or occupancy evidence |
| cp_datacentre | support_operations | Trustee-operated data-centre electricity | Facility and IT meter plus workload or capacity records | Site, voltage, carrier, IT and facility total or partition, operating intervals, attributable and total workload, cooling and backup boundary | Select total facility electricity or reconcile IT and facility overhead records across the same delivery and interval. Link the attributable primary and backup load once. | kWh | Each metering and workload interval | Service work plus linked late work and retention | Actual owned or controlled computing facilities | per reference flow | Matched meters, supply records, scope and workload reconciliation |
| cp_assets | support_operations | Equipment manufacturing and treatment shares | Asset, use and end-of-life records | Equipment identity, matched profile, operating and attributable time, lifetime use, retirement route and mass where needed, profile coverage | Match equipment profiles to actual devices and published or observed lifetime evidence. Allocate the same evidenced use share to linked manufacture and treatment, excluding covered stages from any additional row. | item or kg as applicable | Each use interval and retirement record | Fiscal year, linked late work, required retention and device retirement scenario | Equipment location and treatment sites | per reference flow | Asset record, sensitivity to lifetime and verified treatment route |
| cp_hosting | support_operations | Hosted compute, storage and distinct network transfers | Provider usage extracts, resource metrics and scope descriptions | Workload key and region, CPU configuration and hours, occupied capacity, periods and replicas, transferred volume, origin and destination, retained data and supplier exclusions | Reconcile the trust's workload against dated instances, storage and traffic. Match activity units and verify supplier coverage and distinct network and archive quantities. | vCPU·h, GiB·h or GB as applicable | Each provider reporting and retention interval | Service and corrections plus required retention | Provider regions and documented network routes | per reference flow | Supplier usage record, matching unit profile and coverage reconciliation |
| cp_audit | support_operations | Mandated financial statement audit | Scope and appointment record, work logs and supplier profile | Engagement, trust-year, deliverable, task hours, provider sites, relevant transport or outsourced activity, covered resources | Match logged audit activity to the required trust-year report and separate other engagements. Ask the provider for activity and environmental coverage with units suitable for linkage. | audit-hour | Each work record and supplier report | Work linked to the fiscal-year close, including after year-end | Actual audit sites and attributable travel routes | per reference flow | Matched deliverable, audit work records and provider scope |
| cp_delivery | support_operations | Paper, actual posted letters and segregated waste | Stock and print records, dispatch and waste measurement or supplier receipts | Office, paper type and sheet mass, stock and output, job and spoilage, route, actual count and weight class of mailed letters, carrier coverage, separated waste mass and treatment | Reconcile stock and print batch records, itemize consumed or spoiled paper, match actual dispatches and record measured collected waste and treatment. Keep external bundled printing, transport and treatment coverage explicit. | kg or letter as applicable | Each batch, dispatch and collection interval | Reporting, corrections, archive use and disposal attributed to original period | Actual print, dispatch and treatment sites and carrier routes | per reference flow | Usage and dispatch records, mass balance and supplier scope |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| normalize_service | all inventory rows | For each resource, sum dedicated and attributed quantities for the closed comparable full-period cohort. Include the documented work of closed unsuccessful full trust-years in the resource sum. Divide by the positive count of distinct completed qualifying trust-years, and record one reference item. For a single trust-year use its own attributable resources and evidenced completion. If completed output is zero, report activity and status without a unit result. | cp_close and attributed exchanges from linked protocols | Exchange-specific unit per reference flow | ec-pef-2021, pvl-trust-agreement-2011 |
| distribute_pool | office_electricity, datacentre_electricity, office_computer, hosted_compute, hosted_storage, data_transmission, statutory_audit, copy_paper, letter_delivery, waste_copy_paper | For each site, provider and interval, remove separately metered dedicated activity included in the total. Multiply the remaining quantity by the trust-year's matched driver share of all users, and add the attributable dedicated quantity once. Reconcile with the original resource total. A missing or zero total driver leaves shared use unresolved unless no use is evidenced. | Measured pool total, dedicated use, all-user driver records | Attributable activity before normalization | ec-pef-2021, itu-l1410-2024 |
| office_computer_share | office_computer | Divide attributed device use by total evidenced device lifetime use in the same time unit for each device. Aggregate only equivalent devices and apply the corresponding share to its actual retirement profile when modelled separately. | cp_assets, assigned hours, lifetime use and retirement route | Fractional device manufacturing and retirement amounts before normalization | itu-l1410-2024, ec-pef-2021 |
| close_cash_controls | closed_trust_year | Reconcile opening accounts to closing accounts with evidenced receipts, expenses and distributions, and roll forward reserves separately under the applicable accounting basis. Include authorized adjustments and reasoned zero or withheld distributions in the account and status evidence. Retain computation, recognition, eligibility and payment dates individually and carry outstanding authorized obligations with their status. | cp_close, trust ledger and decision and payment records | Reconciled full-period close status and traceable exception record | pvl-trust-agreement-2011, pvl-10k-2025 |
| convert_print_mass | copy_paper, waste_copy_paper | Convert consumed sheet count using measured or specified mass per sheet if consumption was not weighed. Reconcile measured collected waste and identify different treatment destinations by route. | cp_delivery and paper specification or measurements | kg of distinct paper product and waste exchanges before normalization | ec-pef-2021 |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| effective_scope | Appointment and service output | Demonstrate an effective full-period appointment, role and account continuity, decisions and evidence of the requisite closing actions and reporting. Verify exceptions and actual periods separately. | Pseudonymous mandate, period and evidence ledger |
| measured_resources | Office, vendors and ICT | Prefer primary attributable site or supplier records. Justify substitutions by function, location, period and technology. Disclose unsupported material quantities, identity gaps, coverage overlaps and sensitivity to allocation choices and retention or equipment life. | Meter and workload ledger, unit-process scope, missing data register and sensitivity |
| no_private_disclosure | Trust records | Keep personal identifiers, beneficiary instructions and account-level financial records with authorized custodians. Provide redacted reference keys and aggregates only where authorized. | Restricted audit trail and redacted evidence index |

## 9. Validation Rules

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| check_closed_service | Service reference | Verify trust form, effective administrative appointment and complete fiscal-year coverage. Check consecutive ledger and entitlement records, dated and authorized distribution or hold outcomes, reconciled closing accounts, final approved reports and required filing and delivery receipts. Review remaining exceptions against the mandate. An absence of distributions requires documented authority and reconciliation. | pvl-trust-agreement-2011, pvl-10k-2025 |
| check_role_separation | Process and supplier scope | Verify trustee, sponsor, operator, Delaware trustee and service suppliers separately. Confirm any purchased components have matched scope and units and that production operations, stand-alone custody, advice and discretionary portfolio management are outside the reported service. | unsd-cpc3-2025, pvl-trust-agreement-2011, pvl-trust-amendment-2017, pvl-trust-amendment-2018, pvl-10k-2025 |
| check_normalization | Cohort and allocation | Verify unique completed trust-year count, positive basis, comparable cohort and linked unsuccessful, partial, open and late work. Reconcile shared driver totals and document unassigned quantities. Confirm the exclusion of fees, reserves, financial exposures and physical production volumes from environmental exchanges and allocation. | pvl-10k-2025, ec-pef-2021 |
| check_physical | Inventory and upstream links | Verify compatible site and period activity, equipment and archive scope, regional energy, matching supplier and treatment processes and absence of duplicates. Mark material unknown quantities or unresolved overlaps as incomplete. | ec-pef-2021, itu-l1410-2024 |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | secondary_dataset |
| downstream_use | Fiduciary administration input per completed fiscal year of a compatible non-operating statutory royalty trust. |
| allowed_use | Match the trust form, jurisdiction, effective mandate, rights complexity, control and reporting workload, delivery channels and retention and resource boundaries. Retain declared uncertainty. |
| excluded_use | Class-wide trust service average, independent custody or advisory input, portfolio or ownership footprint, environmental intensity of royalties, petroleum production or a financed-emissions proxy. |
| required_metadata | Trust form, role and jurisdiction, service year and period closure, activity strata, handling of distribution, retention period, reporting and delivery, sites and supplier coverage, and evidence keys. |
| required_quality_disclosure | Resource evidence and cut-offs, record coverage, allocation drivers and shared totals, status and treatment of open or unsuccessful work, uncertainties, estimated shares, omitted or unmatched suppliers, and identity gaps. |
| update_trigger | Material change to the appointment, rights and controls, reporting or close requirement, supplier or resource scope, hosting region, delivery or retention. |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-2025 | official_guidance | [UNSD, CPC Version 3.0 Explanatory Notes, 30 June 2025](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf), p. 390, subclasses 71530, 71541 and 71542 | Trust management and administration scope and the distinction from safekeeping and discretionary portfolio allocation. The fiscal-year reference unit is defined by this PCR. |
| pvl-trust-agreement-2011 | handbook | [Executed Amended and Restated Trust Agreement for Enduro Royalty Trust, 3 November 2011, Exhibit 3.1](https://www.sec.gov/Archives/edgar/data/1520048/000095012311096544/d85587exv3w1.htm), §§3.01, 3.03–3.07 and 3.12–3.13, Article V and §§7.01–7.03 | Establishes operative trustee authority, distinct statutory role, delegated services, reserves, distributions and reporting, and compensation. Read with the amendments. |
| pvl-trust-amendment-2017 | handbook | [First Amendment to Amended and Restated Trust Agreement, 6 September 2017, Exhibit 3.1](https://www.sec.gov/Archives/edgar/data/1520048/000110465917056799/a17-20623_2ex3d1.htm), §§1–2 | Updates the original limited power of disposition in §3.02. The sponsor's authority over underlying property and the trustee's role regarding the trust interest remain distinct. |
| pvl-trust-amendment-2018 | handbook | [Second Amendment to Amended and Restated Trust Agreement, 14 September 2018, Exhibit 3.1](https://www.sec.gov/Archives/edgar/data/1520048/000110465918056914/a18-30044_1ex3d1.htm), preamble and §§1–2 | Identifies the successor trustor, administrative trustee and Delaware trustee and connects the Enduro agreement to the renamed Permianville Royalty Trust. |
| pvl-10k-2025 | handbook | [Permianville Royalty Trust FY2025 Form 10-K, filed 23 March 2026](https://www.sec.gov/Archives/edgar/data/1520048/000110465926033412/tm269527d1_10k.htm), Items 1 and 7, Item 8 including Notes 2 and 5, Items 10, 11, 14 and 15 | Evidence of delivery, roles, paid administrative fee, actual cash decisions and distributions, reporting and independent audit. The public report provides no attributable physical workload, amounts or ranges for this PCR. |
| sec-pvl-filing-2026 | handbook | [SEC EDGAR filing detail, accession 0001104659-26-033412](https://www.sec.gov/Archives/edgar/data/1520048/000110465926033412/0001104659-26-033412-index.htm) | Official filing receipt for the FY2025 report. Its acceptance timestamp evidences filing and records no separate beneficiary receipt. |
| ec-pef-2021 | official_guidance | [Commission Recommendation (EU) 2021/2279, consolidated Annex I](https://eur-lex.europa.eu/legal-content/EN/ALL/?uri=CELEX%3A02021H2279-20211230), §§3.2, 4.2 and 4.5–4.6 | Service reference, life-cycle boundaries, subdivision, allocation and activity data quality. Trust-specific drivers and completion criteria are this PCR's modelling rules. |
| itu-l1410-2024 | standard | [Recommendation ITU-T L.1410 (11/2024)](https://www.itu.int/rec/T-REC-L.1410-202411-I/en), §§7.1, 7.2.3, 7.3.3 and Annex K | ICT equipment, networks, service life-cycle inventories, operation, end-of-life and working environment. No default trust-service resource quantities are provided. |
