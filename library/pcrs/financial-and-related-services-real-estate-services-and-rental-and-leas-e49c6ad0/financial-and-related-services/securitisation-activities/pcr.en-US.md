---
pcr_id: pcr.financial-and-related-services-real-estate-services-and-rental-and-leas-e49c6ad0.financial-and-related-services.securitisation-activities
language: en-US
status: candidate
sync_with: pcr.zh-CN.md
---

# Initial securitisation closing of US auto instalment receivables

## 1. Scope and Applicability

Apply to the issuer-side delivery of one completed initial securitisation closing in which a US issuing trust acquires a defined pool of existing retail motor vehicle instalment receivables through a depositor, grants a security interest to its indenture trustee, and issues the series of debt notes backed by payments on that pool. The issuing trust must be distinct from the originators of the receivables. CPC 3.0 subclass 71154 covers issuance-related debt securities services when payments on assets or future income streams on assets originated outside the issuing unit support principal and coupon payments. This method covers the narrower case of an initial closing on existing US auto instalment receivables transferred into an issuing trust. Source `unsd-cpc3-securitisation-2025`.

The Ford Credit Auto Owner Trust 2025-A closing on March 25, 2025 is the historical example. Motor vehicle dealers originated the retail instalment sale contracts and sold them to Ford Motor Credit Company LLC (Ford Credit), the sponsor. Ford Credit sold the pool to Ford Credit Auto Receivables Two LLC, the depositor and immediate seller to the issuing trust. The trust acquired the pool, granted its security interest to The Bank of New York Mellon as indenture trustee for the secured parties and issued the notes. U.S. Bank Trust National Association acted as owner trustee for the issuing trust, a role distinct from the indenture trustee. Ford Credit also served as servicer and custodian. The trust is the acquiring party for the pool and the supplier of the initial issuance. The depositor receives the notes from the trust and sells the publicly offered classes through the underwriters to initial investors. A retained note class belongs to the same issuance. Deal terms, executed agreements and the subsequent investor report establish distinct roles and a performed closing. The delivered legal opinion names the issue date for the offered notes and qualifies its conclusions. The May 2025 investor report corroborates the issuance and series identity from a period after closing. Sources `sec-ford-2025a-review-agreement`, `sec-ford-2025a-sale-servicing`, `sec-ford-2025a-prospectus`, `sec-ford-2025a-issuance` and `sec-ford-2025a-investor-report`.

The study starts when authorized work on the identified issuance begins. Covered work includes setting up the issuing structure for this transaction, assembling and verifying the identified pool for transfer, executing assignment and grant, and authenticating and settling the initial issuance. Include issuer-side work performed on the trust's behalf and closing purchases actually delivered for it. Record role and task even when one firm acts in several capacities or a depositor pays the bill. Primary consumer credit granting and routine pre-closing loan acquisition for the sponsor's book precede this service. The method excludes general financing advice, separately commissioned investor or dealer work, loan collection or repossession, periodic remittances or payments, post-closing issuance administration, note holding and secondary trading, and manufacture, delivery, use and disposal of the vehicles. The SEC exhibits document the transaction and supply no physical inventory or generic operating ranges. The prospectus disclosure under Use of Proceeds that no expenses were incurred for selecting or acquiring receivables does not establish the amount of internal staff or facility activity. Sources `sec-ford-2025a-review-agreement`, `sec-ford-2025a-sale-servicing`, `sec-ford-2025a-prospectus` and `sec-ford-2025a-issuance`.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.financial-and-related-services-real-estate-services-and-rental-and-leas-e49c6ad0.financial-and-related-services.securitisation-activities |
| classification_refs | CPC 3.0 71154 Securitisation activities (narrower) |
| covered_products | Issuing trust's completed initial closing of a debt note series backed by a specified pool of existing US retail motor vehicle instalment receivables |
| excluded_products | Original loan granting and ordinary dealer or sponsor loan purchases, standalone advisory work, purchases of invoices at a discount as factoring, operating leases, later servicing and collection, recurring distributions, investor note holding and secondary trading, vehicle activities |
| representative_product | One initial US auto instalment receivables securitisation closing with a verified pool transfer, security grant and issued notes |
| production_route | Issuance mandate and pool preparation → effective transfer and security grant → authentication, delivery and initial settlement |
| market_state | Completed closing and delivered initial debt issuance |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | The initial issuer-side securitisation closing of an assigned receivables pool into one US trust's debt note series |
| How much | One completed closing for the identified trust, issuance series and initial transaction |
| How well | Verify the same authorization, eligible existing pool, legally effective assignment and grant, note authentication and delivery, and acknowledged initial settlement from matched records |
| How long or cycle | From authorized work on this issuance through the effective initial transfer, grant and settlement, ending at the latest of these milestones. Include attributable preparation and rework and exclude later servicing. |
| reference_flow_link | `completed_closing` |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Completed initial US auto instalment receivables securitisation closing |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | Item(s) |
| Required qualifiers | trust and issuance series and closing identifier; jurisdiction and service period and cutoff; sponsor and originating party type and immediate seller; servicer and owner trustee and indenture trustee roles; existing receivables type and pool cutoff and aggregate pool scope; effective transfer and grant and initial issuance and settlement evidence; offered and retained class scope; covered provider functions and delivery sites; shared-resource drivers and exclusions and material data gaps |

