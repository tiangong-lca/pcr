---
pcr_id: pcr.financial-and-related-services-real-estate-services-and-rental-and-leas-e49c6ad0.financial-and-related-services.central-banking-services
language: en-US
sync_with: pcr.zh-CN.md
status: candidate
content_maturity: authored_methodology
---

# Central bank recirculation of fit banknotes for depository institutions

## 1. Scope and Applicability

This PCR covers the U.S. Federal Reserve Bank service that supplies previously circulated, fit Federal Reserve notes to an eligible depository institution. One batch is the entire evidenced fit-note portion of one completed order placed directly with a Reserve Bank. The Reserve Bank controls the circulation service and the depository institution receives its output. The Federal Reserve Board is the issuing authority. The U.S. Treasury's Bureau of Engraving and Printing manufactures new notes. An institution's own recirculation, correspondent distribution, and retail cash services are separate activities. Sources `fed-board-currency-roles` and `fedcash-currency-service`.

CPC 3.0 subclass 71110 includes the central bank's currency functions as well as other central banking services. This PCR addresses the narrower function of wholesale recirculation of fit paper notes. It excludes new-note provision, note design and manufacture, coins, digital currency, monetary policy, reserve management, payment clearing, and other central-bank services. A mixed order is eligible only for the separately evidenced fit-note portion and attributable work. The FedCash fit-first policy describes fulfillment practice. Establish the actual mix from the study records. Sources `unsd-cpc3-71110`, `fed-board-currency-roles` and `fedcash-currency-service`.

The Board reports that Reserve Banks distributed 29.8 billion notes and received 28.6 billion notes from circulation in 2025. The corresponding 2024 volumes were 30.6 billion and 29.8 billion notes. The public totals document actual releases and returns across the system. They pool different fitness states and give no individual order composition, acceptance, resource use, or inventory factor. The ECB's study of euro cash identifies banknote processing as an energy-using activity alongside printing and downstream cash distribution. Its currency, period, system and functional unit differ from this PCR. Use it to identify activities for screening and obtain the actual amounts from the studied operator. Sources `fed-board-operations-2025`, `fed-board-operations-2024` and `ecb-banknote-pef-2023`.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.financial-and-related-services-real-estate-services-and-rental-and-leas-e49c6ad0.financial-and-related-services.central-banking-services |
| classification_refs | CPC 3.0 71110, Central banking services (narrower scope) |
| covered_products | Federal Reserve Bank wholesale supply of previously circulated, fit Federal Reserve notes to an eligible depository institution |
| excluded_products | New-note supply, printing and design, coin and digital currency, separate carriage or custody, correspondent and retail cash services, payment clearing and other central banking functions |
| representative_product | One accepted and reconciled fit-banknote recirculation batch within one completed direct order |
| production_route | Returned notes accepted into the Reserve Bank's circulation function → fit-note stock supported by fitness records → fit portion of a depository institution's order released, accepted and reconciled |
| market_state | The eligible institution has accepted the documented fit-note portion and its quantities and closing record reconcile |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Supply the evidenced fit-recirculated portion of one depository institution's completed direct currency order under Federal Reserve Bank control |
| How much | One accepted and reconciled fit-banknote recirculation batch |
| How well | Verify that a positive note count was previously circulated and was classified fit for circulation. Reconcile the released and accepted pieces by denomination, the originating fit-stock record and the corresponding order close, including corrections. |
| How long or cycle | One completed order from recorded request through release and reconciled acceptance, with attributable prior fitness work linked to the supplying stock cohort once |
| reference_flow_link | `completed_fit_batch` |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Accepted and reconciled fit-banknote recirculation batch service |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | Item(s) |
| Required qualifiers | Reserve Bank supplier role and eligible depository recipient role; controlled order key and reporting period; completed order scope and reconciled acceptance; currency and denomination mix; fit-recirculated quantities and separately identified new or excluded notes; fit-stock linkage and reconciliation; accountable adjustments and final version; shared workload and physical inventory coverage |

