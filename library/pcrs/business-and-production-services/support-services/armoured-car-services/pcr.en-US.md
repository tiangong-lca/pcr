---
pcr_id: pcr.business-and-production-services.support-services.armoured-car-services
language: en-US
status: candidate
content_maturity: authored_methodology
sync_with: pcr.zh-CN.md
---

# Domestic third-party armoured currency carriage

## 1. Scope and Applicability

This PCR covers environmental accounting for one distinct, contracted domestic US armoured road carriage service for currency, performed by an independent provider and completed with documented recipient acceptance. The carrier supplies physical carriage and holds the currency in custody without acquiring its economic ownership. CPC 3.0 subclass 85240 covers armoured carriage, including bank currency collection and delivery. This PCR narrows the class to accepted third-party domestic currency carriage.

The Federal Reserve Office of Inspector General's December 2018 audit 2018-FMIC-B-021 records historical contracted armoured carriage and actual shipments at portfolio level. Its executive materials support a delivered service and separate contracting and carrier roles. They do not substantiate the acceptance or physical environmental inventory of an individual service. FinCEN's published discussion of physical carriage and a custodial interest supports the role distinction. Neither source establishes an individual foreground result. Use independently verified, de-identified acceptance and resource records for the actual accounting population.

Apply the reference count only to evidence of service completion in a sufficiently aggregated, comparable pool. The environmental record uses pooled resource data with a documented perimeter and an independently reconciled accepted count. Exclude ordinary freight, standalone guarding, vault services, counting and processing of currency, transfers of ownership, provision of cash and financial transactions. Keep resource accounting separate from transport operations and publish only pooled environmental results that cannot reveal operational information.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.support-services.armoured-car-services |
| classification_refs | CPC 3.0 85240 Armoured car services, narrower scope |
| covered_products | Accepted third-party domestic US armoured road carriage of currency, accounted for using a comparable aggregate environmental inventory |
| excluded_products | General freight, independent guarding, vault or cash-processing services, cash ownership or production, financial transactions and carriage supplied by the client itself |
| representative_product | One distinct contracted and recipient-accepted armoured currency carriage service |
| production_route | Verify eligibility and distinct carrier role, substantiate performed carriage and acceptance, reconcile activity and resources at pool level, and report one normalized unit |
| market_state | Contracted service performed and accepted, with closure and corrections reflected in the aggregated evidence |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Supply an independently contracted armoured carriage service for domestic US currency transport with recipient acceptance |
| How much | One distinct accepted carriage service, used as the normalization unit for a comparable pool |
| How well | Confirm independent physical carrier and custody roles, matched verified recipient acceptance, and compatible aggregate activity and resource coverage |
| How long or cycle | From attributable provision of the contracted carriage service through reconciled recipient acceptance and associated administrative closeout, with the pool confirmed closed |
| reference_flow_link | `accepted_currency_carriage` |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Accepted domestic third-party armoured currency carriage service |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | Item(s) |
| Required qualifiers | Country-level domestic market and eligible service class; confirmed independent carrier and custody scope; independently reconciled pooled receipt and closure count; pool comparability and exclusions; evidence of measured resource and supplier boundaries; physical allocation basis; aggregate disclosure controls and material gaps |

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| `measure_carriage` | accepted_currency_carriage | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` | Item(s) | Count one distinct accepted service. Corrected records, multiple administrative entries and repeated submissions for the same service add no output. The count is separate from currency, vehicles, contract fees and asset shares. |
| `measure_vehicle_energy` | carriage_diesel | Energy | MJ | Use documented pooled consumption of the specific energy carrier in MJ. Convert from measured physical quantities only with a documented compatible energy basis. A cost or transport count does not measure resource use. |
| `measure_vehicle_share` | vehicle_asset_share | Number of items | Item(s) | Express the attributable share of compatible vehicle manufacture and end-of-life coverage as a fractional vehicle equivalent. Maintain the verified life-cycle allocation basis inside the pooled accounting records. This input is not a service count. |
| `measure_office_electricity` | closeout_office_electricity | Energy | kWh | Use reconciled metered office kWh and a documented allocable workload fraction on the same resource scope. Use pre-aggregated accounting data. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Verified eligibility of a third-party domestic US armoured currency carriage population within a defined comparable accounting pool |
| starting_condition_role | foreground_start |
| product_classification_scope | Carrier-side vehicle energy and attributable vehicle life-cycle share, contracted inputs and actual administrative support necessary to provide and close the scoped carriage service |
| recursive_input_rule | Link each actual purchased component once at verified supplier boundaries. Exclude internal duplication of supplier inventories, vehicle assets and energy. |
| upstream_dataset_requirement | Match physical unit, resource or asset category, and included stages with the provider's aggregate input. Use dataset compatibility evidence that does not expose supply sites or equipment specifications. |
| disclosure | Declare country, service class, pooled normalization and allocation methods, boundary exclusions and material gaps. Report aggregate environmental results with evidence of non-identifiability. Retain no operational descriptors or transaction links in the study package. |

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `boundary_roles` | provide_carriage | Include contracted carrier-side armoured physical carriage in custody without economic ownership. Exclude general freight, standalone guarding, independent storage, cash handling outside carriage, and financial activity. | `unsd-cpc3-85240` `federal-reserve-oig-2018-overview` `fincen-custody-role` |
| `boundary_resources` | provide_carriage | Include attributable pooled vehicle energy and vehicle life-cycle resources and separately documented purchased services. Distinguish direct carrier operation from the supply of vehicle and energy assets. Account for supplier-supplied work only once. | `ghgp-product-standard` |
| `boundary_closeout` | reconcile_accepted_services | Include actual attributable carrier office support and closure administration. Recipient acceptance defines output eligibility. Client-side or recipient-side activities remain outside the carrier inventory. | `federal-reserve-oig-2018-overview` `ghgp-product-standard` |
| `boundary_disclosure` | all inventory rows | Use pre-aggregated environmental and verified count evidence only. Withhold results and input breakdowns when overlapping outputs, small groups or external linkage would expose individual service activity, schedules, locations, identities, cargo details or protective operations. | `ghgp-product-standard` |

## 6. Process Inventory Structure

Include other material exchanges as separate, physically defined rows when actual pooled evidence supports their inclusion. This includes separate energy carriers, purchased carriage components, other carrier office utilities, attributable asset servicing and waste treatment. Account for energy supply and aggregate operational emissions using compatible inventories with documented coverage. If a linked inventory already includes vehicle manufacture, end of life, electricity, fuel supply or operation, reconcile its coverage before adding another exchange. Use the resulting inventory only for environmental accounting.

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| provide_carriage | Provide contracted armoured currency carriage | required | Actual eligible carrier work with a separately established pooled physical resource boundary | Account for attributable carriage resources at an aggregate level | Per accepted_currency_carriage |
| reconcile_accepted_services | Reconcile the accepted carriage population | required | Recipient acceptance and closure evidenced through a reconciled pool | Account for closing activities and verify the distinct service count | accepted_currency_carriage |

### Process: Provide contracted armoured currency carriage (`provide_carriage`)

#### Inputs

##### Product flows

###### Pooled vehicle energy from road diesel (`carriage_diesel`)

Include this single fuel exchange only where verified aggregate consumption and a compatible fuel inventory substantiate it. This card establishes the measurement for that exchange. Other evidenced energy carriers use individually matched exchanges.

- Selected flow: Road diesel fuel supplied to carriage operations
- Flow property / unit: Energy / MJ
- Amount rule: Use attributable pooled diesel energy in MJ from cp_vehicle_energy on a documented energy basis.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_vehicle_energy`
- Sources: `ghgp-product-standard`

