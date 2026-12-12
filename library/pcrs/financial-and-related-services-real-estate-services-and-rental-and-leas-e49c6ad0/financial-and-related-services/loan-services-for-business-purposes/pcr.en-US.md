---
pcr_id: pcr.financial-and-related-services-real-estate-services-and-rental-and-leas-e49c6ad0.financial-and-related-services.loan-services-for-business-purposes
language: en-US
status: candidate
sync_with: pcr.zh-CN.md
---

# Unsecured business acquisition term loan advance services

## 1. Scope and Applicability

Apply to delivery of one actually funded advance to a business borrower, under one identified unsecured term facility earmarked for financing a business acquisition. The credit providers act as lending principals. Where lending is syndicated, an administrative agent may coordinate the advance and make lender funds available to the borrower. The same entity may act in both capacities. This is narrower than CPC 3.0 subclass 71151, which also covers loans to other business-purpose borrowers and other credit services, including standby commitments, overdrafts, letters of credit and acceptances. Source `unsd-cpc3-71151-2025`.

The Toro Company signed a term loan credit agreement with Bank of America, N.A. as administrative agent and a lender, and other lenders with separate commitments. The agreement provides for simultaneous funding by the participating lenders under each of a three-year and a five-year facility. Toro reported that it completed the acquisition of The Charles Machine Works, Inc. on April 1, 2019 and borrowed the full available amount under both unsecured term facilities that day to finance part of the purchase price. The three-year facility provided USD 200 million and the five-year facility provided USD 300 million. Toro reported a further USD 200 million draw under a separate revolving credit agreement. These sums identify the facilities and draws. The executed agreement establishes roles and the delivery procedure, the April 1 Form 8-K reports completed borrowing and acquisition, and the subsequent Form 10-Q confirms receipt under both term facilities. The agreement allows credit to the borrower's account or wire transfer. The public filings leave the actual transfer channel and lender-level physical activity unverified. Sources `sec-toro-term-agreement-2019`, `sec-toro-acquisition-closing-2019` and `sec-toro-q3-term-funding-2019`.

Begin with case-specific lender assessment and preparation of the identified facility for the acquisition. End when the agent or bilateral lender can reconcile the original funding and verify that the proceeds of that facility were made available to the borrower. Include pre-cutoff corrections integral to delivery. The acquisition and its payment to the seller, the borrower and target's operations or infrastructure, and financing of their products are outside the service boundary. Exclude independent acquisition advice, securities issuance, revolving and other separate advances, secured facilities and collateral work, merchant settlement, subsequent clearing for other transactions, and later loan servicing, repayment and collections. Sources `sec-toro-term-agreement-2019`, `sec-toro-acquisition-closing-2019` and `sec-toro-q3-term-funding-2019`.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.financial-and-related-services-real-estate-services-and-rental-and-leas-e49c6ad0.financial-and-related-services.loan-services-for-business-purposes |
| classification_refs | CPC 3.0 71151 Loan services for business purposes (narrower) |
| covered_products | One completed lender-side advance under a single unsecured business acquisition term facility |
| excluded_products | Unfunded commitments, revolving or secured credit, other advances, trade and consumer finance, separate acquisition advisory and securities issuance, merchant settlement, acquisition and borrower activities, and post-funding servicing |
| representative_product | One funded three-year unsecured acquisition term facility advance to a business borrower, with principal lenders and an administrative agent |
| production_route | Facility-specific credit assessment and documentation → draw and closing-condition checks → funding and reconciliation to proceeds made available under the selected facility |
| market_state | Advance delivered and funding reconciled |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Deliver and reconcile an actually funded advance to a business borrower under one unsecured term facility for its identified business acquisition. |
| How much | One completed borrower-level advance under one facility. |
| How well | A facility-level record links the responsible lenders and authorized draw to evidence of closing conditions satisfied or formally waived and confirmed availability of the original proceeds for the same advance. |
| How long or cycle | From the earliest attributable case-specific lender work for the facility through reconciliation of original funding and confirmed availability to the borrower. |
| reference_flow_link | `funded_acquisition_term_advance` |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Funded unsecured business acquisition term loan advance service |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | Item(s) |
| Required qualifiers | study-local facility and advance key; business acquisition purpose; unsecured term route and tenor; role of each included lender and any agent or supplier; first and final in-scope milestones; actual funding and availability evidence; duplicate and reversal screening at cutoff; covered sites and activity period; shared-resource drivers and coverage gaps |

