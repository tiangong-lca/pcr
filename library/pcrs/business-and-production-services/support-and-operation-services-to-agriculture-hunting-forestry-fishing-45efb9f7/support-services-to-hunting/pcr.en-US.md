---
pcr_id: pcr.business-and-production-services.support-and-operation-services-to-agriculture-hunting-forestry-fishing-45efb9f7.support-services-to-hunting
language: en-US
status: candidate
sync_with: pcr.zh-CN.md
---

# Authority-commissioned forest wildlife population-management support

## 1. Scope and Applicability

Use this PCR for retrospective attributional inventory of a paid authority-commissioned wildlife population-management support service on an existing managed forest block. Eligibility requires a service order and the commissioning authority's dated acceptance of a closure report for the same declared block and completed reporting period. The records must show that authorized population-management support was performed and accepted under the order. Bind the order, work completion, any corrections and acceptance using stable anonymized keys. Use records from the closed reporting period with activity data aggregated to the service. Publish only the information needed to verify the reference item and its inventory. [Sources: `pcs-fls-773077`, `fls-procurement-2023-24`]

The UN CPC 3.0 explanatory notes include wildlife population control within support services to hunting, CPC 86132. CPC 86131 covers operating a hunting unit on a fee or contract basis. Limit this PCR to the authority's commissioned and accepted support on one forest block-period, a narrower relation to 86132. Exclude operation of a hunting unit, recreational guiding, own-account production or sales of game goods, standalone observation or survey services, agricultural pest-control services, forest cultivation and harvesting, separately supplied retail goods, product processing and work lacking documented authorization or acceptance. [Source: `unsd-cpc3-86132`]

Public Contracts Scotland's award establishes a procured support service. Forestry and Land Scotland's procurement report documents separate downstream acceptance and rejection of physical outputs. A study must obtain its own authority acceptance, payment-scope records, ownership and custody evidence, and measured resource records. The public awards and aggregate report establish the service form and possible custody distinctions. Quantities, typical rates and allocation shares require matched site evidence. [Sources: `pcs-fls-773077`, `fls-procurement-2023-24`]

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.support-and-operation-services-to-agriculture-hunting-forestry-fishing-45efb9f7.support-services-to-hunting |
| classification_refs | CPC 3.0 86132 (narrower) |
| covered_products | Paid, authorized forest wildlife population-management support accepted by the commissioning authority for one specified managed forest block and completed reporting period |
| excluded_products | Whole-unit hunting operation, guiding, own-account goods production and sale, standalone observation, agricultural pest control, forest cultivation and harvesting, separately supplied retail goods, secondary processing and unqualified activity |
| representative_product | One accepted block-period of forest wildlife population-management support commissioned by a forest authority |
| production_route | Match the authorized paid order, completed service and aggregate resource records, then verify dated closure acceptance by the commissioning authority |
| market_state | Closed paid service at documented authority acceptance |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Deliver the population-management support specified in a paid authority order for an existing managed forest block. |
| How much | One accepted service item for one declared block and one completed reporting period. Area is a scope qualifier. |
| How well | The authority's dated closure acceptance, directly signed or recorded in an equivalent auditable status, matches the order, block, reporting period, required deliverables and disposition of exceptions. |
| How long or cycle | One completed contract reporting period, with attributable corrections up to first qualified closure acceptance and resource entries reconciled to the same service item. |
| reference_flow_link | accepted_block_period |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Accepted forest wildlife population-management support for one block-period |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | Item(s) |
| Required qualifiers | anonymized order and block-period keys; authorized scope and basis of fee; verified managed area and its unit; completed reporting window; authority acceptance reference and status; comparable cohort and its closing rule; rework and unsuccessful dispositions; aggregate effort and shared resource bases; transfer responsibilities and actual custody fates; data gaps |

