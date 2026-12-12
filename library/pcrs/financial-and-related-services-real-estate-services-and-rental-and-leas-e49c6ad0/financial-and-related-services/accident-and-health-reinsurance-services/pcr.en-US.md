---
pcr_id: pcr.financial-and-related-services-real-estate-services-and-rental-and-leas-e49c6ad0.financial-and-related-services.accident-and-health-reinsurance-services
language: en-US
status: candidate
sync_with: pcr.zh-CN.md
---

# Accidental death and dismemberment excess-of-loss treaty reinsurance services

## 1. Scope and Applicability

This PCR covers one assuming reinsurer's signed participation in an occurrence-based excess-of-loss treaty protecting a primary insurer's defined accidental death and dismemberment (AD&D) portfolio. The reinsurer provides standing indemnity for the eligible portion of specified accidental losses above the cedant's retention, subject to the layer limits and other treaty terms. An in-force participation delivers this protection even when no loss reaches the layer. Apply the method where the signed agreement, eligible portfolio, assumed share and actual coverage dates can be identified together. Exclude direct insurance, broker-only placement, stand-alone claims adjustment, facultative placements, quota-share protection, retrocession as the reference product, general health or medical stop-loss, disability, life cover and annuities. The UNSD notes list annuities under both life and accident/health reinsurance. This boundary relies on the accident exposure expressly covered by the treaty. Sources `unsd-cpc3-reinsurance-2025` and `sec-prudential-adnd-treaty-2014`.

The SEC-filed agreement records Prudential as cedant and RGA Reinsurance Company as one subscribing reinsurer. RGA's signed interests and liabilities contract, dated 13 February 2014, establishes a several 31% share with scheduled occurrence coverage from 1 January 2014 to 1 January 2015 at the policy time specified in the contract, subject to earlier termination. Coverage includes eligible AD&D benefits from specified basic and optional AD&D, business-travel accident and personal accident business and other business named in the Coverage article. The Exclusions article leaves accident medical outside the general medical-business exclusion. Apply this PCR to the AD&D benefits identified by the Coverage article. For mixed contracts, substantiate the AD&D portion and assign measured or causally allocated resources to it. Reject inseparable mixed coverage under this PCR. The filing documents the risk assumption and the treaty's reporting and recovery obligations. Obtain actual exposure, changes, run-off and physical resource records from the parties for a foreground study. Source `sec-prudential-adnd-treaty-2014`.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.financial-and-related-services-real-estate-services-and-rental-and-leas-e49c6ad0.financial-and-related-services.accident-and-health-reinsurance-services |
| classification_refs | CPC 3.0 71420, narrower association |
| covered_products | Assumption and administration of a signed excess-of-loss participation for an AD&D portfolio ceded by the primary insurer, on a losses-occurring basis |
| excluded_products | Direct cover; broker-only placement; stand-alone adjusting; facultative and quota-share arrangements; onward retrocession as output; general medical, disability, life and annuity cover |
| representative_product | One subscribing reinsurer's separately assumed share of a defined AD&D treaty layer for its actual coverage term |
| production_route | Risk assessment and execution → in-force coverage and monitoring → eligible loss verification, accounting and close-out |
| market_state | Effective contractual protection delivered to a cedant, with administration and run-off attributable to the original term |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Supply the cedant with one reinsurer's signed excess-of-loss protection for the eligible AD&D portfolio under one identifiable treaty layer |
| How much | One participation in the declared portfolio and layer for its actual coverage term, with the signed share recorded as a qualifier |
| How well | Verify scope, effective dates, portfolio eligibility, currency, retention, limits, aggregate deductible when applicable, signed share and performance of treaty reporting and settlement obligations |
| How long or cycle | Count the actual loss-occurring interval from the participation's effective start to expiry or earlier termination. Attribute treaty-specific underwriting before inception and subsequent eligible run-off through documented discharge to the same participation, with any outstanding work disclosed as incomplete. |
| reference_flow_link | `adnd_layer_participation` |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | AD&D excess-of-loss treaty layer participation |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | item |
| Required qualifiers | treaty and layer identifier, cedant and assuming reinsurer, signed participation share and changes, eligible AD&D portfolio, territory and exposure by occurrence period, actual effective start and end with applicable time basis, coverage trigger and exclusions, currency, retention, limits and aggregation, deductible and reinstatement if applicable, run-off status and observation cutoff, delivering sites and supplier boundary |

