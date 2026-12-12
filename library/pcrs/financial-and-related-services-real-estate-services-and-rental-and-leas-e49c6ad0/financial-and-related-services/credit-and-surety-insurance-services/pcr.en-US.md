---
pcr_id: pcr.financial-and-related-services-real-estate-services-and-rental-and-leas-e49c6ad0.financial-and-related-services.credit-and-surety-insurance-services
language: en-US
sync_with: pcr.zh-CN.md
status: candidate
---

# Credit and surety insurance services

## 1. Scope and Applicability

This PCR covers an independent commercial surety's service of underwriting, issuing and administering a labor and material payment bond for an identified US public construction contract, through documented discharge of the payment-bond obligation and closure of any attributable claim handling. The contractor obtains the undertaking as principal, the public owner receives it as obligee, and eligible labor and material claimants receive payment protection under the instrument and governing law. The historical case is Continental Casualty Company issuing payment bond 30129464 for Hamilton Construction Co., with the County of Walla Walla as obligee, for deck repairs on the Hart and Gose Street Bridges under contract TA-7708 and Federal Aid No. BHS-Z936(002). The county's September 16, 2024 meeting packet contains the payment instrument signed by both parties and dated September 11, 2024. The county board awarded the work to Hamilton on September 9 and unanimously approved executing the contract on September 16. The instrument lists USD 838,911.50 as its penal sum, which describes the contractual guarantee limit. Any premium or service fee requires separate ledger evidence. The issued undertaking and the board's authorization to execute the construction contract are documented. A July 23, 2025 Public Works report lists the named works as completed in 2025. A study needs separate evidence of effective dates, the exact cessation date, formal acceptance, final disposition of the bond and claims, and actual service activity. [Sources: `ww-payment-bond-2024`, `ww-award-minutes-2024`, `ww-execution-minutes-2024`, `ww-project-status-2025`]

CPC 3.0 subclass 71336 includes underwriting protection against excessive credit losses from debtor insolvency and against non-performance or failure to meet a contractual financial obligation. The narrower route here is a named public-works payment undertaking for labor and materials on the bonded work and duly authorized changes. The separately signed performance bond in the same packet shares bond number 30129464 and the penal sum, but protects the county against failure to perform the construction contract. Track the instruments by bond type as well as number. Exclude bid and performance bonds, insolvency and trade credit insurance, broader financial or loan guarantees, standalone brokerage and reinsurance, and construction or completion work. [Sources: `unsd-cpc3-surety`, `ww-payment-bond-2024`, `ww-performance-bond-2024`]

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.financial-and-related-services-real-estate-services-and-rental-and-leas-e49c6ad0.financial-and-related-services.credit-and-surety-insurance-services |
| classification_refs | CPC 3.0 71336 (narrower) |
| covered_products | Independently issued US public construction labor and material payment undertaking for one named contract, with attributable servicing through documented closure |
| excluded_products | Bid and performance bonds, insolvency and trade credit coverage, broader loan or financial guarantees, standalone brokerage or reinsurance, and the bonded construction work |
| representative_product | One effectively issued payment bond service, including capacity and risk review and administration through closure |
| production_route | Case intake, underwriting decision, execution and lodging, amendments and monitoring, with claim processing and closure where incurred |
| market_state | Effective instrument delivered for an identified contract, with a recorded discharge and reconciled claim status |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Underwrite, issue and service one labor and material payment undertaking for an identified US public construction contract |
| How much | One effectively issued payment bond tracked to documented closure |
| How well | Match the executed instrument and delivery record, identify covered work and payment obligations, and reconcile the applicable notice and suit periods and material open matters |
| How long or cycle | From the first attributable underwriting task on the submission to documented discharge and closure of any attributable claims handling |
| reference_flow_link | `payment_bond_service` |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Issued US public construction labor and material payment bond service |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | item |
| Required qualifiers | surety and principal and public obligee, governing jurisdiction and claimant eligibility, named public contract and covered labor and materials, original payment instrument key and version and effective dates, currency and penal-sum band, covered changes and related instruments, work cessation and final acceptance and applicable filing and suit milestones, claim and closure status and evidence cutoff, operating and supplier geographies |