One native `Item(s)` counts one accepted block-period service. An authority invoice, closure amendment, individual visit, unit of area or physical output contributes no separate service count. Commercial and operationally sensitive identifiers remain in controlled study records. Use anonymous references and aggregate descriptors in the dataset.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| `accepted_item_count` | reference product | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` | Item(s) | Count each eligible service and matched block-period once, at first qualified acceptance. Reconcile amendments and split invoices across order references to the same service. Require a positive accepted count in a closed cohort. A reissue or correction for the same service contributes no extra count. |
| `area_period_match` | declared service scope | Area | ha | Reconcile managed area and reporting interval to the scope accepted by the authority. Document the source unit and convert supported m2 records to ha by dividing by 10,000. Record these as scope qualifiers. |
| `travel_fuel_basis` | travel and direct fuel | Length and volume | km and L | Use aggregate observed vehicle distance and actual fuel quantities from the corresponding asset and accounting interval. Subtract validated returns and reconcile fuel stocks where dispensing and consumption periods differ. Keep separate quantities by fuel and disclose any measured-distance allocation. |
| `utility_basis` | attributable electricity | Energy | kWh | Use metered kWh or a reconciled submeter share. Multiply matched kWh by 3.6 only when converting to MJ. Count each underlying supply record once. |
| `custody_basis` | physical custody ledger | Mass | kg | Use the receiving record's measured net mass when available, with the same material scope on dispatch and receipt. Preserve independently documented non-mass counts as counts and disclose missing mass. Keep measured and unavailable quantities distinguishable. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | An existing managed forest block and the reporting period are specified in a paid support order with documented authorization from the commissioning authority. |
| starting_condition_role | foreground_start |
| product_classification_scope | Authority-commissioned population-management support for one declared managed forest block-period through qualified acceptance of its closure report. |
| recursive_input_rule | Keep the pre-existing forest estate and its management history as context. Separately identify any purchased support by the provider's actual boundary and attribute the matched share once using a verified provider or transparent foreground data. |
| upstream_dataset_requirement | Link attributable fuel and utility supplies, externally provided transport or ancillary services, relevant durable asset shares and applicable waste service providers to verified regional datasets or transparent documented proxies. |
| disclosure | Declare anonymized block-period, authority and provider roles, cohort closure, actual aggregate resource use, custody transfer and fates, proxy scope, omissions and uncertainty. |

| rule_id | applies_to | Rule | source_ids |
| --- | --- | --- | --- |
| `ordered_service_gate` | block_period_support | Include the contractor's attributable order administration, aggregate field-service resources, paid subcontracted support, required closure records and necessary pre-acceptance corrections. End at authority acceptance of the closure report. Include attributable inputs and dispositions from unsuccessful orders enrolled in the same closed comparable cohort. | pcs-fls-773077; ghgp-product-standard |
| `account_transport_once` | block_period_support | Include attributable provider-operated travel and service-related transfers up to the declared custody gate. Use actual travel records and fuel or purchased transport with explicit modelling boundaries. Record any separately included downstream transport or treatment as a linked process with its actual provider and boundary. | ghgp-product-standard; fls-procurement-2023-24 |
| `existing_assets` | block_period_support | Account for attributable use of shared vehicles and durable administrative equipment with observed usage and a documented lifetime basis when modelling their production burden. Disclose exclusions and significance. The existing forest estate, standing stocks and unrelated forest infrastructure are outside this service inventory. | ghgp-product-standard |
| `custody_and_fate` | block_period_support | Record responsibility and aggregate observed quantities by actual custody pathway. Keep retained holdings, eligible material receipt, rejected receipt and confirmed waste destination distinguishable. Record any unresolved transfer or fate as an evidence gap. Link any receipt or treatment beyond the foreground gate to its applicable provider. | fls-procurement-2023-24; ghgp-product-standard |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| block_period_support | Forest wildlife population-management support and closure | required | Closed comparable cohort with matching paid orders, verified aggregate activity and a positive number of authority-accepted block-periods | foreground_production | per reference flow |

### Process: Forest wildlife population-management support and closure (`block_period_support`)

Each conditional card represents a single exchange when supported by actual matched records. Add one atomic exchange per other verified input, product, waste stream or direct emission observed within the declared boundary. Treat activity travel distance and durable use as calculation bases. Record aggregate custody separately and create physical exchanges only where identity, direction, ownership and actual fate justify a distinct exchange. Report failed or missing evidence separately from a verified absence. [Sources: `fls-procurement-2023-24`, `ghgp-product-standard`]

#### Inputs

##### Product flows

###### Road diesel used by the service provider (`road_diesel`)

Use this row when provider-operated travel consumes verified road diesel. Allocate shared fuel from measured use or a documented attributable share of matched vehicle consumption.

- Selected flow: Road diesel
- Flow property / unit: Volume / L
- Amount rule: Attributable litres of actual diesel burned plus independently reconciled in-boundary diesel loss divided by accepted block-periods. Link to fuel supply only for supplier stages not already included.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `ghgp-product-standard`

###### Road petrol used by the service provider (`road_petrol`)

Use this row when provider-operated travel consumes verified road petrol. Reconcile purchases, balances and returns before attributing the amount.

- Selected flow: Road petrol
- Flow property / unit: Volume / L
- Amount rule: Attributable litres of actual petrol burned plus independently reconciled in-boundary petrol loss divided by accepted block-periods. Link to fuel supply only for supplier stages not already included.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `ghgp-product-standard`

###### Purchased grid electricity (`grid_electricity`)

Use this row for purchased grid electricity consumed by the enrolled service. Keep other supplies in their own rows and reconcile shared energy to the meter period.

- Selected flow: Grid electricity
- Flow property / unit: Energy / kWh
- Amount rule: Attributable metered kWh, reconciled to the bill where shared, divided by accepted block-periods.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `ghgp-product-standard`

##### Waste flows

##### Elementary flows

#### Outputs

##### Product flows

###### Accepted forest wildlife population-management support (`accepted_block_period`)

Count one item at the first documented authority acceptance for the same paid order, managed block and completed reporting period. Record physical transfers in the custody ledger.

- Selected flow: Accepted forest wildlife population-management support for one block-period
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: 1 Item(s)
- Value mode: Fixed (`fixed_value`)
- Specificity: Product-specific (`product_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `unsd-cpc3-86132`, `pcs-fls-773077`
- Range: Declared service count per reference flow
  - Range role: Allowed range (`allowed_range`)
  - Lower: 1
  - Upper: 1
  - Unit: Item(s)
  - Basis: per reference flow
  - Basis kind: Process output (`process_output`)
  - Evidence kind: Method formula (`method_formula`)
  - Sources: `ghgp-product-standard`

