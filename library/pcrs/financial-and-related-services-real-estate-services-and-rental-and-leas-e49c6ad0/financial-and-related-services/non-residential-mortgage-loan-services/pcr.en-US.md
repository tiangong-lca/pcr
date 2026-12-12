---
pcr_id: pcr.financial-and-related-services-real-estate-services-and-rental-and-leas-e49c6ad0.financial-and-related-services.non-residential-mortgage-loan-services
language: en-US
status: candidate
sync_with: pcr.zh-CN.md
---

# Lender origination of industrial cold-storage acquisition mortgages

## 1. Scope and Applicability

Apply to one direct lender's origination of a first mortgage loan that finances the acquisition of existing non-residential industrial cold-storage buildings and is secured by an enforceable mortgage on the property being acquired. The output requires an effective close and a reconciled, completed initial disbursement for the acquisition. This is narrower than CPC 3.0 71132, which covers acquisition loans secured by the acquired non-residential land or buildings and excludes real-estate appraisal services (72240). Lending by the party that grants and funds the loan is the reference service. Sources `unsd-cpc3-71132-2025` and `rmrm-londonderry-close-2021`.

On April 6, 2021, RMR Mortgage Trust originated and funded a first mortgage whole loan for acquisition of two cold-storage industrial buildings in Londonderry, New Hampshire. RMR's April closing announcement reports that approximately USD 34.2 million was funded at closing. Its SEC-filed July prospectus splits USD 39.24 million of committed principal into USD 34.20 million of initial funding and a separate USD 5.04 million future funding allowance. Its June 30 Form 10-Q identifies the same industrial loan, records the April 6 origination date, and reports a USD 34.251 million June 30 principal balance. One loan covered two buildings. The announcement identifies Tremont Realty Capital as the lender's manager and Cushman & Wakefield as adviser to borrower-side sponsor KPR. These are distinct roles. Sources `rmrm-londonderry-close-2021`, `sec-rmrm-prospectus-2021` and `sec-rmrm-q2-2021`.

The public records support the lender, purpose, collateral type, origination and initial funding of the historical case. Foreground use requires the actual mortgage evidence, redacted acquisition settlement and lender funding reconciliation, dates and responsibility for origination work, and the relevant physical inventory. The June balance, commitment and future allowance identify financial states at different points. They supply no physical exchanges or defaults for another study.

Exclude residential mortgages, refinancing, construction-only financing, general business credit and equity-backed or unsecured loans, even if connected to the same borrower or site. Exclude stand-alone brokerage, finance advice, appraisal and settlement support as reference outputs. Where appraisal, legal support or another service was actually procured to originate the studied loan, include its attributable resource inventory once as an input. Exclude the acquired property's construction, operation, refrigeration and tenants' activities, later loan servicing and advances, loan sales or securitization, funding-source operations and the use of proceeds after origination. Source `unsd-cpc3-71132-2025`.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.financial-and-related-services-real-estate-services-and-rental-and-leas-e49c6ad0.financial-and-related-services.non-residential-mortgage-loan-services |
| classification_refs | CPC 3.0 71132 Non-residential mortgage loan services (narrower) |
| covered_products | One direct lender's completed origination and initial funding of a first mortgage for acquisition of existing industrial cold-storage real property pledged as security |
| excluded_products | Residential loans, refinancing, construction-only and general business credit, equity-backed or unsecured credit, stand-alone brokerage, finance advice, appraisal and settlement, later servicing and advances, loan sales, securities and operations of the property |
| representative_product | One documented initially funded first mortgage origination covering two existing industrial cold-storage buildings acquired in a single loan transaction |
| production_route | Loan-specific intake → underwriting and collateral review → documentation and onboarding → effective mortgage close and reconciled initial disbursement |
| market_state | Completed and initially funded acquisition mortgage origination |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Provide the acquiring borrower one direct lender origination service for a first mortgage on the existing industrial cold-storage property being acquired |
| How much | One completed and initially funded qualifying mortgage origination, including all buildings pledged under the same loan |
| How well | Evidence ties acquisition purpose, enforceable first mortgage, lender and borrower roles, effective closing and initial disbursement to the same loan |
| How long or cycle | From documented loan-specific intake through effective closing, reconciled initial funding and documented closing handoff. Use the later applicable completion milestone as the cutoff. |
| reference_flow_link | `funded_origination` |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Initially funded industrial cold-storage acquisition mortgage origination service |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | Item(s) |
| Required qualifiers | redacted case key; accountable lending entity and funding role; acquiring borrower role; documented acquisition purpose; industrial cold-storage collateral type and extent; enforceable first mortgage status; dates for intake and effective close; initial disbursement evidence and date; closing handoff and cutoff; in-scope sites and suppliers; later advances and servicing exclusions; material coverage gaps |

