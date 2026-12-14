---
pcr_id: pcr.business-and-production-services.professional-technical-and-business-services-except-research-developmen-146375cf.website-hosting-services
language: en-US
status: candidate
content_maturity: authored_methodology
sync_with: pcr.zh-CN.md
---

# Website hosting services

## 1. Scope and Applicability

This category covers provision of infrastructure hosting a customer website and related files with fast, reliable Internet connection: single-server shared or dedicated capacity with client-owned application responsibility, and bundled website/application management including consulting, customization, integration and e-commerce workflows. Vendors, operating systems and deployment styles do not restrict the category. Security, reliability and scalable traffic capacity qualify the service. Source `un-cpc3-2025` establishes classification scope only.

Separate functional strata before pooling: unmanaged shared hosting; unmanaged dedicated hosting; managed website hosting with any contracted design, migration, customization or integration. E-commerce scope may include storefront/catalogue/cart, order processing, fulfillment interfaces, procurement, invoicing, transaction processing, CRM and back-end data warehouse/database migration. Include actual resources of the promised bundle; sales value and claimed customer benefits are not delivered hosting quantities.

Standalone software development, general managed application provisioning, colocation of client hardware, generic cloud infrastructure, stand-alone data storage/management and client network management have different boundaries. Their actual upstream inputs can remain attributable to hosting. Consumer devices and downstream shopping/physical fulfillment are separately declared scenarios where required by the study, rather than silently added to provider hosting. These are candidate operational rules; ITU guidance supports service lifecycle screening, not universal equipment lives or environmental intensity.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.professional-technical-and-business-services-except-research-developmen-146375cf.website-hosting-services |
| classification_refs | CPC 3.0 83151 |
| covered_products | Unmanaged shared/dedicated website hosting; managed website and related application bundles |
| excluded_products | Standalone development; general SaaS; colocation alone; generic IaaS/PaaS; standalone data management; client network management |
| representative_product | One qualified customer website hosting subscription-year with declared bundle |
| production_route | Qualification and deployment → hosting and traffic delivery → management/support → finite settlement and waste routes |
| market_state | Business-to-business or retail service supplied across providers; no provider default |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Host the named customer website/files with the contracted software responsibility and bundled functions |
| How much | One accepted hosting subscription-year for the declared website configuration; quantity Q is the finite positive number of equivalent accepted subscription-years in the original cohort |
| How well | Declare availability, security, response/throughput, traffic profile, storage, backup/restore and scalability commitments plus responsibility split and acceptance evidence; GB stored alone cannot establish equivalence |
| How long or cycle | One specified annual contract interval with actual start/end and leap-day treatment; partial intervals need evidenced equivalence and declared fractions |
| reference_flow_link | website_hosting_output |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Qualified website hosting subscription-year |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | Item(s) |
| Required qualifiers | website/configuration and annual interval; shared/dedicated and client/provider ownership; software responsibility; managed bundle functions and finite follow-up; traffic distribution and peak; availability/security/response/scaling acceptance; backup retention and restore; supplier boundaries and exclusions; cohort Q and failed-work responsibility; study geography and period |

Declare all qualifiers in the foreground package. Count support establishes only a countable unit: the hosting service identity UUID is unresolved and must not be inferred from the count property. Output `website_hosting_output` is fixed at one; collect original Q separately.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| service_basis | reference and cohort | Number of items | Item(s) | q_i = attributed cohort input / original Q; Q finite positive. Do not divide by requests, GB or labour hours instead. Output is 1 Item(s). |
| energy_conversion | electricity rows | Net calorific value | MJ | Meter kWh ×3.6 = MJ; integrated W×h/1000 = kWh before ×3.6. Align intervals and subtract known overlaps. |
| stock_basis | hardware and chemicals | native item or mass | Item(s) or kg per individual row | Keep physical asset N0, each manufacture portion's original native equivalent N_initial, or original chemical lot mass and posting state separately; vector components retain their own units. No arbitrary per-server mass or universal life. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Original contract, site, infrastructure ownership, stock histories, supplier coverage and existing carried burdens |
| starting_condition_role | Activity attribution and history boundary; not burden-free infrastructure |
| product_classification_scope | UN website hosting including unmanaged and bundled managed strata |
| recursive_input_rule | A purchased managed-hosting input may replace only its verified covered functions. Retain supplier identity, reference S and disjoint residual boundary; stop recursion at that verified dataset, never at a flow name. |
| upstream_dataset_requirement | Supplier reference quantity/unit, geography/time, hardware manufacture/life allocation, energy generation/delivery losses, cooling/power/backup, networks, software/support and waste coverage; blanks remain gaps |
| disclosure | Report every provider/function/phase inclusion or evidenced exclusion; these candidate rules request screening and do not declare universal capital or treatment defaults |

| rule_id | Rule | source_ids |
| --- | --- | --- |
| hosting_boundary | Include attributable server/storage/network manufacture, deployment, migration/testing, operation, backups, redundancy, security, software development/maintenance, management, office/support and actual travel/logistics. Client-owned software responsibilities remain explicit; client ownership is not itself evidence of zero attributed hardware. Screen building and cooling/power infrastructure manufacture with separate disclosure and sensitivity if excluded. | itu-l1410-2024; un-cpc3-2025 |
| supplier_partition | For every purchased service mark included and excluded resource/phase fields. Metered foreground equipment energy, facility overhead and purchased full hosting cannot overlap. A complete-server supplier already covering its SSD forbids an additional SSD manufacture posting; use verified disjoint configuration boundaries, never arbitrary subtraction from a supplier vector. PUE is not an extra flow if whole-facility electricity is already recorded. Supplier non-disclosure remains unresolved, not zero. | itu-l1410-2024 |
| route_completeness | Cards below are specific candidate routes, not a universal recipe. Confirm actual hardware configurations, fuel and refrigerant chemistry, batteries, water, waste routes and support travel. Add individual cards/protocols for other actual species/routes (e.g. a different refrigerant, NOx or wastewater discharge) before claiming completeness; never hide them in an aggregate flow. Missing actual identities or fates remain scoped gaps. | itu-l1410-2024 |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| hosting_ops | Hosting infrastructure and delivery | required | Actual attributable route; purchased service replaces only verified covered resources | Foreground producer | Original Q equivalent accepted hosting subscription-years; output 1 Item(s) |
| bundle_work | Bundled development, customization and integration | required | Actual attributable route; purchased service replaces only verified covered resources | Attributed subprocess | Original Q equivalent accepted hosting subscription-years; output 1 Item(s) |
| support_work | Management, finite follow-up and provider support | required | Actual attributable route; purchased service replaces only verified covered resources | Attributed subprocess | Original Q equivalent accepted hosting subscription-years; output 1 Item(s) |
| treatment | Actual completed waste treatment | conditional | Actual attributable route; purchased service replaces only verified covered resources | Attributed subprocess | Original Q equivalent accepted hosting subscription-years; output 1 Item(s) |

### Process: Hosting infrastructure and delivery (`hosting_ops`)

#### Inputs

##### Product flows

###### Alternating current (`it_electricity`)

Include only the actual attributable exchange on the specified route. Read calibrated submeters; reconcile CPU, memory, storage and I/O attribution against power and reservation records

- Selected flow: Electricity, alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` / MJ
- Amount rule: 3.6 × attributed IT kWh / Q
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_it_electricity`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_it_electricity)
  - Upper: max(H_it_electricity)
  - Unit: MJ
  - Basis: Per reference flow, independently screened by qa_matched_records for it_electricity
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Alternating current (`facility_electricity`)

Include only the actual attributable exchange on the specified route. Reconcile whole-site purchased electricity to IT and non-IT with disjoint meters; never multiply whole-site by PUE

- Selected flow: Electricity, alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` / MJ
- Amount rule: 3.6 × attributed non-IT facility kWh / Q
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_facility_electricity`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_facility_electricity)
  - Upper: max(H_facility_electricity)
  - Unit: MJ
  - Basis: Per reference flow, independently screened by qa_matched_records for facility_electricity
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Rack server, declared configuration (`server_manufacture`)

Include only the actual attributable exchange on the specified route. Inspect asset/stock register and compatible manufacture dataset; exclude already-covered SSD/switch from server boundary