The alias item represents one Item(s) in the native unit group. A scheduled annual period supplies the historical example. Record the actual interval without prorating shortened coverage to a calendar year. Share, currency and insured exposure describe the protection, while the count measures delivered participations. Compare or pool only where the function and all material coverage qualifiers are equivalent and documented.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| `reference_count` | reference product | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` | item | Count one actual participation per documented reinsurer, treaty, layer and occurrence term. Record endorsements, share changes and continued handling as qualifiers and records within that term. |
| `electricity_energy` | all electricity rows | Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` | MJ | Measure or allocate attributable electricity on the actual supply boundary, then convert with 1 kWh = 3.6 MJ exactly. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | An identifiable AD&D portfolio is offered for a specified occurrence-based layer by a primary insurer |
| starting_condition_role | Portfolio and proposed layer establish the exposure assessed by the assuming reinsurer |
| product_classification_scope | AD&D excess-of-loss protection for the cedant's original eligible AD&D business |
| recursive_input_rule | Treat eligible primary policies and exposure records as contract context. For any separately procured and demonstrably attributable onward reinsurance, link a separate provider inventory once where included in the study, disclosing its scope, share and deduplication. |
| upstream_dataset_requirement | Match actual utility geography and delivery points and supplier service boundaries; document actual equipment use, upstream utility, goods and service inventories, and waste treatment where material |
| disclosure | Reinsurer and serving sites, eligible portfolio and layer, placement and actual coverage dates, tail and cutoff, material exclusions, physical suppliers, and treatment of any onward reinsurance |

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `boundary_assumed_risk` | assuming reinsurer | Include attributable pre-bind exposure review and pricing, execution and amendments, in-force monitoring, cession/account review, reporting, and reinsurer-side claim review and liability discharge for the same occurrence term. Track run-off as additional attributable work on the original term. Exclude new occurrences outside the effective coverage interval. | `sec-prudential-adnd-treaty-2014` |
| `boundary_policy_and_transfer` | insurance and claims | Retain policies, eligibility, claim files and monetary transfers as evidence and accounting. Exclude cedant origination, ordinary policy administration and policyholder claim settlement, healthcare or other covered loss activities, premiums, recoveries, reserves and collateral as inventory exchanges. Include actual resources required by the reinsurer's own settlement work or its commissioned supplier. | `unsd-cpc3-reinsurance-2025`, `sec-prudential-adnd-treaty-2014` |
| `boundary_operations` | actual delivery resources | Screen the actual office, hosting, communications, equipment, paper, travel, facilities and waste route. Collect each material exchange separately by actual process, provider and unit. Use supplier inventories or expand their evidenced resource exchanges for the same delivery once. For each meter or provider period, reconcile coverage, allocation and material omissions. | `ghg-protocol-product-2011` |

## 6. Process Inventory Structure

For each additional material exchange, add an atomic card supported by `cp_other_resources`, separately by actual material, energy carrier, device, transport service, waste or elementary species and compartment. For example, record purchased natural gas only where consumed in-scope and report separate combustion emissions with actual facility evidence. Purchased electricity alone creates no on-site combustion. No fixed service, consumption level or waste profile follows from the treaty.

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| `bind` | Treaty underwriting and binding | required | Exposure review, layer pricing and execution attributable to the signed participation | foreground preparation | per declared reference flow |
| `service` | Protection and treaty account administration | required | Maintain the participation and review cessions, statements, amendments, monitoring and closure records; issue one service output | foreground delivery | per declared reference flow |
| `claims` | Ceded loss review and run-off | conditional | Notices, validation, recoveries or other surviving obligations require reinsurer work during or after coverage | foreground support | per declared reference flow |

### Process: Treaty underwriting and binding (`bind`)

#### Inputs

##### Product flows

###### Office alternating-current electricity (`bind_electricity`)

Record measured supply supporting the actual underwriting and binding work.

- Selected flow: Alternating current
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` / MJ
- Amount rule: Convert attributable metered kWh to MJ using the electricity measurement rule.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_bind_power`
- Sources: `ghg-protocol-product-2011`

###### Purchased treaty-placement brokerage (`placement_brokerage`)

Include one documented external placement delivery only to the extent it is a material purchased input attributable to this participation. Obtain a compatible supplier inventory if it was supplied.

- Selected flow: AD&D treaty placement brokerage service
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / item
- Amount rule: Count actual delivered placements and apply the documented share of the supplier's resource delivery attributable to the declared participation.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Product-specific (`product_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_placement`
- Sources: `sec-prudential-adnd-treaty-2014`

### Process: Protection and treaty account administration (`service`)

#### Inputs

##### Product flows

###### Office alternating-current electricity (`service_electricity`)

Record electricity supporting the treaty's actual accounts, monitoring and records administration.

