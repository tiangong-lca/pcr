---
pcr_id: pcr.financial-and-related-services-real-estate-services-and-rental-and-leas-e49c6ad0.financial-and-related-services.insurance-claims-adjustment-services
language: en-US
sync_with: pcr.zh-CN.md
status: candidate
---

# Independent initial adjustment of a residential building flood loss

## 1. Scope and Applicability

This PCR covers one initial residential building flood-loss assessment commissioned by a U.S. flood insurer, including a carrier participating in the Write Your Own program, from an external independent adjuster. The adjuster performs the authorized field visit and assessment, prepares the initial building-only adjustment dossier and transmits it to the commissioning insurer. Count one service when the insurer has received and accepted the corresponding completed dossier for the assignment. The insurer retains its coverage, claim decision and payment responsibilities. [Sources: `unsd-cpc3-claims-adjustment` `fifth-circuit-14-31125` `gao-flood-adjustment-2007`]

CPC 3.0 subclass 71620 includes damage assessment and other insurance claims adjustment services. This scope is narrower. Exclude contents and non-flood assessments, desk-only routes, staff and owner-appointed adjusters, separate surveys or valuations, later supplemental or reopened adjustment and appeals, legal advice, underwriting, coverage and insurer settlement decisions, and physical mitigation, restoration or reconstruction. A mixed engagement qualifies only when the initial building-flood service, report and resources are distinguishable. [Sources: `unsd-cpc3-claims-adjustment` `fifth-circuit-14-31125` `fifth-circuit-14-30944` `gao-flood-adjustment-2007`]