###### Allocated vehicle asset (`vehicle_asset_share`)

Include a fractional generic vehicle equivalent for the eligible resource pool when the provider can substantiate its life-cycle allocation and compatible manufacture and end-of-life coverage. Retain the accounted coverage as evidence and avoid duplicating a purchased vehicle or service inventory.

- Selected flow: Road vehicle asset for carriage operations
- Flow property / unit: Number of items / Item(s)
- Amount rule: Use the pooled attributable vehicle equivalents established by cp_vehicle_asset from documented service-life allocation shares and normalize by the eligible carriage count.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_vehicle_asset`
- Sources: `ghgp-product-standard`

### Process: Reconcile the accepted carriage population (`reconcile_accepted_services`)

#### Inputs

##### Product flows

###### Carrier closeout office electricity (`closeout_office_electricity`)

Include separately attributable carrier office electricity for the service's administrative documentation and reconciliation. Reconcile shared office loads and outsourced coverage.

- Selected flow: Grid electricity delivered to the carrier's office operation
- Flow property / unit: Energy / kWh
- Amount rule: Use metered aggregate kWh and the compatible documented allocation share from cp_closeout_power.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_closeout_power`
- Sources: `ghgp-product-standard`

#### Outputs

##### Product flows

###### Accepted domestic armoured currency carriage (`accepted_currency_carriage`)

