---
pcr_id: pcr.business-and-production-services.support-services.security-systems-services
language: en-US
status: candidate
content_maturity: authored_methodology
sync_with: pcr.zh-CN.md
---

# Contracted remote fire-alarm monitoring for an existing nonresidential building

## 1. Scope and Applicability

Use this PCR to account for the environmental inventory of one completed, reconciled period of ordinary contracted remote fire-alarm monitoring for one already equipped nonresidential building. A provider supplies recurring coverage and the recipient accepts the documented coverage for the period. Use contract and recipient reconciliation records to determine the service scope and aggregate accepted duration. Keep the provider's attributable consumption, shared resource attribution and purchased service coverage separately traceable.

A City of Bloomington Utilities historical accounts payable ledger records payment to independent commercial provider Koorsen Fire & Security, Inc. for a distinct completed fire-alarm monitoring interval in 2020. The line item shows a defined service period separately from other work. The ledger identifies the purchaser and provider and corroborates billed and paid historical supply. Contract terms, accepted duration, performance thresholds and physical amounts require separate evidence. The ADT Inc. 2018 and Integrated Alarm Services Group 2004 filings independently substantiate ongoing delivered monitoring and distinguish installation and equipment sales. The filings describe distinct providers and serve as market context.

CPC 3.0 subclass 85230 covers security systems services, including monitoring and maintaining installed alarm systems. This PCR is narrower and applies only to ordinary remote fire-alarm monitoring under the stated conditions. Exclude independently supplied installation, equipment sales, maintenance, other monitoring services, guarding, consulting and actual emergency response. Include any demonstrably integral equipment or maintenance as an attributable provider resource input to monitoring, with its actual scope evidenced and counted once. Document this service using only non-identifying aggregate environmental quantities and reconciled coverage duration. Keep facility identifiers and operational records outside the public inventory.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.support-services.security-systems-services |
| classification_refs | CPC 3.0 85230 Security systems services, narrower scope |
| covered_products | One accepted recurring period of delivered contracted remote fire-alarm monitoring for one already equipped nonresidential building |
| excluded_products | Equipment sales and installation, independent maintenance, other monitoring, guarding, advice and actual emergency response |
| representative_product | Reconciled period of ordinary remote fire-alarm monitoring for one nonresidential building |
| production_route | Document contract scope and provider boundaries, supply recurring coverage, reconcile aggregate eligible delivery and record acceptance |
| market_state | Actually supplied period with documented recipient acceptance and coverage reconciliation |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Delivered and accepted ordinary remote fire-alarm monitoring for one already equipped nonresidential building |
| How much | One distinct recipient-accepted period with a declared positive aggregate duration |
| How well | A contract scope and period record identify a single eligible building and cover the designated recipient's reconciliation of accepted aggregate coverage |
| How long or cycle | The declared and reconciled contract reporting period. Quantify and report attributable closeout work even if recorded after the reporting period. |
| reference_flow_link | `accepted_monitoring_period` |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Accepted nonresidential fire-alarm monitoring service period |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | Item(s) |
| Required qualifiers | Contract and period record references held under authorized access; general class of the single covered building; provider and designated recipient roles; ordinary remote fire-alarm monitoring scope; aggregate coverage durations from contract through delivery and acceptance and the coverage ratio; acceptance and reconciliation evidence; provider and purchased coverage boundaries; material inventory gaps and allocation basis |

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| `measure_period` | accepted_monitoring_period | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` | Item(s) | Count one distinct documented recipient-accepted period for a single building. Use the contract scope and aggregate accepted duration, deduplicating invoices and credit entries and reconciling overlapping coverage. |
| `measure_coverage` | accepted_monitoring_period, purchased_monitoring | Time | h | Record contracted hours C, evidenced eligible delivered hours D and recipient-accepted hours A for the same period and scope. A counted period requires 0 < A ≤ D ≤ C. Report A divided by C. Record purchased service hours separately on a compatible supplier basis. |
| `measure_power` | monitoring_electricity, reconciliation_electricity | Energy | kWh | Use metered electricity or measured load with matching aggregate usage duration. Match the resource window and covered use, with no duplicate supplier or meter coverage. |
| `measure_asset_share` | provider_computer_share | Number of items | Item(s) | Calculate the manufacture-equivalent fraction from observed attributable and evidenced positive lifetime use on the same physical basis. Keep asset quantities separate from accepted service-period quantities. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Existing equipped nonresidential building with an effective ordinary remote fire-alarm monitoring contract for a defined reporting period |
| starting_condition_role | foreground_start |
| product_classification_scope | Attributable ongoing service provision and period reconciliation through evidenced acceptance |
| recursive_input_rule | Link each separately furnished and bounded supplier service once. Subdivide supplier and prime provider scope before linking a dataset so the same accepted period and resource are each represented once. |
| upstream_dataset_requirement | Use compatible time, supply region, scope and unit for actual purchased capacity, electricity and material assets. Check which supplier loads are embedded in each linked dataset. |
| disclosure | Report aggregate durations for contracted, delivered and accepted coverage, acceptance basis, attributable provider and supplier boundaries, allocation drivers, resource uncertainty and material gaps without operational or identifying data. |

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `boundary_roles` | provide_coverage | Include ongoing contracted coverage and the provider work attributable to that supply. Where a second provider supplies part of the service, verify its scope and distinguish its inventory from direct resources. Separate operations of the covered building and independently supplied equipment, maintenance or other services. | `unsd-cpc3-85230` `bloomington-ap-2020` `adt-10k-2018` `iasg-10k-2004` |
| `boundary_capacity` | provide_coverage | Include resources demonstrably used or reserved to provide eligible coverage, including any integral attributable equipment or maintenance. Include resources actually used or reserved for the case when the recipient reconciles a reduced period. Separate resources belonging to other activities. | `ghgp-product-standard` |
| `boundary_closeout` | reconcile_period | Include attributable period reconciliation, acceptance record preparation and closeout. Keep physical response to incidents and any subsequent separately supplied activity outside this boundary. | `bloomington-ap-2020` `ghgp-product-standard` |
| `boundary_disclosure` | all stages | Publish environmental activity data and coverage only as non-identifying aggregates. Include only the resource categories, aggregate evidence of service delivery and contextual qualifiers needed to reproduce the environmental calculation. | `ghgp-product-standard` |

## 6. Process Inventory Structure

When material, also document each distinct actual provider utility, hosting service, integral maintenance exchange, other asset class and waste treatment with its real unit, scope and collection record. Model hosting or supplier capacity as a purchased service where it already covers provider inputs. Keep building-owner infrastructure and independently supplied installation outside the provider boundary. Amounts paid and numbers of billed entries are contract evidence and do not quantify physical flows.

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| provide_coverage | Provide ordinary contracted monitoring coverage | required | During the contracted period for the eligible building, with attributable direct and purchased coverage | Supply recurring monitoring covered by the ordinary contract | Per accepted_monitoring_period |
| reconcile_period | Reconcile and close the service period | required | Through evidence reconciliation and recipient acceptance for the eligible period | Establish the accepted scope and duration, including any aggregate adjustment | accepted_monitoring_period |

### Process: Provide ordinary contracted monitoring coverage (`provide_coverage`)

#### Inputs

##### Product flows

###### Provider electricity for ordinary coverage (`monitoring_electricity`)

Include attributed aggregate electricity for directly provided coverage and dedicated reserved resource use. Reconcile premises and equipment meter boundaries and omit electrical load already covered by a supplier inventory.

- Selected flow: Grid electricity delivered to the provider's premises
- Flow property / unit: Energy / kWh
- Amount rule: Use attributable metered kWh or measured load multiplied by matching aggregate hours from cp_monitoring_power.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_monitoring_power`
- Sources: `ghgp-product-standard`