Two historical Fifth Circuit records provide case evidence. In No. 14-31125, the insurer appointed an independent adjuster who inspected the damage and provided the recommendation used in the initial building payment. In No. 14-30944, another insurer used an independent adjuster's initial recommendation for its first payment. A later assessment in that case was commissioned by the owner under a separate engagement. The court records substantiate delivered work and insurer reliance. Obtain the actual mandate, accepted dossier version, role, service fees where relevant and environmental inventory from study records. GAO describes the procurement and fee arrangements generically and the separate insurer decision role. [Sources: `fifth-circuit-14-31125` `fifth-circuit-14-30944` `gao-flood-adjustment-2007` `gao-flood-adjustment-fees-2006`]

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.financial-and-related-services-real-estate-services-and-rental-and-leas-e49c6ad0.financial-and-related-services.insurance-claims-adjustment-services |
| classification_refs | CPC 3.0 71620, narrower |
| covered_products | Insurer-commissioned external independent initial field adjustment of one U.S. residential building flood-loss assignment with building coverage in scope with an accepted dossier |
| excluded_products | Insurer staff and owner-appointed work, desk-only services, contents, non-flood damage, generic investigation and valuation, supplemental services, insurer decisions and payments, claim disputes and restoration |
| representative_product | One completed initial building-only flood-loss adjustment evidenced by an insurer-accepted dossier from the independent adjuster |
| production_route | Confirm building-only assignment → perform field assessment → prepare and transmit initial dossier → reconcile insurer acceptance and eligible closeout |
| market_state | Initial independent adjustment delivered and accepted under an insurer's authorized assignment |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Supply the completed initial building flood-loss assessment dossier to the commissioning insurer |
| How much | One accepted completed initial independent field adjustment under one coded residential building-loss assignment |
| How well | Verify the commissioning insurer, independent provider, authorized building and flood scope, performed field work, issue, receipt and insurer acceptance of the matched dossier version. Acceptance concerns completion of the commissioned service. |
| How long or cycle | From authorized assignment through insurer acceptance of the initial dossier, including required revisions and delivery closeout. Trace separate later services independently. |
| reference_flow_link | `accepted_initial_dossier` |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Completed initial independent residential building flood-loss adjustment with insurer-accepted dossier |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | Item(s) |
| Required qualifiers | coded insurer and independent provider, authorized claim and building assignment, eligible flood and building-only scope, confirmed field attendance and aggregate work scope, geographic region and study period, matched issued dossier version, insurer receipt and acceptance, resource and supplier coverage |

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| `measure_initial_adjustment` | reference product | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` | Item(s) | Use cp_dossier to count 1 Item(s) per unique completed and insurer-accepted initial adjustment of the designated residential building and flood-loss assignment. Claim payments, visits, versions and supporting documents add no independent outputs. |
| `measure_field_travel` | field_car_travel | Passenger distance | pkm | Sum verified completed distance for each in-scope traveler by mode. Use documented occupancy to link passenger distance to a vehicle-distance inventory. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Authorized independent provider assignment and identified residential building flood loss requiring an initial onsite adjustment |
| starting_condition_role | foreground_start |
| product_classification_scope | Initial external U.S. residential building flood-loss assessment under an insurer assignment, completed by acceptance of the versioned dossier |
| recursive_input_rule | Treat the existing insurance contract, building and flood loss as starting conditions. Include current resources for the assigned adjustment and integral incremental insurer handover and acceptance, with verified supplier coverage and no duplicate exchanges. |
| upstream_dataset_requirement | Match actual field transport, energy, equipment, digital or other purchased support, supplies and treatment to measured units, geography, period and system coverage. |
| disclosure | Declare independent roles, building-only scope, coded site and case references, actual field work, accepted dossier lineage, overlaps, uncertainty and separately scoped subsequent activities. |

| rule_id | Rule | source_ids |
| --- | --- | --- |
| `include_initial_adjustment` | Include attributable assignment administration, completed field travel and attendance, preparation, transmission, revision and acceptance of the initial dossier. Attribute contracted support and directly required insurer interface work only when measured for this assignment. Keep underlying insurance, insured property, household resources, repair and legal activities outside the boundary. | `fifth-circuit-14-31125` `fifth-circuit-14-30944` `gao-flood-adjustment-2007` `ghgp-product-standard` |
| `separate_acceptance_and_claim_decision` | Require actual received and accepted dossier for the authorized building-only initial assignment. An accepted dossier can qualify with a zero payout if the performed scope and acceptance are evidenced. Keep payment decisions and financial records separate from the output and physical exchanges. Later supplemental, owner-commissioned or contested assessments are separate scopes. | `fifth-circuit-14-31125` `fifth-circuit-14-30944` `gao-flood-adjustment-2007` |
| `track_versions_and_unfinished_work` | Link revisits, required corrections and versions to their original initial assignment. Record incomplete, abandoned and unaccepted assignments with zero qualifying outputs. In a representative cohort include comparable closed unsuccessful work once in the relevant resource pool. | `gao-flood-adjustment-fees-2006` `ghgp-product-standard` |

## 6. Process Inventory Structure

Record performed assignment, field and office work, purchased support, issue and acceptance by activity and role. Use one atomic exchange for each material transport, utility, device, material or service. Add other verified travel modes, actual device or equipment treatment and separate contracted support flows where applicable. Retain travel and work totals with coded references and coarse regions. The building, its damaged parts and insured goods, repair materials and debris, claim payouts, insurance premiums and adjuster fees stay outside the physical inventory. Record any monetary administration, purchase and reimbursement evidence in a commercial ledger. Only an evidenced elementary exchange with an identified compartment enters the foreground elementary inventory.

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| initial_building_adjustment | Assess and deliver one initial building flood-loss adjustment | required | Authorized external onsite building-only flood assessment with received and accepted initial dossier | foreground_production | per reference flow |

### Process: Assess and deliver one initial building flood-loss adjustment (`initial_building_adjustment`)

#### Inputs

##### Product flows

###### Field travel by passenger car (`field_car_travel`)

Include actual completed attributable car trips if material. Match the region, vehicle and occupancy to the transportation inventory.

- Selected flow: Passenger car transport service
- Flow property / unit: Passenger distance / pkm
- Amount rule: Attributed car passenger-kilometres per reference flow from cp_travel.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_travel`
- Source ids: `ghgp-product-standard`

###### Attributable grid electricity (`office_electricity`)

Include actual office and endpoint electricity for the authorized scope. Reconcile meters, equipment charging and purchased-service coverage before allocation.