##### Waste flows

Enter a separate waste exchange only for an identified stream documented as waste at the foreground gate. Match its measured quantity and responsibility to the receiving record or disclose pending fate.

##### Elementary flows

###### Fossil carbon dioxide emitted to air (`fossil_co2_air`)

Apply only to documented foreground combustion with a verified, matching direct emission factor or measurement. Keep provider-modelled combustion and fuel production burdens within their respective provider boundaries.

- Selected flow: Fossil carbon dioxide to air
- Flow property / unit: Mass / kg
- Amount rule: Attributable direct fossil carbon dioxide mass, measured or derived with a verified fuel-specific factor, divided by accepted block-periods.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `epa-mobile-ghg`

###### Biogenic carbon dioxide emitted to air (`biogenic_co2_air`)

Requires evidence of the biogenic carbon in the actual blend and of the road fuel burned. Report separately from fossil carbon dioxide.

- Selected flow: Biogenic carbon dioxide to air
- Flow property / unit: Mass / kg
- Amount rule: Attributable kg of biogenic carbon dioxide discharged by actual provider-operated road engines divided by accepted block-periods.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `epa-mobile-ghg`

###### Methane emitted to air (`tailpipe_methane_air`)

Use measured engine exhaust or vehicle-class, model-year and fuel matched distance factors. Preserve the carbon-origin basis for selecting a native flow.

- Selected flow: Methane to air
- Flow property / unit: Mass / kg
- Amount rule: Attributable kg of methane discharged by actual provider-operated road engines divided by accepted block-periods.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `epa-mobile-ghg`

###### Nitrous oxide emitted to air (`tailpipe_n2o_air`)

