---
pcr_id: pcr.financial-and-related-services-real-estate-services-and-rental-and-leas-e49c6ad0.financial-and-related-services.credit-card-loan-services
language: en-US
status: candidate
sync_with: pcr.zh-CN.md
---

# Private-label retail credit card purchase draw services

## 1. Scope and Applicability

Apply to the issuer-side credit service for one consumer purchase of retail goods or services charged to an existing private-label, open-end revolving credit card account. A qualifying draw actually uses the issuer's line and is documented as an original purchase credit posting with reconciled settlement. The issuer provides credit to the cardholder. The retailer provides the goods or services, and a payment processor can perform a separate activity. Track these roles even when they are performed by related entities. This scope is narrower than CPC 3.0 subclass 71134, which includes purchase credit on a credit card regardless of whether the balance is paid in full at the end of the grace period. Sources `unsd-cpc3-71134-2025` and `sec-pier1-credit-2005`.

Pier 1 Imports' annual report for the year ended February 26, 2005 identifies its subsidiary Pier 1 National Bank as issuer of open-end revolving accounts that financed actual purchases of the retailer's goods and services. The company reported approximately 1.212 million active customer credit accounts at fiscal year-end, defined by at least one purchase in the previous twelve months. This is a count of accounts with purchase activity. The report describes an agreement for certain third-party processing and related credit services and distinguishes the later transfer of eligible receivables through Pier 1 Funding, LLC, to the Pier 1 Imports Credit Card Master Trust. Pier 1 Imports reported the completed sale of its proprietary card operations to Chase on November 21, 2006. These records establish a historical service route and its participants. The public case records supply neither a trace of a single purchase draw through settlement nor an environmental inventory. Sources `sec-pier1-credit-2005` and `sec-pier1-credit-sale-2007`.

Start with issuer-side work on the particular purchase under the existing line. End when the original purchase credit posting and its completed settlement are reconciled. The issuer-side check uses settlement evidence to confirm delivery of the credit draw. It does not bring in merchant acquiring, interbank payment routing or point-of-sale operations performed solely to accept payment. The cutoff applies to purchases repaid within a grace period and purchases whose balances revolve. Later statements, payment collection, repayment reconciliation, default and dispute work after cutoff, portfolio funding and transfers of receivables are outside this delivery stage. Exclude card opening and issuance, debit and prepaid payments, cash advances, balance transfers, non-card loans and independently arranged instalment finance. Exclude the purchased goods or services and the retailer's sale, fulfilment and customer activities. Record actual issuer-task inputs with evidence. Sources `unsd-cpc3-71134-2025`, `sec-pier1-credit-2005` and `ghg-protocol-product-2011`.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.financial-and-related-services-real-estate-services-and-rental-and-leas-e49c6ad0.financial-and-related-services.credit-card-loan-services |
| classification_refs | CPC 3.0 71134 Credit card loan services (narrower) |
| covered_products | One issuer-side purchase credit draw under an existing consumer private-label revolving credit card line, with original posting and settlement reconciled |
| excluded_products | Merchant sales and payment acceptance, acquiring and payment routing, debit and prepaid payments, cash advances, balance transfers, separate instalment or non-card loans, opening or issuing cards, later servicing and repayment, funding and securitization, and purchased goods or services |
| representative_product | Issuer credit draw for one completed retail purchase using an existing retailer-specific revolving credit card account |
| production_route | Purchase-specific issuer credit check → posting of the purchase credit → reconciliation with completed original purchase settlement |
| market_state | Delivered issuer purchase credit, posted and settled |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Provide the consumer cardholder one issuer-side credit draw used to complete a retail purchase under an existing private-label revolving line |
| How much | One qualifying purchase credit draw |
| How well | Evidence links the existing credit line, eligible purchase, original posted credit and completed settlement to the same draw. |
| How long or cycle | From the first issuer-side credit activity on the identified purchase to confirmed reconciliation of the original posted draw and completed purchase settlement. |
| reference_flow_link | `settled_purchase_draw` |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Settled private-label retail credit card purchase draw service |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | Item(s) |
| Required qualifiers | study-local draw key; issuer and cardholder roles; merchant and any contracted processor roles; private-label revolving credit route; consumer goods or services purchase type; initial issuer-side activity period; original posted draw and completed settlement evidence; reversal and duplicate screening at cutoff; cutoff and service duration; resource sites and suppliers; shared-resource and coverage gaps |

