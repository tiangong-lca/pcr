---
pcr_id: pcr.financial-and-related-services-real-estate-services-and-rental-and-leas-e49c6ad0.financial-and-related-services.services-of-holding-equity-of-subsidiary-companies
language: en-US
status: candidate
sync_with: pcr.zh-CN.md
---

# Annual pure holding of a controlling subsidiary equity interest

## 1. Scope and Applicability

This PCR covers one nontrading company's documented own-account activity of maintaining one controlling equity interest throughout a complete 12-month financial year and closing the company's standalone audited accounts for that year. The directly held subsidiary is an operating company or a wholly owned intermediate holder through which one identified operating company is controlled. Include the holding company's own ownership records and reporting work. Apply only where the holder's records distinguish that work from strategic planning for subsidiaries, operating oversight, treasury services and third-party asset management. A register entry, a legal form, a group structure chart or an absence of employees alone provides insufficient evidence of an observable holding operation. The completed annual ownership cycle is the service basis. Its standalone audit is a purchased input and completion record. `unsd-cpc3-2026`; `unsd-sna-2025`; `fcc-developments-2025`.

The FCC Environment Developments Limited standalone accounts provide an example of a completed 2025 cycle. The filing identifies an unchanged 100% direct equity holding in FCC (E&M) Holdings Limited, distinguishes the company's own accounting and audit from wider group activities, and identifies a fellow group company as responsible for the statutory audit fee. The intermediate company's accounts identify its wholly owned operating subsidiary, FCC (E&M) Limited, whose own accounts show delivery of the Millerhill residual-waste service. The filings establish an observable activity and purchased-service route. The parties' underlying time, site, equipment and supplier records are needed for a complete life-cycle inventory. `fcc-developments-2025`; `fcc-em-holdings-2025`; `fcc-em-operator-2025`.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.financial-and-related-services-real-estate-services-and-rental-and-leas-e49c6ad0.financial-and-related-services.services-of-holding-equity-of-subsidiary-companies |
| classification_refs | CPC 3.0 71701, narrower mapping |
| covered_products | A pure holding company's recurring own-account maintenance of one existing direct controlling equity interest in a named subsidiary with a documented operating company and standalone audited year-end closeout |
| excluded_products | Subsidiary operations and active head-office management, treasury or financing conduits, investment or portfolio management, holding assets pooled for fund or trust beneficiaries, standalone trustee or custody services, incorporation, and acquisition, disposal or restructuring projects |
| representative_product | One evidenced entity-year of maintaining a controlling subsidiary equity interest, with standalone signed accounts and a signed audit report |
| production_route | Maintain and reconcile control records during the year → prepare and reconcile standalone year-end accounts → obtain the entity-specific audit and complete the signed reporting package |
| market_state | Completed own-account holding cycle with a documented reporting package for the declared annual period |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Maintain an existing controlling equity interest in one named subsidiary and complete the holding company's standalone audited annual reporting |
| How much | One completed cycle for one holding entity and one direct controlled subsidiary over one financial year |
| How well | Demonstrate continuous control with ownership and voting-rights records and close the entity's own reporting cycle with signed standalone accounts and a signed audit report. Document where the operating activity sits and the absence of subsidiary management functions in the studied operation. |
| How long or cycle | One complete 12-month financial year plus the attributable closeout work for that same year through the signed standalone accounts and audit report |
| reference_flow_link | `holding_cycle_output` |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Completed annual cycle of pure holding of one controlling subsidiary equity interest |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | item |
| Required qualifiers | Holding entity and reporting jurisdiction, named direct subsidiary and operating entity, equity and voting-control basis, financial-year start and end, standalone accounts and audit signoff, administrative functions performed and who performed them, sites and suppliers, scope and shared-resource attribution, material data gaps |