Use measured engine exhaust or matched on-road distance factors for the recorded vehicle, fuel and emissions-control system.

- Selected flow: Nitrous oxide to air
- Flow property / unit: Mass / kg
- Amount rule: Attributable kg of nitrous oxide discharged by actual provider-operated road engines divided by accepted block-periods.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `epa-mobile-ghg`

###### Carbon monoxide emitted to air (`tailpipe_co_air`)

Apply the actual road engine exhaust coverage and account for start, running and idle modes only where the source or measurement distinguishes them.

- Selected flow: Carbon monoxide to air
- Flow property / unit: Mass / kg
- Amount rule: Attributable kg of carbon monoxide discharged by actual provider-operated road engines divided by accepted block-periods.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `eea-road-exhaust`

###### Nitrogen oxides expressed as nitrogen dioxide emitted to air (`tailpipe_nox_air`)

Align the kg-as-NO2 basis of factors or measurements. Avoid including a component already in the reported sum.

- Selected flow: Nitrogen oxides expressed as nitrogen dioxide to air
- Flow property / unit: Mass / kg
- Amount rule: Attributable kg of nitrogen oxides expressed as nitrogen dioxide discharged by actual provider-operated road engines divided by accepted block-periods.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `eea-road-exhaust`

###### Primary particulate matter, PM2.5 emitted to air (`tailpipe_pm25_air`)

Use the measured or modelled primary exhaust PM2.5 size fraction. Exclude tire, brake and resuspended road dust from this exchange.

- Selected flow: Primary particulate matter, PM2.5 to air
- Flow property / unit: Mass / kg
- Amount rule: Attributable kg of primary particulate matter, pm2.5 discharged by actual provider-operated road engines divided by accepted block-periods.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `eea-road-exhaust`

###### Sulfur dioxide emitted to air (`tailpipe_so2_air`)

Use measured exhaust or a basis matched to the documented fuel sulfur content and road duty.

- Selected flow: Sulfur dioxide to air
- Flow property / unit: Mass / kg
- Amount rule: Attributable kg of sulfur dioxide discharged by actual provider-operated road engines divided by accepted block-periods.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `eea-road-exhaust`

###### Ammonia emitted to air (`tailpipe_nh3_air`)

Use measured exhaust or an applicable vehicle and aftertreatment specific factor for the documented control and duty.

- Selected flow: Ammonia to air
- Flow property / unit: Mass / kg
- Amount rule: Attributable kg of ammonia discharged by actual provider-operated road engines divided by accepted block-periods.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `eea-road-exhaust`

## 7. Allocation and Co-product Handling

| rule_id | applies_to | Rule | source_ids |
| --- | --- | --- | --- |
| `subdivide_first` | shared travel, energy and durable use | Assign directly recorded use first. For inseparable common use, select a causal driver on the complete resource boundary, such as observed vehicle distance for comparable consumption, submetered electricity or recorded asset hours. Explain how the driver tracks consumption and keep all denominator users, including excluded work, in the reconciliation. | ghgp-product-standard |
| `cohort_burden` | rework and unsuccessful cases | Include all attributable resources from enrolled initial work, corrections and unsuccessful dispositions in the cohort numerator. Count only distinct eligible accepted block-periods in the denominator. Explain materially different incomplete work and report intake and outcomes so acceptance filtering remains visible. | ghgp-product-standard |
| `custody_and_coproduct` | documented physical outputs | Classify the observed transfer according to authority rights, receiving evidence and actual use or waste fate. Keep custody-only transfers distinct from studied service output. Where a physical output is separately delivered as a useful co-product, measure it independently and subdivide resources where possible. For remaining joint burdens, justify an actual causal physical relationship and test sensitivity. If a material joint share remains unresolved, mark the dataset incomplete for comparative reuse. Apply no assumed market split or avoided-product, biodiversity, carbon or forest-growth credit. | fls-procurement-2023-24; ghgp-product-standard |

## 8. Foreground Data Collection, Calculation, and Quality Rules

