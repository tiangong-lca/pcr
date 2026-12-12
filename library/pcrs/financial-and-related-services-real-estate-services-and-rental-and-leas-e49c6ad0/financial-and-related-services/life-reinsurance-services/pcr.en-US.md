---
pcr_id: pcr.financial-and-related-services-real-estate-services-and-rental-and-leas-e49c6ad0.financial-and-related-services.life-reinsurance-services
language: en-US
sync_with: pcr.zh-CN.md
status: candidate
---

# Life reinsurance services

## 1. Scope and Applicability

This PCR covers the automatic, proportional yearly renewable term (YRT) indemnity service by Hannover Life Reassurance Company of America for Massachusetts Mutual Life Insurance Company. Restrict it to one roster of automatically attached US non-New York Strategic Edge Group Universal Life (GUL) base death-risk cessions without the variable rider, in one reconciled calendar reporting month. Each cession must carry the treaty's applicable positive share of net amount at risk (NAR). One cohort uses the same treaty/product, group or location, effective share/retention regime, currency and a declared comparable ceded NAR band. Direct policyholder cover remains with the cedant. [Sources: `hannover-massmutual-yrt`, `hannover-ny-cutoff-2010`, `hannover-amendment-2016`]

The executed treaty effective 1 April 2005 provides automatic attachment under Article I, NAR determination under Article III and Schedule C, monthly reporting under Article IV and Schedule E, and reinsurer settlement to the cedant under Articles XII and XXIII. The April and July 2008 amendments show why in-force and new-issue share schedules require effective-date evidence. A signed amendment effective 31 December 2016 identifies blocks already reinsured under the non-New York treaty, and MassMutual's 2016 Schedule S reports positive year-end ceded amounts for matching 1 April 2005 Hannover group YRT life rows. Use December 2016 as the historical reporting-month anchor. The statutory rows and partly redacted exhibits cannot identify the non-variable cessions or establish their within-month exposure, share, claims, payment or resource quantities. To produce a dataset for that month, the specific row-level cohort and its resources must be verified from the parties' authorized records. The same method can be applied to a different explicitly evidenced month under the treaty, with its operative terms. [Sources: `hannover-massmutual-yrt`, `hannover-amendment-2016`, `massmutual-statutory-2016`]

CPC 3.0 71410 includes reinsurance of life insurance and lists annuity reinsurance, which the same explanatory page also lists under 71420. The proposed scope covers only the eligible life mortality risk and excludes annuities, pensions, accident or health reinsurance, stand-alone living-benefit and other riders, account management and investment risk, facultative or non-proportional cover, separate retrocession, direct insurance, primary claims administration and stand-alone brokerage. [Sources: `unsd-cpc3-reinsurance`, `hannover-massmutual-yrt`]

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.financial-and-related-services-real-estate-services-and-rental-and-leas-e49c6ad0.financial-and-related-services.life-reinsurance-services |
| classification_refs | CPC 3.0 71410 (narrower candidate) |
| covered_products | US non-New York Strategic Edge GUL base mortality risk without the variable rider, ceded by Massachusetts Mutual Life Insurance Company and assumed by Hannover Life Reassurance Company of America on one automatic proportional YRT treaty |
| excluded_products | Direct insurance and primary claims administration, variable and other riders, account investment, pensions and annuities, accident and health cover, facultative and non-proportional cover, separate retrocession and intermediation |
| representative_product | One in-force mortality cession-month equivalent within one documented treaty cohort and calendar reporting month |
| production_route | Reinsurer treaty and attachment controls, in-force cession reconciliation, and the reinsurer's own death claim review and indemnity settlement work |
| market_state | Existing bilateral indemnity reinsurance on accepted, legally attached and reconciled cessions |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Assume and maintain the applicable Hannover share of base mortality risk on an eligible GUL cession for the named cedant |
| How much | One full reporting-month equivalent of one accepted in-force mortality cession in the declared cohort |
| How well | Executed terms and both parties' matched records establish eligible product, automatic attachment, effective cover and positive ceded NAR |
| How long or cycle | One calendar reporting month under the documented treaty ledger time convention, with fractional credit for verified partial coverage |
| reference_flow_link | `mortality_cession_month` |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | In-force proportional life mortality cession-month equivalent |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | item |
| Required qualifiers | legal cedant and reinsurer; treaty and amendment versions; one group or location and cession cohort key; non-New York GUL base cover without variable rider; eligible issue and underwriting mix; positive ceded NAR by declared band and currency; retention and reinsurer share schedule; exact reporting month with its time convention and timing precision; activity and evidence cutoffs; positive reconciled exposure; new cession or continuing coverage or runoff status and claims workload; recorded operation and supplier geography |