Use an opaque study-local evidence key and retain only redacted, necessary attributes. Make the linkage auditable through controlled source evidence. Exclude names and personal identifiers, payment card or account numbers, credentials, personal transaction records, raw authorization data and balances from the foreground package. Report why the case qualifies using redacted milestone evidence and the service duration. The count property and group establish the unit. A native exchange UUID for the scoped reference service needs separate verification.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| `credit_draw_count` | settled_purchase_draw | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` | Item(s) | Count one eligible output when cp_delivery reconciles the original posted credit draw with completed purchase settlement. A pending authorization, denial, void or fully reversed purchase by cutoff adds zero outputs. Combine retries, duplicate messages and split settlement records that belong to the same draw. Partition separately posted credit draws even when the retailer groups them into one order. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | An identified consumer retail purchase initiates issuer-side credit activity under an existing private-label revolving credit line. |
| starting_condition_role | foreground_start |
| product_classification_scope | Issuer purchase credit delivery from purchase-specific credit check to reconciliation of original posting and completed settlement |
| recursive_input_rule | Record an actual purchased credit-processing input once using a compatible supplier inventory or documented constituent resources. Use constituent resources only to cover activity omitted by the supplier inventory. |
| upstream_dataset_requirement | Match actual electricity, equipment manufacture, hosting and contracted credit services to supplier coverage, technology, location and study period. Match any material additional physical exchange to a compatible inventory and disclose coverage gaps. |
| disclosure | State the issuer, credit and merchant roles, contracted activities, purchase eligibility, posting and settlement milestones, cutoff, actual sites, serving technologies, resource periods, exclusions and allocation drivers. |

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `boundary_delivery` | issuer work for the purchase draw | Include actual purchase-specific issuer-side credit review, posting and reconciliation against settled status. Include documented retries or corrections attributable to the qualifying draw before cutoff. Stop at confirmed reconciliation of the original posted draw and completed purchase settlement. Screen fully reversed and unresolved cases at cutoff. | unsd-cpc3-71134-2025, sec-pier1-credit-2005 |
| `boundary_roles` | purchase, payment and funding activities | Distinguish the issuer, cardholder, retailer, merchant acquirer, contracted credit processor and receivables owner. Include a contractor's evidenced credit tasks as an issuer input. Exclude independent merchant-acquiring and payment-routing operations, the purchase itself and its downstream use, later account billing and repayment, portfolio funding, securitization and transfers. Where one entity performs multiple roles, allocate by the actual activities performed. | unsd-cpc3-71134-2025, sec-pier1-credit-2005, sec-pier1-credit-sale-2007 |
| `boundary_resources` | material inputs and releases | Recognize resource use at the sites that perform the included work. Screen electricity and other utilities, information technology equipment and services, documented communications and supplies, waste and direct emissions. Record each materially relevant exchange separately. Loan principal, payments, interest, fees and receivables values serve financial reconciliation only and are excluded from physical inventory. | sec-pier1-credit-2005, ghg-protocol-product-2011 |

## 6. Process Inventory Structure

Screen each included activity for material actual exchanges. Add separate atomic records for additional electricity or heat supplies, owned servers or network equipment, data-centre cooling water, distinct communications or storage services, consumables, separated waste and direct releases when the serving sites or suppliers use or produce them. Check supplier coverage before adding any of their constituent activities. Document confirmed absence or unresolved quantity and identity separately. Public financial reports provide no resource amounts or amount ranges.

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| purchase_credit_delivery | Grant, post and reconcile retail purchase credit | required | Actual issuer-side credit activity on a qualifying purchase, original credit posting and completed settlement reconciliation | foreground production | per reference flow |

### Process: Grant, post and reconcile retail purchase credit (`purchase_credit_delivery`)

#### Inputs

##### Product flows

###### Facility electricity (`facility_electricity`)

Record alternating-current electricity supplied to the office or facility where the issuer's included work is performed. Resolve site, time, supply region and voltage separately when sources differ. Attribute the measured resource share and check electricity already covered in equipment or contracted-service inventories.

- Selected flow: Facility alternating-current electricity
- Flow property / unit: Energy / kWh
- Amount rule: Attributable metered or reconciled facility electricity per reference flow.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_resources`
- Sources: ghg-protocol-product-2011

###### Laptop manufacture share (`laptop_share`)

When staff use laptops in the scoped activity, attribute the manufacture of the actual configuration using an evidenced share of productive use over the equipment lifetime. Reconcile device operation with metered facility electricity and upstream coverage.