The unit group exports `Item(s)` as its reference unit. One item counts one payment undertaking. Count neither each liable party nor each beneficiary. An endorsement, correction, counterpart or continuation of the same undertaking changes the evidence or workload without adding a reference item.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| `count_payment_bond` | reference product | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` | item | Count one item under bond_count for the unique payment undertaking verified through cp_bond and cp_close. Keep a paired performance instrument outside the count even where its serial number is identical. |
| `quantity_basis` | operating exchanges | Observed physical or supplier activity property | Documented unit | Use actual physical quantities or documented supplier activity. Keep time, currency, liability and risk descriptors in the operating or financial evidence appropriate to their purpose. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | The surety or its delegated supplier starts attributable risk review on a contractor submission for a named eligible public construction contract. |
| starting_condition_role | foreground_start |
| product_classification_scope | The surety's issuance and servicing of a labor and material payment instrument for an identified US public construction contract |
| recursive_input_rule | Include outside services procured to deliver the undertaking once through evidenced supplier activities. The principal's underlying contract, materials and wages describe the secured obligation. |
| upstream_dataset_requirement | Match actual locations, years, technologies, material grades and supplier boundaries for operating resources and relevant downstream waste treatment. |
| disclosure | Declare intake and follow-up cutoffs, operating and supplier geographies, issued and unsuccessful case mix, closure and claim disposition, use of shared processing, missing inventories and uncertainty. |

| rule_id | Rule | source_ids |
| --- | --- | --- |
| `boundary_underwriting` | Include application intake, eligibility and contractor credit and capability review, review of the named contract and obligation, and the surety's own decision and approval work. Include actually attempted in-scope applications that are declined or withdrawn in the attributable cohort effort. Capture the actual work and evidence, including any effort shared with other instruments. The SBA program rules identify typical subject matter for a surety's review and provide no case facts or SBA involvement for Walla Walla. | unsd-cpc3-surety; sba-surety-servicing; ww-payment-bond-2024 |
| `boundary_issue` | Include execution, signing authority checks, transmitting or lodging the bond, recording of effective terms and servicing of authorized changes affecting the payment obligation. Keep distinct payment and performance files even when delivered in one packet. Contractor bidding and construction, county procurement and construction oversight, and suppliers' production and delivery are outside the surety service. | ww-payment-bond-2024; ww-performance-bond-2024; ww-execution-minutes-2024 |
| `boundary_tail` | Follow the actual terms and law applicable to the contract. Document the date the contractor ceased work, the obligee's formal acceptance where relevant, applicable notices and claim or suit periods, any pending proceeding and the documented discharge. In the Washington case the payment instrument states a one-year suit limit measured from the principal's cessation of work, subject to controlling law. RCW 39.08.030(1)(a) addresses filing written notice within thirty days after completion and affirmative acceptance, and RCW 39.08.065 can require earlier supplier notice. Keep these separate and do not derive a date from the award, signature or authorization to execute. | ww-payment-bond-2024; wa-contractors-bond-2024; ww-project-status-2025 |
| `boundary_claims` | When claims arise, include attributable notice intake, investigation of the covered obligation and eligibility, decision, correspondence, dispute handling, settlement administration and closure. Include supporting recovery or indemnity administration attributable to the specific payment claim until the surety's file is closed. Track independently purchased counsel through its evidenced service once. Verify actual disposition including dismissal, rejection, settlement or payment. In separate Philadelphia litigation a subcontractor made a payment-bond claim arising from a public construction contract. The sureties moved to compel arbitration and the court granted that request. This establishes a possible pathway for the service inventory. Determine any Walla Walla claim, payment or closure from records specific to its own contract. | ww-payment-bond-2024; wa-contractors-bond-2024; goldner-payment-claim-2023 |
| `boundary_resources` | Screen workplace and remote working energy, facilities, refrigerant losses, water, owned IT, outsourced hosting, networking, paper, postage, necessary travel, waste and purchased specialist work. Include materially attributable operating and upstream activities with one specific exchange per row. Keep premiums, fees, penal sums, collateral, claim transfers and indemnity or recovery cash as financial records. Include the resources used to administer the transactions. | ghgp-product; ww-payment-bond-2024 |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| underwriting | Screen and underwrite the submission | required | Track substantive risk review and decision work for all attempted eligible-route cases | foreground_production | per reference flow |
| issue | Execute and lodge the payment instrument | required | Track completed execution, delivery and effective instrument separately from paired bonds | foreground_production | per reference flow |
| service | Service and close the payment undertaking | required | Track changes, status, applicable time limits and reconciled closure | foreground_production | per reference flow |
| claims | Handle a payment bond claim | conditional | Include where the declared cohort records material claim handling | foreground_production | per reference flow |
| support | Supply operating resources and manage waste | required | Trace actual workplace and supplier resources and waste without duplication | foreground_production | per reference flow |

### Process: Screen and underwrite the submission (`underwriting`)

Use cp_casework to capture identifiable intake, route, assessment, decision and staff effort. Reconcile any shared submission for a payment and performance pair.

### Process: Execute and lodge the payment instrument (`issue`)

Use cp_bond to verify execution, the effective obligation and delivery. Assign issuance work according to the instrument actually delivered.

### Process: Service and close the payment undertaking (`service`)

Use cp_close to follow updates, legal milestones and documented closure. Reconcile the claim register with cp_claims when there is attributable claims work.

#### Outputs

##### Product flows

###### Issued and serviced payment bond (`payment_bond_service`)

The reference output represents one effectively issued payment undertaking through evidenced closure. The count is the same with or without a claim when both paths meet the closure test.

- Selected flow: Issued US public construction labor and material payment bond service
- Flow property / unit: Number of items / item
- Amount rule: 1 item
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_bond`
- Sources: `ww-payment-bond-2024`; `ww-execution-minutes-2024`