- Selected flow: Rack server, declared configuration
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: Eligible native manufacture draw only: N_remaining × d/C_remaining / Q; otherwise post the separate carried vector once
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_server_manufacture`
- Sources: `itu-l1410-2024`

###### Solid-state drive, declared capacity and technology (`ssd_manufacture`)

Include only the actual attributable exchange on the specified route. Inspect asset/stock register and compatible manufacture dataset; exclude already-covered SSD/switch from server boundary

- Selected flow: Solid-state drive, declared capacity and technology
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: Eligible native manufacture draw only: N_remaining × d/C_remaining / Q; otherwise post the separate carried vector once
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_ssd_manufacture`
- Sources: `itu-l1410-2024`

###### Ethernet network switch, declared configuration (`switch_manufacture`)

Include only the actual attributable exchange on the specified route. Inspect asset/stock register and compatible manufacture dataset; exclude already-covered SSD/switch from server boundary

- Selected flow: Ethernet network switch, declared configuration
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: Eligible native manufacture draw only: N_remaining × d/C_remaining / Q; otherwise post the separate carried vector once
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_switch_manufacture`
- Sources: `itu-l1410-2024`

###### Lead-acid backup battery, declared capacity (`backup_battery_manufacture`)

Include only the actual attributable exchange on the specified route. Inspect asset/stock register and compatible manufacture dataset; exclude already-covered SSD/switch from server boundary

- Selected flow: Lead-acid backup battery, declared capacity
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: Eligible native manufacture draw only: N_remaining × d/C_remaining / Q; otherwise post the separate carried vector once
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_backup_battery_manufacture`
- Sources: `itu-l1410-2024`

###### Internet data transit service, declared delivery segment (`network_transfer`)

Include only the actual attributable exchange on the specified route. Reconcile traffic counters and carrier scope; 10^9 bytes = 1 GB; no generic kgCO2/GB default

- Selected flow: Internet data transit service, declared delivery segment
- Flow property / unit: Data quantity / GB
- Amount rule: Attributed segment GB / Q, with fixed/reserved access recorded by supplier coverage
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_network_transfer`
- Sources: `itu-l1410-2024`

###### Managed website hosting subscription-year, declared supplier bundle (`purchased_hosting`)

Include only the actual attributable exchange on the specified route. Read full supplier methodology and reference before replacing own resource rows; missing coverage stays a gap

- Selected flow: Managed website hosting subscription-year, declared supplier bundle
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: Attributed equivalent purchased subscription-years / Q; only disjoint substituted coverage
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_purchased_hosting`
- Sources: `itu-l1410-2024`

###### Diesel fuel (`diesel`)

Include only the actual attributable exchange on the specified route. Balance tank weights or calibrated volume conversion; assign test/standby and outage fuel without duplicating grid power

- Selected flow: Diesel fuel
- Flow property / unit: Mass / kg
- Amount rule: Actual consumed diesel attributed to hosting / Q
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_diesel`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_diesel)
  - Upper: max(H_diesel)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for diesel
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Tap water, cooling makeup (`cooling_water`)

Include only the actual attributable exchange on the specified route. Meter makeup rather than internal recirculation; reconcile actual evaporation and blowdown; unresolved fates disclosed

- Selected flow: Tap water, cooling makeup
- Flow property / unit: Mass / kg
- Amount rule: Attributed makeup mass / Q
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_cooling_water`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_cooling_water)
  - Upper: max(H_cooling_water)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for cooling_water
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### 1,1,1,2-Tetrafluoroethane (R134a), virgin supply (`r134a_new`)

Include only the actual attributable exchange on the specified route. Weigh new cylinders and charge; distinguish recovered recharge with paired transfer and no new manufacture; only if actual chemistry matches

- Selected flow: 1,1,1,2-Tetrafluoroethane (R134a), virgin supply
- Flow property / unit: Mass / kg
- Amount rule: Virgin new supply consumed or irreversibly lost, eligible unposted manufacture only / Q
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_r134a_new`
- Sources: `itu-l1410-2024`

#### Outputs

##### Product flows

###### Qualified website hosting subscription-year (`website_hosting_output`)

Include only the actual attributable exchange on the specified route. Join contract and monitoring records; reconcile accepted qualifying intervals, not bills alone

- Selected flow: Qualified website hosting subscription-year
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: 1 Item(s)
- Value mode: `fixed_value`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `source_rule`
- Collection protocol: `cp_website_hosting_output`
- Sources: `un-cpc3-2025`
- Range: Reference output normalization check
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: 1
  - Upper: 1
  - Unit: Item(s)
  - Basis: Qualified reference output per reference flow
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

##### Waste flows

###### Recovered R134a refrigerant waste (`r134a_waste`)

Include only the actual attributable exchange on the specified route. Weigh recovery and custody documents; generation makes zero supplier calls; reusable recovered stock is not waste

- Selected flow: Recovered R134a refrigerant waste
- Flow property / unit: Mass / kg
- Amount rule: Generated waste mass attributed to original generating Q / Q
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_r134a_waste`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_r134a_waste)
  - Upper: max(H_r134a_waste)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for r134a_waste
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Spent lead-acid backup battery (`battery_waste`)

Include only the actual attributable exchange on the specified route. Inspect battery chemistry and weigh retired units; do not infer lithium-ion route or lifetime-share treatment

- Selected flow: Spent lead-acid backup battery
- Flow property / unit: Mass / kg
- Amount rule: Actual retired battery waste / original responsible Q
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_battery_waste`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_battery_waste)
  - Upper: max(H_battery_waste)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for battery_waste
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Waste printed circuit board (`pcb_waste`)

Include only the actual attributable exchange on the specified route. Weigh separated boards; avoid counting the same mass in whole-equipment waste; evidence actual authorized route

- Selected flow: Waste printed circuit board
- Flow property / unit: Mass / kg
- Amount rule: Actual generated board waste / original responsible Q
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_pcb_waste`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_pcb_waste)
  - Upper: max(H_pcb_waste)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for pcb_waste
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Cooling tower blowdown wastewater (`cooling_blowdown`)

Include only the actual attributable exchange on the specified route. Measure blowdown separately from evaporation; verify sewer acceptance and treatment boundary

- Selected flow: Cooling tower blowdown wastewater
- Flow property / unit: Mass / kg
- Amount rule: Generated blowdown mass attributed / original Q
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_cooling_blowdown`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_cooling_blowdown)
  - Upper: max(H_cooling_blowdown)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for cooling_blowdown
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

##### Elementary flows

###### Carbon dioxide, fossil, to air (`diesel_co2`)

Include only the actual attributable exchange on the specified route. Use species-specific carbon measurement/balance; no supplier expansion; NOx/N2O require their own measured or validated engine model cards

- Selected flow: Carbon dioxide, fossil, to air
- Flow property / unit: Mass / kg
- Amount rule: Measured species emission or fuel carbon oxidation balance ×44/12, attributed / Q
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_diesel_co2`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_diesel_co2)
  - Upper: max(H_diesel_co2)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for diesel_co2
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### 1,1,1,2-Tetrafluoroethane (R134a), to air (`r134a_air`)

Include only the actual attributable exchange on the specified route. Reconcile separate compartments; circuit residual is not automatically air; unknown fate remains explicit

- Selected flow: 1,1,1,2-Tetrafluoroethane (R134a), to air
- Flow property / unit: Mass / kg
- Amount rule: Only evidenced air loss attributed / Q
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_r134a_air`
- Sources: `itu-l1410-2024`

### Process: Bundled development, customization and integration (`bundle_work`)

#### Inputs

##### Product flows

###### Alternating current (`bundle_electricity`)

Include only the actual attributable exchange on the specified route. Meter build/test environment and developer workspace; include e-commerce integration and all failed work responsibility

- Selected flow: Electricity, alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` / MJ
- Amount rule: 3.6 × deployment/development/test electricity attributed / original Q
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_bundle_electricity`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_bundle_electricity)
  - Upper: max(H_bundle_electricity)
  - Unit: MJ
  - Basis: Per reference flow, independently screened by qa_matched_records for bundle_electricity
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Contracted website customization and integration package (`customization_service`)

Include only the actual attributable exchange on the specified route. Read subcontract records and full supplier coverage; use only for actual external work; internal labour is a nonexchange activity register

- Selected flow: Contracted website customization and integration package
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: Accepted matching purchased packages attributed / original Q
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_customization_service`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_customization_service)
  - Upper: max(H_customization_service)
  - Unit: Item(s)
  - Basis: Per reference flow, independently screened by qa_matched_records for customization_service
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