###### Separately purchased monitoring coverage (`purchased_monitoring`)

Include a separately contracted upstream portion of ordinary remote fire-alarm monitoring when provider records substantiate its scope and a linked inventory uses the same service-hour basis. Reconcile embedded loads and the final accepted output.

- Selected flow: Purchased remote fire-alarm monitoring for the covered building
- Flow property / unit: Service time / h
- Amount rule: Use independently documented attributable supplier service hours from cp_purchased_coverage.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_purchased_coverage`
- Sources: `iasg-10k-2004` `ghgp-product-standard`

###### Provider computer manufacturing share (`provider_computer_share`)

Where material and evidenced, include the manufacturing share of a general-purpose provider computer used for the service. Use verified aggregate use records and a compatible manufacturing inventory. Subdivide overlapping assets in an upstream service inventory.

- Selected flow: General-purpose provider computer
- Flow property / unit: Number of items / Item(s)
- Amount rule: Divide attributable actual use by evidenced lifetime use on the same physical basis per cp_computer_share.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_computer_share`
- Sources: `ghgp-product-standard`

### Process: Reconcile and close the service period (`reconcile_period`)

#### Inputs

##### Product flows

###### Reconciliation electricity (`reconciliation_electricity`)

Record attributable electricity for period reconciliation and acceptance documentation when separately covered by measurements or an evidenced allocation. Separate electricity already attributed to provision of coverage.