- Selected flow: Alternating current
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` / MJ
- Amount rule: Convert attributable metered kWh to MJ using the electricity measurement rule.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_service_power`
- Sources: `ghg-protocol-product-2011`

###### Purchased hosting of treaty records (`treaty_record_hosting`)

Include actual externally hosted records that serve the declared treaty, including required retention through documented close-out. The supplier delivery unit is one identified hosting delivery over the documented provider interval with allocated resources reconciled to provider records.

- Selected flow: Treaty record hosting service
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / item
- Amount rule: Count the documented hosting deliveries and attribute their substantiated resource shares to the participation using recorded workload/storage by interval. Link a supplier inventory with the same delivery boundary.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Product-specific (`product_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_hosting`
- Sources: `ghg-protocol-product-2011`

#### Outputs

##### Product flows

###### Delivered protection (`adnd_layer_participation`)

Record the reinsurer's protection of the declared AD&D portfolio/layer for the actual occurrence term. Follow the term into run-off and disclose the status of surviving obligations.

- Selected flow: AD&D excess-of-loss treaty layer participation
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / item
- Amount rule: 1 item
- Value mode: Foreground record (`foreground_record`)
- Specificity: Product-specific (`product_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_treaty`
- Sources: `sec-prudential-adnd-treaty-2014`

### Process: Ceded loss review and run-off (`claims`)

#### Inputs

##### Product flows

###### Office alternating-current electricity (`claims_electricity`)

Record the electricity attributable to verifying eligible ceded losses, resolving recovery and discharge of surviving treaty obligations, including after expiry.

- Selected flow: Alternating current
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` / MJ
- Amount rule: Convert attributable metered kWh to MJ using the electricity measurement rule.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_claims_power`
- Sources: `ghg-protocol-product-2011`

###### Purchased ceded loss review (`ceded_loss_review`)

Include documented external file review commissioned by the assuming reinsurer where applicable. Include only the supplier's actual review delivery, with its attributable resources.

- Selected flow: Ceded AD&D loss file review service
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / item
- Amount rule: Count completed and verified review deliveries on the matched supplier inventory basis. Reconcile any shared review to the treaty's documented resource share.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Product-specific (`product_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_review`
- Sources: `sec-prudential-adnd-treaty-2014`, `ghg-protocol-product-2011`

## 7. Allocation and Co-product Handling

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `allocate_resources` | shared physical resources | Subdivide by treaty, task, provider and meter interval first. Allocate remaining workplace energy by documented relevant workstation or occupied-area hours, and shared hosting by actual process usage such as measured compute time or stored GB-hours where causally supported. Use one metric for each measured resource pool, account for idle and overhead once, and reconcile shares plus excluded activity to the metered or supplier total. Where coverage or the driver cannot be justified, disclose the gap and keep the inventory incomplete. | `ghg-protocol-product-2011` |
| `allocate_joint_delivery` | subscribing reinsurers and common suppliers | Collect the chosen reinsurer's delivery resources and its attributable share of material common suppliers. Use actual measured workload or supplier records for common operations. Signed risk participation apportions contractual liabilities; premiums, limits, loss payments and claimant counts do not allocate physical resources. Keep supplier-embedded resources from being added again as reinsurer foreground. | `sec-prudential-adnd-treaty-2014`, `ghg-protocol-product-2011` |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `cp_treaty` | service | adnd_layer_participation | executed_contract_and_coverage_record | executed treaty and participation identifiers, eligible portfolio classes and exposure totals by actual occurrence interval, cedant and reinsurer, original and amended shares, retention, limit, aggregate deductible, reinstatement, exclusions, territory, currency, actual start/end and time basis, reports, outstanding duties, discharge and observation cutoffs | Reconcile signed treaty and endorsements with actual in-force exposure, correspondence and closure records. Use identifiable portfolio totals with protected claim details. | item | inception, each change, each reporting period and close-out | full actual occurrence term and attributable work before start and through verified discharge or stated cutoff | assuming reinsurer, with cedant evidence for coverage | per declared reference flow | executed signed line, endorsements, exposure summaries and recorded closure status |
| `cp_bind_power` | bind | bind_electricity | meter_record | meter and site, electricity supply, interval, kWh, task logs, driver and total | Attribute metered electricity to exposure review and binding using directly measured use or reconciled resource drivers. | kWh | meter interval | attributable pre-bind work and any subsequently executed terms adjustments assigned here | actual underwriting sites | per declared reference flow | supplier/meter records, activity logs and reconciliation |
| `cp_service_power` | service | service_electricity | meter_record | meter and site, electricity supply, interval, kWh, task logs, driver and total | Attribute metered electricity to monitoring, cession processing, financial reporting and records administration, separating any metered supplier delivery. | kWh | meter interval | coverage and attributable account and archival tasks through close or cutoff | actual account administration sites | per declared reference flow | supplier/meter records, activity logs and reconciliation |
| `cp_claims_power` | claims | claims_electricity | meter_record | meter and site, electricity supply, interval, kWh, task logs, claim cohort, driver and total | Attribute metered electricity to treaty loss review and residual duties. Reconcile with bind and service meter shares and confirm documented absence where no claim work occurred. | kWh | meter interval | each occurrence cohort's attributable review and run-off through discharge or cutoff | actual claims review sites | per declared reference flow | supplier/meter records, treaty work log and reconciliation |
| `cp_placement` | bind | placement_brokerage | supplier_delivery_record | brokerage order, scope, provider, placement deliveries, attributable workload share, matching supplier system boundary | Reconcile actual services used for this participation with supplier evidence. Link one matching delivery inventory. | item | each confirmed delivery | documented placement and binding work | broker or supplying sites | per declared reference flow | service schedule, confirmation and supplier allocation records |
| `cp_hosting` | service | treaty_record_hosting | supplier_delivery_record | provider, hosting delivery bounds including dates and geography, treaty jobs or storage activity, total workloads, hardware and facility coverage | Use actual provision records and workload/storage logs to attribute shared service inventories. Match provider intervals and prevent electricity, equipment or overhead duplication. | item | per documented provider interval | each attributable hosting interval through required close-out or cutoff | actual hosting supplier and facilities | per declared reference flow | usage records, service scope, provider inventory and total reconciliation |
| `cp_review` | claims | ceded_loss_review | supplier_delivery_record | purchased service identifier, protected claim reference, review scope, completion date, delivery count, attributable share, covered resources | Match accepted review to the contract occurrence cohort and the supplier's evidenced inventory. Separate primary-claim work and tasks already included in internal logs. | item | each completed review delivery | covered notices and later attributable reviews through discharge or cutoff | actual external reviewer sites | per declared reference flow | work order, accepted review log, supplier scope and inventory |
| `cp_recovery` | claims | treaty recovery reconciliation | contract_accounting_record | anonymized loss/cohort identifier, occurrence date, eligible net loss and original benefit, retention, limit, deductible ledger and adjustments, available aggregate, expense eligibility, currency, signed share, notices, settlements and later recoveries | Reproduce the ceded statement under actual contractual definitions and order from the signed treaty, amendments and recovery records. Keep claims and reimbursements outside the inventory. | declared treaty currency | each notice, recovery and subsequent adjustment | from eligible occurrence through discharge or cutoff | assuming reinsurer and cedant accounting | retain original treaty and occurrence linkage in the monetary ledger | signed treaty, approved statements and reconciled balances |
| `cp_other_resources` | service | additional material atomic exchanges | measured_resource_or_supplier_record | stage, site, time, atomic exchange identity, amount/unit, provider, shared activity totals, and waste destination or emission compartment when relevant | Collect the actual qualifying resource or discharge at its contributing stage. Subdivide measured records before applying reconciled allocation. Document absence and material data gaps separately. | native exchange unit | actual measurement or supplier interval | attributable work through discharge or stated cutoff | all contributing sites and suppliers | per declared reference flow | original meter, supplier, equipment activity, travel or waste records as applicable |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `participation_basis` | all inventory rows | For one documented treaty participation, sum the attributable resources and outputs across bind, service and claims, dividing every total by the one delivered reference item. For a demonstrably equivalent cohort only, divide pooled attributable resources by N, the positive count of unique delivered participation terms. Retain run-off against the originating term and keep materially changed layer/portfolio conditions separate. | cp_treaty, cp_bind_power, cp_service_power, cp_claims_power, cp_placement, cp_hosting, cp_review, cp_other_resources | each measured or supplied exchange per declared reference flow | `sec-prudential-adnd-treaty-2014`, `ghg-protocol-product-2011` |
| `electricity_unit` | all electricity rows | Attributed MJ = attributable measured kWh × 3.6. Allocate shared records before conversion and normalization. | cp_bind_power, cp_service_power, cp_claims_power | MJ per declared reference flow | `ghg-protocol-product-2011` |
| `recovery_ledger` | contractual accounting | For each eligible life/accident, determine the net loss L under the signed definitions. The basic layer amount before period adjustments is min(max(L − R, 0), C) for stated retention R and per-loss limit C. Apply the contract's original benefit trigger, interactions between policies, expense treatment, reinstatement, aggregate deductible and limit, later recoveries and signed share using the contract's actual ordering and statements. Reconcile the final monetary amount to the ledger. Never transform it into an inventory input or output. | cp_treaty, cp_recovery | reimbursable amounts and adjustments in treaty currency only | `sec-prudential-adnd-treaty-2014` |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| `coverage_trace` | reference item | Verify one assuming reinsurer's signed share, underlying covered business, occurrence dates and layer, any amendments or early termination and actual administration evidence. Keep contract terms and identifiable beneficiaries in controlled records while reporting aggregated exposure and non-identifying cohort evidence. | cp_treaty, executed endorsements and coverage reports |
| `resource_completeness` | all operations | Reconcile resources to period, site, phase and supplier boundary. Capture relevant run-off separately from renewals and flag unobserved work where discharge remains open. Treat an evidenced zero-claim term as one service with its actual continuing operations. Missing observations cannot be reported as zero. | cp_treaty, meter and supplier records, allocation and tail reconciliation |
| `missing_exchange_identity` | material exchanges | Before dataset finalization, confirm matched native exchange identities with their flow properties, exact units, geography and supplier boundaries. Collect actual amounts or supported ranges. Document unresolved material exchanges as gaps. | matched source datasets, amount records and coverage review |

## 9. Validation Rules

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `validate_participation` | adnd_layer_participation | Require one actual identified occurrence-based AD&D treaty participation, executed contract and real portfolio evidence. Check the declared share, effectiveness and term, layer restrictions, coverage exclusions and run-off status. Reject direct insurance, other risk classes, generic broker intermediation or claim-count substitution. | `unsd-cpc3-reinsurance-2025`, `sec-prudential-adnd-treaty-2014` |
| `validate_resources` | process inventory | Require an attributable amount and collection path for each material atomic exchange and no overlap across phases, parties or supplier inventories. Reconcile shared burdens, verify measurement conversion and mark missing material identity, amount, upstream linkage or unobserved tail as incomplete. | `ghg-protocol-product-2011` |
| `validate_recovery` | accounting records | Verify the loss trigger, retention, per-loss and period limits, applicable aggregate deductible and adjustment, signed line, currency and any remaining liabilities against original evidence. Reject any monetary transfer or insured activity classified as a physical exchange. | `sec-prudential-adnd-treaty-2014` |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Reinsurer foreground service inventory for a declared AD&D treaty layer participation with matched supplier links where applicable |
| downstream_use | An insurer's attributable purchased reinsurance service inventory or a study of reinsurer delivery operations |
| allowed_use | Studies matching the declared service function, coverage, layer structure, provider share, geography and temporal scope |
| excluded_use | Direct insurance, generalized accident and health insurance or reinsurance averages, healthcare or accident loss inventory, premium spending factors, financed or insurance-associated emissions, avoided losses and contractual or solvency certification |
| required_metadata | Actual qualifier set, term and tail status, meter/supplier boundary, allocation methods and exclusion decisions |
| required_quality_disclosure | Unresolved identities and amounts, incomplete tail data, omitted activities, supplier coverage and any comparability limitations |
| update_trigger | Material changes in portfolio eligibility, risk layer, term, share, retrocession or outsourcing, operational routes, or later material run-off evidence |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| `unsd-cpc3-reinsurance-2025` | official_guidance | [UNSD CPC 3.0 Explanatory Notes, 30 June 2025](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf), pp. 384–388, especially p. 387 subclasses 71410 and 71420 | Distinguishes direct insurance and reinsurance and supports the narrower accident service boundary. Both neighboring notes mention annuities; the PCR excludes annuities. |
| `sec-prudential-adnd-treaty-2014` | dataset | [SEC Exhibit (xviii), Prudential AD&D excess-of-loss reinsurance agreement effective 1 January 2014](https://www.sec.gov/Archives/edgar/data/1008003/000082897215000007/groupaddexcessloss.htm), Coverage and Term (p. 2), Special Termination and Territory (p. 3), Exclusions and Definitions (pp. 4–5), Retention and Limit (pp. 5–6), Net Retained Liability (p. 6), Reports and Remittances (p. 7), Loss Notices and Settlements (p. 10), Intermediary (p. 19) and executed RGA Interests and Liabilities Contract | Historical actual agreement proves the actors, AD&D coverage trigger, actual execution, signed several share and contract constraints. Its financial terms inform the example ledger only. Exposure totals, settlement results and resource amounts must come from the studied participation's own records. |
| `ghg-protocol-product-2011` | standard | [WRI and WBCSD, Product Life Cycle Accounting and Reporting Standard (2011)](https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf), chs. 6–9 | General principles for reference, boundary, primary data quality and allocation. It provides no treaty-specific factors or quantities. |