The formal export unit of the verified unit group is `Item(s)`. One item describes service exposure for a specified risk stratum and period. A bordereau line, opening or closing balance, paid claim, premium instalment, policy document or dollar of NAR cannot substitute for its measurement.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| `cession_exposure` | reference product | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` | item | Sum the verified in-force fractions of the reporting month for unique cessions using cp_exposure and exposure_total. An eligible cession in force for the entire month contributes one item. Keep share and NAR as risk qualifiers. |
| `physical_units` | foreground inputs and wastes | Recorded physical property or billed service quantity | Documented unit | Preserve actual exchange units and conversion support, including grid kWh, fuel energy basis, water volume, mass records and actual hosting usage. Keep invoice amounts and environmental disclosures separate from quantities. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | A qualifying direct certificate is eligible for automatic cession under the signed treaty and its applicable amendment, and reaches the reinsurer's contract and cession control. |
| starting_condition_role | foreground_start |
| product_classification_scope | Reinsurer's own proportional YRT mortality service for the named treaty and eligible cession cohort |
| recursive_input_rule | Treat the ceded risk, direct policy and any retrocession contract as contractual context. Trace a bought support service once to its function and supplier boundary. |
| upstream_dataset_requirement | Actual office utility supply, IT equipment and hosting, paper and waste treatment, and other material upstream support evidenced for this reinsurer's service. |
| disclosure | State contract boundaries, operational sites and period, risks and activity links, material screened exchanges, allocation drivers, upstream coverage, correction version and data gaps. |

| rule_id | Rule | source_ids |
| --- | --- | --- |
| `boundary_attach` | Include Hannover's treaty configuration, underwriting guideline and limit controls, evidence of automatic attachment, and cession exception work attributable to the cohort. Separate cedant underwriting and issuance, the lead reinsurer's own work, pooling partners and any independent brokerage. | hannover-massmutual-yrt |
| `boundary_administer` | Include Hannover's actual receipt and reconciliation of the cedant's monthly reports, checking cessions, premiums and applicable risk limits, change and correction processing, and agreed recapture or runoff maintenance. Use the amendment's effective date, cohort and new-versus-in-force applicability. Separate the cedant's self-administered reporting work. | hannover-massmutual-yrt; hannover-ny-cutoff-2010; hannover-amendment-2016 |
| `boundary_claims` | Include the reinsurer's own evidence review, consultation, contest or dispute activity, authorization and settlement administration with the cedant, when observed. Include unsuccessfully resolved, pending, reopened and earlier-period cases worked this month. Exclude the cedant's policyholder claims and underlying medical work. Distinguish the mortality exposure end from administrative closure and remittance. | hannover-massmutual-yrt |
| `boundary_transfers` | Keep premiums, reserves, allowances, indemnities, court awards, recapture balances and other financial amounts as ledger descriptors. Keep their attributable processing work in scope. Exclude investment and financed impacts, the policyholder's underlying activities, and physical consequences of loss events. | hannover-massmutual-yrt; massmutual-statutory-2016 |
| `boundary_resources` | Screen actual servicing workplaces and remote work, computing and owned equipment, network and storage, paper and post, travel, cleaning, cooling and heating, water and waste. Add each material exchange individually on verified site, usage or supplier records, with upstream supply and attributable treatment or equipment life cycle. Avoid double counting services with included electricity or hardware and disclose unsupported or excluded material pathways. | hannover-operations-2016; ghgp-product |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| attach | Apply treaty and attachment controls | required | Include observed Hannover eligibility, limit and revision workload serving the cohort, including exceptions | foreground_production | per reference flow |
| administer | Reconcile and maintain accepted cessions | required | Use the effective cession histories and the matched monthly report | foreground_production | per reference flow |
| claims | Review and process reinsurer indemnity cases | conditional | Work was performed for an attributable case during the period | foreground_production | per reference flow |
| support | Supply attributable operating resources | required | Actual resources for treaty, cession and claims functions | foreground_production | per reference flow |

### Process: Apply treaty and attachment controls (`attach`)

Use cp_attach to track the reinsurer's guideline and cession eligibility controls, including unsuccessful exceptions. Attribute shared resources under support. Eligibility decisions and ceded risks are records for the service, separate from the physical inventory.

### Process: Reconcile and maintain accepted cessions (`administer`)

#### Outputs

##### Product flows

###### Delivered proportional mortality cover (`mortality_cession_month`)

Match eligible cessions in the cedant's report to Hannover's status and risk records. Count validated in-force time whether or not a premium or claim moved in the month.

- Selected flow: In-force proportional life mortality cession-month equivalent
- Flow property / unit: Number of items / item
- Amount rule: 1 item
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_exposure`
- Sources: `hannover-massmutual-yrt`; `hannover-amendment-2016`

