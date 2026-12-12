---
pcr_id: pcr.business-and-production-services.support-services.guard-services
language: en-US
status: candidate
sync_with: pcr.zh-CN.md
---

# Accepted interval of contracted unarmed indoor exhibition guarding

## 1. Scope and Applicability

This PCR covers the environmental inventory for one completed interval of contracted unarmed guarding of an indoor exhibition. An external provider delivers the protective presence, and the receiving organisation confirms the actual service under the agreed administrative boundary. CPC 3.0 subclass 85250 includes protection through hired personnel. The PCR covers the narrower indoor exhibition guarding service. [Sources `unsd-cpc3-guard-services` `house-oig-historical-guarding-2019` `gao-contracted-guarding-2011`]

A historical U.S. congressional oversight record reports that external unarmed personnel actually provided protection in indoor exhibitions. A separate U.S. Government Accountability Office audit corroborates actual use of contracted personnel to protect interior collections. The hearing supports the unarmed scope. The independent audit supports the contracted interior service. These historical records establish that such a service was delivered. For an environmental study, verify the individual reporting interval, contract scope and recipient acceptance with matched anonymised evidence. [Sources `house-oig-historical-guarding-2019` `gao-contracted-guarding-2011`]

Include only the supported guarding service and the ordinary resources attributable to its delivery. Exclude standalone reception, visitor screening, armed activities, animal-assisted guarding, mobile or patrol services, policing, electronic security systems and consulting. Where another function is bundled, require a substantiated separation before accepting the covered interval. Inventory inputs must use aggregate physical activity and contain no personal or operational security records. [Sources `unsd-cpc3-guard-services` `house-oig-historical-guarding-2019` `gao-contracted-guarding-2011` `ghgp-product-standard`]

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.support-services.guard-services |
| classification_refs | CPC 3.0 85250, narrower |
| covered_products | One accepted elapsed interval of contracted unarmed guarding of an indoor exhibition |
| excluded_products | Reception, visitor screening, armed, mobile, patrol or animal-assisted services, policing, electronic systems and consulting |
| representative_product | One completed and verified contract service reporting interval supported by recipient acceptance |
| production_route | Authorised service scope → actual delivered guarding interval → receipt confirmation and aggregate environmental reconciliation |
| market_state | Historical or study-period performance with elapsed scope and verified recipient acceptance |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Deliver one accepted reporting interval of contracted unarmed indoor exhibition guarding |
| How much | One unique recorded and accepted covered service interval |
| How well | Match actual unarmed indoor exhibition service and elapsed boundary to a recipient acceptance record under a de-identified contract and interval linkage |
| How long or cycle | Include the accepted elapsed reporting interval and attributable preparation or reconciliation. Declare only the permitted coarse aggregate service-duration class and relevant reporting-period scope. |
| reference_flow_link | `accepted_indoor_guarding_interval` |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Accepted contracted unarmed indoor exhibition guarding interval |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | Item(s) |
| Required qualifiers | anonymous provider and recipient agreement linkage; confirmed unarmed indoor exhibition service; coarse elapsed duration class; actual delivery and recipient acceptance; resolved mixed-service boundary; nonoverlap and reporting cutoff status; compatible environmental geography and supplier scope |

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| `count_accepted_guarding_interval` | accepted_indoor_guarding_interval | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` | Item(s) | Count one elapsed accepted interval with cp_acceptance. Count a reporting interval as a service unit. A repeat record, partial attestation or reconciliation entry creates no further units. Exclude planned, unresolved or overlapping service and suppress any operational detail from the study extracts. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | An external guarding service has been accepted for delivery within an agreed unarmed indoor exhibition scope |
| starting_condition_role | foreground_start |
| product_classification_scope | Actually delivered and accepted unarmed protective presence for an indoor exhibition over one elapsed reporting interval |
| recursive_input_rule | Include attributable provider, recipient and supplier physical resource shares under one output. Isolate other functions, their resources and the general exhibition inventory. |
| upstream_dataset_requirement | Use compatible supply, ordinary clothing, purchased laundry, transport and other material datasets matched to actual attributable use and a disclosure-safe geographic basis. Avoid overlap across bundled inputs and upstream inventories. |
| disclosure | Disclose the anonymous role and eligibility record, coarse duration class, accepted status, scoped environmental quantities, material omissions and resource allocation. Keep venue, operations and personal details outside the study extracts. |

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `boundary_delivered_guarding` | provide_contracted_indoor_guarding | Include attributable administrative preparation and actual service provision, confirmed as external unarmed indoor exhibition guarding. Require the recipient's matching acceptance. Exclude reception, screening, other security service types and exhibition operations. | `unsd-cpc3-guard-services` `house-oig-historical-guarding-2019` `gao-contracted-guarding-2011` `ghgp-product-standard` |
| `boundary_accounting_window` | provide_contracted_indoor_guarding | Close the boundary at the reconciled elapsed interval. Use only aggregate scope and acceptance status from matched custodians. Isolate incomplete or excluded functions. Count corrections and shared preparation once across nonoverlapping accepted intervals. | `house-oig-historical-guarding-2019` `gao-contracted-guarding-2011` `ghgp-product-standard` |
| `boundary_ordinary_resources` | provide_contracted_indoor_guarding | Attribute building electricity, ordinary work clothing, laundering, ordinary work-related transport and any other material physical resources only where measured and linked. Screen consumables, waste and direct releases. Include shared premises only to the extent supported by a compatible physical driver. Exclude attendee activities and general exhibition loads. | `ghgp-product-standard` |
| `boundary_public_extract` | provide_contracted_indoor_guarding | Confine the study extract to aggregate environmental activity, anonymous acceptance, coarse elapsed duration and supplier scope. Retain underlying operational and personal records with their original custodians, outside the inventory. Fees and payroll are documentary context only. | `ghgp-product-standard` |

## 6. Process Inventory Structure

Attribute ordinary resources of the parties once per delivered service. Screen material energy, other consumables, waste and direct releases, including ordinary supporting activities where evidenced. Separate resources for the contracted service from the venue's general exhibition inventory. Retain only safe aggregates for the environmental records and leave operational and individual information with its custodians.

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| provide_contracted_indoor_guarding | Provide and reconcile a contracted indoor exhibition guarding interval | required | Actual external unarmed indoor exhibition service and anonymous matched acceptance for the same elapsed interval | foreground_production | per declared reference flow |

### Process: Provide and reconcile a contracted indoor exhibition guarding interval (`provide_contracted_indoor_guarding`)

#### Inputs

##### Product flows

###### Attributable building electricity (`guarding_building_electricity`)

Include only measured electricity attributable to providing the covered service. Verify the building and supplier boundary using a non-identifying environmental aggregate. Exclude general exhibition demand and separately modelled electricity.

- Selected flow: Grid electricity
- Flow property / unit: Energy / kWh
- Amount rule: Attributable measured electricity from cp_electricity.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_electricity`
- Sources: `ghgp-product-standard`