Confirm eligibility using redacted milestone attestations. The count property and unit group define the measurement basis. A native exchange UUID requires a separate match to this scoped service.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| `count_funded_advance` | funded_acquisition_term_advance | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` | Item(s) | Count one completed borrower-level output when cp_advance verifies original funding and availability under the selected facility. Consolidate lender contributions and duplicate or corrected transfer records for that advance. Classify pending, cancelled and fully reversed advances at cutoff as ineligible. Keep different facilities separate even when funded together at the same acquisition closing. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | A business borrower requests an identified unsecured acquisition term facility and case-specific lender work begins. |
| starting_condition_role | foreground_start |
| product_classification_scope | Principal-lender and attributable agent work through reconciled funding of one identified unsecured acquisition term advance |
| recursive_input_rule | Include an evidenced contracted delivery activity once using compatible supplier inventory or documented constituent resources. Add constituent resources for uncovered work only. |
| upstream_dataset_requirement | Match physical supplies, contracted services and equipment inventories to actual serving technology, site, period, supplier coverage and compatible units. Link applicable treatment for waste generated by the selected work, including treatment occurring after the funding cutoff. |
| disclosure | Declare the facility, borrower and delivery roles, acquisition purpose, start and reconciled funding cutoff, other advances excluded, participating sites and providers, and allocation and coverage gaps. |

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `boundary_funding` | initial origination work and delivery | Include case-specific lender assessment and facility preparation, review of the draw and closing evidence, funding instructions and lender operations needed to reconcile disbursement and establish availability to the borrower. Evidence of acquisition closing is an eligibility record. Stop when original funding and availability are reconciled and exclude later loan monitoring, interest billing, repayment, arrears, repricing and refinancing. | unsd-cpc3-71151-2025, sec-toro-term-agreement-2019, sec-toro-acquisition-closing-2019, sec-toro-q3-term-funding-2019 |
| `boundary_participants` | lenders, agents and other providers | Assign principal and administrative-agent activities by documented responsibility. Include each participating principal's eligible delivery work and the applicable agent or contracted work. An agent's coordination and each lender's contribution are components of the one borrower-level output. A lender- or agent-only inventory represents partial coverage of that output. Record the covered responsibilities and quantify or disclose gaps across the participating entities. Exclude standalone brokerage, acquisition advice and securities issuance, interbank operations serving other transactions, and the acquisition or operating activities of the borrower or acquired company. | sec-toro-term-agreement-2019, sec-toro-acquisition-closing-2019 |
| `boundary_resources` | material environmental exchanges | Include attributable utility use, equipment, digital infrastructure, materials, waste and releases for the selected work at lenders, agent and evidenced suppliers. Principal, funding transfers, commitments, interest, consideration and charges are financial records. Use them to verify the route, timing or provider roles where relevant and keep them outside physical inventory and allocation. | sec-toro-term-agreement-2019, sec-toro-q3-term-funding-2019, ghg-protocol-product-2011 |

## 6. Process Inventory Structure

The cards give conditional exchanges to check against actual records. Also screen documented fuel or heat, owned servers, network equipment, cooling water, communications and storage, distinct travel modes, supplies, separated waste and releases. Add each material exchange as a separate row in the corresponding process and direction. Separate site and supplier coverage. Keep a coverage gap open where records are missing and require evidence of absence before omitting an exchange. The public loan filings supply no physical quantities or ranges.

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| acquisition_advance_delivery | Originate, fund and reconcile one acquisition term advance | required | Facility-specific lender activity and confirmed availability of original proceeds under one eligible unsecured term facility | foreground production | per reference flow |

### Process: Originate, fund and reconcile one acquisition term advance (`acquisition_advance_delivery`)

#### Inputs

##### Product flows

###### Facility electricity (`facility_electricity`)

When this work uses electricity at participating facilities, reconcile actual meter coverage by site and interval. For shared electricity, link the driver to the load. For example, use power-weighted runtime for a shared device pool with differing loads when the necessary measurements are available. Separate any supplier electricity already covered in a supplier inventory.

- Selected flow: Facility alternating-current electricity
- Flow property / unit: Energy / kWh
- Amount rule: Attributable metered or reconciled electricity per reference flow.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_resources`
- Sources: ghg-protocol-product-2011

###### Laptop manufacture share (`laptop_share`)

Where staff use laptops for facility-specific assessment, document review or funding work, attribute the manufacture of the actual configurations by their evidenced share of productive use over service life. Account for operating electricity in the covering electricity or supplier inventory.

- Selected flow: Laptop computer
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: Attributable fraction of laptop manufacture per reference flow.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_resources`
- Sources: ghg-protocol-product-2011

###### Hosted virtual computing (`hosted_compute`)

When a provider delivers virtual compute for in-scope document verification or funding work, collect the actual usage by serving region and configuration. Match compatible capacity-time and document whether the service inventory covers power, equipment and cooling.

- Selected flow: Hosted virtual CPU computation service
- Flow property / unit: Virtual CPU time / vCPU*h
- Amount rule: Compatible attributable virtual CPU capacity-time per reference flow.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_resources`
- Sources: ghg-protocol-product-2011