### Process: Review and process reinsurer indemnity cases (`claims`)

Use cp_claims for in-period casework, including earlier loss events with current handling. Attribute resources under support and add separately purchased material services only with documented delivery. Record remittances in the financial ledger.

### Process: Supply attributable operating resources (`support`)

#### Inputs

##### Product flows

###### Purchased workplace electricity (`office_electricity`)

Include actual imported grid electricity for attributable facilities and reinsurer-owned computing. Identify meter boundary, site, geography and supply basis. Keep electricity embedded in supplier services with those services.

- Selected flow: Grid electricity delivered to reinsurer facilities
- Flow property / unit: Energy / kWh
- Amount rule: Attributed metered grid electricity per reference flow.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_electricity`
- Sources: `hannover-operations-2016`

###### Purchased natural gas for site heating (`office_gas`)

Include when the actual delivery site consumes purchased natural gas. Record fuel on its supplier energy basis, with attributable combustion exchanges separately where the reinsurer controls combustion.

- Selected flow: Natural gas delivered to reinsurer facilities
- Flow property / unit: Energy / kWh
- Amount rule: Attributed measured fuel energy per reference flow.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_gas`
- Sources: `hannover-operations-2016`; `ghgp-product`

###### Tap water supplied to the workplace (`office_water`)

Include attributable purchased tap water where records support it. Record wastewater separately when evidenced, preserving the treatment boundary.

- Selected flow: Tap water delivered to reinsurer facilities
- Flow property / unit: Volume / m3
- Amount rule: Attributed supplier-recorded or metered water per reference flow.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_water`
- Sources: `hannover-operations-2016`

###### Office copying paper (`copy_paper`)

Include actual paper withdrawn for covered work. Use mass records or a traceable sheet-count conversion using its dimensions and measured or specified grammage.

- Selected flow: Office copying paper
- Flow property / unit: Mass / kg
- Amount rule: Attributed recorded paper use per reference flow.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_paper`
- Sources: `hannover-operations-2016`

###### Procured virtual-machine processing (`hosted_compute`)

Include actual supplier-delivered virtual-machine processing when separately metered and material. Use the contracted vCPU-hour definition and resource coverage. Account separately for procured storage or networking when the computing dataset omits it.