The batch count is one per qualifying order key. Denomination lines, installments, and corrected records of that order belong to the same batch. Counts of physical notes are supplemental quantities and remain distinct from counts of the reference service.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| m_batch | reference product | Number of items | Item(s) | Count one qualifying batch for each unique completed, accepted and reconciled order with a positive verified fit-note portion. Use the same reference basis for every inventory row. |
| m_note_count | returned_notes, fit_stock_output, fit_stock_input, delivered_fit_notes | Number of items | Item(s) | Reconcile actual integer piece counts by denomination and stock state separately from the number of service batches. Keep currencies separate. |
| m_electricity | operating_electricity | Energy | kWh | Keep the relevant meter or supplier record and its reporting interval. Divide recorded MJ by 3.6 to obtain kWh before normalizing to the reference flow. |
| m_mass | paper_band, retired_banknote_paper | Mass | kg | Record attributable measured net mass or convert a recorded piece count using a separately measured net mass per piece for the corresponding material and period. Apply waste mass at the treatment handoff and reconcile the actual treatment scope. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Previously circulated Federal Reserve notes enter the Reserve Bank circulation function with verified intake and fitness records, or are represented by reconciled opening fit stock with a linked assessment cohort. An eligible depository institution has a recorded direct order. |
| starting_condition_role | Account for the fit-note stock feeding the selected output, the attributable share of its assessment and retirement work, and fulfillment through documented release and acceptance. |
| product_classification_scope | Central-bank fit-banknote recirculation to a depository institution within CPC 3.0 subclass 71110 |
| recursive_input_rule | Carry the physical note and its prior stock link across the declared opening boundary. Link attributable assessment from an earlier period once. If a contracted operation has already counted the same circulation work, use its documented service inventory or the disaggregated exchanges once. |
| upstream_dataset_requirement | Match attributable electricity, consumables, treatment and other material support to actual scope, supply region, technology and period. For a wider banknote life-cycle study attach printing and downstream burdens independently at the appropriate stage. |
| disclosure | State the period, operator and customer roles, agreed handoff, scope of assessment and order resources, note states, exclusions, and all unassigned quantities. Keep published evidence at the level needed for environmental accounting and use protected audit records for the order link. |

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| b_gate | fitness_accounting, circulation_close | Include Reserve Bank controlled fitness accounting and the work that supplies the fit-note portion of a completed, accepted and reconciled order. End provider foreground at the agreed fulfillment handoff. Use recipient acceptance to verify delivery. Assign independent carriage and the institution's subsequent activity to other processes. | fed-board-currency-roles; fedcash-currency-service; unsd-cpc3-71110 |
| b_stock | fitness_accounting | Trace the accepted returned notes and assessed fit stock, including opening stock. Reconcile withdrawals for all receiving outputs and closing stock by denomination and state. Include attributable assessment effects from the linked prior period and account for actual retirement waste using the shared-work rules. | fed-board-currency-roles; fedcash-currency-service; ilcd-allocation |
| b_resources | resource_accounting | Include the physical exchanges attributable to the defined service, including shared processing and order work, materials, waste treatment and operating support. For other material energy carriers, water, wastes, emissions and equipment life-cycle contributions, add separately identified exchanges only when relevant to the study boundary and supported by operator or supplier records. | ecb-banknote-pef-2023; ilcd-allocation |
| b_adjacent | classification and broader studies | Distinguish new-note manufacture and supply, coin, digital currency, commercial cash handling and payment clearing. Where the work is physically shared, retain each activity in the relevant allocation population before isolating the fit-note share. Treat face value and the corresponding account postings as financial reconciliation fields. | unsd-cpc3-71110; fed-board-currency-roles; fedcash-currency-service; ilcd-allocation |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| fitness_accounting | Account for returned notes and assessed fit stock | required | Use the cohort linked to the supplied fit note stock, including traceable prior-period work | Physical circulating-note input, fit-stock yield and unrecoverable note material | per reference flow |
| circulation_close | Reconcile a completed fit-banknote batch | required | Positive fit-note portion from a completed order with matched release, receipt and close | Sole service reference output and associated physical handoff | per reference flow |
| resource_accounting | Inventory attributable operating resources | required | Use actual dedicated and shared records for the included service | Electricity and evidenced material exchanges counted once | per reference flow |