###### Copy paper (`copy_paper`)

When participants actually use uncoated office copy paper for review or closing records, match those tasks to paper quantities. For collection by sheet count, use verified grammage and sheet size for the paper used.

- Selected flow: Uncoated office copy paper
- Flow property / unit: Mass / kg
- Amount rule: Attributable mass of copy paper consumed per reference flow.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_resources`
- Sources: sec-toro-term-agreement-2019, ghg-protocol-product-2011

#### Outputs

##### Product flows

###### Completed unsecured acquisition term advance (`funded_acquisition_term_advance`)

Count the service when funding is reconciled to proceeds made available under the same facility.

- Selected flow: Funded unsecured business acquisition term loan advance service
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: 1 Item(s)
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_advance`
- Sources: unsd-cpc3-71151-2025, sec-toro-term-agreement-2019, sec-toro-acquisition-closing-2019, sec-toro-q3-term-funding-2019

##### Waste flows

###### Discarded office copy paper (`discarded_copy_paper`)

Include the mass of separately identified uncoated copy paper discarded by participants during the in-scope work. Confirm the actual waste handling route and whether a supplier already reports its treatment.

- Selected flow: Discarded uncoated office copy paper
- Flow property / unit: Mass / kg
- Amount rule: Attributable mass of discarded copy paper per reference flow.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_resources`
- Sources: ghg-protocol-product-2011

## 7. Allocation and Co-product Handling

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `allocate_by_activity` | shared lender, agent and supplier resource pools | Assign directly measured resources first. Subdivide residual pools by participating entity, task, site, resource and period. Use full corresponding drivers such as compatible active equipment time or measured compute workloads. Include other facilities, revolver, alternative deals and unsuccessful work in the denominator of any pool that serves them. Verify reconciliation to each source total and show the effect of a plausible alternative evidenced driver when material. Keep any remaining material attribution gap explicit. | sec-toro-term-agreement-2019, ghg-protocol-product-2011 |
| `allocate_single_advance` | lender and agent inputs for a funded facility | Sum compatible, nonoverlapping resource shares for the facility. Count the advance once across the participating principals and agent. Allocate genuinely shared work between term facilities using evidenced activity. Exclude contractual commitment percentages, amounts advanced, interest, fees and acquisition value as physical resource proxies. | sec-toro-term-agreement-2019, sec-toro-acquisition-closing-2019, ghg-protocol-product-2011 |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_advance | acquisition_advance_delivery | output eligibility and funding proof | redacted facility and funding milestone attestations | study-local facility and advance key, purpose, security status and term, principal and agent roles, start milestone, draw and conditions status, funding and availability attestations, cutoff, duplicate and reversal status | Reconcile the signed facility, closing evidence and agent or bilateral lender confirmation of original funding made available. Review protected sources in place. Record only necessary redacted evidence and aggregate site or workload information. Keep account identifiers, transfer instructions, signed files, credit assessments and private bank records outside the dataset. | Item(s) | once per claimed advance, confirmed at cutoff | first attributable facility work through funding and availability reconciliation | principal lenders and any agent responsible for funding and confirmation | per reference flow | matched facility and proceeds-availability attestations and duplicate and reversal reconciliation |
| cp_resources | acquisition_advance_delivery | physical resources and supplier coverage | metering, equipment usage, supplier reports, materials and waste records | study-local advance key or aggregated driver, entity and role, task, site, period, resource, source unit and total, attributable driver and full denominator, supplier scope, overlap and gaps | Use meters and traceable de-identified task, equipment and supplier records. Match each physical quantity to the task and supplier scope. Verify allocation driver totals and paper size and grammage for any sheet count converted to mass. Reconcile documented absence, coverage gaps and overlaps. | source unit of each exchange | each task or measured resource interval | actual work contributing to the advance between start and cutoff | lender, agent and actual third-party service locations | per reference flow | consistent activity logs and meter, asset, supplier or waste records with complete denominators and overlap reconciliation |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `inventory_per_advance` | all inventory rows | For each compatible physical exchange, sum direct quantities and deduplicated residual pool shares. For each residual pool multiply the total measured physical amount by the advance's measured share of the complete causal driver. For paper mass from sheet count multiply by verified sheet area and mass per unit area, converting to kg. Report each amount per reference flow. Count one completed advance under the selected facility and carry unresolved material quantities or shares as data gaps. | cp_advance, cp_resources | One qualifying advance and attributable quantities per reference flow, with coverage gaps | sec-toro-term-agreement-2019, ghg-protocol-product-2011 |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_funding_proof | eligible product and cutoff | Check the acquisition purpose, unsecured term facility, distinct lending and agent roles, closing evidence and reconciled availability of original proceeds. Keep the minimum redacted milestone evidence needed for verification. Public filings demonstrate an actual historical route. Use separately verified activity data for a foreground model. | cp_advance and redacted traceable facility and draw attestations |
| dq_inventory | resource representativeness and completeness | Verify unit, technology, location, period, driver coverage and supplier scope for each material exchange. Distinguish substantiated absence, omitted coverage and unresolved amount or exchange identity. | cp_resources, source totals, driver reconciliation and supplier coverage records |

## 9. Validation Rules

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `validate_advance` | product eligibility and delivery | Require evidence of the unsecured acquisition term facility, borrower purpose, lending principals, authorized draw and proceeds actually made available to the borrower. Exclude a signed but unfunded commitment, an unverified or fully reversed draw at cutoff, and borrowing under a separate revolver. Verify a funding cutoff before post-funding servicing or repayment enters the inventory. | unsd-cpc3-71151-2025, sec-toro-term-agreement-2019, sec-toro-acquisition-closing-2019, sec-toro-q3-term-funding-2019 |
| `validate_count_and_roles` | reference output and participant attribution | Check one linked reference output and one unique facility advance key. Reject multiple claimed service outputs for the same original advance based on lender contributions, agent transfers, retries or copies of records. Keep simultaneously funded separate facilities distinct and substantiate any provider roles that overlap. | sec-toro-term-agreement-2019, sec-toro-acquisition-closing-2019 |
| `validate_inventory_coverage` | foreground and upstream inputs and outputs | Verify sites, units, material quantities, causal denominators and overlap checks. Keep financial amounts outside physical exchanges. Treat missing material data or unresolved attribution as incomplete and require evidence of any asserted absence. Ensure the dataset excludes private case, account and credit records. | sec-toro-term-agreement-2019, ghg-protocol-product-2011 |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Attributional unit process for lender-side delivery of one funded unsecured business acquisition term advance, including attributable agent work |
| downstream_use | Assess environmental exchanges arising from delivering the scoped advance to a business borrower. |
| allowed_use | Use verified case and physical activity records. Compare cases with equivalent facility route, delivery cutoff, participant scope, period, technologies and allocation. |
| excluded_use | Whole loan-life impacts, credit or acquisition advice, financed emissions, impacts of the acquisition or acquired business, other loan or payment services, and representation of the full CPC 71151 category |
| required_metadata | Study-local facility and advance key, purpose, term and security status, actors and responsibilities, start and funding cutoff, sites, scope and data coverage |
| required_quality_disclosure | Report the funding and attribution evidence, public-source limits, unavailable physical data and unresolved native exchange identifiers, supplier overlaps, sensitivity and justified exclusions. |
| update_trigger | Change in lending or funding route, agent roles, evidence of availability, cutoff, serving technologies or allocation and supplier coverage |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-71151-2025 | official_guidance | [UN Statistics Division, CPC Version 3.0 Explanatory Notes, 30 June 2025, PDF p. 383, subclass 71151](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=383) | Business lending and other credit services within the broader classification |
| sec-toro-term-agreement-2019 | literature | [The Toro Company, executed Term Loan Credit Agreement, March 19, 2019, Exhibit 10.1, §§ 2.01–2.02, 4.01–4.02, 9.02–9.03 and 10.01, signature pages and Annex I](https://www.sec.gov/Archives/edgar/data/737758/000156459019008652/ttc-ex101_6.htm) | Separate lender commitments, administrative agent and principal roles, draw and closing evidence, allowed disbursement modes. The permitted modes do not identify the actual transfer channel, and the documentation requirements do not prove printing or other resource use. |
| sec-toro-acquisition-closing-2019 | literature | [The Toro Company, April 1, 2019 Form 8-K, Items 2.01 and 2.03](https://www.sec.gov/Archives/edgar/data/737758/000156459019010444/ttc-8k_20190401.htm) | Actual acquisition completion and full borrowing under two unsecured term facilities. Separately discloses the revolving draw. Gives no lender-level physical activity data. |
| sec-toro-q3-term-funding-2019 | literature | [The Toro Company, Form 10-Q for quarter ended August 2, 2019, Note 6, Term Loan Credit Agreement, pp. 18–19](https://www.sec.gov/Archives/edgar/data/737758/000073775819000023/ttc0802201910q.htm) | Both term facilities funded April 1 for the acquisition, unsecured status, and later prepayments as separate activities. Gives no physical resource inventory. |
| ghg-protocol-product-2011 | standard | [WRI and WBCSD, Product Life Cycle Accounting and Reporting Standard, 2011, chapters 7–9](https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf) | Boundary, data collection and quality, subdivision and causal allocation. Provides no term loan resource quantities or ranges. |