- Selected flow: Supplier-hosted virtual-machine processing service
- Flow property / unit: Allocated processing capacity time / vCPU-hour
- Amount rule: Attributed recorded provider processing usage per reference flow.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_hosting`
- Sources: `ghgp-product`

#### Outputs

##### Waste flows

###### Office paper sent to an external waste handler (`waste_paper`)

Report actual office paper transfer and identify treatment from records. Deduplicate internal collection and contractor handoff records.

- Selected flow: Discarded office paper
- Flow property / unit: Mass / kg
- Amount rule: Attributed waste paper mass delivered per reference flow.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_waste_paper`
- Sources: `hannover-operations-2016`; `ghgp-product`

###### Retired laptops sent to an external waste handler (`retired_laptop`)

Where used laptops become waste, link the asset and treatment records and attribute the documented mass by service use over the asset's observed life. Record reuse separately and retain the distinction between production burden, depreciation and actual waste routing.

- Selected flow: Discarded laptop computers
- Flow property / unit: Mass / kg
- Amount rule: Attributed recorded discarded laptop mass per reference flow.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_laptop`
- Sources: `ghgp-product`

## 7. Allocation and Co-product Handling

| rule_id | Rule | source_ids |
| --- | --- | --- |
| `allocate_direct` | Subdivide by legal operator, function, site, meter or supplier contract. Assign traceable work and exchanges directly. Attribute reinsurer-side work only and reconcile interfaces with the cedant, lead reinsurer, pool participants and subcontractors. | hannover-massmutual-yrt; ghgp-product |
| `allocate_shared` | Reconcile each physical or procured service pool to the corresponding measured period. Allocate shared support using a causal activity ratio with in-scope work over total comparable work in that pool, such as observed task time, location occupancy or measured processing use. Use measured equipment service shares over its documented life for attributable capital goods and treatment. Record driver coverage, residual or disputed shares and sensitivity where material. A contractual quota share, premium, indemnity or revenue is a financial or risk descriptor and cannot be used as a default resource driver. | ghgp-product |
| `allocate_cases` | Preserve actual-period effort for cases related to the declared cohort, including changes, conditional claims work and runoff. Attribute exclusively to the responsible process or use an evidenced split. Count the related resource pool once. Separate run-off-only activity with no positive D for this stratum and month and retain it as workload for a separately scoped model or disclose its exclusion, without division or reassignment to an unrelated cohort. | hannover-massmutual-yrt; ghgp-product |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_exposure | administer | mortality_cession_month | executed treaty, matched cession records and monthly detail plus status summary | pseudonymous certificate and cession key; issuer, plan, rider flag and group or location; eligibility; age and issue stratum; treaty versions; dates and timing precision; retained and ceded NAR, currency, share and applicable limits; effective movements and corrections; opening and closing state | Match both parties' cession and accepted risk histories to the detail, status summary and signed terms. Reconcile opening plus additions, reinstatements and increases less terminations, decreases and recaptures with closing amounts and statuses. Record discrepancies and their resolution. | item | transaction and monthly close | exact declared month with opening state and recorded reconciliation cutoff | named cedant and reinsurer for one non-New York cohort | per reference flow | dated executed terms and reconciled versioned ledgers |
| cp_attach | attach | treaty eligibility and change workload | underwriting controls and decision logs | cohort key; acceptance basis; limits; versions; event and work dates; exception status and work minutes; organization | Link Hannover's treaty setup, revisions and exception work to the cohort and retained or declined records. Record effort by activity date. Keep cession exposure only for qualifying attached risks under cp_exposure. | recorded task minutes | dated task and monthly reconciliation | reporting month | responsible reinsurer functions | per reference flow | work logs and links to executed controls |
| cp_admin | administer | cession processing workload | bordereau receipt, reconciliation and ledger operation logs | month; cohort key; linked status, billing and correction events; timestamps; function, processing usage and work minutes | Link Hannover work to the cohort, distinguish effective from posted date, and reconcile received files, exceptions and closing work. | recorded task minutes | dated event and monthly reconciliation | reporting month | reinsurer processing functions | per reference flow | transaction, work and meeting records |
| cp_claims | claims | indemnity casework | indemnity claim and dispute ledger | pseudonymous case and cession keys; loss date and timing evidence; reported and decision dates; work date; minutes; opened, denied, settled, reopened and pending status; payment once verified | Match eligible cases with both parties' records and keep exposure-cutoff evidence and later activity separate. Include work on prior-period events. Reconcile opening pending plus new and reopened cases with closures and closing pending. | recorded task minutes | dated casework and monthly reconciliation | reporting month with affected earlier exposure stated | reinsurer casework and contracted support | per reference flow | reconciled authorized case and work logs |
| cp_electricity | support | office_electricity | site meter and utility or landlord statement | site, meter and interval; imported kWh; included loads and generation; activity driver | Match intervals to actual operation, separate owned computing and embedded supplier electricity at the meter boundaries, and attribute recorded use. | kWh | meter or billing interval | observed month | actual work and computing sites | per reference flow | meter, supplier and allocation record |
| cp_gas | support | office_gas | gas meter and supplier bill | site and interval; fuel quantity; supplier energy basis and conversion; heating driver; combustion boundary | Use actual supplier energy or traceable conversion. Match use to the month and attributable occupied area or measured service. | kWh | meter or billing interval | observed month | actual sites with gas delivery | per reference flow | supplier record, conversion and allocation evidence |
| cp_water | support | office_water | water meter or landlord statement | supply site; interval, volume and unit; served uses; allocation driver | Audit supplied water volume and apportion site consumption using actual use or a traceable shared driver. | m3 | meter or billing interval | observed month | actual sites with tap-water supply | per reference flow | supplier or meter record and allocation ledger |
| cp_paper | support | copy_paper | stock issue records | site and issue dates; mass or sheets, dimensions and grammage; service allocation | Match withdrawals to use or documented consumption. Trace any physical conversion and distinguish withdrawals from procurement stock. | kg | issue or stock reconciliation | observed month | sites with documented use | per reference flow | stock and conversion records |
| cp_hosting | support | hosted_compute | hosting service contract and billed usage logs | provider, region, usage interval; vCPU-hours; functions and metering basis; included facility or ancillary services | Attribute metered usage to treaty tasks. Obtain the provider's covered boundary and avoid recounting included hardware or electricity. | vCPU-hour | usage or invoice interval | observed month | actual supplier regions | per reference flow | contract, reconciled workload records and allocation |
| cp_waste_paper | support | waste_paper | collection and handler receipts | site, date, paper mass, downstream destination and allocation driver | Reconcile waste paper handoffs with treatment and attribute them to work that generated the waste. | kg | recorded handoff | observed month and documented lag | supported collection sites | per reference flow | segregated waste mass and handler record |
| cp_laptop | support | retired_laptop | asset history and waste handoff | hashed asset ID; service life and share; mass; actual reuse or treatment date and route | Reconcile retirement and waste records. Use traced work shares over observed service life, align the cohort's period burden and prevent recounting supplier-included equipment. | kg | asset and handoff reconciliation | documented service life and month allocation | supported computing assets | per reference flow | linked asset and treatment records |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `exposure_total` | mortality_cession_month | For each unique eligible cession, take the non-overlapping effective intervals, including their starts and excluding their ends, with verified positive ceded NAR and in-force base mortality cover in the declared cohort. Clip intervals to the reporting month and divide their elapsed time by the full month's elapsed time under the same documented clock. D is the sum of those fractions across the matched roster. Split only at evidenced changes in cover, share, NAR band or cohort. Apply the relevant amendment and effective cession instruction. For the specified GUL example, Schedule C uses the death benefit less the policy account value to establish NAR unless the parties documented another permitted method. Use the treaty's actual share, retention, limits and status to verify the ceded amount. Stop exposure at the earlier of evidenced death of the insured life and effective cession termination, expiry, lapse or recapture, applying residual cover only as evidenced. Renewals and reinstatements contribute only verified intervals. A dated amendment can change exposure retrospectively. Leave unresolved fractions unassigned and withhold a complete estimate if unresolved timing or eligibility affects D. | cp_exposure; cp_claims | D in-force mortality cession-month equivalents | hannover-massmutual-yrt; hannover-ny-cutoff-2010; hannover-amendment-2016 |
| `period_normalization` | foreground inventory | For each observed exchange, add the directly assigned physical or service quantity and each shared pool quantity times its verified eligible share, then divide the attributable total by positive, reconciled D for the same cohort and reporting month. Keep the source physical or service unit in the numerator. Track prior-coverage casework and runoff separately, tied to actual work dates and the declared cohort. Report unresolved, zero-exposure and unmatched workload without inventing a denominator. | cp_exposure; cp_attach; cp_admin; cp_claims; cp_electricity; cp_gas; cp_water; cp_paper; cp_hosting; cp_waste_paper; cp_laptop | each exchange amount per reference flow | hannover-massmutual-yrt; ghgp-product |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_ledger | cohort and D | Retain evidence cutoff, correction source, original version, effective date and posting date. Rerun affected cohorts and periods when later evidence alters effective exposure. Date-only evidence may be used with an evidenced day-boundary convention; preserve unverified intraday fractions where it cannot determine them. | authorized pseudonymized joined ledger, signed amendments and dated reconciliation |
| dq_work | activities and operating pools | Reconcile work queue coverage across all case outcomes. Record active, runoff and excluded work, and disclose mismatch or lag between exposure, case and resource records. Test seasonality and claim/runoff variability using additional separately reconciled months before any extrapolation. Record genuine absence only with complete evidence. | dated work logs, reconciliation and actual multi-period observations |
| dq_resources | physical and service inventory | Retain facility and supplier units, dates, scope and allocation evidence. Keep missing exchanges unresolved rather than assigning zeros. The public sustainability report illustrates records for German head office only. Do not import its factors, totals or geographic shares into US service production. | measured facility quantities, supplier and waste documents and allocation ledger |
| dq_privacy | foreground evidence | Keep identifying, medical and payment records protected. Export aggregate descriptors, dates or timing conventions as appropriate, and traceable coverage and quality summaries. | authorized aggregation and access controls |

## 9. Validation Rules

| rule_id | Rule | source_ids |
| --- | --- | --- |
| `validate_scope` | Match legal entities, treaty, automatic proportional route, non-New York location and non-variable GUL base mortality cessions. Require effective positive share, applicable terms and reconciled qualifying exposure. Exclude riders, direct insurance, annuity, health, and separate retrocession from the reference product. | unsd-cpc3-reinsurance; hannover-massmutual-yrt; hannover-ny-cutoff-2010; hannover-amendment-2016 |
| `validate_denominator` | Check positive D from unique non-overlapping in-force intervals, reconciliation of opening, effective movements and closing state, and matched time convention and corrections. Do not treat a current balance, transaction, year-end statutory amount, disbursement or late administrative closure as equivalent exposure. Check termination of New York new attachment separately from pre-existing covered liabilities, and exclude both New York groups from this selected cohort. | hannover-massmutual-yrt; hannover-ny-cutoff-2010; hannover-amendment-2016; massmutual-statutory-2016 |
| `validate_workload` | Reconcile actual dated work, claims and backlog by cohort with the activity boundary and identify runoff without positive exposure. Verify actual reconciled zero separately from missing amounts. Do not recast primary claim handling or financial transfers as reinsurer inventory. | hannover-massmutual-yrt |
| `validate_resources` | Verify source quantities, geography and precision, pool totals and supplier scope. Reject corporate totals, generic cost proxies, duplicates and unsupported default amounts. Report missing material data and unverified exchanges before claiming completeness. | hannover-operations-2016; ghgp-product |
| `validate_use` | Limit comparisons to verified functional equivalence of risk, geography, time basis, operational and supplier scope and period workload. Require actual verified reference and inventory exchange links for a named linked export. | unsd-cpc3-reinsurance; ghgp-product |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Observed-period attributional operating inventory per in-force proportional mortality cession-month equivalent |
| downstream_use | Reinsurer mortality-service operating inventory for the named cohort and period |
| allowed_use | Modelling the documented service with matched functional qualifiers, workload mix, period and supplier coverage |
| excluded_use | All-life-reinsurance averages, renewal premium or capital measures, expected claims or impacts of losses, lifetime extrapolation, financed emissions and substitution for cedant operations |
| required_metadata | Legal entities, treaty and amendments, product and cohort keys, scope and geographic exclusions, share and NAR band with currency, exposure cutoffs and D, reconciliation cutoff and version, actual work and runoff, sites and supplier boundaries |
| required_quality_disclosure | Source coverage, review of missing or estimated quantities, unresolved timings and exchange identities, corrections, observed seasonal variation, claims lag and allocation sensitivity |
| update_trigger | Change to operative coverage, cohort or cession share; retroactive status correction; new reporting period; changed processes, supplier boundaries or validated exchange identity |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-reinsurance | official_guidance | [UNSD CPC 3.0 Explanatory Notes, 30 June 2025, p. 387, subclasses 71410 and 71420](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=387) | Life reinsurance scope and source overlap on annuities |
| hannover-massmutual-yrt | standard | [Executed Automatic YRT Agreement effective 1 April 2005, SEC exhibit 26(g)i, Articles I, III–IV, IX–XII, XXIII, Schedules A–C and E, and April and July 2008 amendments with Exhibits I](https://www.sec.gov/Archives/edgar/data/836249/000119312509090324/dex99gi.htm) | Contract roles and attachment, group life conditions, NAR, monthly reporting, dated share changes, runoff and indemnity handling |
| hannover-ny-cutoff-2010 | standard | [Executed Hannover YRT amendment, SEC exhibit 26(g)i2, effective 1 April 2010, opening terms](https://www.sec.gov/Archives/edgar/data/836249/000119312511110950/dex9926gi2.htm) | New York new-issue cutoff and continuation of in-force New York risks |
| hannover-amendment-2016 | standard | [Executed Hannover YRT amendment effective 31 December 2016, SEC exhibit 26(g)i(a), opening terms and signatures](https://www.sec.gov/Archives/edgar/data/836249/000110465920052065/tm1924931-1_ex99gia.htm) | Non-New York GUL treaty identity and already reinsured blocks with selective retention changes. Blocks and numeric terms are redacted. |
| massmutual-statutory-2016 | dataset | [Massachusetts Mutual Life Insurance Company 2016 annual statutory statement, Schedule S Part 3 Section 1, p. 43.1, Hannover HAM2 through HAM9, 1 April 2005 YRT/G rows](https://www.massmutual.com/global/media/shared/doc/financial-documents/statutory-quarterly-and-annual-statements/massachusetts-mutual-life-insurance-company/2016q4_mm_quarterly.pdf#page=142) | Reported positive ceded in-force amounts with matching counterparty, effective date and group YRT life route. Annual context only and no cession-month denominator. |
| hannover-operations-2016 | handbook | [Hannover Re Annual Report 2016, p. 72, Resources consumed at Hannover head office](https://assets.hannover-re.com/asset/533267266226/document_8hm15ql8ch6810itbulp56d43q/2016_GBKonzern_e.pdf?content-disposition=inline#page=76) | Example of resource record types for electricity, heating, water, paper and waste. German head office data supply no US cohort amount. |
| ghgp-product | standard | [GHG Protocol Product Life Cycle Accounting and Reporting Standard, Chapters 7–9](https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf) | Boundary, data collection, attribution and allocation principles |