Declare the required qualifiers in dataset metadata, process notes or a reference flow comment. Use transaction-level identifiers and aggregate pool scope.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| `closing_count` | completed_closing | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` | Item(s) | Reconcile transfer, grant, authentication, initial delivery and closing acknowledgment via cp_completion. One completed series closing is one item, including all classes issued at that closing. Do not count documents, receivables, investors, tranches or cash amounts as reference outputs. |
| `electricity_energy` | prepare_electricity, closing_electricity | Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` | MJ | Apply 1 kWh = 3.6 MJ to attributable purchased electricity. Resolve the geographic supply and delivery level independently of the issuer's legal domicile. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Authorized work on an identified initial trust issuance for a pool of already originated US retail motor vehicle instalment receivables |
| starting_condition_role | foreground_start |
| product_classification_scope | Issuer-side preparation, transfer, grant and initial issuance and settlement for one US auto instalment receivables closing |
| recursive_input_rule | Use the financial contract and pool evidence as context. Include attributable physical inputs and delivered supplier scopes, including issuer work billed through the sponsor or depositor, once. Do not trace through the held receivables into original lending or vehicles. |
| upstream_dataset_requirement | Match physical inputs and supplier inventory to actual delivery location, period, technology, activity units and covered resources. Disclose material gaps before claiming complete upstream coverage. |
| disclosure | Declare legal roles, activity control, supplier overlaps, start, cutoff, actual output gates, separately purchased functions, rework and resource coverage. |

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `boundary_milestones` | covered issuer work | Start at authorized, transaction-specific preparation. Include pool selection and reconciliation, documentation, closing-specific setup, effective transfer into the trust, the trust's grant for the secured parties, note authentication and delivery, and actual initial settlement. Stop at the effective initial closing. Use later statements only to corroborate issuance. | sec-ford-2025a-sale-servicing, sec-ford-2025a-review-agreement, sec-ford-2025a-issuance, sec-ford-2025a-investor-report |
| `boundary_roles` | related activities | Identify work by role and recipient. Include work provided on behalf of the issuer, including work delegated to the sponsor, depositor or trustees for the same closing. Exclude dealer and borrower activity, primary credit granting and routine receivables purchasing, standalone advice or brokerage, ordinary custody and collection and ongoing servicing after closing, investor portfolio activity, secondary trades and vehicle life cycles. Initial transfer or eligibility verification performed by a servicer can be in scope if commissioning and task evidence link it to the closing. | unsd-cpc3-securitisation-2025, sec-ford-2025a-sale-servicing, sec-ford-2025a-prospectus |
| `boundary_supplier` | purchased closing deliverables | Include actual delivered issuer-side legal, rating, trust administration, authentication or placement work where attributable to the same closing. Isolate the actual mandate and delivered scope by provider, regardless of whether the issuer, sponsor or depositor paid. The provider's standalone service may be a purchased input when attributable. Exclude independent investor mandates, continuing surveillance and servicing. | sec-ford-2025a-review-agreement, sec-ford-2025a-prospectus, sec-ford-2025a-issuance, ghg-protocol-product-2011 |
| `boundary_financial` | assets and cash | Pool balance, financing or settlement amounts, contractual consideration, reserves, discounts, fees, interest and principal explain financial roles and gates. Record them only as context where needed. Exclude these values, receivables or securities holdings and associated financed activity from physical exchanges and amount estimates. | sec-ford-2025a-sale-servicing, sec-ford-2025a-prospectus, sec-ford-2025a-investor-report, ghg-protocol-product-2011 |