### Process: Management, finite follow-up and provider support (`support_work`)

#### Inputs

##### Product flows

###### Alternating current (`support_electricity`)

Include only the actual attributable exchange on the specified route. Link internal monitoring, restore/security fixes and finite contractual follow-up to actual performing devices and meters; measure internal resource work directly

- Selected flow: Electricity, alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` / MJ
- Amount rule: 3.6 × actual support/office electricity attributed / original Q
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_support_electricity`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_support_electricity)
  - Upper: max(H_support_electricity)
  - Unit: MJ
  - Basis: Per reference flow, independently screened by qa_matched_records for support_electricity
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Laptop computer, declared configuration (`laptop_manufacture`)

Include only the actual attributable exchange on the specified route. Inspect support equipment register; allocate manufacture separately from operational electricity and preserved carried vectors

- Selected flow: Laptop computer, declared configuration
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: Eligible native manufacture item-equivalent draw / original Q only; this Item(s) row is zero if no native-eligible portion remains. Carried V_allocated / original Q is a separate direct posting in its original component units, not this row amount, and makes zero manufacture supplier calls
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_laptop_manufacture`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_laptop_manufacture)
  - Upper: max(H_laptop_manufacture)
  - Unit: Item(s)
  - Basis: Per reference flow, independently screened by qa_matched_records for laptop_manufacture
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Website security software subscription, declared annual package (`software_service`)

Include only the actual attributable exchange on the specified route. Inspect actual licensed service and supplier development/support boundary; no assumption that license fees are environmental quantities

- Selected flow: Website security software subscription, declared annual package
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: Attributed equivalent software subscription-years / original Q
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_software_service`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_software_service)
  - Upper: max(H_software_service)
  - Unit: Item(s)
  - Basis: Per reference flow, independently screened by qa_matched_records for software_service
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Passenger rail transport, declared route and class (`rail_travel`)

Include only the actual attributable exchange on the specified route. Use traveled route/ticket and attendance evidence; unused fees are not passenger-km; different travel modes need separate cards

- Selected flow: Passenger rail transport, declared route and class
- Flow property / unit: Passenger transport distance / passenger-km
- Amount rule: Actual attributable passengers × route km / original Q
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_rail_travel`
- Sources: `itu-l1410-2024`

### Process: Actual completed waste treatment (`treatment`)

#### Inputs

##### Product flows

###### R134a oil separation, batch distillation and dehydration service (`r134a_reclamation`)

Use only where the operator confirms this actual route for segregated recovered R134a with measured identity, oil, moisture and other-refrigerant contamination within that plant's documented acceptance envelope. The route begins at receipt/weighing into the reclamation batch and includes oil separation/filtration, batch distillation, condensation, dehydration, product testing, contained transfers and actual vent capture. It ends at tested distillate and separately weighed oil/still bottoms, collected noncondensables and spent filter/dryer media at the plant exit or named residual holding point; measured direct releases remain in the supplier vector. The completed-input reference S is finite positive kg of original eligible feed completing these operations, not kg of distillate or merely received feed. Include actual energy, reagents/media and their upstream supply in that supplier scope. Offsite collection transport, offsite residual/noncondensable destruction and further off-spec product reprocessing are excluded unless separately verified and modelled; unresolved downstream quantities/fates remain gaps. Other refrigerants, mixed feeds or destruction routes require distinct cards. This is a conditional foreground route defined by its owned protocol, not an ITU technology default, yield or recycling credit.

- Selected flow: R134a oil separation, batch distillation and dehydration service
- Flow property / unit: Mass / kg
- Amount rule: Completed original eligible feed mass for this exact route attributed to the original generating cohort / original Q; S is finite positive kg completed original feed; pending/scenario portions separate
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_r134a_reclamation`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_r134a_reclamation)
  - Upper: max(H_r134a_reclamation)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for r134a_reclamation
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Mechanical breaking and physical separation of spent lead-acid backup batteries (`leadacid_recycling`)

Use only for the actual enclosed mechanical-breaking and physical-separation route, with intact spent lead-acid batteries of recorded wet mass and documented electrolyte/contaminant acceptance; other battery chemistries are ineligible. Entry is weighed battery receipt to the breaker. Include enclosed breaking, electrolyte drainage, separation and washing of lead/paste and plastic fractions, dust capture, process-water handling and the actual energy/reagent upstream supply. Exit is separately measured lead/paste fraction, drained electrolyte, washed polypropylene fraction, separator/contaminated residues, captured dust and wastewater at identified plant holding/handoff points; direct releases are retained in the supplier vector. Completed-input S is finite positive kg of original wet batteries whose breaking/separation has completed, not kg recovered lead. This card does not include downstream lead smelting/refining, electrolyte neutralization/regeneration, plastic remelting, wastewater final treatment or residual disposal; each actual downstream route needs distinct verified coverage or an explicit open gap. Completion here proves this pretreatment stage only, not final recycling of all fractions. No assumed yields or avoided-production credits. This conditional route is owned by its foreground protocol; the ITU citation supports lifecycle screening only.

- Selected flow: Mechanical breaking and physical separation of spent lead-acid backup batteries
- Flow property / unit: Mass / kg
- Amount rule: Completed original eligible feed mass for this exact route attributed to the original generating cohort / original Q; S is finite positive kg completed original feed; pending/scenario portions separate
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_leadacid_recycling`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_leadacid_recycling)
  - Upper: max(H_leadacid_recycling)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for leadacid_recycling
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Dry shredding, magnetic and electrostatic separation of depolluted printed circuit boards (`pcb_treatment`)

Use only where the actual operator receives depolluted printed circuit boards with batteries and separately hazardous components already removed and documented, composition/moisture and dust hazards accepted by the plant. Unknown upstream depollution is a gap. Entry is weighed eligible boards at the dry shredder. Include dry shredding, magnetic removal of ferrous metal, electrostatic metal/nonmetal separation, dust extraction/filtration, contained fraction handling and actual energy/media upstream supply. Exit is weighed ferrous fraction, copper-rich nonferrous concentrate, resin/glass-rich fraction and captured filter dust at identified handoff/holding points; direct releases remain in the supplier vector. Completed-input S is finite positive kg of the original eligible board feed completing those steps. Exclude upstream collection/depollution and downstream smelting/refining, resin/glass treatment and dust/residue disposal unless independently covered with distinct route inputs. A metal concentrate is not refined recovered metal; retain unknown downstream fates, no assumed yields or recycling credits. Wet leaching, pyrolysis or another separator train needs a distinct card. This is a conditional foreground protocol route, not an ITU technology prescription.

- Selected flow: Dry shredding, magnetic and electrostatic separation of depolluted printed circuit boards
- Flow property / unit: Mass / kg
- Amount rule: Completed original eligible feed mass for this exact route attributed to the original generating cohort / original Q; S is finite positive kg completed original feed; pending/scenario portions separate
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_pcb_treatment`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_pcb_treatment)
  - Upper: max(H_pcb_treatment)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for pcb_treatment
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Cooling blowdown hydroxide precipitation, ferric-chloride coagulation, settling and filter-press service (`wastewater_treatment`)

Use only where the actual plant applies sodium-hydroxide pH adjustment/precipitation followed by ferric-chloride coagulation/flocculation, gravity settling and filter-press sludge dewatering to sampled cooling blowdown accepted for this train. Record metals/solids, pH, salinity, biocides and other contaminants plus the plant's demonstrated acceptance and effluent requirements; this train is not assumed to remove dissolved salts or every biocide. Entry is weighed accepted blowdown feed to the treatment batch. Include actual sodium hydroxide and ferric chloride, any separately identified flocculant, energy/water, their upstream supply, direct releases and recycle-loop reconciliation. Exit is clarified liquid and dewatered sludge cake, plus measured other residues/releases at identified plant exit/holding points. Completed-input S is finite positive kg original blowdown completing the whole named train, not kg clarified water and not receipt alone. Exclude upstream conveyance, downstream polishing/final discharge and sludge/residual transport/disposal unless separately verified; their missing fate or treatment coverage remains a gap. Different chemistry or biological/membrane routes need separate cards; no default doses, removal efficiencies or credits. This route is conditionally defined by its foreground protocol; ITU supports lifecycle screening only.