- Selected flow: Grid electricity
- Flow property / unit: Energy / kWh
- Amount rule: Attributed measured electricity per reference flow from cp_electricity.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_electricity`
- Source ids: `ghgp-product-standard`

###### Field camera production share (`field_camera`)

Where present and material, include the attributable life-cycle production share of the actual separate digital still camera used for field documentation. Record other devices by their actual use.

- Selected flow: Digital still camera
- Flow property / unit: Number of items / Item(s)
- Amount rule: Attributed camera production fraction per reference flow from cp_assets.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_assets`
- Source ids: `ghgp-product-standard`

###### Laptop production share (`laptop_production`)

If material, include the attributable production share of the actual laptop and account for power in its respective energy or supplier inventory.

- Selected flow: Laptop computer
- Flow property / unit: Number of items / Item(s)
- Amount rule: Attributed laptop production fraction per reference flow from cp_assets.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_assets`
- Source ids: `ghgp-product-standard`

###### Hosted case management service (`hosted_case_service`)

Include actual material supplier service for preparing or issuing the dossier where its service-hour unit and covered infrastructure match. Report other commissioned support separately in its own verified unit.

- Selected flow: Hosted case management service
- Flow property / unit: Time / h
- Amount rule: Attributed verified case-service hours per reference flow from cp_hosting.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_hosting`
- Source ids: `ghgp-product-standard`

###### Office paper consumed (`office_paper`)

Include paper actually consumed for covered preparation, issue or acceptance work.

- Selected flow: Office printer paper
- Flow property / unit: Mass / kg
- Amount rule: Attributed consumed paper mass per reference flow from cp_materials.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_materials`
- Source ids: `ghgp-product-standard`

#### Outputs

##### Product flows

###### Completed and accepted initial dossier (`accepted_initial_dossier`)

Use the insurer's acceptance record tied to the issued version, field evidence and the authorized building-only assignment. Count that assignment once.

- Selected flow: Completed initial independent residential building flood-loss adjustment with insurer-accepted dossier
- Flow property / unit: Number of items / Item(s)
- Amount rule: 1 Item(s)
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_dossier`
- Source ids: `unsd-cpc3-claims-adjustment` `fifth-circuit-14-31125` `fifth-circuit-14-30944`

##### Waste flows

###### Separately collected waste office paper (`office_paper_waste`)

Include actual attributable waste office paper transferred separately to documented treatment. Record other wastes using separate matching exchanges.