- Selected flow: Grid electricity delivered to the provider's reconciliation premises
- Flow property / unit: Energy / kWh
- Amount rule: Use attributable metered kWh or measured load multiplied by matching aggregate hours from cp_closeout_power.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_closeout_power`
- Sources: `ghgp-product-standard`

#### Outputs

##### Product flows

###### Accepted ordinary monitoring period (`accepted_monitoring_period`)

Record one distinct case only after the recipient has accepted the eligible duration for the defined building and period. A reduced duration may qualify as its own declared period when the recipient accepts the adjustment. Keep its accepted aggregate duration explicit.

- Selected flow: Accepted nonresidential fire-alarm monitoring service period
- Flow property / unit: Number of items / Item(s)
- Amount rule: 1 Item(s)
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_accepted_period`
- Sources: `unsd-cpc3-85230` `bloomington-ap-2020`

## 7. Allocation and Co-product Handling

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `allocate_subdivide` | direct and purchased activities | Subdivide by actual provider, scope and resource. Directly assign dedicated flows, then reconcile direct and purchased resources. One actual purchased component is linked once even when both parties record its delivery. | `adt-10k-2018` `iasg-10k-2004` `ghgp-product-standard` |
| `allocate_shared` | shared resources | Allocate a measured shared resource using a documented causal physical driver such as aggregate attributable resource-hours divided by the total evidenced driver across all covered uses. Aggregate comparable coverage-hours are acceptable only if evidence shows that comparable coverage commits comparable resources. Account separately for materially different resource requirements. | `ghgp-product-standard` |
| `allocate_adjustment` | changed acceptance and attributable reservation | Keep dedicated and proportionate common consumption actually used or reserved for the case even if accepted duration is reduced. Derive any distribution over accepted and other uses from actual resource evidence. The accepted-to-contracted coverage ratio, fees and amounts credited do not supply an inventory allocation driver. | `bloomington-ap-2020` `adt-10k-2018` `ghgp-product-standard` |

## 8. Foreground Data Collection, Calculation, and Quality Rules