- Selected flow: Cooling blowdown hydroxide precipitation, ferric-chloride coagulation, settling and filter-press service
- Flow property / unit: Mass / kg
- Amount rule: Completed original eligible feed mass for this exact route attributed to the original generating cohort / original Q; S is finite positive kg completed original feed; pending/scenario portions separate
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_wastewater_treatment`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_wastewater_treatment)
  - Upper: max(H_wastewater_treatment)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for wastewater_treatment
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

## 7. Allocation and Co-product Handling

| rule_id | Rule | source_ids |
| --- | --- | --- |
| allocation_order | Subdivide measured activities first, then justify pool-specific physical drivers. For each positive pool P, weights w_j must be finite nonnegative with finite D=sum(w_j)>0; attributed P_j=P*w_j/D and sum P_j=P. Known zero P bypasses division; unknown P or D is not zero. Use consistent recipients for associated inventory. Subscription, transaction, traffic or capacity drivers need measured causal/functional justification and sensitivity; no single CPU/GB driver represents every hosting resource. | itu-l1410-2024; ghg-product-2011 |
| idle_and_failures | Split load-dependent work from fixed/reserved capacity and overhead. Include redundancy, powered idle, unused reserved capacity, failed builds/migrations, cancelled deployment and rework. Assign their resources to actual accepted responsible cohorts by documented contracts, reservation windows and causal failure responsibility. A zero-output job is never the final burden sink; if no finite positive responsible Q is evidenced, retain an unresolved responsibility gap. Do not shift all idle to busy users or allocate every shared resource by bytes without evidence. | itu-l1410-2024 |
| asset_history | Retain original physical asset quantity N0 and configuration; for each manufacture portion separately retain its original native manufacturing equivalent N_initial, own unit/supplier stage and production reference, phases, original capacity C0, all historical recipients and postings, remaining capacity C and remaining native eligible N or carried vector V. A portion is mutually exclusively finalized, unexpanded native eligible, or already-expanded carried vector. Native draw=N_remaining*d/C; carried draw=V_remaining*d/C directly in its component units; d must not exceed C; native manufacture draw cannot exceed remaining N, and carried vector draw obeys the componentwise fraction/conservation rule below. C, physical N0 and original manufacturing equivalent N_initial are distinct. Physical stock/asset transfers with finalized or carried manufacture are nonexpandable. Different actual manufacture phases may have different states, with disjoint ledgers. Before any draw, physical N0, original manufacturing equivalent N_initial and C0 must be known finite nonnegative in their own units, and remaining N and C known finite nonnegative in their declared phase units. Initial C0=0 permits no capacity-based draw; positive remaining burden requires evidenced prospective capacity establishment/revision or retirement settlement. Each phase begins at C0 and every later capacity version must reconcile remaining C to that version's authorized capacity minus all subsequent draws; never rewrite original C0 or historical use. For an actual draw require finite C>0 and finite 0<=d<=C. Reject unknown, negative or nonfinite C0/N0/N_initial/C/N/d operands; unknown is an unresolved gap, not zero. Known d=0 produces zero native/vector draw without division and preserves balances; C=0,d=0 with native N=0 and carried vector V=0 is exhausted/no-draw, with no 0/0 calculation. C=0 with remaining burden blocks draw until evidenced prospective revision or retirement settlement. Environmental V components must be finite but may be signed: multiply each by f=d/C in [0,1], update V_remaining=(1-f)*V_remaining and preserve component sign and exact conservation; do not require environmental components nonnegative or compare their signed numeric order as physical stock. Native manufacturing-equivalent N remains nonnegative and cannot be overdrawn. For each native portion enforce 0<=N_remaining<=N_initial and N_initial=sum(historical finalized native-equivalent draws)+N_remaining; for a carried portion enforce original V0=sum(historical posted vectors)+V_remaining component by component. A current remaining C exceeding the active evidenced capacity version less its subsequent draws is invalid; unknown history cannot establish a valid bound. Physical N0 comes from asset count/configuration records; N_initial comes from the original supplier requirement and traced boundary of that manufacture portion. Do not assume equality or compare unlike units; a link needs compatible conversion and portion evidence. N_initial is the full original portion, not the current eligible remainder after historical postings; history plus current remaining reconciles that original value. An already-expanded portion continues only through V0 vector conservation and never creates an extra expansion through N_initial. | itu-l1410-2024 |
| prospective_capacity | Revise remaining capacity only prospectively using new documented evidence; conserve remaining N/V and preserve all prior draws and original Q. If C=0 while burden remains, no new draw is permitted before evidenced prospective revision or retirement settlement. At actual retirement settle every remaining portion to evidenced original responsible output cohorts; disclose an unresolved gap rather than write off residual or manufacture a zero-output sink. No default service life or inferred machine mass. | itu-l1410-2024 |
| once_only_expansion | Only eligible upstream product/service INPUTS can call a compatible supplier: L_i=(q_native,i/S_i)*E_i, with finite positive S_i in the same flow/property/unit and declared complete supplier boundary; q_native,i is after allocation and divided once by original Q. E_i is the supplier inventory vector per S_i, distinct from carried vector V. Post V_allocated/Q directly once; never pass V through q_native/S. Direct elementary emissions, waste generation outputs, reference output and physical movements with finalized/carried manufacture make zero supplier calls. Actual completed treatment is a separate product-service input. Do not select suppliers by names or unit compatibility alone. | itu-l1410-2024 |
| chemical_history | Separate unused virgin stock, circuit charge, reusable recovered stock, sample/storage, waste and evidenced emissions by chemistry. Preserve manufacture already posted, native eligible portions and carried vectors for consumed or irreversibly lost stock. Recovered recharge is a paired physical transfer with zero new manufacture. Balance additions and all exits/closing stocks; unknown residual is an uncertainty/gap rather than assumed air emission. Direct species emissions use species-specific measurements/models; a CO2 carbon formula cannot supply NOx/N2O or refrigerant emissions. | itu-l1410-2024 |
| event_obligations | Finite contractual support and actual waste treatment are event obligations with original cohort Q and actual resource ownership; never durable asset-lifetime shares. Internal follow-up is a nonexchange event register linked to actual support electricity/equipment and protocols, not a purchased session. Track actual, pending and scenario versions by event/portion keys. Replace matched forecasts with actuals or post a versioned delta once; retain pending scope separately. Treatment generation, storage, dispatch, receipt and completion are different events; custody alone does not establish completed treatment. Prior stored waste keeps historical generating Q. Match supplier completed-input/received-input reference and residual responsibility. No unproven recycling credit. | itu-l1410-2024; ghg-product-2011 |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_website_hosting_output | hosting_ops | website_hosting_output | resource and event ledger | contract IDs; functions; ownership; interval; acceptance; Q; failure responsibility | Join contract and monitoring records; reconcile accepted qualifying intervals, not bills alone | Item(s) | Each meter interval, asset draw or event as applicable | Original annual cohort plus finite follow-up; historical stock/asset and pending treatment versions retained | Actual performing site/provider and named pool; disjoint upstream coverage | per declared reference flow | Original records; calibration/acceptance; supplier scope; reconciliation; missing-field register |
| cp_it_electricity | hosting_ops | it_electricity | resource and event ledger | rack/PDU meter IDs; start/end kWh; tenant/pool; active and reserved fractions; interval | Read calibrated submeters; reconcile CPU, memory, storage and I/O attribution against power and reservation records | MJ | Each meter interval, asset draw or event as applicable | Original annual cohort plus finite follow-up; historical stock/asset and pending treatment versions retained | Actual performing site/provider and named pool; disjoint upstream coverage | per declared reference flow | Original records; calibration/acceptance; supplier scope; reconciliation; missing-field register |
| cp_facility_electricity | hosting_ops | facility_electricity | resource and event ledger | facility meter; IT subtractor; cooling/power losses; backup output; pool weights; interval | Reconcile whole-site purchased electricity to IT and non-IT with disjoint meters; never multiply whole-site by PUE | MJ | Each meter interval, asset draw or event as applicable | Original annual cohort plus finite follow-up; historical stock/asset and pending treatment versions retained | Actual performing site/provider and named pool; disjoint upstream coverage | per declared reference flow | Original records; calibration/acceptance; supplier scope; reconciliation; missing-field register |
| cp_server_manufacture | hosting_ops | server_manufacture | resource and event ledger | server_manufacture serial/configuration; supplier reference; N0; phase C; capacity drawn; beneficiaries; past native/vector postings; remaining; retirements ; physical N0/configuration and unit; original manufacture-portion N_initial/unit/supplier stage/provenance; historical native-equivalent draws; N_remaining; evidenced portion-to-physical link | Inspect asset/stock register and compatible manufacture dataset; exclude already-covered SSD/switch from server boundary Reconcile physical assets separately from original N_initial under asset_history; physical N0 is not a substitute for this portion's native conservation bound. | Item(s) | Each meter interval, asset draw or event as applicable | Original annual cohort plus finite follow-up; historical stock/asset and pending treatment versions retained | Actual performing site/provider and named pool; disjoint upstream coverage | per declared reference flow | Original records; calibration/acceptance; supplier scope; reconciliation; missing-field register |
| cp_ssd_manufacture | hosting_ops | ssd_manufacture | resource and event ledger | ssd_manufacture serial/configuration; supplier reference; N0; phase C; capacity drawn; beneficiaries; past native/vector postings; remaining; retirements ; physical N0/configuration and unit; original manufacture-portion N_initial/unit/supplier stage/provenance; historical native-equivalent draws; N_remaining; evidenced portion-to-physical link | Inspect asset/stock register and compatible manufacture dataset; exclude already-covered SSD/switch from server boundary Reconcile physical assets separately from original N_initial under asset_history; physical N0 is not a substitute for this portion's native conservation bound. | Item(s) | Each meter interval, asset draw or event as applicable | Original annual cohort plus finite follow-up; historical stock/asset and pending treatment versions retained | Actual performing site/provider and named pool; disjoint upstream coverage | per declared reference flow | Original records; calibration/acceptance; supplier scope; reconciliation; missing-field register |
| cp_switch_manufacture | hosting_ops | switch_manufacture | resource and event ledger | switch_manufacture serial/configuration; supplier reference; N0; phase C; capacity drawn; beneficiaries; past native/vector postings; remaining; retirements ; physical N0/configuration and unit; original manufacture-portion N_initial/unit/supplier stage/provenance; historical native-equivalent draws; N_remaining; evidenced portion-to-physical link | Inspect asset/stock register and compatible manufacture dataset; exclude already-covered SSD/switch from server boundary Reconcile physical assets separately from original N_initial under asset_history; physical N0 is not a substitute for this portion's native conservation bound. | Item(s) | Each meter interval, asset draw or event as applicable | Original annual cohort plus finite follow-up; historical stock/asset and pending treatment versions retained | Actual performing site/provider and named pool; disjoint upstream coverage | per declared reference flow | Original records; calibration/acceptance; supplier scope; reconciliation; missing-field register |
| cp_backup_battery_manufacture | hosting_ops | backup_battery_manufacture | resource and event ledger | backup_battery_manufacture serial/configuration; supplier reference; N0; phase C; capacity drawn; beneficiaries; past native/vector postings; remaining; retirements ; physical N0/configuration and unit; original manufacture-portion N_initial/unit/supplier stage/provenance; historical native-equivalent draws; N_remaining; evidenced portion-to-physical link | Inspect asset/stock register and compatible manufacture dataset; exclude already-covered SSD/switch from server boundary Reconcile physical assets separately from original N_initial under asset_history; physical N0 is not a substitute for this portion's native conservation bound. | Item(s) | Each meter interval, asset draw or event as applicable | Original annual cohort plus finite follow-up; historical stock/asset and pending treatment versions retained | Actual performing site/provider and named pool; disjoint upstream coverage | per declared reference flow | Original records; calibration/acceptance; supplier scope; reconciliation; missing-field register |
| cp_network_transfer | hosting_ops | network_transfer | resource and event ledger | segment/endpoints; bytes; decimal conversion; time; access/core coverage; supplier S; fixed/reserved capacity | Reconcile traffic counters and carrier scope; 10^9 bytes = 1 GB; no generic kgCO2/GB default | GB | Each meter interval, asset draw or event as applicable | Original annual cohort plus finite follow-up; historical stock/asset and pending treatment versions retained | Actual performing site/provider and named pool; disjoint upstream coverage | per declared reference flow | Original records; calibration/acceptance; supplier scope; reconciliation; missing-field register |
| cp_purchased_hosting | hosting_ops | purchased_hosting | resource and event ledger | supplier; annual specification; quantity; acceptance; S; hardware/energy/cooling/network/software/waste phase matrix; uncovered rows | Read full supplier methodology and reference before replacing own resource rows; missing coverage stays a gap | Item(s) | Each meter interval, asset draw or event as applicable | Original annual cohort plus finite follow-up; historical stock/asset and pending treatment versions retained | Actual performing site/provider and named pool; disjoint upstream coverage | per declared reference flow | Original records; calibration/acceptance; supplier scope; reconciliation; missing-field register |
| cp_diesel | hosting_ops | diesel | resource and event ledger | tank opening; receipts; closing; transfers; density/temperature if volume; test/outage hours; generator output | Balance tank weights or calibrated volume conversion; assign test/standby and outage fuel without duplicating grid power | kg | Each meter interval, asset draw or event as applicable | Original annual cohort plus finite follow-up; historical stock/asset and pending treatment versions retained | Actual performing site/provider and named pool; disjoint upstream coverage | per declared reference flow | Original records; calibration/acceptance; supplier scope; reconciliation; missing-field register |
| cp_diesel_co2 | hosting_ops | diesel_co2 | resource and event ledger | diesel carbon assay; consumed fuel; retained/unoxidized carbon; stack CO2; interval; origin Fuel carbon content and origin by lot, oxidation and capture by source, net measurement boundary, fossil share of net emissions and supporting evidence. | Use species-specific carbon measurement/balance; no supplier expansion; NOx/N2O require their own measured or validated engine model cards For the fossil CO2 row, use only net fossil emissions. In a carbon balance convert fossil carbon actually oxidized to CO2 and deduct corresponding capture once. Use a net fossil measurement or factor directly. For mixed exhaust multiply total net CO2 mass by the evidenced fossil fraction of net emitted CO2 (0 to 1) and report biogenic CO2 separately. Do not substitute the fuel blend ratio, deduct capture again or repeat allocation. Reconcile source-specific releases with the net total on the same boundary. | kg | Each meter interval, asset draw or event as applicable | Original annual cohort plus finite follow-up; historical stock/asset and pending treatment versions retained | Actual performing site/provider and named pool; disjoint upstream coverage | per declared reference flow | Original records; calibration/acceptance; supplier scope; reconciliation; missing-field register |
| cp_cooling_water | hosting_ops | cooling_water | resource and event ledger | makeup meter; density if m3; recirculation; evaporation; blowdown; leak; storage change | Meter makeup rather than internal recirculation; reconcile actual evaporation and blowdown; unresolved fates disclosed | kg | Each meter interval, asset draw or event as applicable | Original annual cohort plus finite follow-up; historical stock/asset and pending treatment versions retained | Actual performing site/provider and named pool; disjoint upstream coverage | per declared reference flow | Original records; calibration/acceptance; supplier scope; reconciliation; missing-field register |
| cp_r134a_new | hosting_ops | r134a_new | resource and event ledger | chemical identity; cylinder stock; purchase; new charge; losses; already-posted fractions; carried vectors; species and air/non-air fate evidence for each unused-loss event; missing evidence is unknown | Weigh new cylinders and charge; distinguish recovered recharge with paired transfer and no new manufacture; only if actual chemistry matches | kg | Each meter interval, asset draw or event as applicable | Original annual cohort plus finite follow-up; historical stock/asset and pending treatment versions retained | Actual performing site/provider and named pool; disjoint upstream coverage | per declared reference flow | Original records; calibration/acceptance; supplier scope; reconciliation; missing-field register |
| cp_r134a_air | hosting_ops | r134a_air | resource and event ledger | unused/circuit/recovered opening and closing; virgin additions; paired recovered transfers; air and non-air fates; uncertainty; separate unused event U and circuit event C species/air-fate records; cylinder/circuit weights; release observations; transfer exclusions; signed event mass and no-duplicate key | Reconcile separate compartments; circuit residual is not automatically air; unknown fate remains explicit; stock deficit alone is not air-fate evidence: verify U and C independently before summing, while any unknown circuit residual remains a gap | kg | Each meter interval, asset draw or event as applicable | Original annual cohort plus finite follow-up; historical stock/asset and pending treatment versions retained | Actual performing site/provider and named pool; disjoint upstream coverage | per declared reference flow | Original records; calibration/acceptance; supplier scope; reconciliation; missing-field register |
| cp_r134a_waste | hosting_ops | r134a_waste | resource and event ledger | recovery mass; chemistry; contamination; generator/cohort; stored/dispatched/received/completed states | Weigh recovery and custody documents; generation makes zero supplier calls; reusable recovered stock is not waste | kg | Each meter interval, asset draw or event as applicable | Original annual cohort plus finite follow-up; historical stock/asset and pending treatment versions retained | Actual performing site/provider and named pool; disjoint upstream coverage | per declared reference flow | Original records; calibration/acceptance; supplier scope; reconciliation; missing-field register |
| cp_battery_waste | hosting_ops | battery_waste | resource and event ledger | battery serial; chemistry; mass; retirement; owner; generating cohort; storage/custody/completion | Inspect battery chemistry and weigh retired units; do not infer lithium-ion route or lifetime-share treatment | kg | Each meter interval, asset draw or event as applicable | Original annual cohort plus finite follow-up; historical stock/asset and pending treatment versions retained | Actual performing site/provider and named pool; disjoint upstream coverage | per declared reference flow | Original records; calibration/acceptance; supplier scope; reconciliation; missing-field register |
| cp_pcb_waste | hosting_ops | pcb_waste | resource and event ledger | board ID; mass; disassembly boundary; generation date; original cohort; hazardous classification; custody | Weigh separated boards; avoid counting the same mass in whole-equipment waste; evidence actual authorized route | kg | Each meter interval, asset draw or event as applicable | Original annual cohort plus finite follow-up; historical stock/asset and pending treatment versions retained | Actual performing site/provider and named pool; disjoint upstream coverage | per declared reference flow | Original records; calibration/acceptance; supplier scope; reconciliation; missing-field register |
| cp_cooling_blowdown | hosting_ops | cooling_blowdown | resource and event ledger | discharge mass; sampled chemistry; sewer/storage; generation cohort; receiving/completion evidence | Measure blowdown separately from evaporation; verify sewer acceptance and treatment boundary | kg | Each meter interval, asset draw or event as applicable | Original annual cohort plus finite follow-up; historical stock/asset and pending treatment versions retained | Actual performing site/provider and named pool; disjoint upstream coverage | per declared reference flow | Original records; calibration/acceptance; supplier scope; reconciliation; missing-field register |
| cp_bundle_electricity | bundle_work | bundle_electricity | resource and event ledger | task/client IDs; device/cloud job; W and hours or kWh; failed builds/tests; migration; rework; original beneficiaries | Meter build/test environment and developer workspace; include e-commerce integration and all failed work responsibility | MJ | Each meter interval, asset draw or event as applicable | Original annual cohort plus finite follow-up; historical stock/asset and pending treatment versions retained | Actual performing site/provider and named pool; disjoint upstream coverage | per declared reference flow | Original records; calibration/acceptance; supplier scope; reconciliation; missing-field register |
| cp_customization_service | bundle_work | customization_service | resource and event ledger | package ID; deliverables; acceptance; workload; S; compute/office/software/travel boundary; failures | Read subcontract records and full supplier coverage; use only for actual external work; internal labour is a nonexchange activity register | Item(s) | Each meter interval, asset draw or event as applicable | Original annual cohort plus finite follow-up; historical stock/asset and pending treatment versions retained | Actual performing site/provider and named pool; disjoint upstream coverage | per declared reference flow | Original records; calibration/acceptance; supplier scope; reconciliation; missing-field register |
| cp_support_electricity | support_work | support_electricity | resource and event ledger | duty event/version; original cohort/Q; staff work hours; device power/time; office allocation; actual/pending; settlement key | Link internal monitoring, restore/security fixes and finite contractual follow-up to actual performing devices and meters; measure internal resource work directly | MJ | Each meter interval, asset draw or event as applicable | Original annual cohort plus finite follow-up; historical stock/asset and pending treatment versions retained | Actual performing site/provider and named pool; disjoint upstream coverage | per declared reference flow | Original records; calibration/acceptance; supplier scope; reconciliation; missing-field register |
| cp_laptop_manufacture | support_work | laptop_manufacture | resource and event ledger | serial/configuration; N0; manufacture supplier; original capacity; historical postings; remaining capacity/burden; event use; retirement ; physical N0/configuration and unit; original manufacture-portion N_initial/unit/supplier stage/provenance; historical native-equivalent draws; N_remaining; evidenced portion-to-physical link | Inspect support equipment register; allocate manufacture separately from operational electricity and preserved carried vectors Reconcile physical assets separately from original N_initial under asset_history; physical N0 is not a substitute for this portion's native conservation bound. | Item(s) | Each meter interval, asset draw or event as applicable | Original annual cohort plus finite follow-up; historical stock/asset and pending treatment versions retained | Actual performing site/provider and named pool; disjoint upstream coverage | per declared reference flow | Original records; calibration/acceptance; supplier scope; reconciliation; missing-field register |
| cp_software_service | support_work | software_service | resource and event ledger | license/subscription; entitlement period; clients; updates/security scope; supplier S; development/hosting overlap | Inspect actual licensed service and supplier development/support boundary; no assumption that license fees are environmental quantities | Item(s) | Each meter interval, asset draw or event as applicable | Original annual cohort plus finite follow-up; historical stock/asset and pending treatment versions retained | Actual performing site/provider and named pool; disjoint upstream coverage | per declared reference flow | Original records; calibration/acceptance; supplier scope; reconciliation; missing-field register |
| cp_rail_travel | support_work | rail_travel | resource and event ledger | journey/client; passengers; actual segment distance; class; date; cancelled/unused booking | Use traveled route/ticket and attendance evidence; unused fees are not passenger-km; different travel modes need separate cards | passenger-km | Each meter interval, asset draw or event as applicable | Original annual cohort plus finite follow-up; historical stock/asset and pending treatment versions retained | Actual performing site/provider and named pool; disjoint upstream coverage | per declared reference flow | Original records; calibration/acceptance; supplier scope; reconciliation; missing-field register |
| cp_r134a_reclamation | treatment | r134a_reclamation | resource and event ledger | R134a assay and oil/moisture/other-refrigerant acceptance; generator/original Q; batch receipts and feed completing oil separation/distillation/dehydration; distillate tests; separate bottoms/oil, noncondensables, spent media and releases; energy/reagent/media coverage; excluded downstream residual keys; completed-input S; actual/pending/scenario portions | Match batch feed identity/weights to operation logs, distillation/dehydration completion and product/residual measurements; verify the supplier reference is original feed kg completing this exact route. Receipt alone is pending. Record mass differences and every residual downstream handoff as measured fate or explicit gap; never infer yields, destruction or credits. | kg | Each meter interval, asset draw or event as applicable | Original annual cohort plus finite follow-up; historical stock/asset and pending treatment versions retained | Actual facility performing the specified technical route and its verified upstream supply scope | per declared reference flow | Operator authorization/feed eligibility; complete operation and weighing logs; S and stage-boundary evidence; downstream residual open items and version settlement keys |
| cp_leadacid_recycling | treatment | leadacid_recycling | resource and event ledger | lead-acid battery serial/chemistry; wet-feed mass; electrolyte/contaminant acceptance; enclosed breaker/separation/washing logs; lead/paste, electrolyte, polypropylene, separator/residue, dust and wastewater masses/fates; releases; original Q; completed-feed S; energy/reagents upstream; excluded downstream route keys; actual/pending/scenario | Reconcile weighed original wet batteries completing enclosed breaking/separation with operation and fraction-weighing records. Match supplier S and included steps exactly; retain electrolyte, wastewater and all metal/plastic/residue downstream handoffs separately, with unresolved dispositions flagged rather than deemed recycled. | kg | Each meter interval, asset draw or event as applicable | Original annual cohort plus finite follow-up; historical stock/asset and pending treatment versions retained | Actual facility performing the specified technical route and its verified upstream supply scope | per declared reference flow | Operator authorization/feed eligibility; complete operation and weighing logs; S and stage-boundary evidence; downstream residual open items and version settlement keys |
| cp_pcb_treatment | treatment | pcb_treatment | resource and event ledger | board provenance and depollution certificate; composition/moisture/hazard acceptance; original feed completing dry shredder/magnet/electrostatic train; ferrous/copper-rich/resin-glass/dust weights; direct releases; energy/media scope; original Q; completed-feed S; excluded downstream keys; actual/pending/scenario | Join eligible-board intake weights to dry mechanical train completion logs and all fraction/dust weighing records; verify completed original feed S, not concentrate mass. Record depollution and downstream metal/nonmetal/dust treatment coverage as separately evidenced stages or open gaps. | kg | Each meter interval, asset draw or event as applicable | Original annual cohort plus finite follow-up; historical stock/asset and pending treatment versions retained | Actual facility performing the specified technical route and its verified upstream supply scope | per declared reference flow | Operator authorization/feed eligibility; complete operation and weighing logs; S and stage-boundary evidence; downstream residual open items and version settlement keys |
| cp_wastewater_treatment | treatment | wastewater_treatment | resource and event ledger | sampled blowdown metals/solids/pH/salinity/biocides; operator feed/effluent acceptance; original feed completing sodium-hydroxide/ferric-chloride coagulation-settling-filterpress train; actual reagents and upstream; energy/water/recycle; clarified liquid/cake/other residues/releases; original Q; completed-feed S; excluded downstream keys; actual/pending/scenario | Reconcile influent weights/composition to pH/dosing, coagulation-settling and filterpress completion logs, clarified-liquid/cake measurements and actual supplier scope. Require completed original feed S; retain final discharge/polishing/sludge fate as independently covered stages or explicit unresolved gaps, not implied by receipt or clarification. | kg | Each meter interval, asset draw or event as applicable | Original annual cohort plus finite follow-up; historical stock/asset and pending treatment versions retained | Actual facility performing the specified technical route and its verified upstream supply scope | per declared reference flow | Operator authorization/feed eligibility; complete operation and weighing logs; S and stage-boundary evidence; downstream residual open items and version settlement keys |

### Calculation Rules

| rule_id | applies_to | formula_or_rule | inputs | output | source_ids |
| --- | --- | --- | --- | --- | --- |
| native_normalization | eligible inputs | q_native,i=A_i/Q; L_i=(q_native,i/S_i)*E_i. Allocate before expansion; Q>0 and S_i>0 finite. | A_i; Q; S_i; E_i | native inventory and expanded vector, separately | itu-l1410-2024 |
| energy_meter | electricity | kWh=sum(W_k*h_k)/1000; MJ=3.6*kWh; q=MJ_allocated/Q | W_k; h_k; meter; shares; Q | MJ/Item(s) | itu-l1410-2024 |
| capacity_draw | assets | Known finite nonnegative C0/N0/N_initial/C/N; unknown, negative or nonfinite physical operands block calculation. Known d=0 returns zero draw without division; exhausted C=0,N=0,V=0 never computes0/0. Every positive draw requires finite C>0 and finite0<d<=C; f=d/C; native_draw=N_remaining*f; vector_draw=V_remaining*f; C_new=C-d; N_new=N_remaining*(1-f); V_new=V_remaining*(1-f). V components must be finite and may be signed; zero capacity with remaining burden requires evidenced revision or retirement first. Native manufacturing-equivalent conservation uses original N_initial under asset_history, never physical N0 as its substitute; each operand retains its own phase unit. | d; C; N_remaining; V_remaining; Q; N_initial; physical N0; stage units | separate native count or vector component draw | itu-l1410-2024 |
| material_balance | R134a compartments | Opening+new+paired transfers in=closing+paired transfers out+known air+known non-air+unknown; native manufacture only unposted virgin consumed/lost; never recovered transfer. | compartment stocks; paired transfers; fates; posting histories; Q | kg by compartment and posting state | itu-l1410-2024 |
| version_settlement | support and treatment | Version n total = unmatched actual + unmatched pending scenario; actual replaces matching scenario portion once. Final close requires zero remaining unperformed scope or explicit open gap. | event/portion; original Q; actual resources; forecast; completion; version key | actual and pending disclosed separately | itu-l1410-2024 |
| qa_matched_records | Inventory rows with QA intervals | Divide verified qualifying output by that same positive output to check that the normalized reference equals 1. For each other screened row r, form H_r from at least two verified observations independent of the value under test. Match service profile, process, technology, location, time window, load, material state and allocation boundary. Convert each observation once to the row unit per reference flow using its own positive denominator. Keep record IDs, denominators and versions. Investigate values outside the observed minimum and maximum without clipping or replacing measurements. Insufficient or incompatible observations leave the interval undetermined. Never impute a zero or a default quantity from this screen. | Independent comparable records and qualified output | Row-specific bounds or undetermined status |  |

### Data Quality Requirements

| requirement_id | applies_to | requirement | evidence |
| --- | --- | --- | --- |
| function_completeness | all strata | Reconcile signed functional responsibility and accepted quality/duration before combining service quantities; no GB or fee proxy. | Contract and acceptance/monitoring evidence |
| resource_completeness | all processes | Confirm every actual material/species/route and supplier lifecycle phase. Conditional absent cards require evidence; missing actual route is an open gap. | Process-owned protocols and supplier phase matrix |
| history_completeness | assets, chemical stock and duties | Preserve original Q, N0, phases, past postings, current remaining, reserved/failed responsibility and event-version lineage. Separately retain original physical N0, manufacture-portion N_initial and its native history/remainder without assuming equality. | Reconciled ledgers and versioned records |
| identity_limits | all rows | Flow UUID and supplier compatibility must be independently confirmed; chemical mass, software fees and count support do not establish service identity. | Full official objects and receipt chain; supplier original references |

### Synthetic worked checks (not empirical defaults)

All numbers below are synthetic and independent examples, not additive datasets or service intensity defaults. Original accepted cohorts A:Q_A=4, B:Q_B=2 and historical H:Q_H=4 have identical declared service quality; the 2:1 A:B responsibility ratio is evidenced by the synthetic reservation contract. It includes responsible failed/idle work and leaves no zero-output sink.

1. Energy: IT pool 120 kWh comprises variable 30 (A20,B10) and fixed 90 (A60,B30), including reserved/idle20 and failed/test10 within the fixed90, not in addition. A receives80, B40. Facility overhead60 gives A40,B20. IT normalized A80/4=B40/2=20kWh=72MJ; overhead A40/4=B20/2=10kWh=36MJ. Synthetic electricity supplier S=7.2MJ with E=4kg fossil CO2 per S gives 10 calls/40kg per hosting unit IT and 5 calls/20kg overhead, total60kg per unit. Across A and B: (4+2)*60=360kg = (180*3.6/7.2)*4. This supplier vector is upstream; diesel direct emissions would be separate, not another electricity factor.

2. Native asset: physical N0=2 configured servers, with native N_initial=2 server-equivalents for the named manufacture stage (equality is evidenced only for this synthetic configuration), original C0=100 capacity-hours. Historical draw40h finalized manufacture0.8 to H, with N_remaining=1.2 and C=60 capacity-hours. Draw15 gives0.3 servers, A0.2 and B0.1; q_A=0.05, q_B=0.05 Item(s). Compatible synthetic manufacture supplier S=2 servers, E=100kg fossil CO2 gives0.025 calls and2.5kg per current hosting unit. C becomes45 and N becomes0.9. New evidence revises remaining C45 to90, preserving N_remaining=0.9 and historical0.8+0.3. Next draw30 gives0.3 (A0.2,B0.1), leaving C=60,N_remaining=0.6. Actual retirement assigns residual0.6 to original A0.4,B0.2. Total native ledger0.8+0.3+0.3+0.6=2; H0.8/4=A0.8/4=B0.4/2=0.2 servers per unit. Expanded total100kg, never another full purchase on physical movement.

3. Carried asset: an independent laptop portion has original vector V0=(100kg fossil CO2,2kg SO2), original capacity100h and historical H draw(40,0.8). Remaining V=(60,1.2), C60h. Draw15h gives(15,0.3), allocated A(10,0.2), B(5,0.1): each current unit receives(2.5,0.05). C45 is prospectively revised to90 without changing V=(45,0.9); draw30 gives(15,0.3), with the same A/B split. Remaining(30,0.6) settles at retirement A(20,0.4), B(10,0.2). H(40,0.8)+A(40,0.8)+B(20,0.4)=(100,2), and each of ten total qualified historical/current units receives(10,0.2). All vector postings make zero supplier calls; physical laptop count is nonexpandable.

4. R134a stock/fates for A only: unused opening5kg has finalized manufacture2kg already posted to the same original A:Q4 history, and eligible native3kg. Charge1.7kg uses finalized0.5 and native1.2; unused-stock loss0.3 is native and, as an explicit synthetic premise, is separately evidenced R134a discharge to air under unused-stock event U (not inferred from the inventory shortfall). Event U has a species-specific air-fate record, weighed cylinder before/after, no-transfer evidence, release-to-air observation and signed event mass0.3kg. The separate circuit air event C has its own species/fate record and measured0.2kg, linked by `cp_r134a_air`; U and C remain disjoint. Unused closing3kg consists finalized1.5 and native1.5. Eligible manufacture draw1.5kg/Q4=0.375kg; synthetic compatible supplier S=2kg, E=10kg fossil CO2 gives1.875kg per hosting unit; finalized0.5 is not expanded again. Preserve prior manufacture2kg posting (10kg fossil CO2 total with that supplier): historical10+new7.5=17.5kg total, or4.375kg/A unit; remaining native1.5kg remains unposted and finalized closing1.5kg is nonexpandable. Circuit opening2 +new1.7+recovered recharge0.5=closing3+recovery0.8+evidenced air0.2+sealed sample0.1+unknown0.1. Recovered opening1+recovery0.8=recharge0.5+waste1.1+closing0.2. Total opening8=closing unused3+circuit3+recovered0.2+sample0.1+waste1.1+air0.5+unknown0.1. Unknown0.1kg is an explicit fate gap, so this example does not claim complete physical fate. Recovered recharge0.5 makes no manufacture call. Only independently evidenced air U0.3+C0.2=0.5kg, divided by Q4=0.125kg, is a direct emission, with no supplier call.

5. Waste event: the above1.1kg R134a waste retains original A:Q4, not hardware life fractions. Explicit synthetic route premise: its assay/contaminants meet the receiving plant's acceptance for the selected oil-separation/batch-distillation/dehydration route `r134a_reclamation`. Here completed input means original feed finishing that exact train, not distillate yield; S=2kg refers to that completed original feed. The distillate, oil/still bottoms, collected noncondensables and spent media require actual separate measurements and downstream coverage. These exit/residual masses and downstream fates are deliberately unspecified in this numerical event example and remain open gaps; completing all input below does not close those gaps or prove total final treatment/destruction. At partial observation onsite stored0.2, dispatched/received0.9, completed0.6, operator pending0.3; completed+pending onsite/operator=1.1. Synthetic pending scenario2kg CO2/kg and completed-input supplier S=2kg,E=6kg CO2: partial result actual0.6/2*6=1.8kg plus pending0.5*2=1kg, total2.8kg or0.7kg/A unit. Prior whole forecast2.2kg is replaced, not added. At final completion1.1kg, replace pending1kg with actual0.5/2*6=1.5kg: total3.3kg or0.825kg/unit. Completed1.1+pending0=1.1; final total is not2.2+2.8+3.3. Actual route and treatment outputs still require operator evidence; custody alone is insufficient.

6. Internal finite restore duty A:Q4: event D forecast10kWh is a resource scenario, not purchased support. First actual4kWh measured through `cp_support_electricity`, plus unmatched pending6kWh gives10kWh. Final actual additional5kWh replaces pending6: total9kWh, pending0. With the same compatible electricity supplier S=7.2MJ,E=4kg CO2, actual first4kWh produces2kg/unit and pending6 produces3kg/unit; final9*3.6/7.2*4/4=4.5kg/unit. Event versions prevent adding forecasts or whole repeated totals. Laptop manufacture and office resources are independently collected in their own rows; internal work hours themselves are nonexchange records. For this independent synthetic duty the laptop manufacture is historically finalized, remaining manufacture burden is known zero, no travel/materials/external support or new software service occurs, and the measured electricity includes device6kWh plus office3kWh; these are explicit synthetic scope facts, not defaults.

### Physical inventory and manufacturing-equivalent arithmetic

Synthetic case, not a default coefficient: physical asset N0=1 item; an independently evidenced manufacture portion has original native N_initial=0.6 item-equivalent, historical draws0.2 and current remaining0.4. With stage C=100 hours and d=25, draw0.4*25/100=0.1 and close0.3;0.6=historical0.2+current0.1+closing0.3. Physical inventory remains1 item; do not require1=0.6 or manufacture the historical share again. Reconcile other disjoint stages/vectors separately;0.6 is not a universal mass or lifetime parameter.

## 9. Validation Rules

| rule_id | Rule | source_ids |
| --- | --- | --- |
| qualifier_gate | Reject functional comparison until annual interval, software ownership, bundle functions, security/reliability/traffic acceptance and finite positive Q are known. | un-cpc3-2025; ghg-product-2011 |
| balance_gate | Require pool conservation, no zero-output final sink, C/d/remaining bounds, manufacture history conservation, compartment mass/fate balances, once-only supplier expansion and original-Q settlement. Unknown identities, fates, suppliers or support scope prevent complete validation. Validate original capacity C0, physical N0, manufacture-portion N_initial and versioned remaining C/N as known finite nonnegative quantities in their own units; unknown, negative and nonfinite C0/N0/N_initial/C/N/d operands block capacity calculation. Check finite C>0 and finite 0<=d<=C before division, zero-draw/no-division and exhausted C=0,N=0,V=0 handling; block zero-capacity positive-residual draws pending evidenced revision/retirement. Check signed finite vector components by f in [0,1] and component conservation, not a nonnegative-emission assumption. Check N_initial=historical native-equivalent draws+current native remainder; physical N0 is reconciled only in the separate configuration/physical ledger. | itu-l1410-2024 |
| completion_gate | Separate actual versus pending/scenario by event and portion; recheck supplier S and full coverage before each expansion. Receipt does not establish completed treatment. No scientific or translation approval follows from parser or arithmetic checks. | itu-l1410-2024 |
| verify_fossil_origin | Keep fossil CO2 unresolved if provenance is missing. Reject posting an undifferentiated total as wholly fossil. | itu-l1410-2024 |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Attributed website hosting producer dataset |
| downstream_use | secondary_dataset; background_dataset |
| allowed_use | Use within disclosed functional stratum and verified geography/time, service quality and supplier boundary |
| excluded_use | Ranking hosting from stored GB alone; universal vendor default; avoided e-commerce benefits; implicit approval; complete LCA claims with unresolved scope |
| required_metadata | Original Q and cohort; all reference qualifiers; process/source/supplier IDs and reference S; allocation/history/event versions and exclusions |
| required_quality_disclosure | Identity, supplier coverage, data age/region, reserve/failed attribution, native/carried phases, pending/scenario treatment/support and all gaps |
| update_trigger | Contract/bundle/quality change, infrastructure or ownership change, actual duty/treatment completion, new supplier or evidence, capacity revision or retirement |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| un-cpc3-2025 | official_guidance | UNSD, CPC Version 3.0, Explanatory Notes, 30 June 2025, pp.416–419. https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf | Classification scope and neighbours only; no environmental factors |
| itu-l1410-2024 | standard | ITU-T L.1410 (11/2024), clauses 7.2.2.4, 7.2.3.5, 7.3.2–7.3.3. https://www.itu.int/rec/dologin_pub.asp?id=T-REC-L.1410-202411-I%21%21PDF-E&lang=e&type=items | ICT service lifecycle and allocation screening; candidate ledgers operationalize it, not ITU default lifetimes, recipes or kg/GB |
| ghg-product-2011 | standard | WRI/WBCSD, Product Life Cycle Accounting and Reporting Standard (2011), pp.28,31,36,42,62–63. https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf | Function/quantity/quality/duration; disclosure and allocation hierarchy; GHG scope only, not complete multi-impact factor evidence |