Retain role and evidence references that reconcile the same case. Keep account numbers, borrower personal identifiers, and unredacted loan documents out of the dataset. Count the whole qualifying origination once regardless of the number of documents, title parcels, pledged buildings, or transfers making up the initial advance.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| `funded_origination_count` | funded_origination | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` | Item(s) | Record one output after cp_completion verifies acquisition, mortgage, effective close and initial funding together. Treat documented components of one initial advance as one disbursement milestone. A commitment, an undisbursed close, a later advance or a separate report adds no output. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | The direct lender opens a documented acquisition-credit case for identified existing industrial cold-storage property and a borrower acting as acquirer |
| starting_condition_role | foreground_start |
| product_classification_scope | Direct acquisition-mortgage origination through effective close, reconciled initial disbursement and closing handoff |
| recursive_input_rule | Include attributable purchased support once using a compatible provider inventory or the evidenced constituent activities. Use constituent activities only for coverage that the provider inventory leaves open. |
| upstream_dataset_requirement | Match actual lender and contracted support electricity, equipment manufacture, hosted resources, travel, materials and treatment to the serving geography, technology and time, with unverified links declared. |
| disclosure | Identify which entity performs or funds the service, mortgage and acquisition evidence, stage and supplier boundaries, input sites, time coverage, allocation drivers, exclusions and unresolved exchanges. |

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `boundary_origination` | lender service | Include case intake, file preparation, underwriting and collateral review, loan-specific documentation and onboarding, closing coordination, initial funding reconciliation and close-file handoff. Include documented rework on the same funded case. Keep unrelated business development and unsuccessful applications as separate activities without an eligible output. | unsd-cpc3-71132-2025, rmrm-londonderry-close-2021, ghg-protocol-product-2011 |
| `boundary_roles` | lender and other providers | Attribute actual work by the accountable lender and any manager acting on its behalf. Include lender-procured appraisal and legal support only as inputs with traceable use and compatible scope. Keep independent borrower mandates and property transactions or operations outside this service. Separate later loan administration, additional advances, securities issuance or placement, and activities of financing sources. | unsd-cpc3-71132-2025, rmrm-londonderry-close-2021, sec-rmrm-prospectus-2021 |
| `boundary_physical` | resource exchanges | Screen material site utilities, equipment manufacture and use, hosting, communications, attributable journeys, consumables, waste and any direct releases. Record each actual additional exchange with an identity, scope and physical amount or explicit data gap. Commitment, disbursement, principal, interest, fees and property value provide fiscal context only. | ghg-protocol-product-2011, sec-rmrm-prospectus-2021, sec-rmrm-q2-2021 |

## 6. Process Inventory Structure

Keep the measured service inventory with the sites that actually perform the lender work. The location of the pledged buildings identifies the service scope and need not be the location of any electricity use. Add separate atomic rows for other material activities found in the actual records. Disclose remaining quantity and identity gaps and substantiate any claimed absence. The public case supplies no resource amounts or default ranges.

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| origination | Originate and initially fund the qualifying acquisition mortgage | required | Actual loan-specific underwriting and processing through effective close, reconciled initial disbursement and documented closing handoff | foreground production | per reference flow |

### Process: Originate and initially fund the qualifying acquisition mortgage (`origination`)

#### Inputs

##### Product flows

###### Office electricity (`office_electricity`)

Record alternating-current electricity delivered to the office that performs the lender's work. Resolve meter period, site, voltage and supply region. Quantify the attributable share of shared power and reconcile it with device electricity and supplier coverage.

- Selected flow: Office alternating-current electricity
- Flow property / unit: Energy / kWh
- Amount rule: Attributable measured or reconciled electricity per reference flow.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_resources`
- Sources: ghg-protocol-product-2011

###### Laptop manufacture share (`laptop_share`)

Where lender work uses a laptop, attribute the production inventory of the actual configuration by a documented use share. Reconcile any operating electricity already present in the equipment inventory.