### Process: Account for returned notes and assessed fit stock (`fitness_accounting`)

#### Inputs

##### Product flows

###### Returned Federal Reserve notes (`returned_notes`)

Represent the actual paper currency accepted from circulation into the assessed cohort. Preserve its opening state and the physical count behind the allocated share.

- Selected flow: Returned Federal Reserve banknotes
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: Attributable returned-note piece equivalents from the matched cohort. Preserve the measured integer counts separately.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_fit_stock`
- Sources: `fed-board-currency-roles`; `fedcash-currency-service`

#### Outputs

##### Product flows

###### Assessed fit stock (`fit_stock_output`)

Record the actual fit stock that contributes to the reference batch. This intermediate physical output links to the corresponding stock input and preserves the cohort's assessment history.

- Selected flow: Fit Federal Reserve banknotes in circulation stock
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: Attributable fit stock pieces linked to the circulation close.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_fit_stock`
- Sources: `fed-board-currency-roles`; `fedcash-currency-service`

##### Waste flows

###### Retired banknote paper from the assessed cohort (`retired_banknote_paper`)

Where the selected cohort contributes to a shared assessment that retires unfit note material, record the attributable waste that actually goes to treatment. Distinguish that waste and its treatment from the accounting write-off.

- Selected flow: Retired Federal Reserve banknote paper waste
- Flow property / unit: Mass / kg
- Amount rule: Attributable measured net mass sent for treatment from the linked cohort when this waste occurs.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_retired_paper`
- Sources: `fed-board-currency-roles`; `ecb-banknote-pef-2023`; `ilcd-allocation`

### Process: Reconcile a completed fit-banknote batch (`circulation_close`)

#### Inputs

##### Product flows

###### Fit stock drawn for the completed order (`fit_stock_input`)

Link the documented fit stock allocated to the selected output to the matching assessment cohort or reconciled opening stock. Match the material count and identity across the internal link.

- Selected flow: Fit Federal Reserve banknotes in circulation stock
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: Documented fit-stock pieces for the accepted scope, with any adjustments reconciled separately.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_fit_stock`
- Sources: `fed-board-currency-roles`; `fedcash-currency-service`

#### Outputs

##### Product flows

###### Completed fit-banknote recirculation batch service (`completed_fit_batch`)

Reconcile the Reserve Bank's release and fit-stock records and the eligible institution's receipt or accepted delivery record to the same unique order. Verify and account for corrections before counting a completed batch.