Declare these qualifiers in the foreground dataset metadata. Count by holding-entity identifier, direct-subsidiary identifier and financial-year dates. Multiple copies, amendments, group filings and separate audit reports add no further reference output for that cycle.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| `holding_cycle_count` | reference product | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` | item | Use cp_cycle to verify one 12-month period of continuous control and completed standalone reporting. Count the qualifying cycle once. |
| `standalone_audit_count` | standalone_audit | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` | item | Count an evidenced completed entity-period audit engagement once. Reconcile repeats, amendments, invoices and intercompany payments to the same engagement. |
| `office_electricity_unit` | holding_electricity | Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` | MJ | Retain the underlying metered kWh, actual supply location and voltage. Use 3.6 MJ/kWh for conversion of the attributed electric energy. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | A named holding company has one existing, evidenced controlling direct equity interest at opening of the financial year and records its own attributable holding work |
| starting_condition_role | The opening equity position defines scope and is retained as evidence |
| product_classification_scope | Recurring own-account service of holding one existing controlling subsidiary equity interest with standalone audited annual reporting |
| recursive_input_rule | Trace the holder's actual purchased services and direct resources once. Equity tracing ends at ownership records and excludes the operations of entities represented on the register |
| upstream_dataset_requirement | Match the auditor's actual standalone engagement boundary and any approved disaggregation, the actual electricity supply and any other material input to an evidenced upstream inventory |
| disclosure | Document the control basis and operating entity, annual period and signed closeout, administrative responsibilities, actual activity locations, supply coverage and unresolved gaps |

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `boundary_holding_activity` | holding function and period | Include attributable work to maintain and verify the holding company's own ownership records, reconcile its own ledgers and records, prepare its separate accounts and complete the annual signoff and audit. Assign even post-year closeout work to the year whose accounts it serves, up to signed completion, and reconcile overlapping collection intervals. Evidence of ownership at closing alone is insufficient. | `unsd-cpc3-2026`; `fcc-developments-2025` |
| `boundary_management` | holder, subsidiaries and suppliers | Check who sets subsidiary strategy and budgets, makes operational decisions or supplies management and treasury functions. Exclude those functions, operating-company production, independent company formation or trustee service, portfolio management and pooled assets held for fund or trust beneficiaries. If actual functions of the studied operation cannot be distinguished, withhold application of this PCR. | `unsd-cpc3-2026`; `unsd-isic5-7010`; `unsd-sna-2025`; `fcc-em-operator-2025` |
| `boundary_financial_records` | finance and service accounts | Retain share count, rights, carrying values, dividends, tax, capital and loans only as contextual or reconciliation records where needed. Keep these financial entries, financed or portfolio emissions, and all equity-weighted subsidiary burdens outside the physical-service inventory. The inventory covers real resources consumed by carrying out the holding activity. | `unsd-sna-2025`; `fcc-developments-2025`; `ghgp-product-2011` |
| `boundary_suppliers` | evidence and operating support | Include in-scope inputs paid by the holder, a parent or another entity, when the delivered work is traceable to the holder and the covered cycle. Verify actual use of premises, equipment, document storage and other support before assigning resources. Use either a matching supplier service inventory or an equivalent disaggregation of that same delivery and reconcile overlaps. Keep separately identified group or subsidiary audits beyond the holder's standalone scope outside the study. | `fcc-developments-2025`; `ghgp-product-2011` |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| `holding_cycle` | Ownership-record maintenance and standalone annual reporting | required | Evidenced complete cycle for an existing direct controlling equity interest | holding service foreground | per reference flow |

### Process: Ownership-record maintenance and standalone annual reporting (`holding_cycle`)

Maintain the holding company's controlling-interest records and reconcile them at closeout against the standalone accounting and audit records. Track the actual roles of group and external staff and attribute physical resources to the work carried out. Group accounting entries that document payment are supporting evidence for locating supplier records.

#### Inputs

##### Product flows

###### Standalone statutory financial statement audit (`standalone_audit`)

An external statutory audit of the named holder's standalone financial statements for the declared year. Use the signed auditor's report and engagement evidence to distinguish its scope from group, subsidiary and non-audit work.

- Selected flow: Statutory audit of standalone annual financial statements
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / item
- Amount rule: Record the completed company-specific engagement via cp_audit and link its delivered scope to one supplier inventory or a supplier-supported disaggregation. Retain fees only to reconcile the scope and payer with the engagement.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_audit`
- Sources: `fcc-developments-2025`; `ghgp-product-2011`

###### Electricity for attributable holding administration (`holding_electricity`)

Record electricity for verified administrative activity and resource use at the holder's or group's actual work locations. Include this direct or attributed consumption only where the site and workload are evidenced and the supply is outside any already linked supplier inventory.

- Selected flow: Alternating current
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` / MJ
- Amount rule: Attribute measured electricity to the holding company's recorded work through cp_electricity and convert kWh to MJ. Record the verified absence of direct supply or unknown applicability explicitly.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_electricity`
- Sources: `ghgp-product-2011`

Add individual product inputs for other verified material exchanges. Use actual equipment use, purchased services and consumed supplies where supported by the administrative delivery and coverage records.

##### Waste flows

Record individual incoming waste exchanges only when a studied operation establishes them.

##### Elementary flows

Record individual direct applicable exchanges only when observed. Retain upstream supply burdens in their linked inventories.

#### Outputs

##### Product flows

###### Completed annual holding cycle (`holding_cycle_output`)

The reference product is the complete evidenced period of holding activity with standalone audit and signoff verified through cp_cycle.