Keep contemporaneous source records accessible under the study's access controls and use anonymized join keys in the record extracts. The protocols below are site ledgers that support the declared measurements and checks. Public evidence contains no defensible quantitative inventory ranges for a comparable accepted block-period.

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_order_closure | block_period_support | order qualification and service count | order, payment-scope record and signed or authorized closure register | anonymized order and block-period keys, scope and authorization, verified area and unit, reporting interval, acceptance status, acceptance reference, amendment disposition | Match authority's order and paid scope to the authorized closure record. Reconcile service items and remove duplicate closure versions. | Item(s), ha | every enrolled service item | closed cohort including final dispositions and attributable corrections | anonymized managed block and commissioning authority | one accepted service per unique qualifying block-period under its order | independent authority record, order linkage and duplicate audit |
| cp_travel_fuel | block_period_support | aggregate provider road travel, fuel and third-party mobility | odometer, vehicle and tank ledgers, blend documentation, supplier boundaries and exhaust report or factor | anonymous service/asset/interval join, road duty and kilometres, vehicle class, model year, emissions technology, fuel grade and blend, purchases, beginning/end quantities, returns/transfers/losses, actual burn, measured species and method or factor units, inclusive supplier stages | Reconcile fuel volumes and fuel fates independently of activity. Record representative measured trip-level exhaust or separately match factor basis by species and duty. Retain only anonymized cohort summaries. | km, L, kg and declared factor units | each matched vehicle, tank or provider period | includes attributable initial, repeat and unsuccessful work | eligible provider road operation and evidenced supplier portions | subdivide and attribute using matched whole-resource totals; preserve nonoverlap by leg, fuel, pollutant and supplier stage | tank or invoice records, mode and vehicle evidence, factor scope and dimensional check, complete coverage or documented gaps |
| cp_utilities_assets | block_period_support | utility and durable resource accounting | meter and bill, usage register and asset life record | service key, resource key, supply and meter period, kWh, eligible and total usage hours, observed or evidenced lifetime, provider coverage | Match submeter or justified usage shares to the same bill period. Link documented durable asset use and evidenced lifetime to provider boundary. | kWh and h | each relevant meter and usage interval | enrolled work and attributable closure and correction | provider-controlled facilities, durable assets and identifiable third-party services | attribute consumption per resource and reconcile allocated and excluded users to the total | meter or bill match, usage book, lifetime evidence, uncertainty and exclusions |
| cp_custody | block_period_support | actual aggregate physical custody and fate | dispatch and acceptance ledger, stock reconciliation and receiving evidence | anonymized order and custody keys, material identity, source and receiver responsibility, measured net mass or recorded count, accepted receipt, rejection, retained holdings and verified fate | Match aggregate dispatch and recipient records by anonymized key. Reconcile late or rejected transfers into retained stock or confirmed onward fate using documented evidence. | kg or recorded count, each kept separate | each attributable custody transfer or stock reconciliation | eligible cohort through inventory cutoff with verified later confirmation identified separately | authority, contractor and first recorded recipient | reconcile quantities by identity, unit and reporting period, carry unresolved items as open | verified receiver record, ownership term, quantity basis and unresolved discrepancy log |
| cp_cohort_use | block_period_support | aggregate effort, failed work and completeness | independent completion register, contractor summary and ledger reconciliation | anonymized service key, status, record period, aggregate work hours, exceptional or rework attribution, final disposition, missing evidence, source revision | Cross-check contractor aggregate effort and final dispositions with the authority's closure register and resource ledgers. | h and count of cases by status | each enrolled service and cohort closure | full enrolled cohort including failed and corrected work | specified anonymized block-period cohort and attributable provider scope | keep final dispositions mutually exclusive, include rework once as resource use | authority register, matched resource ledger and discrepancy log |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| count_accepted | accepted_block_period | N is the count of distinct eligible closed and accepted block-periods reconciled to authorized orders. Require N > 0. A correction or duplicate acceptance for the same service leaves N unchanged. | cp_order_closure; cp_cohort_use | N accepted service items in the cohort | unsd-cpc3-86132; pcs-fls-773077 |
| allocate_measured_use | shared travel, electricity and durable assets | Assign direct amounts first. For shared use multiply the matched shared quantity by eligible driver divided by total driver for the same record boundary. For durable production, multiply the documented asset-production inventory by attributable usage divided by verified lifetime usage on the same basis. Require positive denominators and reconcile shares before summing. | cp_travel_fuel; cp_utilities_assets; cp_cohort_use | attributable quantities by resource and supported durable inventory share | ghgp-product-standard |
| average_cohort_inventory | non-reference inventory exchanges | Divide each attributable resource, release or eligible output total by N. Use separate numerators for distinct identities, units and fates. Include attributable unsuccessful work and rework without increasing N. Preserve unresolved quantity or route status. | count_accepted; allocate_measured_use; cp_cohort_use; cp_custody | per-reference quantities for the matched cohort | ghgp-product-standard |
| reconcile_custody | physical custody ledger | For each identity and unit, reconcile opening holdings plus documented additions to closing holdings plus nonoverlapping confirmed exits. Match rejected entries to retained holdings or confirmed alternate destinations. Record any unreconciled difference, unit mismatch or pending fate. | cp_custody; cp_order_closure | balanced custody ledger or explicit discrepancies | fls-procurement-2023-24; ghgp-product-standard |
| derive_fossil_co2 | fossil_co2_air | Use measured fossil CO2 or multiply actual attributable road fuel burned by a matching fossil-carbon emission factor in compatible units. Separate fossil and biogenic carbon before dividing by N; report unresolved blend share. | cp_travel_fuel; reconcile_road_fuel; count_accepted | kg fossil CO2 per accepted block-period | epa-mobile-ghg |
| reconcile_road_fuel | road_diesel; road_petrol | Reconcile beginning stock plus receipts and transfers in less ending stock, returns and transfers out to actual burn plus independently documented in-boundary losses. Allocate against the complete matched period and keep each loss in its verified environmental or treatment fate. Unexplained stock differences do not establish burn or loss. No duplicate resource stages for the same leg when a purchased transport dataset covers them. | cp_travel_fuel; allocate_measured_use | attributed supply and actual burned L by fuel; resolved or unresolved fates | epa-mobile-ghg; ghgp-product-standard |
| calculate_road_exhaust | biogenic_co2_air; tailpipe_methane_air; tailpipe_n2o_air; tailpipe_co_air; tailpipe_nox_air; tailpipe_pm25_air; tailpipe_so2_air; tailpipe_nh3_air | For each species, multiply matched activity by the factor in its specified basis or use verified emitted mass. For example, a valid road exhaust g/km factor times attributed road km divided by 1,000 gives kg. Sum disjoint sources and divide by N. Exclude duplicate start/running/idle results, measures already represented by a linked transport process and aggregate or constituent overlap. Record an evidence gap for mismatched or uncovered material emissions. | cp_travel_fuel; reconcile_road_fuel; count_accepted | kg per species and accepted block-period, by declared mass basis | epa-mobile-ghg; eea-road-exhaust |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_authority_acceptance | service eligibility and denominator | Require matching anonymized order, block and period, valid commissioning, dated acceptance and unambiguous closure status. | authority's authorized order and closure register, fee scope and duplicate check |
| dq_cohort_reconciliation | collection, shared resources and rework | Reconcile closed cohort and all final dispositions to attributed inputs. Test temporal alignment, representativeness, shared shares, completeness, missing values, potential double-counting and changed record versions. | independent register, matched bills and asset logs, calculation worksheets and quality log |
| dq_custody | physical transfers and co-products | Reconcile quantities and establish actual responsibility and fate. Identify missing or stale receiver records, period differences and unresolved joint burdens. | dispatch and recipient records, stock reconciliation and explicit discrepancy list |
| dq_inventory_fitness | provider data, direct releases and downstream use | Check technology, geography, time, units and boundary for each dataset or factor. Disclose proxy choices, uncertainty, omissions and unverified exchange identities. | provider or factor references, unit checks, source versions and data quality assessment |