###### Ordinary work shirt manufacture share (`guarding_ordinary_work_shirt`)

Include ordinary textiles only where work clothing is supplied for this service and measured allocation of its manufacturing share is supported. Match the actual textile product class. Treat ordinary garments of different material or product scope separately when material.

- Selected flow: Ordinary textile work shirt
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: Attributable ordinary garment manufacturing share from cp_clothing.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_clothing`
- Sources: `ghgp-product-standard`

###### Ordinary work clothing laundering (`guarding_ordinary_laundry`)

Use only where attributable ordinary clothes laundering is actually supplied and its inventory is compatible per kg of textiles processed. Verify water, energy, consumables and transport coverage before adding independent inputs.

- Selected flow: Purchased ordinary textile laundering service
- Flow property / unit: Textile mass serviced / kg
- Amount rule: Measured attributable textile mass laundered from cp_laundry.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_laundry`
- Sources: `ghgp-product-standard`

###### Ordinary work-related passenger transport (`guarding_passenger_transport`)

Use actual aggregated purchased ordinary work travel where attributable to delivering the studied service and separate from general commuting. Use an anonymised transport mode class and compatible service inventory. Exclude operational movements and retain no trip- or site-level information.

- Selected flow: Purchased ordinary passenger transport service
- Flow property / unit: Passenger transport activity / person-km
- Amount rule: Attributable aggregate passenger transport activity from cp_transport.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_transport`
- Sources: `ghgp-product-standard`

##### Waste flows

##### Elementary flows

#### Outputs

##### Product flows

###### Accepted contracted interval delivered (`accepted_indoor_guarding_interval`)

Count one elapsed and accepted external unarmed indoor safeguarding interval from matched anonymous provider and recipient records and coarse duration scope.

- Selected flow: Accepted contracted unarmed indoor exhibition guarding interval
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: 1 Item(s)
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_acceptance`
- Sources: `unsd-cpc3-guard-services` `house-oig-historical-guarding-2019` `gao-contracted-guarding-2011`

##### Waste flows

##### Elementary flows