## 6. Process Inventory Structure

The rows specify exchanges to verify. Screen offices, facilities, IT and telecommunications, physical documents, travel, hosted activity, purchased closing support and waste. Add separate atomic exchanges for actual material activities outside these rows, such as an evidenced trip mode or paper waste treatment. Include a direct emission only when supported by actual release or an evidenced on-site inventory method, with its species and receiving compartment. Track non-applicability, verified zero and missing records as distinct states. Use meter, activity and supplier evidence for quantities and retain material unknowns. Public filings support no transferable ranges for physical or supplier amounts.

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| prepare | Prepare the issuer structure and transfer pool | required | Authorized work on this issuance, including matching the receivables pool, structure and closing package, plus in-scope rework | foreground preparation | per reference flow |
| execute | Execute and verify the initial closing | required | Executed pool transfer and security grant, issue authentication and delivery, documented initial settlement and one verified closing output | foreground delivery | per reference flow |

### Process: Prepare the issuer structure and transfer pool (`prepare`)

#### Inputs

##### Product flows

###### Office alternating-current electricity (`prepare_electricity`)

Attribute sponsor, depositor or trust-side office electricity used to prepare this closing. Match supply region, voltage and meter boundary to the actual site.

- Selected flow: Office alternating-current electricity
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` / MJ
- Amount rule: Attributable amount per reference flow from `cp_prepare_electricity`.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_prepare_electricity`
- Sources: ghg-protocol-product-2011

###### Purchased virtual-machine computing service (`hosted_compute`)

Where external compute was used for pool checks or structuring, identify the instance class, region and actual metered CPU time. Record separately any distinct hosting exchanges that are outside the supplier inventory.

- Selected flow: Purchased virtual-machine computing service
- Flow property / unit: Virtual processor time / vCPU*h
- Amount rule: Attributable amount per reference flow from `cp_compute`.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_compute`
- Sources: ghg-protocol-product-2011

###### Purchased secure deal-room data storage (`hosted_storage`)

Collect closing-specific hosted storage capacity and time, with location, service tier and replication coverage. Keep the metered storage and compute scopes distinct.

- Selected flow: Purchased secure deal-room data storage
- Flow property / unit: Storage capacity-time / GB*h
- Amount rule: Attributable amount per reference flow from `cp_storage`.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_storage`
- Sources: ghg-protocol-product-2011

###### Office laptop computer (`laptop_share`)

Record the attributable manufacturing share of laptops used across the included stages once. Keep device electricity separate where the upstream inventory excludes use.

- Selected flow: Office laptop computer
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: Attributable amount per reference flow from `cp_laptop`.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_laptop`
- Sources: ghg-protocol-product-2011

###### Uncoated office copy paper (`copy_paper`)

Include this grade of paper only when actually consumed for closing work. Use actual stock and mass rather than electronic file counts.

- Selected flow: Uncoated office copy paper
- Flow property / unit: Mass / kg
- Amount rule: Attributable amount per reference flow from `cp_paper`.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_paper`
- Sources: ghg-protocol-product-2011

### Process: Execute and verify the initial closing (`execute`)

#### Inputs

##### Product flows

###### Office alternating-current electricity (`closing_electricity`)

Attribute electricity for issuer-side execution, authentication coordination and initial settlement through cutoff. Exclude electricity already covered by an included supplier inventory.

- Selected flow: Office alternating-current electricity
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` / MJ
- Amount rule: Attributable amount per reference flow from `cp_closing_electricity`.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_closing_electricity`
- Sources: ghg-protocol-product-2011

###### Purchased issuance closing legal service (`closing_legal`)

Where commissioned on the issuer side, match the actually delivered closing legal scope and opinion. Separate general advice, unperformed scope, and counsel for other parties.