Reconcile the contract scope, aggregate delivered coverage and recipient acceptance. A financial adjustment affects coverage only where records support a corresponding change to the accepted aggregate duration. Withhold the output count when acceptance, duration or uniqueness is unresolved. Record zero eligible outputs when records confirm no accepted coverage. For a cohort, declare the population and resource attribution boundary and average only accepted periods of the same duration and comparable service and supplier scope. Report material unallocated work and unresolved cases separately. Retain identifiers and exact records under authorized access. Publish only aggregate non-identifying data.

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_monitoring_power | provide_coverage | monitoring_electricity | Aggregate meter and asset use totals | Meter record reference, aggregate electricity or measured load and duration, direct and common scopes, supplier overlap | Match the measured resource boundary to actual provision and apply an evidenced share of common use | kWh | Per resource reporting period | Contracted case resource period | Provider electricity supply region | per reference flow | Meter or measured load records with compatible duration and documented shared-use denominator |
| cp_purchased_coverage | provide_coverage | purchased_monitoring | Supplier coverage reconciliation and inventory boundary | Bounded supplier coverage record, aggregate service hours and inventory coverage, separately included resources | Verify actually supplied hours, match the same physical scope and reconcile overlapping input coverage | h | Per supplier reconciliation | Actual attributable supplier service period | Supplier region and resource boundary | per reference flow | Supplier performance record and compatible upstream inventory |
| cp_computer_share | provide_coverage | provider_computer_share | Aggregate asset use and lifetime record | Aggregated attributable use, evidenced lifetime use on same physical basis, asset supply and overlap | Match eligible use to documented lifetime and linked manufacturing inventory, omitting duplicate assets | Item(s) | Per resource reconciliation | Actual use in case and supported lifetime use | Provider asset boundary | per reference flow | Attributable and lifetime use records and compatible manufacturing inventory |
| cp_closeout_power | reconcile_period | reconciliation_electricity | Aggregate meter and use totals | Aggregate electricity or measured load and duration, attributable closeout scope, common use and overlap | Reconcile closeout energy against coverage electricity, separately attributing only supported loads | kWh | Per closeout reporting period | Actual attributable closeout period | Provider electricity supply region | per reference flow | Physical resource record and scope reconciliation |
| cp_accepted_period | reconcile_period | accepted_monitoring_period | Contract evidence and recipient reconciliation | Opaque case key, single eligible building class, aggregate hours for contracted, eligible delivered and accepted coverage, provider and recipient roles, adjustment and acceptance evidence | Verify that the recipient accepted the delivered scope and positive aggregate duration. Count the eligible period once and reconcile duplicate or related financial entries. | Item(s) | Per service period closeout | Contracted reporting period and attributable acceptance work | Non-identifying facility class and provider boundary | per reference flow | Matched agreement, provider record and recipient acceptance supporting aggregate scope and duration |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `calculate_accepted_period` | accepted_monitoring_period | Determine C, D and A in hours from the same period and scope in cp_accepted_period. Require C > 0 and 0 < A ≤ D ≤ C for an eligible output. Report F = A / C, then count 1 Item(s) for a distinct accepted period with declared duration A. Zero accepted hours give zero outputs. Separate unknown acceptance from confirmed absence. | Contract scope, delivered and accepted aggregate duration, reconciliation evidence | Aggregate duration A, coverage ratio F and eligible period count | `bloomington-ap-2020` `adt-10k-2018` |
| `calculate_electricity` | monitoring_electricity, reconciliation_electricity | Sum exclusive attributable meter quantities. If using measured power, multiply measured kW by its matched aggregate hours. For shared power apply the supported physical allocation share to the nonduplicated common kWh. | cp_monitoring_power, cp_closeout_power and physical allocation evidence | Attributable kWh by provider and supply | `ghgp-product-standard` |
| `calculate_asset_share` | provider_computer_share | Divide each included asset's attributable use by its verified positive lifetime use on the same basis and sum compatible manufacture-equivalent fractions. | cp_computer_share and linked manufacturing inventory | Attributable equivalent Item(s) of provider computers | `ghgp-product-standard` |
| `normalize_inventory` | all inventory rows | Divide each separately reconciled exchange total by the matching positive count of distinct eligible accepted periods. Use one for a single accepted case and combine only comparable periods in a closed cohort. | Verified inventory totals and eligible count from cp_accepted_period | Attributable quantity per declared reference flow | `ghgp-product-standard` |

### Data Quality Requirements