## 7. Allocation and Co-product Handling

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `subdivide_guarding_resources` | provide_contracted_indoor_guarding | Separate actual safeguarding, shared administrative work and other supplied functions by documented service scope. Attribute measured ordinary environmental resources directly where possible. Count each attributable share only once and treat broader exhibition or related contracts separately. | `ghgp-product-standard` `house-oig-historical-guarding-2019` `gao-contracted-guarding-2011` |
| `allocate_ordinary_resource_shares` | provide_contracted_indoor_guarding | Use an evidenced aggregate physical driver for the same component and observed interval, such as metered premises use or a verified ordinary laundry mass fraction. Require a reconciled positive full total and verify the covered share lies within it. Use only disclosure-safe aggregate evidence of use. Keep contract fees and personnel counts out of the physical allocation. | `ghgp-product-standard` |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_acceptance | provide_contracted_indoor_guarding | accepted_indoor_guarding_interval | Anonymous provider and recipient status attestations | non-identifying interval linkage, covered service type, external delivery, elapsed coarse duration class, recipient acceptance, bundled exclusions and nonoverlap confirmation, reconciled cutoff status | Use custodian attestations of actual external guarding within scope, elapsed accounted interval and matched acceptance. Match coarse reporting boundaries and confirm resolution of scope differences in the custodians' records. Use only aggregate or anonymous status in the study. | Item(s) | each accepted nonoverlapping reporting interval | elapsed reporting scope through reconciliation | anonymous provider and recipient roles only | per declared reference flow | matched approved scope, actual provision and acceptance attestations |
| cp_electricity | provide_contracted_indoor_guarding | guarding_building_electricity | Aggregated meter and allocation statement | safe energy supply region, observed aggregate kWh, matched resource boundary, reconciled attributable and total resource measures, supply overlap | Use aggregate metered supply for the attributable activity. Check compatible period and scope and ensure the attributable share is supported by physical evidence. Reconcile duplicate energy coverage and export only aggregate measures. | kWh | each compatible aggregate meter period | observed attributable ordinary energy use in scope | environmental supply geography suitable for anonymous reporting | per declared reference flow | aggregate meter statement, covered and total boundary confirmation and supplier scope |
| cp_clothing | provide_contracted_indoor_guarding | guarding_ordinary_work_shirt | Aggregate ordinary clothing and use records | ordinary textile product class, aggregate actual use and evidenced lifetime-use share, manufacturing inventory coverage | Match the textile product to a compatible manufacturing dataset and use documented aggregate use and compatible total lifetime use. Keep garment treatment and separately supplied services distinct. | Item(s) | each ordinary garment class and compatible use interval | observed use attributable to accepted service | anonymised textile product and supply region | per declared reference flow | compatible product and supported ordinary-use share and manufacturing coverage |
| cp_laundry | provide_contracted_indoor_guarding | guarding_ordinary_laundry | Aggregated ordinary laundering records and supplier inventory | observed eligible textile mass, compatible supplier unit and covered water, energy, consumables and transport, shared-load fraction where applicable | Match actual service mass to the compatible provider inventory. For shared loads use a documented physical allocation and screen additional material resources for overlap. | kg | each compatible aggregate laundry reporting window | observed ordinary textile laundering within scope | non-identifying supplier scope and broad supply region | per declared reference flow | aggregate mass statement and supplier scope or overlap evidence |
| cp_transport | provide_contracted_indoor_guarding | guarding_passenger_transport | Aggregated ordinary transport activity and upstream evidence | compatible ordinary mode class, aggregate attributable person-km, geographic dataset class and provider coverage | Use an attributable non-identifying aggregate passenger distance and a compatible service inventory. Verify coverage excluding general commuting, individually identifying travel data and operational movements. | person-km | each compatible aggregate service reporting window | actual aggregate in-scope ordinary work-related travel | compatible broadly aggregated transport geography | per declared reference flow | authorised aggregate activity and service-unit and boundary match |

### Calculation Rules

| rule_id | applies_to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `reconcile_accepted_guarding_output` | accepted_indoor_guarding_interval | Count one elapsed, accepted and unique qualifying service interval. Match actual delivery, resolved service scope and recipient acceptance from the same interval. Exclude partial, planned or unresolved scope and overlapping records. | cp_acceptance | accepted service interval count in Item(s) | `unsd-cpc3-guard-services` `house-oig-historical-guarding-2019` `gao-contracted-guarding-2011` |
| `attribute_ordinary_guarding_resources` | all input rows | Add actual directly attributable quantities and compatible shared fractions by exchange. Each shared amount equals the recorded pool quantity times the eligible physical driver divided by its reconciled positive total. Use only aggregate physical amounts and avoid duplicate supplier coverage. | cp_electricity, cp_clothing, cp_laundry, cp_transport and matched physical allocation evidence | attributable amount for each compatible exchange | `ghgp-product-standard` |
| `normalize_guarding_inventory` | all inventory rows | For one interval report each attributable quantity per declared reference flow. For comparable intervals only, sum like quantities from nonoverlapping scope and divide by the positive count of unique accepted intervals. Retain separate duration classes where they differ and disclose missing activity. | cp_acceptance and scoped aggregate activities | amount per declared reference flow | `ghgp-product-standard` |