- Selected flow: Purchased issuance closing legal service
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: Attributable amount per reference flow from `cp_closing_services`.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_closing_services`
- Sources: sec-ford-2025a-issuance, ghg-protocol-product-2011

###### Purchased initial credit rating service (`initial_rating`)

Include only delivered rating work for initial issuance under the issuer-side engagement. Isolate the initial work from ongoing rating surveillance, even when bundled.

- Selected flow: Purchased initial credit rating service
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: Attributable amount per reference flow from `cp_closing_services`.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_closing_services`
- Sources: sec-ford-2025a-prospectus, ghg-protocol-product-2011

###### Purchased owner trustee closing service (`owner_trustee_closing`)

Include actual owner trustee work on behalf of the trust through this closing. Isolate it from continuing trust administration and from the indenture trustee's work.

- Selected flow: Purchased owner trustee closing service
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: Attributable amount per reference flow from `cp_closing_services`.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_closing_services`
- Sources: sec-ford-2025a-issuance, ghg-protocol-product-2011

###### Purchased indenture trustee note authentication service (`indenture_trustee_authentication`)

Include verified initial note authentication under the indenture on behalf of the issuance. Divide continuing trustee work such as payment distribution from authentication.

- Selected flow: Purchased indenture trustee note authentication service
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: Attributable amount per reference flow from `cp_closing_services`.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_closing_services`
- Sources: sec-ford-2025a-indenture, sec-ford-2025a-issuance, ghg-protocol-product-2011

###### Purchased primary issue underwriting service (`initial_underwriting`)

Include evidence of delivered primary underwriting through initial settlement only to the extent commissioned for, and attributable to, this closing on the issuer side. Exclude secondary market making and unperformed provider scope.

- Selected flow: Purchased primary issue underwriting service
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: Attributable amount per reference flow from `cp_closing_services`.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_closing_services`
- Sources: sec-ford-2025a-prospectus, sec-ford-2025a-issuance, ghg-protocol-product-2011

#### Outputs

##### Product flows

###### Completed initial US auto instalment receivables securitisation closing (`completed_closing`)

Count the executed closing when all the gates in `cp_completion` are matched. Keep the initial issued classes together as one completed issuer-side service.

- Selected flow: Completed initial US auto instalment receivables securitisation closing
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: 1 Item(s)
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_completion`
- Sources: sec-ford-2025a-sale-servicing, sec-ford-2025a-review-agreement, sec-ford-2025a-issuance, sec-ford-2025a-investor-report