- Selected flow: Completed annual cycle of pure holding of one controlling subsidiary equity interest
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / item
- Amount rule: 1 item
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_cycle`
- Sources: `unsd-cpc3-2026`; `fcc-developments-2025`

##### Waste flows

Add separate observed material waste outputs with evidence of amount and recipient. Reconcile any waste already covered by purchased service inventories.

##### Elementary flows

Record individual observed direct elementary flows. Attribute electricity and externally supplied services through their upstream inventories.

## 7. Allocation and Co-product Handling

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `allocation_direct` | attributable work and purchased services | Assign entity-specific activity and dedicated engagements directly, irrespective of who pays. Record the combined annual holding and closeout work as one service. Treat standalone accounts, audit evidence and any payment records as components or evidence of that cycle. Separate other legal entities and activities before pooling. | `fcc-developments-2025`; `ghgp-product-2011` |
| `allocation_shared` | shared staff, space, equipment and supplier scope | Subdivide by task and resource pool first. Attribute common resources with an observed physical driver linked to the pool, such as task-tagged device time with compatible load or occupied area-time for occupancy-driven premises energy. Include all work served by the pool in the driver denominator and reconcile to the measured total. Keep costs, dividends, equity value and financing amounts out of allocation keys. Disclose material residual or unresolved shared coverage. | `ghgp-product-2011` |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `cp_cycle` | holding_cycle | holding_cycle_output | ownership_and_closeout_record | holder and direct-subsidiary identifiers; financial-year dates; dated share register and movement history; voting rights and agreements; operating entity and its function; holding-work and delegation records; statement and audit report identities and signoff dates | Check opening and closing control against changes during the year. Trace any intermediate holding to the named operating company. Verify entity-only work against functions documented for subsidiaries or providers, then reconcile the signed statements and audit report to the same entity and year. | item | each annual closeout and each ownership change | complete year plus recorded closeout | named entity and providers, with legal and actual work locations distinguished | per reference flow | dated control evidence, work and responsibility records, signed standalone accounts and audit report |
| `cp_audit` | holding_cycle | standalone_audit | supplier_record | covered entity and year; provider; engagement and report ids; hours or other evidenced delivery quantities; scope; payer; shared and excluded resources; inventory unit | Join the signed report and engagement records to the covered cycle. Use supplier work records to separate any shared engagement resources from group, operating subsidiary and non-audit scopes. Check billing and payer records only as reconciliation evidence. | item | each engagement and attributable closeout activity | same company year plus attributable closeout | actual provider or group-paid engagement, with delivery locations where known | per reference flow | signed entity-specific report, engagement evidence and supplier inventory coverage |
| `cp_electricity` | holding_cycle | holding_electricity | meter_and_activity_record | meter and period; site, supply location and voltage; kWh; tagged holding tasks and device use; whole pool load and driver; supplier overlap; dates and related entity-period | Read site or device meters and reconcile direct readings to disjoint shared pools. Match task, resource use and supply interval, including closeout, to the covered entity-year. Distinguish verified absence, attributable supply and missing observations. | kWh | each meter interval with attributable work | same year and tagged closeout intervals | all actual applicable holding-work sites, including shared sites | per reference flow | meter and load records, task logs, reconciliation to comparable totals |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `count_complete` | holding_cycle_output | Use 1 item only for a unique qualifying entity, direct subsidiary and 12-month financial year with evidenced continuous control and signed closeout. An open or unproven cycle contributes zero eligible output and has no per-cycle intensity. | cp_cycle | eligible cycle count (item) | `unsd-cpc3-2026`; `fcc-developments-2025` |
| `attribute_audit` | standalone_audit | Count the completed standalone engagement once per reference flow. If the provider supplies one shared inventory, subdivide the work with provider-supported delivery records, then attribute the matching portion. Record remaining uncertainty when scope cannot be separated. | cp_audit | attributable completed audit count and linked inventory per reference flow | `fcc-developments-2025`; `ghgp-product-2011` |
| `attribute_electricity` | holding_electricity | Add directly attributable kWh to each disjoint shared pool's kWh multiplied by its evidenced holding-task driver fraction. Use the same driver, interval and resource coverage in numerator and pool denominator, and reconcile all shares before converting attributable kWh to MJ. Assign the resulting quantity to the one completed cycle to which the work belongs. | cp_cycle; cp_electricity | attributable MJ per reference flow | `ghgp-product-2011` |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| `quality_trace` | output and period | Trace actual holding-company work and reporting to one period and one direct equity interest. Reconcile the operational boundary and shared staff responsibilities across entities. Record the closeout overlap treatment and any scope changes. | share and voting records, task evidence, cp_cycle and signed standalone reporting |
| `quality_inventory` | direct and externally delivered resources | Document measured, allocated and unresolved coverage, actual provider and delivery scope, time and geography, and allocation sensitivity where material. Identify missing upstream data and the status of each conditionally applicable input. Financial publication alone establishes neither resource quantities nor complete inventory coverage. | meters, task records, supplier service documentation and coverage reconciliation |

## 9. Validation Rules

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `validate_scope` | reference and applicability | Require continuous ownership and control of the single direct subsidiary for a full 12-month year, an identified operating company and matching signed standalone audit and reporting evidence. Reject active subsidiary management, wider investment activities, mere registration and incomplete or duplicate reporting cycles as reference output. | `unsd-cpc3-2026`; `unsd-sna-2025`; `fcc-developments-2025` |
| `validate_separation` | financial and operating records | Check that equity and related monetary entries remain evidence or context, and exclude financed or equity-weighted subsidiary burdens. Require positive evidence for any physical exchange or service attributed to the holding entity. | `unsd-sna-2025`; `ghgp-product-2011` |
| `validate_coverage` | exchanged resources and supplier inputs | Verify the matched year and closeout, engagement scope, meter and activity reconciliation, units, driver and quantitative reference. Flag an unsupported split, unverified upstream coverage or other material missing data as incomplete and retain the unresolved quantity or coverage in the dataset. | `fcc-developments-2025`; `ghgp-product-2011` |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Own-account holding-service foreground per evidenced annual cycle |
| downstream_use | secondary_dataset; background_dataset |
| allowed_use | Model the attributable service of maintaining the declared controlling equity interest and completing standalone closeout in a compatible organisational study |
| excluded_use | Product or operating footprint of subsidiaries, financed emissions, reporting per currency of equity, portfolio alignment, company formation or head-office services |
| required_metadata | Reference qualifiers, verified control chain, actual period and sites, entity-specific audited closeout, direct and shared resource allocation, supplier coverage and validation outcome |
| required_quality_disclosure | Missing and excluded resources, measured and attributed coverage, uncertainty, attribution of post-year closeout work and overlap reconciliation |
| update_trigger | Changes in voting control, subsidiary or operational responsibility, year-end process, actual sites or resource-sharing or supplier arrangements |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| `unsd-cpc3-2026` | official_guidance | United Nations Statistics Division, Central Product Classification Version 3.0, October 2026 white cover, 71701 and 71702, PDF pp. 704–705. https://unsdsna.azure-api.net/files/pages/cpc/CPC3_Ver3_Draft_Publication_2026-10-23_for_Website.pdf#page=704 | Distinction between holding a controlling subsidiary interest and pooling assets for shareholders or beneficiaries. |
| `unsd-isic5-7010` | official_guidance | United Nations Statistics Division, ISIC Rev. 5 class 7010. https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2095/7010 | Strategic planning and operational direction as head-office activities, distinct from pure ownership. |
| `unsd-sna-2025` | official_guidance | United Nations, System of National Accounts 2025, white cover, paragraphs 5.72 and 5.76–5.80, PDF pp. 154–156. https://unstats.un.org/unsd/nationalaccount/docs/2025_SNA_Pre-edit.pdf#page=155 | Role and institutional boundary of subsidiary equity holding and head-office functions. The annual LCI service unit here is a PCR convention. |
| `fcc-developments-2025` | dataset | FCC Environment Developments Limited, annual report and financial statements for the year ended 31 December 2025, strategic report, auditor’s report and notes 4–6. https://find-and-update.company-information.service.gov.uk/company/10325758/filing-history/MzU0NTcwMzkzMWFkaXF6a2N4/document | Completed company-only reporting, separately evidenced audit with the fee borne by another group entity, absence of employees, and unchanged controlling investment in one direct subsidiary. |
| `fcc-em-holdings-2025` | dataset | FCC (E&M) Holdings Limited, annual report and financial statements for the year ended 31 December 2025, note 10. https://find-and-update.company-information.service.gov.uk/company/10326352/filing-history/MzU0NTY5ODEyN2FkaXF6a2N4/document#page=22 | Direct subsidiary’s 100% ownership of the operating company. |
| `fcc-em-operator-2025` | dataset | FCC (E&M) Limited, annual report and financial statements for the year ended 31 December 2025, strategic report. https://find-and-update.company-information.service.gov.uk/company/10327359/filing-history/MzU0NTkzMDQzMGFkaXF6a2N4/document#page=4 | Evidence of separately operated residual-waste treatment service in the ownership chain. |
| `ghgp-product-2011` | standard | WRI/WBCSD, Product Life Cycle Accounting and Reporting Standard, chapters 7–9. https://ghgprotocol.org/product-standard | Collection boundaries, attribution and physical allocation for service inputs. |