- Selected flow: Laptop computer
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: Attributable manufacturing share of actual equipment per reference flow.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_resources`
- Sources: ghg-protocol-product-2011

###### Purchased hosted file storage (`hosted_storage`)

Where the lender purchases hosted document storage for the loan, use attributable capacity-time through cutoff. Identify the service region and whether the provider inventory includes data-centre energy and equipment.

- Selected flow: Managed digital file storage service
- Flow property / unit: Storage capacity-time / GB*h
- Amount rule: Attributable hosted capacity-time per reference flow.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_resources`
- Sources: ghg-protocol-product-2011

###### Passenger-car site travel (`site_travel`)

Apply to documented lender-side passenger-car journeys attributable to the origination. Identify route distance, vehicle type and shared use. Other actual modes require separate exchanges. Deduplicate travel in commissioned supplier records.

- Selected flow: Passenger-car transport
- Flow property / unit: Vehicle distance / vehicle*km
- Amount rule: Attributable documented passenger-car vehicle-distance per reference flow.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_resources`
- Sources: ghg-protocol-product-2011

###### Purchased collateral appraisal (`collateral_appraisal`)

If the lender commissioned a real-property appraisal used for this origination, match the actual delivered assignment to a supplier inventory or its documented resource use. Report scope by assignment and avoid duplicating supplier travel and office resources.

- Selected flow: Commercial real property appraisal service
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: Attributable delivered appraisal assignments per reference flow.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_resources`
- Sources: unsd-cpc3-71132-2025, ghg-protocol-product-2011

###### Purchased lender closing legal support (`closing_legal`)

If the lender commissioned legal support for the studied close, match the actual engaged legal service to a supplier inventory or its documented resource use. Isolate any unrelated services in the same engagement.

- Selected flow: Mortgage closing legal support service
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: Attributable delivered legal support engagements per reference flow.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_resources`
- Sources: ghg-protocol-product-2011

#### Outputs

##### Product flows

###### Completed initially funded acquisition mortgage origination (`funded_origination`)

Record one eligible service upon evidence of qualifying acquisition, effective mortgage closing, initial disbursement and completed closing handoff.

- Selected flow: Initially funded industrial cold-storage acquisition mortgage origination service
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: 1 Item(s)
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_completion`
- Sources: unsd-cpc3-71132-2025, rmrm-londonderry-close-2021, sec-rmrm-prospectus-2021

## 7. Allocation and Co-product Handling

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `allocate_case` | shared lender and supplier resources | Assign direct case resources first, then subdivide shared work by site, activity and period. When a measured shared resource remains, use a documented causal driver such as attributable device active time against complete active time for that resource. Reconcile all shares to the source total including out-of-scope activity. Disclose residual gaps and test sensitivity where a material driver is uncertain. | ghg-protocol-product-2011 |
| `allocate_outputs` | count and related financial activity | Count a single origination across the properties and instruments of one qualifying loan. The credit amount, later advances, fees and collateral are no additional service outputs or physical allocation drivers. Later servicing and distinct mandates have separate inventories. | sec-rmrm-prospectus-2021, ghg-protocol-product-2011 |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_completion | origination | service eligibility and completion | redacted acquisition, mortgage, close and funding records | case key, roles, purpose, collateral, first mortgage status, effective close date, funding reconciliation and date, closing handoff | Reconcile the lender ledger or funding confirmation with the settlement record, mortgage evidence and close file by case key. Deduplicate eligible cases on the same whole loan. | Item(s) | once per case, updated at close | from documented intake to completion of closing handoff and funded close | accountable lender and parties responsible for closing records | per reference flow | Redacted mortgage reference, acquisition settlement, actual initial payment confirmation and case audit trail |
| cp_resources | origination | resource coverage and attribution | meters, task and equipment logs, supplier activity statements, travel and materials records | case key, stage, site, period, activity, unit, scope, shared total, attributable driver and denominator, supplier and missingness | Reconcile actual meter and activity records by period and provider. Capture supplier scope and source records beside each evidenced exchange. Attribute measured quantities in their original physical units and reconcile shared totals and overlaps by resource. | source unit of each individual exchange | each actual record interval or event | across included stages to cutoff | lender locations and suppliers responsible for the work | per reference flow | Meter and asset logs, record reconciliation, supplier coverage, driver and data gap records |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `reconcile_case_inventory` | all inventory rows | For each actually performed activity, keep the direct attribution and deduplicated share of each compatible resource pool for the completed reference flow. Preserve each numerator unit and the source period. Keep unmatched quantities and incomplete drivers open. | cp_completion, cp_resources | Case inventory per reference flow and explicit resource coverage | ghg-protocol-product-2011 |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_case | output and cutoff | Establish the same acquisition, collateral, close, completed initial funding and handoff with durable evidence. Keep later advances and settlements separate. | cp_completion and reconciled redacted case records |
| dq_resources | foreground and upstream resources | Declare resource sites, technologies, periods, units, provider coverage, exclusions and representativeness. Reconcile shared resources and disclosures for each material gap. | cp_resources, supplier scope, physical source records and overlap checks |