- Selected flow: Accepted and reconciled fit-banknote recirculation batch service
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: 1 Item(s)
- Value mode: Foreground record (`foreground_record`)
- Specificity: Product-specific (`product_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_order_close`
- Sources: `unsd-cpc3-71110`; `fedcash-currency-service`; `fed-board-currency-roles`
- Range: Eligible service reference amount
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: 1
  - Upper: 1
  - Unit: Item(s)
  - Basis: per reference flow
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Method formula (`method_formula`)
  - Sources: `fedcash-currency-service`

###### Delivered fit Federal Reserve notes (`delivered_fit_notes`)

Record the physical note exchange corresponding to the delivered service. Use it to link the batch to later circulation in a wider model, keeping the linked note and service burdens from overlapping.

- Selected flow: Delivered fit Federal Reserve banknotes
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: Actual accepted fit-note pieces by denomination, reconciled to the selected release and stock draw.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_order_close`
- Sources: `fed-board-currency-roles`; `fedcash-currency-service`

### Process: Inventory attributable operating resources (`resource_accounting`)

#### Inputs

##### Product flows

###### Electricity for fit-note assessment and order work (`operating_electricity`)

Account for dedicated and allocated electricity from measured operator or supplier totals. Separate the supply scopes before attributing the same interval to the batch, and include essential operating support where it is material.

- Selected flow: Purchased grid electricity
- Flow property / unit: Energy / kWh
- Amount rule: Measured or causally allocated electricity within the declared boundary.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_electricity`
- Sources: `ecb-banknote-pef-2023`; `ilcd-allocation`

###### Paper band consumed for the in-scope fit-note batch (`paper_band`)

Where the studied Reserve Bank operation uses paper bands, record actual material drawn and reconcile consumption and residuals. Verify the material and scope from stock or purchase records.

- Selected flow: Paper band
- Flow property / unit: Mass / kg
- Amount rule: Attributable net mass consumed when a paper band exchange is evidenced.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_paper_band`
- Sources: `ilcd-allocation`

If the operating records show material support or waste outside the listed cards, identify each exchange individually and record its actual quantity and matching upstream or treatment dataset. Give the disposition of uncovered resource pools. A missing record does not establish an absent exchange.

## 7. Allocation and Co-product Handling

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| a_direct | all included work | Use direct measurements and subdivide by assessment, order work, retirement treatment and other separately observable activities. Assign dedicated retirement and unrelated outputs separately. Only the evidenced share of combined assessment and its inseparable waste treatment enters the fit-batch inventory. | ilcd-allocation; ecb-banknote-pef-2023 |
| a_shared | shared physical work | For each remaining shared pool, choose a measured physical driver that explains that resource. Prefer attributable workload for assessment or order work and measured energy use for shared powered operations. Use pieces handled as a driver only with evidence that the work per piece is comparable within that pool. The denominator includes all causally related work, including new notes where the pool served them, unfinished work and attributable adjustments. Track opening and closing stock so the same past work cannot be assigned twice. Keep unresolved shares explicit. | ilcd-allocation; fedcash-currency-service |
| a_stock | fit stock supplying the order | Keep the measured assessment resource and its returned-note input linked to the stock cohort through reporting cutoffs. Where direct attribution to the released stock is unavailable, use the batch draw as a share of comparable fit pieces enabled by that cohort. Account for all other draws and the remaining stock share. Use the same link for each external resource and the related physical input once. | ilcd-allocation; fed-board-currency-roles |
| a_transfer | delivered notes, waste and monetary fields | Treat physical fit notes as the material associated with the one circulation service and carry the movement into the receiving process once. Keep service inputs and note inventory links from bringing in the same work again. Do not infer a substitution credit for new-note production, waste recovery or retirement from counts alone. Use banknote face values, settlement amounts and fees only to reconcile the financial service record. | fed-board-currency-roles; ecb-banknote-pef-2023; ilcd-allocation |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_fit_stock | fitness_accounting | Fit-stock and assessment accounting | Reconciled circulation stock and fitness ledger | Controlled cohort and order links, denomination, prior circulation status, accepted pieces, measured fit yield, retirements, other dispositions, stock balances, released quantities and adjustments | Join the provider's stock and fitness records, reconcile the cohort and stock bridge, and link each use of opening stock to the assessed cohort without reassigning the same workload. | Item(s) | Each included cohort at close | Assessment intervals, opening and closing stock, and linked order period | Reserve Bank circulation function, grouped for study | per reference flow | Reconciled dated extracts, linked release, explained exceptions |
| cp_order_close | circulation_close | Completed service and note handoff | Order close, release and acceptance account records | Pseudonymous order key, operator and recipient roles, period, accepted and released pieces by denomination and fitness class, correction and close status, accounted financial match | Join matched provider and recipient evidence. Determine the fit portion and any separately supplied new portion. Resolve differences and count the completed fit portion once. | Item(s) | Each included order at close and upon correction | Request through accepted and reconciled completion | Order under Reserve Bank control and receiving institution evidence | per reference flow | Linked release, receipt or approved acceptance record, fitness and final reconciliation |
| cp_electricity | resource_accounting | operating_electricity | Meter or verified supplier energy ledger | Reporting interval and coverage, measured electricity, supply region, eligible measured driver, total driver and unassigned amounts | Collect direct operation measurements first. Isolate scope-matched supplier electricity and reconcile interval coverage and overhead. Assign the residual by evidenced resource causation. | kWh | Each matching reporting interval | All periods contributing to the linked stock cohort and order close | Aggregated operator and committed supplier coverage | per reference flow | Reconciled readings, supply evidence and allocation records |
| cp_paper_band | resource_accounting | paper_band | Consumables stock or supplier records | Actual material grade, net mass or pieces and measured unit mass, issues, returns, unused material, attribution | Derive actual consumption from net issues or equivalent measurement. Confirm the stock scope and include the study's fit-batch share only. | kg | Each applicable material interval | Consumable use for the included operations | Aggregated operator and committed supplier coverage | per reference flow | Supplier or stock evidence, measurement basis and reconciled balance |
| cp_retired_paper | fitness_accounting | retired_banknote_paper | Waste weighing and treatment record | Net measured mass, linked cohort and period, handoff, treatment scope and attributable share | Reconcile waste weights and treatment evidence with the linked stock cohort. Separate dedicated retirement work and independently recorded streams. | kg | Each applicable waste reporting interval | Intervals linked to relevant assessment and treatment | Aggregated operator and treatment provider coverage | per reference flow | Weighing records, treatment evidence and burden assignment |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| c_order_count | completed_fit_batch | Assign one reference service to each distinct completed order with matched release and acceptance, verified positive fit count and cleared differences. Sum the distinct accepted batches only for averaging over comparable outputs. | cp_order_close; cp_fit_stock | Number of qualifying batches | fedcash-currency-service; fed-board-currency-roles |
| c_note_balance | returned_notes, fit_stock_output, fit_stock_input, delivered_fit_notes | By denomination, reconcile accepted returns to fit additions, unfit retirements and other independently documented dispositions. Reconcile opening fit stock plus fit additions and net documented stock adjustments to fit releases plus closing fit stock. Match the accepted fit pieces to the release and close after documented corrections. | cp_fit_stock; cp_order_close | Reconciled physical quantities and exception status | fed-board-currency-roles; fedcash-currency-service |
| c_cohort_share | returned_notes, fit_stock_output, fit_stock_input, retired_banknote_paper, operating_electricity | For each comparable assessment cohort divide the batch's reconciled fit-stock draw by the cohort's total fit output. Apply the share to the original assessment pool assigned to comparable fit output and its linked returned inputs and inseparable waste when direct attribution to the batch is unavailable. Account for all previous and current draws against the original total, and carry only the remaining balance with stock. Keep raw physical counts distinct from allocated piece equivalents. | cp_fit_stock; cp_order_close; cp_retired_paper; cp_electricity | Cohort attribution and remaining balance | ilcd-allocation; fed-board-currency-roles |
| c_resource_share | operating_electricity, paper_band, retired_banknote_paper | For shared exchanges outside the assessment pool already handled by c_cohort_share, add dedicated exchanges to the jointly measured exchange multiplied by the included physical driver divided by the complete driver for the same pool. Keep uncovered quantities and remaining stock shares explicit. In a defined and comparable group, divide only group-assigned amounts by the number of qualifying batches. | cp_electricity; cp_paper_band; cp_retired_paper; cp_fit_stock; cp_order_close | Physical inventory per reference flow and reconciled pool totals | ilcd-allocation |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_batch | Reference service eligibility | Verify provider authority, recipient status, denomination, prior circulation, fitness, fulfillment acceptance and final reconciliation. Treat unmatched, canceled and unresolved records as outside the count while tracking the resources that served them. | Joined controlled records and reconciliation of corrections |
| dq_resources | Physical inventory and allocation | Check record-to-output scope, attributable prior-period work, resource units, complete driver populations, prior and closing stock, supplier overlap, and residuals. Report affected coverage and sensitivity when a material share depends on a shared driver. | Meter or verified supplier records, mass and waste evidence, and reconciled allocations |
| dq_public_evidence | External evidence | Use national aggregate volumes as evidence of service operation. Require actual study records for the fit share, accepted order, material quantity, meter and treatment scope. | Source locators and study-specific evidence for each critical field |

## 9. Validation Rules

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| v_gate | completed_fit_batch | Reject a service count unless one unique completed direct order has a separately documented positive fit-recirculated portion, reconciled eligible recipient acceptance and closure. Count corrected records once. | fedcash-currency-service; fed-board-currency-roles |
| v_pieces | fit note and order ledger | Check integer note counts by denomination, fit-state and cutoff. Reconcile opening and closing balances, accepted notes, new notes separated from the fit portion, stock changes and all dispositions. Escalate unresolved differences before claiming a complete output. | fed-board-currency-roles; fedcash-currency-service |
| v_coverage | resource quantities and overlaps | Require complete physical evidence or identify material coverage gaps. Verify attributable work, the match to the reference denominator, treatment and upstream scope, and absence of duplicate charges across stock cohorts, actors and processes. National volumes and currency amounts cannot substitute for measured resources or demonstrate an eligible order. | fed-board-operations-2025; fed-board-operations-2024; ilcd-allocation |
| v_broader | model interpretation | When using this dataset in a wider currency model, verify that the model attaches manufacturing, separate logistics, retail use and end of life only at their own declared stages. Keep the one delivered circulation service and associated banknote movement linked without counting their burdens twice. | ecb-banknote-pef-2023; ilcd-allocation |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | secondary_dataset |
| downstream_use | A scoped central-bank recirculation service component in a wholesale currency system inventory |
| allowed_use | One evidenced accepted fit-note batch, or an average of comparable completed batches with a common scope and reconciled denomination, workload and period coverage |
| excluded_use | Complete banknote life-cycle footprint, banknote manufacturing, commercial cash services, coin, digital currency, monetary policy, unrelated clearing, and transfer of figures based on currency value or system aggregates |
| required_metadata | Eligibility roles, geography at a study-appropriate level, reporting window, handoff scope, notes and denomination mix, fit-stock and closure basis, allocation pools, included exchanges and matched supporting datasets |
| required_quality_disclosure | Coverage of qualified orders and operative records, stock reconciliation, new/fit separation, measured and shared resource coverage, material gaps, sensitivity, and boundary overlap controls |
| update_trigger | Changes in governance, fitness or fulfillment boundary, measured workload, stock accounting, energy supply, materials, or reporting period that affect representativeness |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-71110 | official_guidance | [UNSD CPC Version 3.0 explanatory notes, 30 June 2025, PDF p. 381, subclass 71110](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=381) | Central-bank currency services and the narrower scope of the reference service |
| fed-board-currency-roles | official_guidance | [Federal Reserve Board, Currency and Coin Services, The Role of the Federal Reserve, Currency, and Federal Reserve Accounting for Currency and Coin](https://www.federalreserve.gov/paymentsystems/coin_about.htm) | Issuing and operating roles, fit-note return and release, and the separate account effect |
| fedcash-currency-service | official_guidance | [Federal Reserve Financial Services, FedCash Services, Currency section](https://www.frbservices.org/financial-services/cash/#:~:text=The%20Federal%20Reserve%20Banks%20fill%20orders) | Actual wholesale service, depository institution recipient and fit-first policy |
| fed-board-operations-2025 | dataset | [Federal Reserve Board, 112th Annual Report, 2025, Currency and Coin, printed p. 46 and PDF p. 52](https://www.federalreserve.gov/publications/files/2025-annual-report.pdf#page=52) | Actual 2025 national paid and returned note totals, contextual evidence only |
| fed-board-operations-2024 | dataset | [Federal Reserve Board, 111th Annual Report, 2024, Payment System and Reserve Bank Oversight, Currency and Coin](https://www.federalreserve.gov/publications/2024-ar-payment-system-and-reserve-bank-oversight.htm) | Actual 2024 national paid and returned note totals, contextual evidence only |
| ecb-banknote-pef-2023 | literature | [ECB, Product Environmental Footprint study of euro banknotes as a payment instrument, 2023, sections 3.2–3.5 and 4.3](https://www.ecb.europa.eu/press/pubbydate/2023/html/ecb.pefreport202312~81e945e7aa.en.html) | Process inventory screening and stage separation only, with no imported euro area factors or performance |
| ilcd-allocation | official_guidance | [European Commission JRC, ILCD Handbook, General guide for Life Cycle Assessment, JRC48157, sections 7.9.2 and 7.9.3.2](https://publications.jrc.ec.europa.eu/repository/handle/JRC48157) | Process subdivision and physical-causality allocation |