## 7. Allocation and Co-product Handling

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `allocate_direct` | all exchanges | Assign directly measured or separately logged closing activity first. For a material shared resource, subdivide by role, task, meter or supplier inventory boundary where feasible. Otherwise allocate on a causal basis appropriate to the resource, such as metered device use, provider capacity-time or verified comparable task hours for shared facilities. Reconcile numerator and denominator for the same scope and period, with aggregate shares at or below the measured total. Review unresolved allocation and disclose sensitivity. | ghg-protocol-product-2011 |
| `allocate_one_output` | issued classes and rework | All offered and retained classes settled under one initial closing belong to the one service output. A preparatory iteration or failed transfer attempt on this closing still consumes resources and yields no extra output. A separately aborted deal yields zero eligible closings and its directly attributed resources are recorded separately. Attribute any common activity only where an evidenced driver links it to the modelled transaction. Pool principal, tranche principal, fees or proceeds are ineligible allocation bases. | sec-ford-2025a-issuance, sec-ford-2025a-investor-report, ghg-protocol-product-2011 |
| `allocate_supplier_once` | purchased and delegated functions | For each purchased service, use a scope-matched supplier inventory or a nonoverlapping decomposition into underlying activities, including relevant subcontractors. Deduplicate at the delivered function and covered resource level across purchase, reimbursement, subcontractor and internal records. Keep an unresolved material provider share visible if a split cannot be verified. | ghg-protocol-product-2011 |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_completion | execute | completed_closing | Executed closing record | Trust, series and closing tags, authorization, party and role, existing pool match and date, executed transfer and grant, note classes, authentication, delivery and settlement acknowledgment, cutoff | Match authorization, effective assignment and grant to the same pool and actual authenticated issue delivery and settlement. Reconcile classes and retries as one closing. Retain only redacted issuer-level evidence. | Item(s) | Each candidate closing | Preparation through initial settlement | Issuer, depositor, trustee and settlement records | per reference flow | Closing checklist, executed documents, delivery and initial settlement receipt or equivalent matched evidence |
| cp_prepare_electricity | prepare | prepare_electricity | Meter and task ledger | Site, period, voltage, meter or supported device draw and duration, covered tasks, overlap | Use task-specific readings or allocate a measured total by evidenced device use or comparable task occupancy. Match site, interval and provider coverage. | MJ | Each meter period | Authorized preparation and rework | Actual covered preparation sites | per reference flow | Readings, attribution driver and reconciliation |
| cp_closing_electricity | execute | closing_electricity | Meter and task ledger | Site, period, voltage, meter or supported device draw and duration, task, provider and preparation overlap | Use task-specific readings or evidenced causal allocation of metered totals. Reconcile with preparation and supplier coverage. | MJ | Each meter period | Effective transfer and initial execution through cutoff | Actual covered closing sites | per reference flow | Readings, attribution driver and reconciliation |
| cp_compute | prepare | hosted_compute | Provider compute activity logs | Provider, region, instance type, billed or metered vCPU hours, affected job tags, inventory coverage | Match recorded compute to closing-specific jobs and a compatible supplier measurement convention. Use recorded duration and processor allocation under that convention. | vCPU*h | Each provider reporting interval | Attributable preparation through cutoff | Actual supplying data centres | per reference flow | Metered activity and site and boundary reconciliation |
| cp_storage | prepare | hosted_storage | Provider storage activity logs | Region, billed or metered storage capacity and time, service tier and replication, matching deal tag, inventory coverage | Aggregate measured attributable capacity over its actual storage period using the supplier dataset convention. | GB*h | Each provider reporting interval | Attributable preparation up to closing | Actual supplying data centres | per reference flow | Capacity and time records, supplier boundary and overlap review |
| cp_laptop | prepare | laptop_share | Asset use ledger | Asset category and configuration, covered use, supported lifetime use or documented period share, cumulative shares, actual production dataset | Reconcile covered tasks through cutoff with supported device life or use an evidenced manufacturing share already assigned to the measured period. Count use across stages once. | Item(s) | Each device at cutoff | All covered stages | Actual delivering sites | per reference flow | Activity record, asset ledger, cumulative reconciliation |
| cp_paper | prepare | copy_paper | Consumables and task ledger | Paper grade, sheets used, actual sheet dimensions and grammage or measured mass, task and site | Read measured mass or calculate from the recorded stock. Include printing for superseded versions when attributable. | kg | Each recorded use or interval | Attributable use through cutoff | Covered sites consuming paper | per reference flow | Issue records, product specifications or verified mass readings |
| cp_closing_services | execute | closing_legal, initial_rating, owner_trustee_closing, indenture_trustee_authentication, initial_underwriting | Supplier delivery and activity record | Provider and subprovider, role, purchase or delegated task tag, delivered function, acceptance and date, covered resource inventory and activity units, splits and overlaps | Verify actual delivery and recipient for each scoped purchased service. Link a matched supplier inventory for the confirmed scope or decompose the same share into its activity and physical inputs, once. Split functions and providers where required for identity. | Item(s) | Each accepted deliverable | Attributable issuer-side work through initial settlement | Actual delivery sites and suppliers | per reference flow | Delivered artifacts, mandate acceptance, dated supplier work/activity and scope ledger |
| cp_other | execute | additional material exchanges | Material activity screen | Site, specific resource or release, supplier, amount and unit, record time, attribution, direct emission compartment or waste destination, missing evidence | Check site, travel, purchasing, device, waste and operator records for additional material exchanges. Create separate exchange records for distinct identities or destinations, including observed losses, and reconcile overlaps. | actual exchange unit | Each occurrence or measurement period | All attributable work through cutoff | Actual covered supplier and controlled sites | per reference flow | Primary activity, applicability or release records and coverage review |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `count_closing` | completed_closing | Match the executed milestones under one trust, series and initial closing. Record 1 Item(s) if complete. A cancelled, merely announced or unmatched transaction supplies no qualifying output. | cp_completion | verified closing count | sec-ford-2025a-sale-servicing, sec-ford-2025a-issuance, sec-ford-2025a-investor-report |
| `assign_activity` | all inventory rows | For an eligible closing, sum the direct amount and supported shares of actual common activity for each exchange at the matching boundary and unit. Directly measured values enter once. Calculate common shares as actual resource total × in-scope driver amount / total driver amount for the same resource and period. Review any absent or zero denominator. Retain results per reference flow. | Primary records, measured exchange totals, covered and total driver quantities, supplier coverage | exchange amount per reference flow | ghg-protocol-product-2011 |
| `convert_electricity` | prepare_electricity, closing_electricity | Convert attributable kWh × 3.6 to MJ. | cp_prepare_electricity, cp_closing_electricity | MJ per reference flow | |
| `assign_asset_and_paper` | laptop_share, copy_paper | Use the attributable share of the matching laptop manufacturing inventory based on verified use divided by supported lifetime use, or subdivide a documented share for the measured period. For paper with verified stock, calculate mass from sheet count × sheet area × grammage, converting grams to kg. | cp_laptop, cp_paper | Item(s) share or kg per reference flow | ghg-protocol-product-2011 |
| `reconcile_supplier` | hosted_compute, hosted_storage, closing_legal, initial_rating, owner_trustee_closing, indenture_trustee_authentication, initial_underwriting | Match each usage or purchased service amount to actual delivered scope and the provider inventory's unit. Subdivide a shared delivery using measured activities for the same inventory boundary. For exchange amounts based on a supplier inventory, multiply matched unit inventory by attributable consumption in its documented unit. For a decomposition, aggregate only its independently evidenced, nonoverlapping components. | cp_compute, cp_storage, cp_closing_services | attributable supplier exchange per reference flow | ghg-protocol-product-2011 |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| `quality_closing` | completed_closing | Reconcile series, eligibility, transfer, grant, note authentication and initial settlement to the same date and transaction records. Record the actual cutoff and evidence of completion. Keep issued classes, the offering, and later statements linked to one transaction. | cp_completion, sec-ford-2025a-sale-servicing, sec-ford-2025a-issuance, sec-ford-2025a-investor-report |
| `quality_attribution` | controlled and purchased activity | Retain site- and time-matched physical logs, resource assignments, exclusions, evidence of actual supplier delivery and treatment of missing records. Document measured, subdivided and allocated amounts and test relevant allocation sensitivity. Public finance and registration data establish transaction context only. | cp_prepare_electricity, cp_closing_electricity, cp_compute, cp_storage, cp_laptop, cp_paper, cp_closing_services, cp_other, ghg-protocol-product-2011 |
| `quality_coverage` | all material flows | Disclose identity, geography, technology, period, supplier coverage, data gaps and assumptions. Material missing or unmatched data require resolution before claiming a complete inventory. Retain only redacted issuer-level and activity evidence for the dataset. Omit borrower and employee identity, account numbers, VINs and loan-level records. | cp_completion, cp_other, ghg-protocol-product-2011 |