- Selected flow: Laptop computer
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: Attributable share of the actual laptop manufacturing inventory per reference flow.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_resources`
- Sources: ghg-protocol-product-2011

###### Purchased hosted computing (`hosted_compute`)

Where the issuer purchases virtual computing capacity for in-scope tasks, verify the provider, serving region, compute configuration and compatible capacity-time basis. Partition included workloads and reconcile covering electricity, server manufacture and supporting infrastructure with the supplied inventory.

- Selected flow: Hosted virtual CPU computation service
- Flow property / unit: Virtual CPU time / vCPU*h
- Amount rule: Attributable virtual CPU capacity-time per reference flow from compatible provider records.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_resources`
- Sources: ghg-protocol-product-2011

###### Contracted issuer purchase credit posting (`contract_credit_posting`)

Include an input for a contracted, delivered credit posting when a processor actually posts the purchase credit on the issuer's behalf. Check the documented responsibility and record coverage and segregate merchant acquiring, later servicing and other separately performed activities.

- Selected flow: Contracted issuer purchase credit posting service
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: Attributable documented outsourced credit posting services per reference flow.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_resources`
- Sources: sec-pier1-credit-2005, ghg-protocol-product-2011

#### Outputs

##### Product flows

###### Settled issuer purchase credit draw (`settled_purchase_draw`)

Record the completed delivery only after the original credit posting and purchase settlement are reconciled for the same qualifying private-label draw.

- Selected flow: Settled private-label retail credit card purchase draw service
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: 1 Item(s)
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_delivery`
- Sources: unsd-cpc3-71134-2025, sec-pier1-credit-2005

## 7. Allocation and Co-product Handling

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `allocate_causal_resources` | shared issuer and contract resources | Assign directly measured quantities first. Subdivide remaining shared pools by task, provider, site and period. For each compatible residual pool, multiply its measured total by the case's measured driver share. Use a causal measure such as attributable active device time against all active time for that pool, including out-of-scope merchant work and work on unsuccessful draws. Reconcile the shares to the source total. Keep unresolved material allocation explicit and report sensitivity to an alternative evidenced driver when relevant. | ghg-protocol-product-2011 |
| `allocate_one_credit_service` | output and financial amounts | Use the eligible settled draw count as the reporting denominator. Credit principal, receipt value, balance, interest and fees are neither physical outputs nor drivers of shared resource use. Count one credit delivery regardless of the number of settlement records linked to the same draw. Separate retained tasks from same-scope supplier inventory to avoid counting their resources twice. | sec-pier1-credit-2005, ghg-protocol-product-2011 |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_delivery | purchase_credit_delivery | eligibility and completed credit delivery | redacted issuer-side milestone attestation and settlement reconciliation | study-local draw key, issuer and cardholder roles, private-label line and purchase type, start and posting periods, matched settled status, cutoff and duplicate or reversal status | Review protected issuer and settlement records in place. Verify that the original posted credit and settled purchase belong to the same actual credit draw. Record the reconciled result and minimum redacted evidence under one study-local key. | Item(s) | once per claimed draw, confirmed at cutoff | purchase-specific issuer activity through reconciliation of original posting and completed settlement | issuer and verified providers that document the included milestones | per reference flow | Matched redacted attestations of purchase-credit posting and completed settlement and documented duplicate and reversal reconciliation |
| cp_resources | purchase_credit_delivery | actual resource use and supplier coverage | utility and equipment records, workload or activity logs, supplier service reports | study-local draw key or aggregate driver, stage, site, period, activity, compatible unit, source total, driver share and complete denominator, provider scope, data gap | Use metered quantities and independently traceable activity or supplier records. Match by activity, provider, technology and period, and reconcile physical quantities and supplier overlaps. Use only redacted task and period data. | original unit of each exchange | each actual record interval or included task | in-scope tasks from purchase-specific work to reconciliation cutoff | issuer facilities and documented suppliers performing included work | per reference flow | Meter and asset records, supplier scope and workload evidence, driver coverage, documented omissions and overlap reconciliation |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `inventory_per_draw` | all inventory rows | Sum direct amounts and deduplicated attributable shares separately for each compatible physical exchange. For a measured shared pool use the pool total multiplied by the case's measured share of the full causal driver. Report the resulting physical amount in its source unit per reference flow. Report only the qualifying reconciled output, and carry any unverified allocation or coverage forward as a data gap. | cp_delivery, cp_resources | One confirmed draw and its attributed physical inventory per reference flow, with explicit data gaps | ghg-protocol-product-2011 |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_eligibility | credit delivery and cutoff | Confirm that one actual consumer purchase draws on the existing private-label line and that the original posting has a completed matched settlement at the declared cutoff. Include sufficient redacted evidence to reproduce the eligibility check without exporting account, payment or personal data. | cp_delivery and redacted attestations that reconcile the credit and settlement milestones |
| dq_inventory | foreground and upstream resources | Document scope, period, location, actual serving technology and source unit by resource and supplier. Check compatible units and complete driver coverage across the shared task pool. Report missing quantity or identity and evidence of absence separately. | cp_resources, logs, supplier coverage and overlap checks, driver reconciliation |