Count the normalized service only where actual eligible carriage and recipient acceptance are verified and the closed pool is reconciled. Store the reference quantity without an individual service locator.

- Selected flow: Accepted domestic third-party armoured currency carriage service
- Flow property / unit: Number of items / Item(s)
- Amount rule: 1 Item(s)
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_accepted_carriage`
- Sources: `unsd-cpc3-85240` `federal-reserve-oig-2018-overview`

## 7. Allocation and Co-product Handling

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `allocate_direct` | directly measured and purchased resources | Subdivide by evidenced resource and contracted scope. Attribute directly measured eligible resources and reconcile purchased components against existing coverage. | `ghgp-product-standard` |
| `allocate_shared` | shared vehicle, office and supplier resources | Allocate an indivisible physical total using a reconciled pooled driver that demonstrably tracks use of that resource. Apply the documented vehicle life-cycle share to compatible asset coverage. Use a positive denominator covering all relevant uses and reconcile assigned and residual quantities. Exclude fees or cargo value as allocation drivers. | `ghgp-product-standard` |
| `allocate_incomplete` | adjustments and unsuccessful service attempts | Keep verified eligible-class work from closed unsuccessful services in the same representative pool and count those services as zero. Attribute rework and corrections to the same output and reconcile the final status once. Separate resources for different services and disclose material unresolved cases. | `ghgp-product-standard` |

## 8. Foreground Data Collection, Calculation, and Quality Rules

The record custodian verifies actual service acceptance and duplicate or reopened records in its authorized source system. Transfer only the custodian's attestation of the pooled count and broad scope, together with compatible aggregated physical quantities and boundary evidence. Study protocols do not collect individual acceptance documents, source keys or details of activities in transit. Choose a comparable closed pool with a positive count and aligned resource coverage, inclusive of attributable work for confirmed unsuccessful cases. If acceptance, an allocation basis or material resources remain unresolved, withhold representative results. Review any combined releases for risk of linkage or reconstruction before data publication.

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_vehicle_energy | provide_carriage | carriage_diesel | Aggregate physical energy attestation | Pooled physical quantity, documented energy basis, resource coverage, allocated share and overlap disposition | Obtain verified consumption in aggregate form and apply the compatible documented conversion and physical attribution | MJ | Each closed pooled accounting set | Scope consistent with the accepted population | Anonymous eligible carrier pool | per reference flow | Audited aggregate consumption and compatible energy factors with duplication checks |
| cp_vehicle_asset | provide_carriage | vehicle_asset_share | Aggregate asset allocation attestation | Attributable pooled vehicle-equivalent quantity, approved allocation evidence and overlapping asset coverage | Verify the operator's pooled manufacture and end-of-life coverage and compatible proportional life-cycle allocation without copying asset records | Item(s) | Each closed pooled accounting set | Aligned service coverage on the asset allocation basis | Anonymous eligible carrier pool | per reference flow | Approved aggregate allocation share and compatible asset inventory evidence |
| cp_closeout_power | reconcile_accepted_services | closeout_office_electricity | Aggregate office resource and workload attestation | Pooled meter kWh, documented workload share, included activities and purchased overlap | Verify the pooled attributable electricity and reconcile scope with other supplies | kWh | Each closed pooled accounting set | Scope consistent with the accepted population | Anonymous carrier office pool | per reference flow | Metered aggregate scope, compatible physical allocation and supplier coverage |
| cp_accepted_carriage | reconcile_accepted_services | accepted_currency_carriage | Custodian-attested pooled service acceptance | Aggregate eligible distinct service count, scope and verified closure or unresolved status indicator | Obtain evidence that the custodian independently reconciled confirmed recipient acceptance and removed duplicate records before aggregation | Item(s) | Each closed pooled accounting set | Confirmed closure on the same pooled accounting basis | Country-only domestic service scope and anonymous provider pool | per reference flow | Attested aggregate count and matching perimeter with no individually attributable data |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `count_eligible` | accepted_currency_carriage | Count 1 Item(s) per distinct eligible contracted and accepted service in the custodian's aggregate population. Count confirmed failures as zero and track unresolved coverage separately. | cp_accepted_carriage and independently reconciled aggregate status evidence | Positive eligible normalization count | `unsd-cpc3-85240` `federal-reserve-oig-2018-overview` |
| `calculate_shares` | carriage_diesel, vehicle_asset_share, closeout_office_electricity | Use the attributable pooled physical total for each exchange. Apply the compatible resource or life-cycle share where necessary. Reconcile the result with separately supplied resource coverage. | cp_vehicle_energy, cp_vehicle_asset, cp_closeout_power and compatible allocation evidence | Nonoverlapping physical quantities by exchange | `ghgp-product-standard` |
| `normalize_inventory` | all inventory rows | Divide each reconciled pooled physical total once by the matching positive count of distinct accepted services. Restrict disclosure to aggregate environmental results shown to be non-identifying. | Verified aggregate resource quantities and eligible acceptance count from cp_accepted_carriage | Inventory per declared reference flow | `ghgp-product-standard` |

### Data Quality Requirements

| requirement_id | applies_to | Requirement | Evidence |
| --- | --- | --- | --- |
| `quality_scope` | provide_carriage | Verify domestic eligibility, third-party carriage, custody without economic ownership, and coverage of resources from eligible assets and activities without individual locators. | Scope and aggregate provider attestations |
| `quality_acceptance` | accepted_currency_carriage | Verify actual accepted service count and deduplication with compatible aggregate data. Keep confirmed failures and unresolved results distinct. | cp_accepted_carriage and closed scope evidence |
| `quality_resources` | all inventory rows | Verify physical units, compatible pooled coverage, allocation and supplier overlap. Check retention and disclosure of identifiers and potential reconstruction before publishing. | Resource and supplier attestations, allocation record and disclosure review |

## 9. Validation Rules

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `validate_scope` | provide_carriage | Verify actual armoured physical currency carriage by an independent provider in the domestic US scope and distinguish other security, freight and financial activities. | `unsd-cpc3-85240` `federal-reserve-oig-2018-overview` `fincen-custody-role` |
| `validate_output` | accepted_currency_carriage | Require 1 Item(s) for the eligible declared reference and a positive independently reconciled count for the same pool as the foreground. Reject using invoices, shipment value or public audit totals as evidence of accepted output. | `unsd-cpc3-85240` `federal-reserve-oig-2018-overview` |
| `validate_inventory` | all inventory rows | Verify actual compatible nonoverlapping physical quantities and aggregate boundaries. Flag material gaps, monetary proxies and any study information that would permit reconstruction of individual services, activity or equipment. | `ghgp-product-standard` |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Pooled environmental inventory for one accepted domestic third-party armoured currency carriage service |
| downstream_use | background_dataset |
| allowed_use | Environmental accounting for comparable aggregated carriage service with evidenced acceptance and resource boundaries |
| excluded_use | Operational characterization, security analysis, individual transport information, equipment performance, cash operations and financial or legal advice |
| required_metadata | Country-level scope, accepted-service basis, anonymous pool conditions, supply coverage, physical allocation and disclosure review |
| required_quality_disclosure | Aggregate evidence gaps and uncertainty, incompatible scopes, excluded services and basis for showing that disclosure cannot identify individual services or operations |
| update_trigger | Material change in accounting scope, accepted count criteria, pooled representativeness or resource coverage |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-85240 | `official_guidance` | United Nations Statistics Division, CPC 3.0 Explanatory Notes, 30 June 2025, p.448, subclasses 85240 and 85250. https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=448 | Armoured bank currency collection and delivery and distinction from standalone guarding |
| federal-reserve-oig-2018-overview | `literature` | Federal Reserve Office of Inspector General, 2018-FMIC-B-021, 3 December 2018, official overview opening on contracted carriage, actual aggregate services and audit scope. https://oig.federalreserve.gov/reports/board-rbops-currency-shipments-dec2018.htm | Historical evidence of purchased and performed service at portfolio level |
| fincen-custody-role | `official_guidance` | Financial Crimes Enforcement Network, FIN-2014-R010, 24 September 2014, physical carriage and custodial interest discussion in sections 1 and 3(a). https://www.fincen.gov/resources/statutes-regulations/administrative-rulings/administrative-ruling-application-fincen | Carrier role limited to physical carriage and custody, as distinct from economic ownership and other services |
| ghgp-product-standard | `standard` | WRI and WBCSD, Product Life Cycle Accounting and Reporting Standard, 2011, chapters 7–9. https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf | Environmental boundary, physical attribution, data collection and allocation |