### Process: Handle a payment bond claim (`claims`)

Link notices, determination, specialist work and settlement or other disposition to the original payment undertaking using cp_claims. Distinguish any work attributable to a performance default or remedy.

#### Inputs

##### Product flows

###### Purchased legal casework for a payment claim (`claim_counsel`)

Use actual billed task hours when external counsel performs payment-claim work. Reconcile the supplier service's coverage and exclude unrelated matters and transfer amounts.

- Selected flow: External legal casework service for payment bond claims
- Flow property / unit: Service duration / h
- Amount rule: Attributable recorded h per reference flow.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_counsel`
- Sources: `goldner-payment-claim-2023`; `ghgp-product`

### Process: Supply operating resources and manage waste (`support`)

These cards identify operating pathways to check. Record an additional material exchange by its specific flow, quantity, unit and protocol when observed. Keep distinct equipment pathways for purchase or manufacture, continued use, reuse and actual disposal. Separate direct combustion or refrigerant emissions by substance if observed.

#### Inputs

##### Product flows
###### Purchased workplace electricity (`office_electricity`)

Use imported meter or utility energy for the actual site and interval. Separate hosted systems where the vendor already includes electricity.

- Selected flow: Grid electricity delivered to surety offices
- Flow property / unit: Energy / kWh
- Amount rule: Attributable recorded kWh per reference flow.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_electricity`
- Sources: `ghgp-product`

###### Workplace tap water supply (`office_water`)

Use delivered volume at the applicable premises where attributable consumption is observed.

- Selected flow: Tap water delivered to surety offices
- Flow property / unit: Volume / m3
- Amount rule: Attributable recorded m3 per reference flow.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_water`
- Sources: `ghgp-product`

###### Office copy paper consumption (`office_paper`)

Reconcile actual consumption with supplies issued. Convert sheet counts only with the observed sheet area and grammage.

- Selected flow: Uncoated office copy paper
- Flow property / unit: Mass / kg
- Amount rule: Attributable recorded kg per reference flow.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_paper`
- Sources: `ghgp-product`

###### Purchased hosted virtual-machine computing (`hosted_compute`)

Use metered vCPU-hours only where this is an actual procured service and unit. Carry its included hardware and electricity once through the supplier inventory.