### Data Quality Requirements

| requirement_id | applies_to | Requirement | Evidence |
| --- | --- | --- | --- |
| `quality_guarding_acceptance` | accepted_indoor_guarding_interval | Verify an accepted elapsed service and scope evidence and protect all identifying or operational data. Disclose unavailable acceptance or duration evidence as unresolved and do not count it. | cp_acceptance independent matched anonymous attestations |
| `quality_ordinary_resources` | all inventory rows | Match physical or purchased-service units, compatible period and supplier scope and disclose material gaps. Distinguish observed absence, documented exclusion and unavailable data. No imputation from fees, staffing or visitor numbers. | aggregate physical measures, boundary evidence and matched supplier inventories |
| `quality_comparable_guarding_scope` | provide_contracted_indoor_guarding | Compare compatible elapsed duration classes, included ordinary activities, outsourcing and environmental resource boundaries. Protect anonymity when disclosing variation and limit comparisons when resource scope differs. | comparable coarse-period and supplier metadata without identifying details |

## 9. Validation Rules

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `validate_guarding_service` | provide_contracted_indoor_guarding | Verify a separately evidenced contracted unarmed indoor exhibition guarding service. Reject screening, reception-only, armed, animal-assisted, patrol or mobile services, policing, surveillance systems, consulting and inseparable bundled services as output. | `unsd-cpc3-guard-services` `house-oig-historical-guarding-2019` `gao-contracted-guarding-2011` |
| `validate_guarding_interval` | accepted_indoor_guarding_interval | Require exactly 1 Item(s) for a unique matched elapsed and accepted service interval with a coarse duration class. Reject duplicate, unresolved and future intervals. Omit location and operational records from all study fields. | `house-oig-historical-guarding-2019` `gao-contracted-guarding-2011` `ghgp-product-standard` |
| `validate_guarding_inventory` | all inventory rows | Check concrete physical numerator units, a positive unique accepted interval denominator and compatible physical drivers. Reject duplicate resources or monetary proxies and retain only anonymised, aggregate environmental evidence. | `ghgp-product-standard` |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Service inventory for one accepted external unarmed indoor exhibition guarding interval |
| downstream_use | background_dataset |
| allowed_use | Environmental modelling of a comparable accepted external guarding service using safe aggregated measurements |
| excluded_use | Security operations, assessment or staffing design, procedures, excluded service types, venue identification or individual records |
| required_metadata | Reference scope, anonymised custody and acceptance, coarse duration class, environmental and supplier boundary and physical allocation |
| required_quality_disclosure | Evidence and comparability limits, resource and geographic aggregation, material coverage gaps and nonoverlap assessment |
| update_trigger | Change in accepted service scope or duration class, relevant resource coverage or supplier and allocation boundary |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-guard-services | official_guidance | UNSD, CPC 3.0 Explanatory Notes, 30 June 2025, subclass 85250, p. 448. https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=448 | Provision of protective services through hired personnel and scope of guard services. |
| house-oig-historical-guarding-2019 | literature | U.S. House of Representatives oversight hearing, Inspector General statement, 18 September 2019, CHRG-116hhrg38520, PDF p. 28, printed p. 24, extracted lines 814–815. https://www.govinfo.gov/content/pkg/CHRG-116hhrg38520/pdf/CHRG-116hhrg38520.pdf#page=28 | Historical confirmation of an actually performed external unarmed indoor exhibition guarding function. No use of operational or individual evidence in this PCR. |
| gao-contracted-guarding-2011 | literature | U.S. Government Accountability Office, GAO-11-601, PDF p. 28, printed p. 24, lines 1219–1222 of the extracted PDF. https://www.gao.gov/assets/gao-11-601.pdf#page=28 | Independent historical corroboration of actual contracted interior collection safeguarding. The hearing confirms the unarmed subtype. Study interval acceptance and environmental quantities need separate records. |
| ghgp-product-standard | standard | WRI/WBCSD, Product Life Cycle Accounting and Reporting Standard, chapters 6–9. https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf | Functional unit, activity boundary, physical data and compatible allocation. No case-specific resource amounts or ranges. |