## 9. Validation Rules

| rule_id | applies_to | Rule | source_ids |
| --- | --- | --- | --- |
| `validate_gate` | eligible reference service | Verify paid authorization and first closure acceptance match one anonymous block-period. Reject duplicate, open, unaccepted, unauthorized or scope-inconsistent service claims. Treat incomplete records as unresolved and preserve their attributable burdens when they belong to the enrolled cohort. | unsd-cpc3-86132; pcs-fls-773077 |
| `validate_quantity_basis` | reference and foreground inventory | Confirm one count reference item and a positive matched cohort denominator. Verify original units, quantity aggregation, direct and shared use, unsuccessful allocations, and meter or fuel reconciliations. Resolve any unit mismatch or double count before use. | ghgp-product-standard |
| `validate_actual_fates` | custody and transfers | Require distinct physical identity and compatible units for each matched transfer. Review responsibility, confirmed receipt, rejection, retained holdings and actual destination, including unresolved gaps. Escalate a material unknown fate or joint burden before comparative reuse. | fls-procurement-2023-24; ghgp-product-standard |
| `validate_reuse` | dataset fitness | Check applicability against the proposed type of support, area and reporting-period scope, acceptance basis, coverage and material resource boundaries. Identify proxy or omitted contributions and check that published descriptors disclose aggregate evidence only. | pcs-fls-773077; ghgp-product-standard |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Site-specific foreground service process for one accepted forest wildlife population-management support block-period |
| downstream_use | Secondary dataset only for an explicitly matched service, scope and evidence quality, with verification of unresolved identity and provider links |
| allowed_use | Retrospective attributional inventory of completed commissioned support with a matched acceptance cohort and disclosed boundary |
| excluded_use | Planning field activity, estimating performance or ecological outcomes, comparative claims across unlike services, operating a hunting unit, producing game goods and representing downstream processing |
| required_metadata | Anonymous block-period and order class, accepted scope, area and completed interval, cohort counts, provider and authority roles, gate, record provenance, methods and provider boundary |
| required_quality_disclosure | Temporal, geographical and service representativeness, incomplete records, rework, net resource and allocation bases, actual custody and pending fates, excluded resources, proxies and unresolved exchange identities |
| update_trigger | Material change to service or acceptance scope, record join basis, resource or provider coverage, custody arrangements, co-product classification, or measured data quality |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-86132 | official_guidance | UN Statistics Division, Central Product Classification Version 3.0 Explanatory Notes, 30 June 2025, p. 464, https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf | Class distinction between authority-commissioned population-management support and fee-based operation of a hunting unit |
| pcs-fls-773077 | official_guidance | Public Contracts Scotland, Forestry and Land Scotland contract award 773077, https://www.publiccontractsscotland.gov.uk/Contracts/Contracts_View.aspx?id=773077 | Documented procurement of separately awarded forest wildlife-management services |
| fls-procurement-2023-24 | official_guidance | Forestry and Land Scotland, Annual Procurement Report 2023–24, Annex 2, procurement governance and receiving evidence, https://forestryandland.gov.scot/media/xdwcaiuc/fls-annual-procurement-report-2023-24.pdf | Separate contracted service oversight and documented acceptance and rejection of material receipts |
| ghgp-product-standard | standard | WRI and WBCSD, GHG Protocol Product Life Cycle Accounting and Reporting Standard, Chapters 6–10, https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf | Accounting basis for units of analysis, matched process boundary, evidence quality and causal allocation |
| epa-mobile-ghg | official_guidance | U.S. EPA, Direct Emissions from Mobile Combustion Sources, December 2023, Sections 2–4, https://www.epa.gov/sites/default/files/2020-12/documents/mobileemissions.pdf | Fuel combustion versus purchase reconciliation, carbon origin and compatible on-road methane and nitrous oxide methods. The guidance does not establish a local vehicle or factor. |
| eea-road-exhaust | official_guidance | EMEP/EEA air pollutant emission inventory guidebook, chapter 1.A.3.b.i–iv, https://www.eea.europa.eu/en/analysis/publications/emep-eea-guidebook-2023/part-b-sectoral-guidance-chapters/ | Road exhaust species and fuel, control and duty matching. Select only a geography and year appropriate measured or modelled basis. |