- Selected flow: Hosted virtual-machine computing service
- Flow property / unit: Compute time / vCPU-hour
- Amount rule: Attributable recorded vCPU-hour per reference flow.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_compute`
- Sources: `ghgp-product`

###### Purchased domestic letter delivery (`postal_letter`)

Count the actual letters dispatched for issuance or servicing and document the delivery service class. A letter adds workload, with no change to the bond count.

- Selected flow: Domestic postal letter delivery service
- Flow property / unit: Number of items / item
- Amount rule: Attributable recorded item per reference flow.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_post`
- Sources: `ghgp-product`

#### Outputs

##### Waste flows

###### Separately collected office paper waste (`waste_paper`)

Use the mass of the actual separated stream and its confirmed handling route.

- Selected flow: Waste office copy paper
- Flow property / unit: Mass / kg
- Amount rule: Attributable recorded kg per reference flow.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_waste_paper`
- Sources: `ghgp-product`

###### Discarded desktop computer (`discarded_computer`)

Link actual handoff for disposal with asset use and the observed downstream route. Record continued use and legitimate reuse separately from waste.

- Selected flow: Discarded desktop computer
- Flow property / unit: Mass / kg
- Amount rule: Attributable recorded kg per reference flow.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_computer`
- Sources: `ghgp-product`

## 7. Allocation and Co-product Handling