## 9. Validation Rules

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `validate_output` | completed_closing | Require a trust distinct from the originators, a verified pool transfer and grant, and authenticated initial note delivery and settlement for the same series. The count must equal 1 Item(s). Reject treating a tranche, loan, security holding or amount of financing as the reference output. | unsd-cpc3-securitisation-2025, sec-ford-2025a-sale-servicing, sec-ford-2025a-review-agreement, sec-ford-2025a-issuance, sec-ford-2025a-investor-report |
| `validate_roles` | prepare, execute | Verify operational role, recipient, activity period and cutoff. Reject asset origination and ordinary acquisition, later servicing and note payments, standalone advice or trading and vehicle operations in this inventory. Require scope evidence for issuer-side activity billed to the depositor or serving multiple customers. | unsd-cpc3-securitisation-2025, sec-ford-2025a-sale-servicing, sec-ford-2025a-prospectus |
| `validate_physical` | all exchanges | Verify unit, amount source, site and supplier match, causal shares and overlap reconciliation. Do not estimate physical quantities from proceeds, principal or fees. Stop a complete coverage claim for unresolved material activity or supplier overlap. | ghg-protocol-product-2011 |
| `validate_anonymity` | dataset evidence | Permit only needed transaction-level identifiers and suitably redacted activity evidence. Reject personal, account and vehicle-level identifiers and confidential loan schedules. | sec-ford-2025a-review-agreement, sec-ford-2025a-sale-servicing |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | issuer_securitisation_closing_service_production |
| downstream_use | One issuer-side service-production unit process through initial closing |
| allowed_use | Product LCA of the documented closing or an equivalent closing with aligned obligations, providers, period and evidence |
| excluded_use | Investment, credit or legal advice, financed emissions, vehicle footprint, whole security life cycle and comparisons based only on financing value |
| required_metadata | Reference qualifiers, redacted execution evidence, dates, supplying roles and sites, resource coverage, supplier overlap control and allocations |
| required_quality_disclosure | Missing activity, unresolved exchanges, upstream representativeness, shared scope and rework, uncertainty and comparability |
| update_trigger | Different structure, asset type, jurisdiction or scope, or material change in providers, technology, delivery boundary, measured activity or evidence |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-securitisation-2025 | official_guidance | UNSD CPC 3.0 Explanatory Notes, June 30, 2025, printed p. 383, subclass 71154. https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf | Issuance-related debt securities supported by payments arising from assets originated outside the issuing unit. Applies to a narrower US auto receivables route here. |
| sec-ford-2025a-sale-servicing | official_guidance | Ford Credit Auto Owner Trust 2025-A, SEC Exhibit 10.3, Sale and Servicing Agreement, Background, §§2.1–2.4, Article III, §4.3(a), §9.4, signatures and Appendix A definitions of Closing Date, Dealer, Servicer, Custodian and Owner Trustee. https://www.sec.gov/Archives/edgar/data/2057342/000110465925028091/tm258634d11_ex10-3.htm | Signed agreement documenting transfer, first deposit, role boundaries, source of existing receivables and March 25, 2025 closing date. The agreement provides no foreground resource amounts. |
| sec-ford-2025a-review-agreement | official_guidance | Ford Credit Auto Owner Trust 2025-A, SEC Exhibit 10.6, executed Asset Representations Review Agreement, Background, §§1.1, 4.9–4.10 and signatures. https://www.sec.gov/Archives/edgar/data/2057342/000110465925028091/tm258634d11_ex10-6.htm | Records completed chain of sale into the issuer, the issuer's security grant and notes already issued. Separates the reviewer engagement and confidentiality from initial issuance activity. |
| sec-ford-2025a-prospectus | official_guidance | Ford Credit Auto Owner Trust 2025-A, SEC Form 424B2 final prospectus, March 18, 2025, cover, Transaction Structure Diagram, Transaction Parties and Documents Diagram, Sponsor and Servicer, Use of Proceeds and Underwriting. https://www.sec.gov/Archives/edgar/data/2057342/000110465925026212/tm258634d6_424b2.htm | Identifies initial offered and retained classes, backing assets, original purchasers and institutional roles. Offering terms establish structure. Actual activity and completion require closing evidence. |
| sec-ford-2025a-issuance | official_guidance | Ford Credit Auto Owner Trust 2025-A, SEC Form 8-K dated March 25, 2025 and attached Exhibit 5.1, March 25, opening paragraphs. https://www.sec.gov/Archives/edgar/data/1129987/000110465925027675/tm258634d10_ex5-1.htm | Exhibit 5.1 identifies the delivered closing legal opinion, issue date and offered classes, the issuer and the two trustees. Financial and legal opinions do not quantify environmental exchanges. |
| sec-ford-2025a-investor-report | dataset | Ford Credit Auto Owner Trust 2025-A, SEC Form 10-D accession 0002057342-25-000012, Exhibit 99 Monthly Investor Report, May 2025 collection period, Parts I, III and V. https://www.sec.gov/Archives/edgar/data/2057342/000205734225000012/fcaot2025-a10xdinvestorrep.htm | Actual same-series distributions and opening parameters confirm it operated after issuance. These transactions are outside the initial closing inventory and provide no physical quantities. |
| ghg-protocol-product-2011 | standard | WRI/WBCSD Product Life Cycle Accounting and Reporting Standard (2011), Chapters 6–9. https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf | Life cycle unit, attributable-process boundary, data quality and subdivision before allocation. No generic securitisation inventory values. |
| sec-ford-2025a-indenture | official_guidance | Ford Credit Auto Owner Trust 2025-A, SEC executed Exhibit 4.1, Indenture, Granting Clause, §2.2 and signature pages. https://www.sec.gov/Archives/edgar/data/2057342/000110465925028091/tm258634d11_ex4-1.htm | Identifies the security grant to the indenture trustee and the arrangements for note authentication and delivery. Verify actual activity and resource quantities separately. |