- Selected flow: Separately collected waste office paper
- Flow property / unit: Mass / kg
- Amount rule: Attributed waste paper mass per reference flow from cp_materials.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_materials`
- Source ids: `ghgp-product-standard`

## 7. Allocation and Co-product Handling

| rule_id | Rule | source_ids |
| --- | --- | --- |
| `subdivide_resource_pools` | Assign direct trips, time, materials and purchased services to the same building-loss assignment first. Separate contents, mixed-peril, other cases and later work. Allocate common loads by matched measured equipment use, workspace hours, actual service workload or journey basis. Reconcile total, attributed and residual amounts for each matched period. | `gao-flood-adjustment-2007` `ghgp-product-standard` |
| `reconcile_trip_and_supplier` | Attribute actual travel once. Subdivide multi-assignment trips with a documented leg or workload driver and reconcile travel, supplier and expense records. Match equipment production, power, hosted services and any field support to the same boundaries and remove double coverage. | `ghgp-product-standard` |
| `separate_assignment_outcomes` | Treat visits, drafts, reports and supporting files as components of one service. Distinguish later assignments and insurer operations. Use fees, claim values, payments and reimbursements as contextual trace records, and derive resource shares from actual activity or other physically causal records. | `fifth-circuit-14-30944` `gao-flood-adjustment-fees-2006` `ghgp-product-standard` |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_dossier | initial_building_adjustment | accepted_initial_dossier | Assignment, delivery and acceptance records | coded insurer and provider, building and assignment keys, authorized boundary, completion and field attendance evidence, initial version and issue, receipt, acceptance and outside-scope flags | Reconcile contracted scope, actual work and provider transmission with insurer acceptance of the same version. Link revisions and separate later scopes and payment evidence. | Item(s) | each assignment and revision | authorized work through accepted initial closeout | regional assignment and insurer interface | per reference flow | assignment authorization and versioned receipt/acceptance and evidence of performed onsite work |
| cp_travel | initial_building_adjustment | field_car_travel | Travel and work records | coded journey and assignment links, completed mode and leg, distance and occupancy, supplier or reimbursement reference, allocated trip share | Verify actual trip legs and link to the in-scope work. Separate commuter and other work, deduplicate travel and payment records. | pkm | per actual leg | completed attributable field travel | broad transport region | per reference flow | traceable leg distance, mode, completion, allocation and applicable occupancy evidence |
| cp_electricity | initial_building_adjustment | office_electricity | Electricity meters and usage | measured kWh, provider region and supply, meter and interval, device or workspace usage and same-pool totals | Trace actual endpoint and office loads, remove nested and supplier overlaps, allocate remaining metered quantities by measured drivers. | kWh | each meter or coverage period | attributable field support and report work | provider and any included sites by region | per reference flow | readings, work usage and balance checks |
| cp_assets | initial_building_adjustment | field_camera, laptop_production | Equipment register and case workload | actual device type, match to production inventory and measured use, available life and total use, supplier overlap, later treatment if material | Record actual used equipment production share, allocate by documented use, and reconcile remaining life and supplier coverage. | Item(s) | for each device and interval | documented use and life scope | regions of usage and equipment supply | per reference flow | device record, evidence of usage and matched production inventory |
| cp_hosting | initial_building_adjustment | hosted_case_service | Supplier scope and service utilization | actual service-hour definition and metered units, included servers, power and network, workload scope, applicable interval and geography | Match real usage to the verified supplier unit and record coverage. Keep other supplied work and overlapping energy separate. | h | each supplier and work period | actual attributed hosting and support intervals | included supplier operating regions | per reference flow | supplier scope, documented use and overlap evidence |
| cp_materials | initial_building_adjustment | office_paper, office_paper_waste | Material issue and waste transfer records | actual grade, issued amount, weight, use assignment, separated waste and treatment scope | Match use and treatment to work records and use weighed mass or documented unit mass. Reconcile measured waste boundaries. | kg | each issue or transfer | work and relevant treatment periods | included work and treatment regions | per reference flow | inventory and weighing records, actual documented treatment |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- |
| `count_initial_dossiers` | accepted_initial_dossier | Count each unique qualifying initial completed dossier tied to authorized onsite work and documented insurer acceptance. Remove duplicate versions, added claim categories and other assignments. | cp_dossier | accepted initial dossiers in Item(s) | `fifth-circuit-14-31125` `fifth-circuit-14-30944` `gao-flood-adjustment-2007` |
| `attribute_travel` | field_car_travel | Sum evidenced included passenger distances. Reconcile same-trip allocation with documented distance and occupancy before converting to any vehicle-based inventory. | cp_travel | attributed pkm | `ghgp-product-standard` |
| `attribute_other_resources` | office_electricity, field_camera, laptop_production, hosted_case_service, office_paper, office_paper_waste | Add direct quantities to remaining measured resource pools multiplied by the attributable driver share of the pool's positive total. Match same period, scope and numerator unit. Deduplicate metered and supplier exchanges. | cp_electricity, cp_assets, cp_hosting, cp_materials | attributable resources in exchange-specific units | `ghgp-product-standard` |
| `normalize_resources` | all inventory rows | Divide attributable exchange quantities by the positive count of qualifying accepted dossiers for the same scope. Use actual assignment resources for one dossier. For a documented comparable closed cohort, sum included successful and unsuccessful work once and divide by its accepted dossier count. | cp_dossier, attributed exchange quantities | exchange quantities per reference flow | `ghgp-product-standard` |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| `quality_acceptance` | accepted_initial_dossier | Verify independent appointment, assigned building-only flood scope, actual field attendance, matched issued version, receipt and insurer acceptance. Record claim outcomes separately. A generic file status, estimate or payment alone is insufficient. | cp_dossier and traceable provider and insurer records |
| `quality_resource_scope` | all inventory rows | Require documented actual activity and quantities for material travel, equipment, energy, support and treatment. Trace allocated resources and disclose material gaps, unsupported identities and sensitivity. | cp_travel, cp_electricity, cp_assets, cp_hosting, cp_materials and pool balances |
| `quality_case_privacy` | all inventory rows | Use pseudonymous links and coarse study geography. Keep exact sites, private parties, photos, insurance amounts and private claim contents outside the analytical dataset. | coded ledger and controlled evidence references |

## 9. Validation Rules

| rule_id | Rule | source_ids |
| --- | --- | --- |
| `validate_initial_field_scope` | Verify the insurer's authorization, independent service provider and actual initial residential building flood-loss onsite work. Reject unsupported scopes and separate contents, owner-commissioned work, supplemental or later adjustment, insurance decisions and restoration. | `unsd-cpc3-claims-adjustment` `fifth-circuit-14-31125` `fifth-circuit-14-30944` `gao-flood-adjustment-2007` |
| `validate_dossier_count` | Verify 1 Item(s) per unique authorized initial adjustment with matching receipt and acceptance. Reconcile revisions, return visits and duplicate documents. Preserve the same basis for a qualifying zero-payment case. | `fifth-circuit-14-31125` `gao-flood-adjustment-2007` |
| `validate_resource_inventory` | Check actual material exchanges, units and a positive matched denominator. Confirm no overlap across all activity, travel, supplier, meter and reimbursement records. Withhold completeness while a material measurement or allocation gap remains. | `ghgp-product-standard` |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | One accepted external initial residential building flood-loss adjustment dossier |
| downstream_use | Background service input for a matching U.S. insurer-commissioned onsite initial building-only adjustment with comparable resources |
| allowed_use | Completed and accepted initial external assignments or a documented cohort of comparable closed adjustments |
| excluded_use | Insurance policies, compensation or coverage decisions, contents, owner-appointed and supplemental assessments, flood repair and generic consulting |
| required_metadata | Coded case, parties and building, authorized scope, coarse region, field and resource coverage, dossier version and acceptance, timing, exclusions and suppliers |
| required_quality_disclosure | Missing actual measurements or identities, work mode and travel, co-activity and allocation, documented scope and dossier closure |
| update_trigger | Change in eligible loss scope, provider or insurer relationship, work mode, acceptance, region, equipment or material supplier coverage |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-claims-adjustment | official_guidance | UNSD, CPC Version 3.0 Explanatory Notes, 30 June 2025, printed p. 393, subclass 71620. https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=393 | Includes damage assessment and insurance claims adjustment services. |
| fifth-circuit-14-31125 | literature | U.S. Court of Appeals for the Fifth Circuit, unpublished opinion No. 14-31125, 15 January 2016, Background, pp. 2–3. https://www.ca5.uscourts.gov/opinions/unpub/14/14-31125.0.pdf#page=2 | Historical independent insurer-assigned field inspection and recommendation used in the initial building loss payment. Later events and contents are separate. Exact service contract, acceptance file and physical amounts require study evidence. |
| fifth-circuit-14-30944 | literature | U.S. Court of Appeals for the Fifth Circuit, opinion No. 14-30944, 6 August 2015, Background, pp. 2–3. https://www.govinfo.gov/content/pkg/USCOURTS-ca5-14-30944/pdf/USCOURTS-ca5-14-30944-0.pdf#page=2 | Separate historical insurer-dispatched initial independent recommendation and initial payment, distinct from a later owner-appointed assessment. No actual study-mode inventory, private adjustment fee or exact acceptance file. |
| gao-flood-adjustment-2007 | literature | U.S. GAO, GAO-08-28, December 2007, Background and Figure 1, Key Flood Insurance Claims Processing Steps on Flood-Damaged Properties. https://www.gao.gov/assets/a270819.html | Historical insurer contracting of independent adjusters, submitted report and separate insurer decision. No study-case contract or equipment inventory. |
| gao-flood-adjustment-fees-2006 | literature | U.S. GAO, GAO-07-169, December 2006, PDF p. 19, printed p. 13, role descriptions and fee discussion. https://www.gao.gov/assets/gao-07-169.pdf#page=19 | Historical service and separate adjuster compensation practice. Supplies no case-specific fee or physical quantity. |
| ghgp-product-standard | standard | WRI/WBCSD, Product Life Cycle Accounting and Reporting Standard, chapters 6–9. https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf | Functional boundary, physical measurement and resource allocation. No case-specific values. |