| requirement_id | applies_to | Requirement | Evidence |
| --- | --- | --- | --- |
| `quality_delivery` | accepted_monitoring_period | Distinguish contracted, delivered and recipient-accepted coverage. Reconcile the service period, adjustment, client and provider scope against records. Payment, contract renewal and advance invoicing cannot by themselves establish accepted hours. | cp_accepted_period and independently matched evidence of supplied and accepted coverage |
| `quality_resources` | all inventory rows | Trace material direct and purchased resources, separate actual absence from unknown quantities, and retain compatible allocated totals, units and supply-region evidence. | Physical measurement, supplier records and reconciled sharing drivers |
| `quality_aggregation` | published inventory | Release only non-identifying aggregate coverage and environmental activity data. Generalize geography to what the inventory requires and report limitations on comparison. | Reviewed disclosure scope and aggregate quality record |

## 9. Validation Rules

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `validate_scope` | provide_coverage | Verify the ordinary remote fire-alarm monitoring contract for one already equipped nonresidential building. Separate equipment installation, independent maintenance, other services and actual emergency response, and verify any material integral resource within the recorded boundary. | `unsd-cpc3-85230` `bloomington-ap-2020` `adt-10k-2018` |
| `validate_acceptance` | accepted_monitoring_period | Require the reference amount 1 Item(s), an independently supported positive accepted duration and contract-reconciled coverage ratio. Reject duplicate entries and a declared output inferred solely from payment. A reduced accepted period must use its own stated duration. | `bloomington-ap-2020` `adt-10k-2018` `iasg-10k-2004` |
| `validate_resources` | all inventory rows | Check compatible physical units and link each actual supplier and exchange only once. Require documented drivers and a positive denominator for shared resources. Treat material unresolved flows and quantities as incomplete inventory. | `ghgp-product-standard` |
| `validate_disclosure` | published inventory | Check that disclosed data are non-identifying coverage and resource aggregates. Restrict the dataset to the environmental accounting purpose and confirm aggregate-only scope before comparative use. | `ghgp-product-standard` |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Environmental inventory for one accepted ordinary remote monitoring period of the declared duration |
| downstream_use | background_dataset |
| allowed_use | Environmental accounting of comparable contracted ordinary remote fire-alarm monitoring scope, duration, provider boundaries and supply conditions |
| excluded_use | Other alarm monitoring services, installation, building operations, actual emergency response, safety performance claims and evaluation of operational design |
| required_metadata | Non-identifying aggregate reference qualifiers, covered duration and ratio, supply region, direct and purchased resource coverage, and acceptance evidence basis |
| required_quality_disclosure | Unresolved identities or quantities, physical allocation and supply coverage, data quality and representativeness of duration and supply scope |
| update_trigger | Change in eligible scope, accepted duration, evidence requirements, provider boundary, physical resource supply or allocation |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-85230 | `official_guidance` | United Nations Statistics Division, CPC 3.0 Explanatory Notes, 30 June 2025, printed and PDF p. 447, subclass 85230. https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=447 | Scope of security systems services and installed fire-alarm monitoring |
| bloomington-ap-2020 | `literature` | City of Bloomington Utilities, Accounts Payable by G/L Distribution Report, 24 July 2020 pay date, ledger p. 4 of 7, meeting packet PDF p. 12, fire-alarm monitoring line. https://bloomington.in.gov/onboard/meetingFiles/7361/download#page=12 | Historical paid distinct coverage interval and purchaser-provider relationship |
| adt-10k-2018 | `literature` | ADT Inc., 2018 Form 10-K, Part I Item 1 and consolidated financial statements note on revenue recognition, Monitoring and Related Services. https://www.sec.gov/Archives/edgar/data/1703056/000170305619000042/adtinc10-k12x31x2018.htm | Separate monitoring supply, installation and future billings in a different historical provider |
| iasg-10k-2004 | `literature` | Integrated Alarm Services Group Inc., 2004 Form 10-K, Part I Item 1 Our Services and Notes to Consolidated Financial Statements, Revenue Recognition. https://www.sec.gov/Archives/edgar/data/1200022/000120002205000042/iasg2004form10k.htm | Separate recurring and wholesale provision and recognition when the service was supplied |
| ghgp-product-standard | `standard` | WRI and WBCSD, Product Life Cycle Accounting and Reporting Standard, 2011, chapters 7–9. https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf | Physical attribution, supply boundaries, inventory data collection and disclosure |