## 9. Validation Rules

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `validate_draw` | output eligibility and cutoff | Reject an output without evidence of the existing private-label revolving credit line, issuer role, consumer retail purchase, original posted credit and reconciled completed purchase settlement. Check the cutoff and exclude cancelled, fully reversed or pending purchases at that point. Never infer credit from a retail payment record or infer a completed draw count from the number of active accounts. | unsd-cpc3-71134-2025, sec-pier1-credit-2005 |
| `validate_count` | eligible draw and data minimization | Check the linked single reference output and declared qualifiers. Reconcile multiple source records for the same credit draw and screen duplicate claims. Confirm that the draw key and milestone evidence retain only necessary redacted information. Check that later billing or repayment has no effect on the reporting cutoff. | unsd-cpc3-71134-2025, sec-pier1-credit-2005 |
| `validate_coverage` | scope, quantities and allocations | Verify material physical quantities, their original units, driver denominators and the site's and suppliers' coverage. Check overlaps between credit activities and merchant, payment or funding operations. Treat missing material exchanges, incompatible upstream matches and unresolved attribution as incomplete. Support any claim of absence with evidence. | sec-pier1-credit-2005, ghg-protocol-product-2011 |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Attributional issuer-service unit process for delivery of one posted and settled private-label retail purchase credit draw under an existing revolving line |
| downstream_use | Assess the environmental inventory of delivering the scoped purchase credit service within a declared study. |
| allowed_use | Use actual case evidence and verified foreground and upstream data. Compare cases only with compatible issuer scope, cutoff, serving technologies, period, supplier boundaries and allocation. |
| excluded_use | Footprints of purchases or merchants, issuer corporate and financed emissions, credit or repayment advice, whole-account or lifetime servicing, payment processing and representation of all CPC 71134 services |
| required_metadata | Opaque draw key, study and case scope, role and route qualifiers, eligible posting and settlement evidence, cutoff and duration, covered sites, suppliers and allocation drivers |
| required_quality_disclosure | Report evidence representativeness, public case limitations, material unverified quantities and identities, upstream and shared-resource coverage, sensitivities and documented exclusions. |
| update_trigger | Changes to the credit route, provider responsibilities, purchase and cutoff evidence, resource technologies, supplier coverage, or allocation drivers |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-71134-2025 | official_guidance | [UN Statistics Division, CPC Version 3.0 Explanatory Notes, 30 June 2025, p. 383, subclass 71134](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=383) | Purchase credit under a credit card and classification regardless of repayment within the grace period |
| sec-pier1-credit-2005 | literature | [Pier 1 Imports FY2005 Annual Report, Note 2, printed pp. 32–33, PDF pp. 39–40](https://www.sec.gov/Archives/edgar/vprr/0505/05054682.pdf#page=39), [FY2005 Form 10-K Exhibit 13, same note](https://www.sec.gov/Archives/edgar/data/278130/000095013405009915/d25267exv13.htm) | Actual open-end purchase credit by the retailer's bank subsidiary, active accounts, third-party processing and separation of receivables funding. No individual settlement or environmental resource records. |
| sec-pier1-credit-sale-2007 | literature | [Pier 1 Imports FY2007 Form 10-K, Note 3, printed pp. 48–49](https://www.sec.gov/Archives/edgar/data/278130/000095013407011746/d46619e10vk.htm) | Historical program period, completion of the November 21, 2006 sale to Chase and separate receivables operations |
| ghg-protocol-product-2011 | standard | [WRI and WBCSD, Product Life Cycle Accounting and Reporting Standard, 2011, chapters 7–9](https://ghgprotocol.org/product-standard) | Attributional inventory, data quality, process subdivision and causal allocation. Provides no card-credit resource quantities or ranges. |