| rule_id | Rule | source_ids |
| --- | --- | --- |
| `assign_direct` | Assign logged tasks and traced resource consumption directly to the payment undertaking first. Attribute separate performance-only assessment, issuance, default response and construction completion work to the performance route. Match the payment and performance instrument keys to avoid double attribution of shared casework. | ww-payment-bond-2024; ww-performance-bond-2024; ghgp-product |
| `assign_shared` | Allocate indivisible work shared across the pair, other bonds or other products using evidenced causal activity such as instrument-specific processing minutes or measured application use. Match facility allocations to actual seat-hours or equipment loads and supplier allocations to actual metered or recorded usage. For each pool use the in-scope driver divided by the total driver covering all users of that pool. Reconcile the total, report sensitivity to materially different supported drivers, and leave unresolved pools explicit. | ghgp-product |
| `reconcile_boundary` | Include dedicated supplier activity once. Remove electricity, hardware, logistics or waste treatment already represented inside a purchased service. Preserve evidence of bundled premiums, fees, collateral and claims in the financial account; neither receipts nor penal sums are resource allocation drivers or co-products. | ww-payment-bond-2024; ghgp-product |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_casework | underwriting | attributable service work | intake register and task history | original case key, contract, attempted route, application date, decision, paired instrument, task type, status, staff time, site, supplier and activity date | Join case and task records across intake, issuance, servicing and claims. Distinguish direct payment work, other products and shared tasks. Reconcile attempted submissions that never led to an issue. | min | each task and reporting cutoff | intake window with follow-up through cutoff | surety and delegated operating sites | per reference flow | signed or controlled case records and auditable time evidence |
| cp_bond | service | payment_bond_service | issued bond register, signed instrument and delivery records | original surety/principal/obligee/contract/payment instrument key, versions, scope, penal sum and currency, signature and effective dates, delivery and amendments, separately paired instrument, closure link | Match executed bond and authority record to the surety issue register and delivery, then join cp_close using the original payment key. Preserve amendments and cures to the same obligation as versions. | item | once at issuance and at each material change | case intake through documented discharge | surety and obligee records | per reference flow | authorized original and versioned ledger plus delivery evidence |
| cp_close | service | discharge and claim-period evidence | contract and closeout evidence, legal milestones and surety status log | original payment key, cessation date, applicable law and terms, affirmative acceptance, applicable notices, filing and suit periods, dates and status, discharge or release and evidence cutoff | Match documented dates to source records and determine which periods apply to the specific instrument and claimant. Confirm documented expiry or discharge, reconcile the final claim register and track subsequent corrections. | event | each material milestone and cutoff | effective issue through final closure | surety, obligee and authorized case records | per reference flow | authenticated acceptance and cessation evidence, versioned closeout and claims reconciliation |
| cp_claims | claims | conditional payment claim work | notices, claim case log, decisions and disposition records | original payment key, pseudonymous claim key, type, dates, evidence of covered work and notice, internal time, specialist service, status, disposition and applicable settlement or recovery ledger | Reconcile notices and investigations to disposition even for denied matters. Trace material contingent tasks through final case closure. Record financial receipts and payments separately from work quantities. | event or task minute | per notice, task, decision and disposition | actual claim and follow-up through closure | surety and specialist sites | per reference flow | claim log and authorized decision, invoice and closeout records |
| cp_counsel | claims | claim_counsel | supplier task billing and legal engagement | claim key, task, work date, service hours, location and exclusions | Reconcile actual payment-bond tasks and billed hours to the supplier scope. Separate other representations and cash transfers. | h | per task and billing interval | observed claims until closure | actual legal service sites | per reference flow | matched engagement and itemized activity records |
| cp_electricity | support | office_electricity | meter, landlord or supplier statement | site, interval, imported kWh, meter boundary and applicable driver | Match import to actual sites and work intervals and exclude supplier-included loads already represented. | kWh | each metering or billing interval | observed cohort activity | actual office or remote premises | per reference flow | meter or invoice and substantiated allocation |
| cp_water | support | office_water | building water meter or water supplier statement | site, period, supplied volume, driver and actual served area | Match supplied volume with usage records or evidenced physical allocation to the actual site and work. | m3 | each metering or billing interval | observed cohort activity | actual supplied premises | per reference flow | supply meter or invoice with driver evidence |
| cp_paper | support | office_paper | consumption records or issue and stock reconciliation | site, interval, grade, quantity, sheet area and grammage where needed | Match actual consumption or reconcile inventory changes. Convert to mass with actual specifications if necessary. | kg | each issue or stock reconciliation interval | observed cohort activity | actual workplace use | per reference flow | usage and specification evidence |
| cp_compute | support | hosted_compute | supplier agreement and workload meter | service, environment, region, usage interval, vCPU-hours and covered activities | Match metered resource use to surety workloads and verify included hardware and electricity. | vCPU-hour | each usage interval | observed cohort activity | actual supplier regions | per reference flow | contract, usage records and compatible service inventory |
| cp_post | support | postal_letter | dispatch and carrier register | sending site, case or batch key, date, number of letters, service class | Count actual eligible dispatches and attribute shared mailing batches using linked item records. | item | each dispatch | observed issue, administration and claims activity | actual sending sites and carrier region | per reference flow | dispatch and carrier records |
| cp_waste_paper | support | waste_paper | separated waste weights and custody record | site, mass, collection dates, segregation and treatment route | Match separate handed-off mass to site and cohort and verify downstream routing. | kg | each handoff | cohort activity and observed treatment lag | actual waste handoff sites | per reference flow | measured weights and handling evidence |
| cp_computer | support | discarded_computer | equipment inventory and disposal handoff | asset key, equipment class, service life and use, date, mass and treatment route | Join an actual waste handoff to asset history and allocate using substantiated use. Record transfer for reuse separately. | kg | each retirement | observed service life and end-of-life handoff | actual equipment and handoff sites | per reference flow | asset history, measured or attested mass and verified disposition |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `bond_count` | payment_bond_service | Define the intake cohort by first substantive review within a stated window. Set D to the number of distinct original in-scope payment undertakings with verified effect, delivery and closure by the declared cutoff. Preserve the original payment key across corresponding copies, amendments and replacement documents that continue the same obligation. An unissued, void from inception, duplicated, performance-only or unresolved case contributes no item. If material issued work has unresolved closure, retain provisional activity and withhold a complete result. Require D greater than zero. | cp_casework; cp_bond; cp_close; cp_claims | D payment bond items | ww-payment-bond-2024; ww-performance-bond-2024; wa-contractors-bond-2024 |
| `shared_pool` | shared operating resources | Compute each documented in-scope pool share as the target activity driver divided by the total matching driver for that pool, site and period. Multiply by the pool's measured or supplier-evidenced quantity. Confirm that allocation exhausts the pool, including work attributable to other instruments and routes. | cp_casework; cp_counsel; cp_electricity; cp_water; cp_compute | attributable share of each physical or supplier exchange | ghgp-product |
| `cohort_inventory` | operating and supplier exchanges | For each exchange divide its evidenced direct total plus the attributable shared amounts by the same positive D. Capture work on declined and withdrawn submissions in the attempted payment route, and record work through cutoff on pending or reopened cases. Extend or correct the cohort if later evidence changes the count or materially changes the numerator. Keep contingent claim work visible separately within the resource totals and disclose the actual claim mix. | cp_casework; cp_bond; cp_close; cp_claims; shared_pool | quantity of each exchange per reference item | ghgp-product; ww-payment-bond-2024 |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_bond | issuance and distinct instrument | Verify authority, signatures, covered obligations and contract, effective dates, delivery, paired instruments, amendments and primary record version. | signed instrument, issuance and delivery records, public authority record where applicable |
| dq_close | closure and claims | Record cessation, applicable affirmative acceptance, statutory and instrument-specific periods, and actual disposition. Establish a no-claim closure from reconciled evidence. Treat an open file or missing material tail as incomplete. | governing bond and law, acceptance and status records, dated claim register and disposition |
| dq_inventory | operating resources | Provide time, place, technology, amount, unit, sourcing, allocation driver, site or supplier scope and uncertainty. Document actual absence separately from unknown or omitted activity. A historical bond form establishes no operating quantity, range, premium or measured activity. | actual meters, contracts, time records, bills, task logs and material or waste evidence |
| dq_privacy | underwriting and claims evidence | Use protected case and claimant keys in auditable authorized records. Release aggregated study data at a suitable level without exposing restricted financial or claim data. | approved access and provenance records |