## 9. Validation Rules

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `validate_qualification` | loan and reference service | Reject a reference claim when acquisition purpose, security against the acquired property, the direct lender role, effective closing, initial disbursement or documented cutoff is missing or contradicted. Closing announcements and financial balances can corroborate the case. Require the matched underlying records for a foreground dataset. | unsd-cpc3-71132-2025, rmrm-londonderry-close-2021, sec-rmrm-prospectus-2021, sec-rmrm-q2-2021 |
| `validate_count` | reference output | Require one eligible output with the declared qualifiers. Reconcile all initial transfers and closing documents for that loan to a single case and verify the cutoff against the latest included closing milestone. | sec-rmrm-prospectus-2021 |
| `validate_resources` | inventory and disclosure | Check linked physical units, actual activity evidence and upstream boundaries. Check tenant, property, later servicing and funding-source exclusions. Detect shared-resource and supplier overlap. Report unresolved identity, quantity and coverage gaps as incomplete and retain evidence of confirmed absence. | ghg-protocol-product-2011 |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Attributional lender-service unit process for one qualified, documented and initially funded acquisition-mortgage origination |
| downstream_use | Assess the environmental inventory of delivering the scoped lender service within a declared study |
| allowed_use | Use with case-specific resource records and verified upstream links. Compare cases only after checking service scope, cutoff, sites, supplier coverage and data quality. |
| excluded_use | Property or tenant footprints, lender corporate or financed emissions, credit or investment guidance, financing or servicing over the life of the loan, or representation of all 71132 services |
| required_metadata | Redacted case reference, roles, acquisition purpose and collateral scope, closing and funding records, cutoff, sites, inputs, supplier and allocation coverage |
| required_quality_disclosure | Report actual evidence representativeness, missing identities and quantities, upstream coverage, allocation sensitivities and the separation of financial values from inventory. Disclose the available public evidence and the foreground records required for any case claim. |
| update_trigger | Changed collateral, financing purpose or service boundary, new activity or provider evidence, improved upstream match, or revised allocation drivers |

## 11. Data Sources

| Source id | Type | Reference | Used for |
| --- | --- | --- | --- |
| unsd-cpc3-71132-2025 | official_guidance | [UN Statistics Division, CPC Version 3.0 Explanatory Notes, 30 June 2025, p. 382, class 7113 and subclass 71132](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=382) | Acquisition purpose, mortgage against the acquired non-residential property, and separate appraisal subclass |
| rmrm-londonderry-close-2021 | literature | [RMR Mortgage Trust closing announcement, 7 April 2021, first two substantive paragraphs](https://www.businesswire.com/news/home/20210407005893/en/RMR-Mortgage-Trust-Closes-%2439.2-Million-First-Mortgage-Bridge-Loan-for-the-Acquisition-of-Two-Cold-Storage-Facilities-in-New-Hampshire) | First mortgage acquisition of two industrial cold-storage properties, actual initial funding at closing, lender, lender manager and separate sponsor adviser roles |
| sec-rmrm-prospectus-2021 | literature | [RMR Mortgage Trust SEC-filed July 2021 joint proxy statement/prospectus, RMRM Separate Material Transactions, Londonderry row, and p. 208, April 2021 cold-storage origination](https://www.sec.gov/Archives/edgar/data/1452477/000110465921095929/tm2118433-8_424b3.htm) | Loan-specific origination and distinction between committed principal, initial funding and future allowance |
| sec-rmrm-q2-2021 | literature | [RMR Mortgage Trust June 30, 2021 Form 10-Q, Part I Item 2, Loan Portfolio Details, p. 24, first mortgage loan table, Londonderry row](https://www.sec.gov/Archives/edgar/data/1452477/000145247721000040/rmrm-20210630.htm) | April 6 origination date and independently timed June 30 balance for the same funded loan in the lender's regulatory reporting |
| ghg-protocol-product-2011 | standard | [WRI and WBCSD, Product Life Cycle Accounting and Reporting Standard, 2011, chapters 7–9](https://ghgprotocol.org/product-standard) | Attributional boundary, activity data, data quality, process subdivision and causal allocation. Provides no acquisition-mortgage amounts or default ranges. |