## 9. Validation Rules

| rule_id | Rule | source_ids |
| --- | --- | --- |
| `validate_instrument` | Verify one original effective labor and material payment bond from the named surety on a public construction contract with the recorded principal and public obligee. Match the signed and delivered instrument and authorized changes. An award, blank form or separately issued performance bond fails the identity check. | ww-payment-bond-2024; ww-performance-bond-2024; ww-award-minutes-2024; ww-execution-minutes-2024 |
| `validate_close` | Reconcile work cessation, relevant affirmative acceptance, governing notice and suit periods, any claims and their actual disposition, and the documented discharge. Require evidence of a claim-free closure or documented disposition of all in-scope claims before accepting a complete result. Keep a reported or paid claim from another contract outside the calculation. | ww-payment-bond-2024; wa-contractors-bond-2024; goldner-payment-claim-2023 |
| `validate_count` | Reconcile D, the attempted route roster, paired bonds, amendments, work through cutoff and any later correction. Match resource totals to the same cohort. A nonpositive D, missing material closure or unresolved material numerator prevents a complete result. | ww-payment-bond-2024; ww-performance-bond-2024; ghgp-product |
| `validate_inventory` | Check each material resource identity, quantity, unit, provenance, geographic and temporal setting, supplier boundary and actual physical allocation driver. Reject duplicate charges, unsupported zeros and money used as a surrogate for resources. | ghgp-product |
| `validate_comparison` | Compare only cohorts with compatible scope of protection, contract and penal-sum band, governing terms, claim mix, closure basis, optional tail and operator technology. Exclude broad credit or surety averages and construction impacts from this service comparison. | unsd-cpc3-surety; ww-payment-bond-2024; ghgp-product |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Attributional life cycle operating inventory for one issued US public construction labor and material payment undertaking through verified closure |
| downstream_use | Independently evidenced payment-bond service input for a compatible public construction contract and study boundary |
| allowed_use | Surety operation modelling with matched protection, contract and jurisdiction, size band, claims mix and cutoff |
| excluded_use | Legal entitlement or claim valuation, capital deployment, financed or insured emissions, whole-credit or surety class averages, construction, bid, performance, trade credit or reinsurance |
| required_metadata | Surety, principal, public obligee, project and jurisdiction, coverage and valid instrument key, currency and penal-sum band, cohort, D, effective dates, actual claim and closure status, geographies and supplier boundaries |
| required_quality_disclosure | Active and pending files at cutoff, claim pathway and workload coverage, physical allocation drivers and sensitivity, missing exchange identities or amounts and background dataset compatibility |
| update_trigger | Changes to obligation, instrument identity, work or legal milestones, claim disposition, available evidence, organization locations or suppliers and allocation drivers |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-surety | official_guidance | [UNSD CPC 3.0 Explanatory Notes, 30 June 2025, printed pp. 386–387, subclass 71336](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=386) | Broader classification scope and rationale for the narrow contractual payment undertaking |
| ww-payment-bond-2024 | standard | [Walla Walla County September 16, 2024 agenda backup, physical p. 134](https://cms7files.revize.com/wallawallacounty/document_center/commissioners/agendas/2024/Backup/Monday%2C%20September%2016%2C%202024%20Agenda%20Backup%20Information.pdf#page=134) | Signed payment undertaking 30129464 for contract TA-7708, parties, signature date, coverage, penal sum and separate cessation-based suit clause |
| ww-performance-bond-2024 | standard | [Walla Walla County September 16, 2024 agenda backup, physical p. 131](https://cms7files.revize.com/wallawallacounty/document_center/commissioners/agendas/2024/Backup/Monday%2C%20September%2016%2C%202024%20Agenda%20Backup%20Information.pdf#page=131) | Separate signed performance undertaking sharing the same number and penal sum, with distinct obligation and action terms |
| ww-award-minutes-2024 | dataset | [Walla Walla County Commissioners signed minutes, week of September 9, 2024, p. 5](https://cms7files.revize.com/wallawallacounty/document_center/commissioners/Minutes/2024%20Minutes/Week%20of%20September%209%2C%202024%20-%20Signed%20Minutes.pdf#page=5) | County's actual project award to Hamilton |
| ww-execution-minutes-2024 | dataset | [Walla Walla County Commissioners signed minutes, week of September 16, 2024, pp. 5–6](https://cms7files.revize.com/wallawallacounty/document_center/commissioners/Minutes/2024%20Minutes/Week%20of%20September%2016%2C%202024%20-%20Signed%20Minutes.pdf#page=5) | Unanimous motion approving execution of the named construction contract on September 16 and signatures authenticating the minutes |
| ww-project-status-2025 | dataset | [Walla Walla County Public Works report of July 23, 2025, July 28 meeting backup, physical p. 127](https://cms7files.revize.com/wallawallacounty/document_center/commissioners/agendas/2025/Backup/Monday%2C%20July%2028%2C%202025%20Agenda%20Backup%20Information.pdf#page=127) | County engineering report lists the named works under projects completed in 2025. Actual cessation, formal acceptance and surety discharge require distinct evidence. |
| wa-contractors-bond-2024 | standard | [Washington 2024 Revised Code archive, chapter 39.08, sections .010, .030(1)(a) and .065](https://lawfilesext.leg.wa.gov/Law/RCWArchive/2024/RCW%20%2039%20.%2008%20%20CHAPTER.htm) | Public payment undertaking scope, completion and affirmative acceptance as a statutory notice anchor, and distinct supplier notices where applicable |
| sba-surety-servicing | standard | [2024 Code of Federal Regulations, title 13, part 115, §§115.15(a), 115.16(b) and 115.17, Surety Bond Guarantee program](https://www.govinfo.gov/content/pkg/CFR-2024-title13-vol1/pdf/CFR-2024-title13-vol1-part115.pdf#page=8) | Example of underwriting credit, capacity and character, and distinction between payment loss and servicing work in that program |
| goldner-payment-claim-2023 | standard | [Herman Goldner Company Inc. v. NORESCO, LLC, et al., E.D. Pa. No. 22-5047, Doc. 12, pp. 2–3 and 8](https://www.govinfo.gov/content/pkg/USCOURTS-paed-2_22-cv-05047/pdf/USCOURTS-paed-2_22-cv-05047-0.pdf#page=2) | Example of an actual separate public construction payment-bond claim and associated procedural work. The decision addresses arbitration, with no determination of bond payment. |
| ghgp-product | standard | [GHG Protocol Product Life Cycle Accounting and Reporting Standard, chapters 6–9](https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf) | Functional reference, inventory boundary, collection, physical attribution and allocation |
