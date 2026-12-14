---
pcr_id: pcr.financial-and-related-services-real-estate-services-and-rental-and-leas-e49c6ad0.leasing-or-rental-services-without-operator.leasing-or-rental-services-concerning-other-goods-n-e-c
language: en-US
status: candidate
sync_with: pcr.zh-CN.md
---

# Leasing or rental services concerning other goods n.e.c.

## 1. Scope and Applicability

This category covers cross-brand operational rental without operator of books, journals and magazines; cameras, photographic equipment, binoculars and other optical goods; flowers and plants; watches and clocks; musical instruments; medical equipment including crutches and paramedical equipment; and equipment rented for parties and social events such as weddings. Contract duration does not determine classification. Source: `un-cpc3-2025`.

Keep separate function strata: reading/access to a specific physical edition; optical capture/viewing by resolution/field/capacity; viable floral/plant display by species/size/condition; timekeeping by accuracy; musical performance by instrument/tuning; medical support by device function, fit, load rating and validated hygiene; and event equipment by deployed area/capacity/safety. One reference quantity does not make these interchangeable. The illustrative inventory is not an exhaustive list or a restriction to Ficus, camera, crutch or canopy. Actual additional goods/materials need specific atomic cards, process-owned protocols and upstream evidence.

Exclude financial leasing, transfer of ownership, standalone health care or event operation, intellectual-property reproduction licences and library services. Apply the neighbouring specific rental categories to entertainment equipment/media, ordinary furniture/appliances/tableware, leisure/sports, linen, clothing and DIY machinery. Classify mixed party contracts by their actual supply; a party label does not reclassify ordinary separately supplied furniture. Patient treatment, photographer/operator performance and event catering are separate functions; attributable physical preparation and use of the rented object remain in the declared object-service lifecycle.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.financial-and-related-services-real-estate-services-and-rental-and-leas-e49c6ad0.leasing-or-rental-services-without-operator.leasing-or-rental-services-concerning-other-goods-n-e-c |
| classification_refs | CPC 3.0 73290 |
| covered_products | Complete scope in section1; physical rental without operator |
| excluded_products | Financial/IP/ownership/operator and more-specific rental functions listed in section1 |
| representative_product | A declared compatible function/configuration stratum of the complete category |
| production_route | Acquire/retain object → qualify/maintain → deliver → make available/use → return → recondition/retire |
| market_state | Operational service; new/existing stock histories separately disclosed |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Qualified availability of one declared configured functional-capacity instance of other goods without operator |
| How much | 24 equivalent configured-capacity availability hours, represented by 1 service Item(s); author-defined reporting conversion |
| How well | Declared functional stratum, configuration, quantity of components, performance/condition, hygiene and accepted deployment; no cross-stratum equivalence assumed |
| How long or cycle | Actual timestamped interval T; H is accepted qualified capacity-hours, excluding failed/nonqualified periods; separately record active/idle/failed time |
| reference_flow_link | rental_service |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Qualified availability of other-goods rental without operator |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | Item(s) |
| Required qualifiers | function stratum; configuration and component count; performance/capacity; species/viability or device risk/hygiene where applicable; actual T; H; Q=H/24; use modes; original stock and burden history; beneficiary population; geography/year; supply/treatment/transport scopes; omissions and pending evidence |

Required qualifiers must appear in the concrete dataset metadata or equivalent reference-flow description. The count property/unit supports arithmetic only; it does not establish a service-product UUID or medical equivalence. The 24-hour convention is not a prescribed rental length, use duty or asset life. Sources: `ghg-product-2011`, `un-cpc3-2025`.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| service_basis | rental_service | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` | Item(s) | Q=H/24; H=sum accepted compatible configured-capacity hours. Measure timestamps, number/configuration and outages with cp_operation; Q>0. Normalize native attributed inventories once by Q. |
| electricity_basis | care_electricity; plant_electricity; use_electricity | Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` | MJ | One kWh equals3.6MJ; retain meter/source boundary and avoid included charging/conditioning duplication. |
| native_reference | all inventory rows | row-specific native quantity | row-specific unit | Preserve supplier reference R and actual unit conversion; for native quantity n use n/R times the matching supplier vector, never a bare impact factor on a count or mass. Use measured net masses/configuration, no invented per-machine mass. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | New or existing identified asset/consumable at a dated cutover with manufacture/transport and previously posted burden history |
| starting_condition_role | Accounting cutover, not a free-burden entry |
| product_classification_scope | Full other-goods operational rental without operator described in section1 |
| recursive_input_rule | For sub-rented same-category objects use verified supplier native service scope/history; expand or use supplier dataset once, not both; unresolved boundary is disclosed |
| upstream_dataset_requirement | Asset/article manufacture, plants/nursery, components, utilities, transport and actual treatment supplier references with geography/year/technology and included stages |
| disclosure | Reference Q, all function strata, cutover/posting/capacity histories, user use, empty journeys, pending waste, routes, uncertain identities/ranges and omitted stages |

| rule_id | Rule | source_ids |
| --- | --- | --- |
| boundary_lifecycle | Retain attributable article manufacture, nursery cultivation, replacement, all preparation/inspection/hygiene, storage, delivery/return including empty travel, user-use energy/consumables and eventual fate. Payer or ownership does not remove a physical burden. Match included supplier stages before adding rows. | `ghg-product-2011` |
| boundary_strata | Maintain complete CPC scope and qualified function strata; distinguish rental object lifecycle from independently provided medical/operator/event functions. Missing actual-route evidence remains a gap, not zero. | `un-cpc3-2025` |
| boundary_specific | Plant care follows actual species/conditions and medical hygiene follows risk/device instructions. No universal pesticide, disinfectant, sterilization, waste route, service life or quantitative intensity is imposed by the example cards. | `rhs-houseplants`; `cdc-equipment-2008` |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| fleet | Rental-asset acquisition and remaining burden | required | Every supplied configuration; track each original asset | upstream asset lifecycle | Q qualified service Item(s); native records retained |
| care | Inspection, repair and hygiene | required | Every turnover inspection; each repair/chemical conditional on actual use | reconditioning | Q qualified service Item(s); native records retained |
| plants | Living-plant care | conditional | Flowers/plants actually supplied; species and viability defined | living-asset maintenance | Q qualified service Item(s); native records retained |
| operation | Qualified rental availability and actual operation | required | Every service, including customer-owned use records | service output and use | Q qualified service Item(s); native records retained |
| logistics | Delivery, collection and packaging | conditional | Actual movements or packaging attributable to rental | distribution | Q qualified service Item(s); native records retained |
| treatment | Waste custody and completed treatment | required | Generation and custody always reconciled; treatment only when evidenced | end-of-life | Q qualified service Item(s); native records retained |

Each card is conditional on the stated article/chemistry/route actually being present. Required process inspection remains even when an individual consumable is absent. Record justified absence; unknown is not not_applicable. Add separate atomic rows and owned protocols for actual omitted species, printed editions, optical accessories, clock cells, instruments, medical parts, party assets, fuels, refrigerants, emissions and treatment routes. No supporting range is prescribed: producer records and documented range-evidence gaps are required.

### Process: Rental-asset acquisition and remaining burden (`fleet`)

#### Inputs

##### Product flows

###### Printed bound book (`asset_book`)

Mandatory quantity derivation: Only when this article/configuration is actually supplied; record original N0 and supplier reference R, native remaining manufacture quantity and capacity history under asset_ledger; post allocated native items / Q. The example does not limit the class.

Original collection and normalization context: per reference flow


Only when this article/configuration is actually supplied; record original N0 and supplier reference R, native remaining manufacture quantity and capacity history under asset_ledger; post allocated native items / Q. The example does not limit the class.

- Selected flow: Printed bound book
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_fleet`
- Sources: `ghg-product-2011`

###### Digital still camera (`asset_camera`)

Mandatory quantity derivation: Only when this article/configuration is actually supplied; record original N0 and supplier reference R, native remaining manufacture quantity and capacity history under asset_ledger; post allocated native items / Q. The example does not limit the class.

Original collection and normalization context: per reference flow


Only when this article/configuration is actually supplied; record original N0 and supplier reference R, native remaining manufacture quantity and capacity history under asset_ledger; post allocated native items / Q. The example does not limit the class.

- Selected flow: Digital still camera
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_fleet`
- Sources: `ghg-product-2011`

###### Binoculars (`asset_binocular`)

Mandatory quantity derivation: Only when this article/configuration is actually supplied; record original N0 and supplier reference R, native remaining manufacture quantity and capacity history under asset_ledger; post allocated native items / Q. The example does not limit the class.

Original collection and normalization context: per reference flow


Only when this article/configuration is actually supplied; record original N0 and supplier reference R, native remaining manufacture quantity and capacity history under asset_ledger; post allocated native items / Q. The example does not limit the class.

- Selected flow: Binoculars
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_fleet`
- Sources: `ghg-product-2011`

###### Living potted Ficus benjamina (`asset_plant`)

Mandatory quantity derivation: Only when this article/configuration is actually supplied; record original N0 and supplier reference R, native remaining manufacture quantity and capacity history under asset_ledger; post allocated native items / Q. The example does not limit the class.

Original collection and normalization context: per reference flow


Only when this article/configuration is actually supplied; record original N0 and supplier reference R, native remaining manufacture quantity and capacity history under asset_ledger; post allocated native items / Q. The example does not limit the class.

- Selected flow: Living potted Ficus benjamina
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_fleet`
- Sources: `ghg-product-2011`

###### Quartz wall clock (`asset_clock`)

Mandatory quantity derivation: Only when this article/configuration is actually supplied; record original N0 and supplier reference R, native remaining manufacture quantity and capacity history under asset_ledger; post allocated native items / Q. The example does not limit the class.

Original collection and normalization context: per reference flow


Only when this article/configuration is actually supplied; record original N0 and supplier reference R, native remaining manufacture quantity and capacity history under asset_ledger; post allocated native items / Q. The example does not limit the class.

- Selected flow: Quartz wall clock
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_fleet`
- Sources: `ghg-product-2011`

###### Acoustic violin (`asset_violin`)

Mandatory quantity derivation: Only when this article/configuration is actually supplied; record original N0 and supplier reference R, native remaining manufacture quantity and capacity history under asset_ledger; post allocated native items / Q. The example does not limit the class.

Original collection and normalization context: per reference flow


Only when this article/configuration is actually supplied; record original N0 and supplier reference R, native remaining manufacture quantity and capacity history under asset_ledger; post allocated native items / Q. The example does not limit the class.

- Selected flow: Acoustic violin
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_fleet`
- Sources: `ghg-product-2011`

###### Aluminium forearm crutch (`asset_crutch`)

Mandatory quantity derivation: Only when this article/configuration is actually supplied; record original N0 and supplier reference R, native remaining manufacture quantity and capacity history under asset_ledger; post allocated native items / Q. The example does not limit the class.

Original collection and normalization context: per reference flow


Only when this article/configuration is actually supplied; record original N0 and supplier reference R, native remaining manufacture quantity and capacity history under asset_ledger; post allocated native items / Q. The example does not limit the class.

- Selected flow: Aluminium forearm crutch
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_fleet`
- Sources: `ghg-product-2011`

###### Reusable party canopy (`asset_party_canopy`)

Mandatory quantity derivation: Only when this article/configuration is actually supplied; record original N0 and supplier reference R, native remaining manufacture quantity and capacity history under asset_ledger; post allocated native items / Q. The example does not limit the class.

Original collection and normalization context: per reference flow


Only when this article/configuration is actually supplied; record original N0 and supplier reference R, native remaining manufacture quantity and capacity history under asset_ledger; post allocated native items / Q. The example does not limit the class.

- Selected flow: Reusable party canopy
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_fleet`
- Sources: `ghg-product-2011`

##### Waste flows

##### Elementary flows

#### Outputs

##### Product flows

##### Waste flows

##### Elementary flows

### Process: Inspection, repair and hygiene (`care`)

#### Inputs

##### Product flows

###### Alternating current (`care_electricity`)

Mandatory quantity derivation: Meter actual inspection/repair/hygiene electricity; convert kWh × 3.6 to MJ; apply period_allocation and normalize_once.

Original collection and normalization context: per reference flow


Meter actual inspection/repair/hygiene electricity; convert kWh × 3.6 to MJ; apply period_allocation and normalize_once.

- Selected flow: Electricity, alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` / MJ
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_care`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_care_electricity)
  - Upper: max(H_care_electricity)
  - Unit: MJ
  - Basis: Per reference flow, independently screened by qa_matched_records for care_electricity
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Sodium dodecyl sulfate (`detergent`)

Mandatory quantity derivation: Only for a documented SDS-containing detergent actually compatible with the object. Weigh active ingredient from formulation fraction; other ingredients need separate rows. CDC supports risk/context-dependent cleaning, not this specific recipe. Apply stock_ledger or event_ownership and normalize_once.

Original collection and normalization context: per reference flow


Only for a documented SDS-containing detergent actually compatible with the object. Weigh active ingredient from formulation fraction; other ingredients need separate rows. CDC supports risk/context-dependent cleaning, not this specific recipe. Apply stock_ledger or event_ownership and normalize_once.

- Selected flow: Sodium dodecyl sulfate
- Flow property / unit: Mass / kg
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_care`
- Sources: `cdc-equipment-2008`

###### Ethanol (`ethanol`)

Mandatory quantity derivation: Only for an actually validated compatible cleaning/disinfection product; concentration, risk category and device instructions required. Never assume alcohol is adequate for every medical device. Record active ethanol and solution water separately. Apply stock_ledger or event_ownership and normalize_once.

Original collection and normalization context: per reference flow


Only for an actually validated compatible cleaning/disinfection product; concentration, risk category and device instructions required. Never assume alcohol is adequate for every medical device. Record active ethanol and solution water separately. Apply stock_ledger or event_ownership and normalize_once.

- Selected flow: Ethanol
- Flow property / unit: Mass / kg
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_care`
- Sources: `cdc-equipment-2008`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_ethanol)
  - Upper: max(H_ethanol)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for ethanol
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Tap water (`care_water`)

Mandatory quantity derivation: Measure fresh external tap-water receipts, inherited clean-water stock and its prior-posted/unposted supply history, unused clean returns, dirty discharge, evaporation and closing stock separately. Convert meter volume using recorded density. Apply water_supply_ledger and event_ownership, then normalize_once. Deduct an unused return only when traceable quantity AND its unposted upstream burden are transferred out without service consumption; otherwise retain its original responsibility. Dirty wastewater is not a negative tap-water supply. Internal circulation is not a new purchase; record any reuse-treatment energy separately.

Original collection and normalization context: per reference flow


Measure fresh external tap-water receipts, inherited clean-water stock and its prior-posted/unposted supply history, unused clean returns, dirty discharge, evaporation and closing stock separately. Convert meter volume using recorded density. Apply water_supply_ledger and event_ownership, then normalize_once. Deduct an unused return only when traceable quantity AND its unposted upstream burden are transferred out without service consumption; otherwise retain its original responsibility. Dirty wastewater is not a negative tap-water supply. Internal circulation is not a new purchase; record any reuse-treatment energy separately.

- Selected flow: Tap water
- Flow property / unit: Mass / kg
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_care`
- Sources: `cdc-equipment-2008`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_care_water)
  - Upper: max(H_care_water)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for care_water
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Polyester microfiber cleaning cloth (`cloth`)

Mandatory quantity derivation: Only actual polyester cloth; weigh purchased, carried, consumed and irreversibly lost portions via stock_ledger; reusable cloth uses its own lifetime ledger. Use cp_care_components: event consumables and their irreversible losses use stock_ledger/event_ownership; only a documented reusable or long-lived component with independent compatible life evidence uses care_component_ledger. Preserve original component N0_c/R_c, prior native/vector posts, remaining quantity/vector/capacity, all beneficiary/failed/idle shares and retirement residual; no automatic lifetime amortization of repair events. Apply care_component_ledger as conditional, then normalize_once.

Original collection and normalization context: per reference flow


Only actual polyester cloth; weigh purchased, carried, consumed and irreversibly lost portions via stock_ledger; reusable cloth uses its own lifetime ledger. Use cp_care_components: event consumables and their irreversible losses use stock_ledger/event_ownership; only a documented reusable or long-lived component with independent compatible life evidence uses care_component_ledger. Preserve original component N0_c/R_c, prior native/vector posts, remaining quantity/vector/capacity, all beneficiary/failed/idle shares and retirement residual; no automatic lifetime amortization of repair events. Apply care_component_ledger as conditional, then normalize_once.

- Selected flow: Polyester microfiber cleaning cloth
- Flow property / unit: Mass / kg
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_care_components`
- Sources: `ghg-product-2011`

###### EPDM rubber crutch ferrule (`ferrule`)

Mandatory quantity derivation: Only where vendor evidence confirms EPDM replacement ferrule; weigh replacement and retired mass; unknown rubber composition requires a separate unresolved specific article row. Use cp_care_components: event consumables and their irreversible losses use stock_ledger/event_ownership; only a documented reusable or long-lived component with independent compatible life evidence uses care_component_ledger. Preserve original component N0_c/R_c, prior native/vector posts, remaining quantity/vector/capacity, all beneficiary/failed/idle shares and retirement residual; no automatic lifetime amortization of repair events. Apply care_component_ledger as conditional, then normalize_once.

Original collection and normalization context: per reference flow


Only where vendor evidence confirms EPDM replacement ferrule; weigh replacement and retired mass; unknown rubber composition requires a separate unresolved specific article row. Use cp_care_components: event consumables and their irreversible losses use stock_ledger/event_ownership; only a documented reusable or long-lived component with independent compatible life evidence uses care_component_ledger. Preserve original component N0_c/R_c, prior native/vector posts, remaining quantity/vector/capacity, all beneficiary/failed/idle shares and retirement residual; no automatic lifetime amortization of repair events. Apply care_component_ledger as conditional, then normalize_once.

- Selected flow: EPDM rubber crutch ferrule
- Flow property / unit: Mass / kg
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_care_components`
- Sources: `ghg-product-2011`

###### Steel violin string (`string`)

Mandatory quantity derivation: Only actual steel string; weigh repair additions, removed strings and stock losses by event and beneficiary; do not infer all instruments use steel strings. Use cp_care_components: event consumables and their irreversible losses use stock_ledger/event_ownership; only a documented reusable or long-lived component with independent compatible life evidence uses care_component_ledger. Preserve original component N0_c/R_c, prior native/vector posts, remaining quantity/vector/capacity, all beneficiary/failed/idle shares and retirement residual; no automatic lifetime amortization of repair events. Apply care_component_ledger as conditional, then normalize_once.

Original collection and normalization context: per reference flow


Only actual steel string; weigh repair additions, removed strings and stock losses by event and beneficiary; do not infer all instruments use steel strings. Use cp_care_components: event consumables and their irreversible losses use stock_ledger/event_ownership; only a documented reusable or long-lived component with independent compatible life evidence uses care_component_ledger. Preserve original component N0_c/R_c, prior native/vector posts, remaining quantity/vector/capacity, all beneficiary/failed/idle shares and retirement residual; no automatic lifetime amortization of repair events. Apply care_component_ledger as conditional, then normalize_once.

- Selected flow: Steel violin string
- Flow property / unit: Mass / kg
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_care_components`
- Sources: `ghg-product-2011`

###### Rechargeable lithium-ion camera battery pack (`battery`)

Mandatory quantity derivation: Only when actual camera uses this article; obtain pack composition/charge capacity and provenance. Independently allocate battery lifetime; do not repeat battery manufacture already contained in camera supplier scope. Use cp_care_components: event consumables and their irreversible losses use stock_ledger/event_ownership; only a documented reusable or long-lived component with independent compatible life evidence uses care_component_ledger. Preserve original component N0_c/R_c, prior native/vector posts, remaining quantity/vector/capacity, all beneficiary/failed/idle shares and retirement residual; no automatic lifetime amortization of repair events. Apply care_component_ledger as conditional, then normalize_once.

Original collection and normalization context: per reference flow


Only when actual camera uses this article; obtain pack composition/charge capacity and provenance. Independently allocate battery lifetime; do not repeat battery manufacture already contained in camera supplier scope. Use cp_care_components: event consumables and their irreversible losses use stock_ledger/event_ownership; only a documented reusable or long-lived component with independent compatible life evidence uses care_component_ledger. Preserve original component N0_c/R_c, prior native/vector posts, remaining quantity/vector/capacity, all beneficiary/failed/idle shares and retirement residual; no automatic lifetime amortization of repair events. Apply care_component_ledger as conditional, then normalize_once.

- Selected flow: Rechargeable lithium-ion camera battery pack
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_care_components`
- Sources: `ghg-product-2011`

### Waste flows

##### Elementary flows

#### Outputs

##### Product flows

##### Waste flows

##### Elementary flows

###### Ethanol to air (`ethanol_air`)

Mandatory quantity derivation: Only actual solvent route; determine species-specific exhaust measurement or ethanol input minus recovered/residual/effluent ethanol with validated volatilization model and uncertainty. No CO2 stoichiometry for ethanol, CH4 or N2O. Apply event_ownership and normalize_once.

Original collection and normalization context: per reference flow


Only actual solvent route; determine species-specific exhaust measurement or ethanol input minus recovered/residual/effluent ethanol with validated volatilization model and uncertainty. No CO2 stoichiometry for ethanol, CH4 or N2O. Apply event_ownership and normalize_once.

- Selected flow: Ethanol to air
- Flow property / unit: Mass / kg
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_care`
- Sources: `cdc-equipment-2008`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_ethanol_air)
  - Upper: max(H_ethanol_air)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for ethanol_air
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

### Process: Living-plant care (`plants`)

#### Inputs

##### Product flows

###### Tap water (`irrigation_water`)

Mandatory quantity derivation: Meter actual plant irrigation and measured drainage separately; species, substrate and weather conditions required, not a fixed watering schedule. Apply plant_balance and normalize_once.

Original collection and normalization context: per reference flow


Meter actual plant irrigation and measured drainage separately; species, substrate and weather conditions required, not a fixed watering schedule. Apply plant_balance and normalize_once.

- Selected flow: Tap water
- Flow property / unit: Mass / kg
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_plants`
- Sources: `rhs-houseplants`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_irrigation_water)
  - Upper: max(H_irrigation_water)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for irrigation_water
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Coconut coir growing medium (`coir`)

Mandatory quantity derivation: Only when actual substrate is coconut coir; supplier composition and dry/wet mass basis needed; mixed media must be split into actual ingredients. Apply plant_balance and normalize_once.

Original collection and normalization context: per reference flow


Only when actual substrate is coconut coir; supplier composition and dry/wet mass basis needed; mixed media must be split into actual ingredients. Apply plant_balance and normalize_once.

- Selected flow: Coconut coir growing medium
- Flow property / unit: Mass / kg
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_plants`
- Sources: `rhs-houseplants`

###### Potassium nitrate (`potassium_nitrate`)

Mandatory quantity derivation: Only if actual labelled fertiliser contains KNO3; quantify product fraction with nutrient/chemical basis; other salts separately recorded. No universal fertiliser recipe or field emission factor inferred. Apply plant_balance and normalize_once.

Original collection and normalization context: per reference flow


Only if actual labelled fertiliser contains KNO3; quantify product fraction with nutrient/chemical basis; other salts separately recorded. No universal fertiliser recipe or field emission factor inferred. Apply plant_balance and normalize_once.

- Selected flow: Potassium nitrate
- Flow property / unit: Mass / kg
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_plants`
- Sources: `rhs-houseplants`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_potassium_nitrate)
  - Upper: max(H_potassium_nitrate)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for potassium_nitrate
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Alternating current (`plant_electricity`)

Mandatory quantity derivation: Only actual cultivation/storage lighting, pumping or attributable conditioning; submeter by plant cohort/space-time and test included supplier greenhouse scope. kWh ×3.6. Apply plant_balance and normalize_once.

Original collection and normalization context: per reference flow


Only actual cultivation/storage lighting, pumping or attributable conditioning; submeter by plant cohort/space-time and test included supplier greenhouse scope. kWh ×3.6. Apply plant_balance and normalize_once.

- Selected flow: Electricity, alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` / MJ
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_plants`
- Sources: `rhs-houseplants`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_plant_electricity)
  - Upper: max(H_plant_electricity)
  - Unit: MJ
  - Basis: Per reference flow, independently screened by qa_matched_records for plant_electricity
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

##### Waste flows

##### Elementary flows

#### Outputs

##### Product flows

##### Waste flows

##### Elementary flows

### Process: Qualified rental availability and actual operation (`operation`)

#### Inputs

##### Product flows

###### Alternating current (`use_electricity`)

Mandatory quantity derivation: Only actual object charging/operation and allocated rental infrastructure; include customer-paid use with ownership tags. Submeter or log validated power × actual modes/time; no nameplate/default duty. Apply period_allocation and normalize_once.

Original collection and normalization context: per reference flow


Only actual object charging/operation and allocated rental infrastructure; include customer-paid use with ownership tags. Submeter or log validated power × actual modes/time; no nameplate/default duty. Apply period_allocation and normalize_once.

- Selected flow: Electricity, alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` / MJ
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_operation`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_use_electricity)
  - Upper: max(H_use_electricity)
  - Unit: MJ
  - Basis: Per reference flow, independently screened by qa_matched_records for use_electricity
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

##### Waste flows

##### Elementary flows

#### Outputs

##### Product flows

###### Qualified availability of other-goods rental without operator (`rental_service`)

1 Item(s) per reference flow; accepted equivalent configured-asset availability H hours over actual interval T gives Q=H/24 service items. Separate incompatible function/capacity/hygiene strata and do not count failed/unavailable periods.

- Selected flow: Qualified availability of other-goods rental without operator
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: 1 Item(s)
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_operation`
- Sources: `ghg-product-2011`
- Range: Reference output normalization check
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: 1
  - Upper: 1
  - Unit: Item(s)
  - Basis: Qualified reference output per reference flow
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

##### Waste flows

##### Elementary flows


### Process: Delivery, collection and packaging (`logistics`)

#### Inputs

##### Product flows

###### Road freight transport of rental goods (`loaded_transport`)

Mandatory quantity derivation: Choose exactly one documented supplier-boundary mode under transport_modes: mode_complete uses one native loaded-service reference R whose inventory demonstrably includes the actual empty legs; post that service once and no separate empty_transport burden. mode_split uses a verified loaded-only reference for sum cargo tonnes × loaded km plus a disjoint compatible empty vehicle-km reference. Verify route, vehicle, load, co-load shares, included fuel and empty scope before either expansion; no shared upstream stage may be posted twice. Apply transport_modes, event_ownership and normalize_once.

Original collection and normalization context: per reference flow


Choose exactly one documented supplier-boundary mode under transport_modes: mode_complete uses one native loaded-service reference R whose inventory demonstrably includes the actual empty legs; post that service once and no separate empty_transport burden. mode_split uses a verified loaded-only reference for sum cargo tonnes × loaded km plus a disjoint compatible empty vehicle-km reference. Verify route, vehicle, load, co-load shares, included fuel and empty scope before either expansion; no shared upstream stage may be posted twice. Apply transport_modes, event_ownership and normalize_once.

- Selected flow: Road freight transport of rental goods
- Flow property / unit: Transport service / t·km
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_logistics`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_loaded_transport)
  - Upper: max(H_loaded_transport)
  - Unit: t·km
  - Basis: Per reference flow, independently screened by qa_matched_records for loaded_transport
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Empty road goods-vehicle travel (`empty_transport`)

Mandatory quantity derivation: Record actual empty collection/repositioning and failed-visit vehicle-km in both modes. Only mode_split posts empty distance / compatible native empty-travel supplier R; its scope must be excluded from the loaded-only supplier. In mode_complete the verified loaded-service supplier already includes these legs: keep their physical evidence but do not create a second empty-travel inventory posting. Unverified inclusion is unresolved, never zero burden or mode_complete. Apply transport_modes, event_ownership and normalize_once.

Original collection and normalization context: per reference flow


Record actual empty collection/repositioning and failed-visit vehicle-km in both modes. Only mode_split posts empty distance / compatible native empty-travel supplier R; its scope must be excluded from the loaded-only supplier. In mode_complete the verified loaded-service supplier already includes these legs: keep their physical evidence but do not create a second empty-travel inventory posting. Unverified inclusion is unresolved, never zero burden or mode_complete. Apply transport_modes, event_ownership and normalize_once.

- Selected flow: Empty road goods-vehicle travel
- Flow property / unit: Transport service / vehicle·km
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_logistics`
- Sources: `ghg-product-2011`

###### Corrugated cardboard box (`carton`)

Mandatory quantity derivation: Only actual single-use carton; weigh dry material and reconcile returned reusable packaging in separate native lifetime ledger. Apply event_ownership and normalize_once.

Original collection and normalization context: per reference flow


Only actual single-use carton; weigh dry material and reconcile returned reusable packaging in separate native lifetime ledger. Apply event_ownership and normalize_once.

- Selected flow: Corrugated cardboard box
- Flow property / unit: Mass / kg
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_logistics`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_carton)
  - Upper: max(H_carton)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for carton
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Low-density polyethylene wrapping film (`film`)

Mandatory quantity derivation: Only actual LDPE wrapping film; weigh use/loss and returns; alternative polymers require their own atomic row. Apply event_ownership and normalize_once.

Original collection and normalization context: per reference flow


Only actual LDPE wrapping film; weigh use/loss and returns; alternative polymers require their own atomic row. Apply event_ownership and normalize_once.

- Selected flow: Low-density polyethylene wrapping film
- Flow property / unit: Mass / kg
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_logistics`
- Sources: `ghg-product-2011`

##### Waste flows

##### Elementary flows

#### Outputs

##### Product flows

##### Waste flows

##### Elementary flows

### Process: Waste custody and completed treatment (`treatment`)

#### Inputs

##### Product flows

###### Extended-aeration activated-sludge treatment and secondary clarification of noninfectious biodegradable detergent washwater (`wastewater_treatment`)

Mandatory quantity derivation: Conditional service: extended-aeration activated-sludge biological treatment followed by secondary clarification of operator-accepted noninfectious, biodegradable detergent washwater. Require actual composition/active surfactants, COD/BOD, pH, salinity, disinfectant residues and inhibition/acceptance evidence; infectious, solvent-rich or biologically inhibitory waste is outside this card. Native quantity is kg wet influent actually completed through the declared biological/clarification stage, matched to supplier R kg of the same composition/load and measured volume-density conversion if needed. Supplier scope must identify screening/equalization, aeration, return/waste-sludge handling, energy, direct emissions and any included disinfection/final sludge fate; explicitly add missing actual downstream stages with concrete rows, never duplicate included stages. Alternative actual technologies require their own specific service cards. Preserve origin Q, completed versus pending/scenario and unverified UUID; apply waste_custody, treatment_obligation and normalize_once. EPA supports technology description only, not this actual effluent compatibility, universal sewer routing or clinical efficacy.

Original collection and normalization context: per reference flow


Conditional service: extended-aeration activated-sludge biological treatment followed by secondary clarification of operator-accepted noninfectious, biodegradable detergent washwater. Require actual composition/active surfactants, COD/BOD, pH, salinity, disinfectant residues and inhibition/acceptance evidence; infectious, solvent-rich or biologically inhibitory waste is outside this card. Native quantity is kg wet influent actually completed through the declared biological/clarification stage, matched to supplier R kg of the same composition/load and measured volume-density conversion if needed. Supplier scope must identify screening/equalization, aeration, return/waste-sludge handling, energy, direct emissions and any included disinfection/final sludge fate; explicitly add missing actual downstream stages with concrete rows, never duplicate included stages. Alternative actual technologies require their own specific service cards. Preserve origin Q, completed versus pending/scenario and unverified UUID; apply waste_custody, treatment_obligation and normalize_once. EPA supports technology description only, not this actual effluent compatibility, universal sewer routing or clinical efficacy.

- Selected flow: Extended-aeration activated-sludge treatment and secondary clarification of noninfectious biodegradable detergent washwater
- Flow property / unit: Mass / kg
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_treatment`
- Sources: `ghg-product-2011`; `epa-package-2000`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_wastewater_treatment)
  - Upper: max(H_wastewater_treatment)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for wastewater_treatment
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

### Waste flows

##### Elementary flows

#### Outputs

##### Product flows

##### Waste flows

###### Discarded paper book (`waste_paper`)

Mandatory quantity derivation: Only actual discarded paper book generated. Record generation, origin beneficiary/Q, composition, storage, dispatch, receipt and completion independently under waste_custody; generation is not proof of treatment. Expand each additional actual optical/clock/instrument/medical/party asset stream separately.

Original collection and normalization context: per reference flow


Only actual discarded paper book generated. Record generation, origin beneficiary/Q, composition, storage, dispatch, receipt and completion independently under waste_custody; generation is not proof of treatment. Expand each additional actual optical/clock/instrument/medical/party asset stream separately.

- Selected flow: Discarded paper book
- Flow property / unit: Mass / kg
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_treatment`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_waste_paper)
  - Upper: max(H_waste_paper)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for waste_paper
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Discarded digital camera (`waste_electronic`)

Mandatory quantity derivation: Only actual discarded digital camera generated. Record generation, origin beneficiary/Q, composition, storage, dispatch, receipt and completion independently under waste_custody; generation is not proof of treatment. Expand each additional actual optical/clock/instrument/medical/party asset stream separately.

Original collection and normalization context: per reference flow


Only actual discarded digital camera generated. Record generation, origin beneficiary/Q, composition, storage, dispatch, receipt and completion independently under waste_custody; generation is not proof of treatment. Expand each additional actual optical/clock/instrument/medical/party asset stream separately.

- Selected flow: Discarded digital camera
- Flow property / unit: Mass / kg
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_treatment`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_waste_electronic)
  - Upper: max(H_waste_electronic)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for waste_electronic
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Discarded plant tissue (`waste_plant_tissue`)

Mandatory quantity derivation: Only actual discarded plant tissue generated. Record generation, origin beneficiary/Q, composition, storage, dispatch, receipt and completion independently under waste_custody; generation is not proof of treatment. Expand each additional actual optical/clock/instrument/medical/party asset stream separately.

Original collection and normalization context: per reference flow


Only actual discarded plant tissue generated. Record generation, origin beneficiary/Q, composition, storage, dispatch, receipt and completion independently under waste_custody; generation is not proof of treatment. Expand each additional actual optical/clock/instrument/medical/party asset stream separately.

- Selected flow: Discarded plant tissue
- Flow property / unit: Mass / kg
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_treatment`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_waste_plant_tissue)
  - Upper: max(H_waste_plant_tissue)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for waste_plant_tissue
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Nutrient-bearing plant drainage wastewater (`waste_plant_drainage`)

Mandatory quantity derivation: Only actual nutrient-bearing plant drainage wastewater generated. Record generation, origin beneficiary/Q, composition, storage, dispatch, receipt and completion independently under waste_custody; generation is not proof of treatment. Expand each additional actual optical/clock/instrument/medical/party asset stream separately.

Original collection and normalization context: per reference flow


Only actual nutrient-bearing plant drainage wastewater generated. Record generation, origin beneficiary/Q, composition, storage, dispatch, receipt and completion independently under waste_custody; generation is not proof of treatment. Expand each additional actual optical/clock/instrument/medical/party asset stream separately.

- Selected flow: Nutrient-bearing plant drainage wastewater
- Flow property / unit: Mass / kg
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_treatment`
- Sources: `rhs-houseplants`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_waste_plant_drainage)
  - Upper: max(H_waste_plant_drainage)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for waste_plant_drainage
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Discarded EPDM crutch ferrule (`waste_rubber`)

Mandatory quantity derivation: Only actual discarded epdm crutch ferrule generated. Record generation, origin beneficiary/Q, composition, storage, dispatch, receipt and completion independently under waste_custody; generation is not proof of treatment. Expand each additional actual optical/clock/instrument/medical/party asset stream separately.

Original collection and normalization context: per reference flow


Only actual discarded epdm crutch ferrule generated. Record generation, origin beneficiary/Q, composition, storage, dispatch, receipt and completion independently under waste_custody; generation is not proof of treatment. Expand each additional actual optical/clock/instrument/medical/party asset stream separately.

- Selected flow: Discarded EPDM crutch ferrule
- Flow property / unit: Mass / kg
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_treatment`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_waste_rubber)
  - Upper: max(H_waste_rubber)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for waste_rubber
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Discarded steel violin string (`waste_steel`)

Mandatory quantity derivation: Only actual discarded steel violin string generated. Record generation, origin beneficiary/Q, composition, storage, dispatch, receipt and completion independently under waste_custody; generation is not proof of treatment. Expand each additional actual optical/clock/instrument/medical/party asset stream separately.

Original collection and normalization context: per reference flow


Only actual discarded steel violin string generated. Record generation, origin beneficiary/Q, composition, storage, dispatch, receipt and completion independently under waste_custody; generation is not proof of treatment. Expand each additional actual optical/clock/instrument/medical/party asset stream separately.

- Selected flow: Discarded steel violin string
- Flow property / unit: Mass / kg
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_treatment`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_waste_steel)
  - Upper: max(H_waste_steel)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for waste_steel
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Detergent-bearing cleaning wastewater (`waste_wastewater`)

Mandatory quantity derivation: Only actual detergent-bearing cleaning wastewater generated. Record generation, origin beneficiary/Q, composition, storage, dispatch, receipt and completion independently under waste_custody; generation is not proof of treatment. Expand each additional actual optical/clock/instrument/medical/party asset stream separately.

Original collection and normalization context: per reference flow


Only actual detergent-bearing cleaning wastewater generated. Record generation, origin beneficiary/Q, composition, storage, dispatch, receipt and completion independently under waste_custody; generation is not proof of treatment. Expand each additional actual optical/clock/instrument/medical/party asset stream separately.

- Selected flow: Detergent-bearing cleaning wastewater
- Flow property / unit: Mass / kg
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_treatment`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_waste_wastewater)
  - Upper: max(H_waste_wastewater)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for waste_wastewater
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Discarded corrugated cardboard (`waste_cardboard`)

Mandatory quantity derivation: Only actual discarded corrugated cardboard generated. Record generation, origin beneficiary/Q, composition, storage, dispatch, receipt and completion independently under waste_custody; generation is not proof of treatment. Expand each additional actual optical/clock/instrument/medical/party asset stream separately.

Original collection and normalization context: per reference flow


Only actual discarded corrugated cardboard generated. Record generation, origin beneficiary/Q, composition, storage, dispatch, receipt and completion independently under waste_custody; generation is not proof of treatment. Expand each additional actual optical/clock/instrument/medical/party asset stream separately.

- Selected flow: Discarded corrugated cardboard
- Flow property / unit: Mass / kg
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_treatment`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_waste_cardboard)
  - Upper: max(H_waste_cardboard)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for waste_cardboard
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Discarded LDPE wrapping film (`waste_ldpe`)

Mandatory quantity derivation: Only actual discarded ldpe wrapping film generated. Record generation, origin beneficiary/Q, composition, storage, dispatch, receipt and completion independently under waste_custody; generation is not proof of treatment. Expand each additional actual optical/clock/instrument/medical/party asset stream separately.

Original collection and normalization context: per reference flow


Only actual discarded ldpe wrapping film generated. Record generation, origin beneficiary/Q, composition, storage, dispatch, receipt and completion independently under waste_custody; generation is not proof of treatment. Expand each additional actual optical/clock/instrument/medical/party asset stream separately.

- Selected flow: Discarded LDPE wrapping film
- Flow property / unit: Mass / kg
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_treatment`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_waste_ldpe)
  - Upper: max(H_waste_ldpe)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for waste_ldpe
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

##### Elementary flows

## 7. Allocation and Co-product Handling

The following conservation ledger and24-hour convention are authored candidate methods. `ghg-product-2011` supports function/boundary and subdivision/physical-relationship principles; it does not mandate these exact rental equations or establish all-impact compliance. Apply the same native allocation to the complete supplier inventory vector before impact assessment.

| rule_id | Rule | source_ids |
| --- | --- | --- |
| allocation_order | Subdivide metered events first. Otherwise use demonstrated causal capacity/space-time/event driver with all beneficiaries, including non-rental use and failed/idle reservations; shares sum1. Document alternatives and sensitivity. Revenue alone is not evidence of physical causality. | `ghg-product-2011` |
| allocation_history | Preserve native N0 (original acquisition quantity) and supplier R. At cutover record already-posted n_hist, remaining n_rem=N0−n_hist, past beneficiary/time and capacity histories. For each prospective phase use n_j=n_rem×w_j/K with K=sum remaining compatible committed/expected weights; w includes causally assigned failure/idle shares, never output from failed time. Reforecast only unposted n_rem against new K; retain prior posts. Final retirement residual n_res=N0−n_hist−sum new posts must be charged once to evidenced original beneficiaries or disclosed residual responsibility, never erased or assigned to nonexistent service. | `ghg-product-2011` |
| allocation_stock | For consumables retain lot native quantity, prior posts and unposted carried vector. Opening+receipts+unused transfers in=unused transfers out+consumption+irreversible loss+closing+returns; post only unposted portions consumed/lost now. Already-posted portions transfer with zero additional manufacture but keep provenance; unposted losses are charged once even if no useful output. Reusable repairs/accessories require their own matched life ledger; current repair events cannot automatically use asset lifetime shares. Apply stock_ledger by lot. Keep intact transfers separate from receipts, returns, use and loss. Cancel internal movements and pass posting history and remaining manufacturing burden to the recipient once. | `ghg-product-2011` |
| allocation_waste | Waste generation and treatment are distinct events. Retain original generator/beneficiary Q for stored historical waste; actual completed current treatment is attributed to original responsibility, not current rental output or generic asset lifetime shares. Durable independently justified lifetime treatment obligations require native L0/R, own history, remaining capacity and residual ledger. Scenario is replaced by actual or one versioned actual-minus-prior delta; never additive duplicate. | `ghg-product-2011` |
| allocation_recovery | Track reusable returns, repaired stock and recovered outputs physically. Require proven route, quality and displacement before substitution; no automatic avoided new purchase or biogenic credit for rented plants. Supply-side recycling conventions and separately reported benefits must not duplicate upstream recycled-content credits. | `ghg-product-2011` |

## 8. Foreground Data Collection, Calculation, and Quality Rules

Collection-output contract: Amount rule states the final native exchange at the declared reference flow. Mandatory quantity derivations on flow cards and protocol collection methods remain normative, including every calculation-rule link, conversion, attribution, inventory balance, native-versus-expanded distinction and matching Q. Aggregation rule identifies the delivered result basis, not a claim that raw observations were already normalized. Supplier expansion yields a separate environmental inventory vector, not a physical numerator to repost as the same native exchange. Measurement-basis checking verifies the declared final basis only; it does not prove the arithmetic, empirical inputs, applicability or scientific approval of the retained derivations.

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_fleet | fleet | asset acquisition and remaining manufacture burden | measured and documentary records | original invoices; each article ID/model/configuration; N0; supplier R/unit/vector stages; n_hist; native n_rem; historical/current/future phase dates; K; beneficiary weights; retirement residual | Read asset register, original supplier dataset and archived posts; inspect count/configuration and actual condition, reconcile all beneficiaries and signed capacity forecasts Mandatory derivation and reconciliation before delivery: Allocate native unposted burden by asset_ledger; no acquired item counted twice; divide once by Q Deliver the final row-specific native exchange quantity per declared reference flow only after this derivation and the mandatory row derivation, including all scope, original/historical Q and supplier-boundary conditions. Raw batch totals, attributed native exchanges and expanded supplier/carried vectors are distinct. Normalize each result once by its matching compatible Q; do not divide an already-normalized result again. Unknown quantities or Q<=0 retain burden and unresolved coverage; this output basis neither makes an unknown value zero nor creates another supplier expansion. | Item(s); actual supplier-native R unit; capacity·h | Each event and period close | Whole actual T plus opening history and remaining-life/retirement | All served sites, customer use, suppliers and waste custodians within attributed scope | per reference flow | Calibrations, timestamped primary records, verified source scope, closure and exceptions retained |
| cp_care | care | turnover utilities, chemicals, parts, emissions and losses | measured and documentary records | event/object IDs; risk category; validated device instructions; chemical/SDS lot and active fractions; opening/receipt/consumed/lost/closing stocks and prior posts; water volume/density; kWh; replacement mass/count; species emissions/recovery; actual beneficiaries; fresh external water; inherited water lot/prior-posted and unposted supply vector; unused clean-return quantity and transferred responsibility; dirty-discharge water component; internal reuse; evaporation; closing clean stock Stock boundary, lot, unused transfers in and out with quantity, date, counterparty and matching ID, return classification and manufacturing posting history. | Weigh ingredients/parts and losses, read calibrated meters; reconcile actual recipe, manufacturer compatibility and cleaning acceptance; exhaust sampling or validated species mass balance; no assumed disinfectant route; distinguish water-meter external crossings from internal reuse and dirty outflow; trace unused-return responsibility without wastewater supply credit Mandatory derivation and reconciliation before delivery: Assign event beneficiaries before normalization; stock_ledger; already-posted lots separated; emissions species balance; native amount/Q; water_supply_ledger separates physical water and upstream posting ledgers Deliver the final row-specific native exchange quantity per declared reference flow only after this derivation and the mandatory row derivation, including all scope, original/historical Q and supplier-boundary conditions. Raw batch totals, attributed native exchanges and expanded supplier/carried vectors are distinct. Normalize each result once by its matching compatible Q; do not divide an already-normalized result again. Unknown quantities or Q<=0 retain burden and unresolved coverage; this output basis neither makes an unknown value zero nor creates another supplier expansion. | kg by ingredient; Item(s) by article; m3 with density kg/m3; kWh→MJ; kg ethanol | Each event and period close | Whole actual T plus opening history and remaining-life/retirement | All served sites, customer use, suppliers and waste custodians within attributed scope | per reference flow | Calibrations, timestamped primary records, verified source scope, closure and exceptions retained |
| cp_care_components | care | Reusable/long-lived care component and event-consumable distinction | component-native lifetime and event records | component ID/material/configuration; reuse justification or event-consumable flag; original N0_c; supplier R_c/unit/U_Rc/included scope; prior native n_hist_c and expanded vector; remaining n_rem_c/vector; phase dates; compatible remaining K_c/unit and validated driver; every beneficiary/event/Q_c; failed/idle responsibility; revisions; retirement residual; stock lot already-posted/unposted portions Stock boundary, lot, unused transfers in and out with quantity, date, counterparty and matching ID, return classification and manufacturing posting history. | Read original component supplier and historical posting evidence; inspect count or weigh net component; validate repeated-use capacity and native units; reconcile phases/all beneficiaries and retirement. If life evidence absent retain current event/stock treatment; never borrow cp_fleet history Mandatory derivation and reconciliation before delivery: care_component_ledger conserves N0_c and its vector across prior/current/remaining; use event stock path for consumables; allocated native amount divided once by original Q_c Deliver the final row-specific native exchange quantity per declared reference flow only after this derivation and the mandatory row derivation, including all scope, original/historical Q and supplier-boundary conditions. Raw batch totals, attributed native exchanges and expanded supplier/carried vectors are distinct. Normalize each result once by its matching compatible Q; do not divide an already-normalized result again. Unknown quantities or Q<=0 retain burden and unresolved coverage; this output basis neither makes an unknown value zero nor creates another supplier expansion. | Item(s) or kg of that component; same native R_c unit; validated compatible capacity unit; Q_c Item(s) | Each issue/repair/return, phase revision and retirement | Original acquisition through prior cutover,current phase and remaining life | Care-owned component across all responsible sites/customers/events | per reference flow | Original invoices,official identity if verified,material evidence,calibration,prior ledger versions,capacity driver and residual closure |
| cp_plants | plants | living plant condition, cultivation additions and fate | measured and documentary records | species/plant cohort and count; viable size/condition; nursery included scope; input water and drainage; coir dry/wet basis; KNO3 fraction/nutrients; other ingredients; meters; pruning/mortality; dry matter/carbon evidence; stock history; beneficiaries | Inspect viable condition at handover/return; meter irrigation/drainage; weigh substrate/salts, pruning and dead plants; collect labels and nursery records; measure gases only under applicable species-specific method Mandatory derivation and reconciliation before delivery: Retain living-stock history; reconcile water/nutrient/biomass with disclosed growth/evapotranspiration/uncertainty; no automatic uptake or disposal credit; amounts/Q Deliver the final row-specific native exchange quantity per declared reference flow only after this derivation and the mandatory row derivation, including all scope, original/historical Q and supplier-boundary conditions. Raw batch totals, attributed native exchanges and expanded supplier/carried vectors are distinct. Normalize each result once by its matching compatible Q; do not divide an already-normalized result again. Unknown quantities or Q<=0 retain burden and unresolved coverage; this output basis neither makes an unknown value zero nor creates another supplier expansion. | plant count; kg water/substrate/ingredient/biomass; kWh→MJ; capacity·h | Each event and period close | Whole actual T plus opening history and remaining-life/retirement | All served sites, customer use, suppliers and waste custodians within attributed scope | per reference flow | Calibrations, timestamped primary records, verified source scope, closure and exceptions retained |
| cp_operation | operation | accepted service and operation/infrastructure | measured and documentary records | function/configuration/component count; contract; start/end timestamps; acceptance; qualified H; active/idle/failed intervals; Q; electric meters/modes; customer-use inventory; floor/space-time beneficiaries | Reconcile contract with handover/return and performance/hygiene acceptance; deduct nonqualified/overlapping intervals; submeter operation/charging and shared premises or validate measured operating modes Mandatory derivation and reconciliation before delivery: H compatible accepted hours; Q=H/24; allocate shared electricity among all beneficiaries; native amounts/Q, output exactly1 Item(s) Deliver the final row-specific native exchange quantity per declared reference flow only after this derivation and the mandatory row derivation, including all scope, original/historical Q and supplier-boundary conditions. Raw batch totals, attributed native exchanges and expanded supplier/carried vectors are distinct. Normalize each result once by its matching compatible Q; do not divide an already-normalized result again. Unknown quantities or Q<=0 retain burden and unresolved coverage; this output basis neither makes an unknown value zero nor creates another supplier expansion. | timestamps; configured-capacity·h; Item(s); kWh→MJ | Each event and period close | Whole actual T plus opening history and remaining-life/retirement | All served sites, customer use, suppliers and waste custodians within attributed scope | per reference flow | Calibrations, timestamped primary records, verified source scope, closure and exceptions retained |
| cp_logistics | logistics | loaded/empty legs and actual packaging | measured and documentary records | leg/vehicle ID; loaded and empty odometers; cargo net mass; failed visits; co-load beneficiary shares; supplier R and included-empty/fuel scope; carton and LDPE masses; reusable packaging history; mode_complete or mode_split; complete supplier actual empty-leg inclusion; loaded-only exclusion; each native R and stage inventory; no duplicate fuel/travel boundary Stock boundary, lot, unused transfers in and out with quantity, date, counterparty and matching ID, return classification and manufacturing posting history. | Reconcile dispatch, route GPS/odometer, weighbridge and return receipt; weigh packaging by polymer/material; independently check empty-leg native reference and exclusions; verify source-stage coverage against every loaded/empty leg before selecting one mode Mandatory derivation and reconciliation before delivery: transport_modes: mode_complete posts complete loaded service once and no separate empty burden; mode_split posts loaded-only m×d plus empty d/R_empty once; co-load shares sum1; packaging stock reconciliation; native attributed amounts/Q Deliver the final row-specific native exchange quantity per declared reference flow only after this derivation and the mandatory row derivation, including all scope, original/historical Q and supplier-boundary conditions. Raw batch totals, attributed native exchanges and expanded supplier/carried vectors are distinct. Normalize each result once by its matching compatible Q; do not divide an already-normalized result again. Unknown quantities or Q<=0 retain burden and unresolved coverage; this output basis neither makes an unknown value zero nor creates another supplier expansion. | t; km; t·km; vehicle·km; kg; supplier R unit | Each event and period close | Whole actual T plus opening history and remaining-life/retirement | All served sites, customer use, suppliers and waste custodians within attributed scope | per reference flow | Calibrations, timestamped primary records, verified source scope, closure and exceptions retained |
| cp_treatment | treatment | individual waste and completed treatment | measured and documentary records | waste ID/composition; generator/service/Q at origin; opening stored; generation; dispatch; receipt; actual completion; onsite/in-transit/received pending; operator/technology; supplier R; scenario/actual version; independent L0/R obligation/history/capacity if justified; recovered outputs/emissions; extended-aeration/secondary-clarifier completion; noninfectious biodegradable washwater acceptance; surfactants,COD/BOD,pH,salinity,disinfectant inhibition; kg wet influent and supplier R kg with compatible load; wet volume/density; all included/excluded screening,equalization,aeration,clarification,sludge,disinfection and final fate | Weigh each stream and reconcile dated custody manifests and operator completion certificates; inspect actual route and composition compatibility. Receipt alone is not completion; add each actual treatment supplier input and residual output separately; verify named technology/composition/load and operator biological acceptance; do not substitute a generic treatment or dispatch receipt for technology completion Mandatory derivation and reconciliation before delivery: Opening+generation=onsite+in-transit+received-pending+completed, adjusted documented transfers; charge actual completed to origin Q and substitute scenario once; L0 ledger only when independent durable obligation proven Deliver the final row-specific native exchange quantity per declared reference flow only after this derivation and the mandatory row derivation, including all scope, original/historical Q and supplier-boundary conditions. Raw batch totals, attributed native exchanges and expanded supplier/carried vectors are distinct. Normalize each result once by its matching compatible Q; do not divide an already-normalized result again. Unknown quantities or Q<=0 retain burden and unresolved coverage; this output basis neither makes an unknown value zero nor creates another supplier expansion. | kg by stream; native supplier R units; original Q service Item(s) | Each event and period close | Whole actual T plus opening history and remaining-life/retirement | All served sites, customer use, suppliers and waste custodians within attributed scope | per reference flow | Calibrations, timestamped primary records, verified source scope, closure and exceptions retained |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| normalize_once | all inventory rows | Q is the original beneficiary service denominator; use Q_old for historical rows and exclude those posts from current service totals. For each row calculate native attributed n first; n_service=n/Q; then expanded vector=(n_service/R)×U_R for one matching upstream reference U_R. If supplier inventory already expanded/allocated, retain its basis and do not apply allocation or Q twice. Service output=Q/Q=1. | n; Q; R; U_R | native and expanded quantities per reference flow | `ghg-product-2011` |
| asset_ledger | asset_book; asset_camera; asset_binocular; asset_plant; asset_clock; asset_violin; asset_crutch; asset_party_canopy | n_rem=N0−n_hist; n_j=n_rem×w_j/K; K=sum remaining beneficiary weights; keep original N0/R, supplier vector and all phase histories. A revised K redistributes only remaining n_rem; retirement posts n_res once. n_hist+sum new posts+n_remaining=N0 at each cutover. | N0; n_hist; n_rem; w_j; K; cp_fleet | native asset quantity attributed before Q | `ghg-product-2011` |
| stock_ledger | detergent; ethanol; cloth; ferrule; string; battery; carton; film | Opening+receipts+unused transfers in=unused transfers out+consumption+irreversible loss+closing+returns by lot/unit. Separate already-posted and unposted portions and carried vectors; only current consumption/loss of unposted manufacture is new burden. Reusable battery/cloth uses its own original quantity/history/capacity ledger; no repeated manufacture.For the same lot, material state and period, classify receipts, returns and intact transfers exclusively. An intact transfer is neither use nor loss. Pass the quantity, posting history and remaining manufacturing burden to the recipient. Cancel transfers internal to the stock boundary. | opening; receipts; consumption; loss; closing; returns; posting_history | native posted and carried quantities/vectors | `ghg-product-2011` |
| period_allocation | care_electricity; use_electricity | Submeter first; otherwise attributed e_j=e_total×driver_j/sum all beneficiary drivers, including idle/failed capacity when attributable. Convert kWh×3.6=MJ. Keep meter closure and evidence for actual driver; divide by Q once. | meter_total; driver_j; all_drivers; cp_care; cp_operation | attributed native energy | `ghg-product-2011` |
| event_ownership | all inventory rows | Assign current actual repair, cleaning, failed visits, packaging loss and utility/treatment events to causally responsible services first. An event is not automatically a lifetime burden. For genuine long-lived replacement or treatment obligation use a separate original native quantity/reference/history/capacity ledger and retain residuals. | event_ID; beneficiary; native_quantity; original_Q; supplier_R | native event burden at original denominator | `ghg-product-2011` |
| plant_balance | irrigation_water; coir; potassium_nitrate; plant_electricity; waste_plant_tissue | Track species/cohort survival, nursery boundary and separate replacement from growth. Water input=drainage+evapotranspiration+stock change within uncertainty; biomass requires wet/dry and carbon basis before uptake/release modelling. Nutrient input losses and emissions need species-specific measured/model evidence; no copied CO2 factor or generic N2O default. | species; nursery_scope; water; drainage; stock_change; biomass; nutrient_records; cp_plants | closed plant maintenance inventory with explicit gaps | `rhs-houseplants` |
| waste_custody | all inventory rows | For each identified waste origin preserve opening+generation=onsite+intransit+received_pending+completed after documented transfers. Generation, dispatch, receipt and completion are separate; only verified completed native treatment expands to actual inventory. Original generator Q persists across periods. Actual replaces scenario or one signed versioned delta once. | waste_origin; generation; custody; completed; original_Q; supplier_R; version; cp_treatment | closed custody and nonduplicated actual/scenario inventory | `ghg-product-2011` |
| treatment_obligation | wastewater_treatment | Ordinary current operational treatment uses origin event/Q, not asset-life shares. Only an independently established durable obligation may use native L0/R with already-posted l_hist, l_rem, matched remaining capacity and residual. Do not allocate treatment environmental vectors without a native quantity and supplier basis. | L0; R; l_hist; l_rem; capacity; residual; origin_Q; cp_treatment | separate event/obligation native treatment amount | `ghg-product-2011` |
| water_supply_ledger | care_water | Maintain separate physical-water and upstream supply-posting ledgers. Opening clean water+fresh external receipts=unused clean return+dirty-discharge water+evaporation+closing stock; internal circulation appears only as an internal transfer, with zero new supply. By lot retain prior-posted and unposted carried vectors; newly attribute only unposted supply consumed/lost or an evidenced responsibility transfer. No wastewater subtraction or automatic return credit. Supply R must match actual fresh water and any inherited vector. | opening_water; fresh_receipts; unused_return; transferred_vector; dirty_water; evaporation; closing_water; reuse; prior_posts; cp_care | Closed water-component and supply-burden balances before Q | `ghg-product-2011` |
| transport_modes | loaded_transport; empty_transport | Exactly one mode per fully identified route/source boundary. mode_complete: one verified complete loaded-service native n/R_complete×U_complete including actual empty legs, no separate empty post. mode_split: n_loaded/R_loaded×U_loaded_only+d_empty/R_empty×U_empty with excluded empty stages in loaded source. Allocate all co-load and failed journeys once before Q; source scope disjointness is required as well as physical-leg disjointness. | mode; source_scope; route_legs; cargo_tonnes; distance; R_complete; R_loaded; R_empty; beneficiary_shares; cp_logistics | One nonduplicated native transport expansion per mode | `ghg-product-2011` |
| care_component_ledger | cloth; ferrule; string; battery | Only a proven reusable/long-lived care component uses independent native N0_c/R_c and U_Rc. n_rem_c=N0_c−n_hist_c; retain already-posted native/vector history; n_j_c=n_rem_c×w_j_c/K_c, K_c=sum compatible remaining beneficiary weights including assigned failed/idle burdens. Expand native n_j_c/R_c×U_Rc and divide once by its own Q_j. Revisions conserve prior posts and only redistribute unposted remainder; retirement posts residual once to original responsibility. N0_c=n_hist_c+sum new posts+n_remaining_c and the same vector identity must close. Single-event expendables use stock_ledger/event_ownership instead; already-posted stock is never manufactured again. | N0_c; R_c; U_Rc; n_hist_c; n_rem_c; K_c; w_j_c; Q_j; residual_c; cp_care_components | Care-owned native component allocation and remaining vector | `ghg-product-2011` |
| qa_matched_records | Inventory rows with QA intervals | Divide verified qualifying output by that same positive output to check that the normalized reference equals 1. For each other screened row r, form H_r from at least two verified observations independent of the value under test. Match service profile, process, technology, location, time window, load, material state and allocation boundary. Convert each observation once to the row unit per reference flow using its own positive denominator. Keep record IDs, denominators and versions. Investigate values outside the observed minimum and maximum without clipping or replacing measurements. Insufficient or incompatible observations leave the interval undetermined. Never impute a zero or a default quantity from this screen. | Independent comparable records and qualified output | Row-specific bounds or undetermined status |  |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| quality_identity | Every row and reference | Verify actual article/chemistry/type/compartment, native property and unit, supplier source and R; unresolved service/material/waste/support UUIDs must remain blank. Electricity ID is provider/voltage-unspecified. | Official object read plus actual product/supplier composition/reference documents |
| quality_coverage | All process strata | Collect full actual period, retained prior history, user-use and all beneficiaries; assess seasonal plant care, medical risk and returned quality. No observed recipe or one article becomes a universal category default. | Timestamped registers, meters, inspection and customer records; RHS/CDC limited roles |
| quality_closure | Native inventory and environmental expansion | Require stock/manufacture/phase/capacity and custody closure, compatible supplier scope, one allocation and one Q normalization; quantify uncertainty and actual versus pending scenario. | Auditable ledgers and event/source version IDs; `ghg-product-2011` |
| quality_ranges | All important quantities | No empirical numerical range, default lifetime, dose, density, utility factor, fuel/chemical emission factor or disposal fraction is established here. Obtain route/chemistry/condition-compatible records and independently reviewed ranges before conformance use; report missing evidence, never fabricate narrow intervals. | Actual collection protocols and explicit evidence-gap register |

### Synthetic non-unit closure examples

These numbers are synthetic arithmetic illustrations, not observed data, defaults or source factors. Keep the same native basis and timestamps in both languages.

Asset/history: two original crutches N0=2 Item(s), supplier R=1 Item(s), synthetic U_R=(10kg fossil CO2,0.01kg CH4). Prior n_hist=0.8 gives(8,0.008); n_rem=1.2 gives(12,0.012). At cutover remaining forecast K is revised from240 to120 capacity-hours; prior0.8 stays fixed. Current reservation [0,96)h has72 qualified,12 failed and12 nonqualified idle hours, H=72,Q=3; all96 reservation-hours causally belong to current service. Other beneficiary [96,120)h has24 qualified hours,Q_other=1. Thus K=96+24=120; current n=1.2×96/120=0.96, other n=0.24; 0.8+0.96+0.24=2. Current native/reference=0.96/3=0.32 and expanded=(3.2,0.0032); other/reference=(2.4,0.0024); current total(9.6,0.0096)+other total(2.4,0.0024)+history(8,0.008)=(20,0.02), the complete original burden. Failure/idle12+12 do not produce Q but retain their burden. Retirement alternative after [0,96): cancel the other reservation, post remaining0.24 once to the current responsible service; current total becomes1.2 and per Q=0.4, vector(4,0.004); history0.8+current1.2=2 with zero remainder. Do not also post the cancelled other0.24.

Stock: original10kg active detergent ingredient has6kg manufacture already posted and4kg unposted carried stock. During current Q=3 receive1kg new unposted stock, consume1.5kg and irreversibly spill0.5kg from the old unposted lot; closing=3kg (old2+new1). Physical4+1=1.5+0.5+3=5kg. Old original10=prior6+current2+closing2; new1=current0+closing1. Current manufacture quantity2/3kg per reference; remaining native manufacture3kg is carried, not posted again. Already-posted6kg is historical, never reassessed. For any partially already-posted physical lot, separately retain each portion and its vector. Spill fate and actual treatment are additionally tracked once, without deleting the manufacture loss.

Custody/treatment: the conditional extended-aeration/secondary-clarification composition, operator acceptance and supplier scope are stipulated for this synthetic example, not established for actual rental wastewater. Opening stored2kg wastewater belongs to historical Q_old=1. Current Q=3 generates5kg. Dispatch4kg=old2+current2; receive4kg; actually complete3kg=old2+current1. End onsite3kg current, in-transit0, received-pending1kg current; closure2+5=3+0+1+3=7kg. Total pending current4kg=3+1. Synthetic actual treatment supplier R=1kg,U_R=(2kg CO2,0.002kg CH4): historical actual2/R×U_R/Q_old=(4,0.004); current actual1/R×U_R/3=(2/3,0.002/3). If current prior scenario covered5kg, replace it with actual1kg plus explicitly separate pending scenario4kg, or version a signed delta once. At the same synthetic scenario factor, actual total(2,0.002)+pending scenario(8,0.008)=(10,0.01); only(2,0.002) is actual current total. Prior stored waste is never divided by current3. No long-lived obligation is inferred from this operational event.

Transport at Q=3 (mode_split): a loaded0.1t leg travels10km, so1t·km; its disjoint synthetic supplier R=1t·km,U_R=(3kg CO2,0.003kg CH4). Empty return6vehicle·km has a separate supplier R=10vehicle·km,U_R=(4kg CO2,0.004kg CH4), with no empty scope in the loaded supplier. Native expansions are1/1 and6/10, total vector(3,0.003)+(2.4,0.0024)=(5.4,0.0054); per reference=(1.8,0.0018). Zero empty cargo tkm is not zero environmental burden. Do not add diesel/emissions already contained in either supplier. These synthetic CH4 vector entries are stipulated reference inventory, not derived by a CO2 formula.

Water boundary, synthetic Q=3: opening clean4kg comprises prior-posted1kg and unposted carried3kg; fresh external receipt12kg is unposted. Return2kg unused fresh water with its unposted supply responsibility transferred to supplier inventory; close5kg fresh stock. Consume9kg=opening4+fresh5, yielding8kg water component in dirty wastewater and1kg evaporation. Physical4+12=2+8+1+5=16kg. Reuse3kg internally gives12kg total washing passes but no additional external supply. Supply-posting closure: prior1+current8+closing5+transferred return2=16kg; current8=old-unposted3+fresh5, so newly attributable supply8/3kg per reference. Synthetic supplier R=1kg,U=(0.2kg CO2,0.0002kg CH4) gives current total(1.6,0.0016), per reference(1.6/3,0.0016/3); prior(0.2,0.0002), closing(1,0.001) and transferred(0.4,0.0004) close original/external total(3.2,0.0032). Dirty water8kg creates no supply deduction; actual wet effluent additionally includes separately measured solutes and is not assumed to weigh8kg. If unused-return burden transfer is not evidenced, retain its quantity/vector under original responsibility.

Transport included-empty mode, synthetic Q=3: retain the original mode_split example of1loaded t·km plus6empty vehicle·km. Alternatively mode_complete uses a different verified supplier R_complete=1loaded t·km whose vectorU_complete=(5.4kg CO2,0.0054kg CH4) demonstrably includes exactly that10km loaded/6km empty route. Post1/R_complete×U_complete once, giving per reference(1.8,0.0018), and no separate6/10×(4,0.004) empty post. Both physical legs remain recorded. The illustrative equal totals are stipulated synthetic source vectors, not permission to infer supplier scope or to add complete and split modes together.

Care component, synthetic Q_current=3: a reusable camera battery configuration contains originalN0_c=2packs,R_c=1pack,U_Rc=(12kg CO2,0.012kg CH4). Prior native0.5pack has vector(6,0.006); remaining1.5packs has(18,0.018). Under cp_care_components a compatible remaining-capacity forecast changes from360 to180configuration-hours without changing prior0.5. Current[0,90)h contains72qualified+9failed+9nonqualified-idle; next beneficiary[90,180)h has the same split. Each H=72,Q=3; w_current=w_next=90,K_c=180. Each gets1.5×90/180=0.75native pack, vector(9,0.009), or0.25pack and(3,0.003) per reference. Native0.5+0.75+0.75=2; vectors(6,0.006)+(9,0.009)+(9,0.009)=(24,0.024). Both failed/idle shares stay charged and do not create Q. Retirement alternative after first90h cancels the next phase and posts residual0.75pack once to current original responsibility: prior0.5+current1.5=2; current per reference0.5pack and(6,0.006), no remaining/next post. A single-use cleaning ingredient cannot enter this lifetime example; it uses the original event/stock path.

## 9. Validation Rules

| rule_id | Rule | source_ids |
| --- | --- | --- |
| validate_scope | Reject missing functional strata/configuration/performance/hygiene qualifiers or unsupported equivalence; absence of a listed example does not exclude the actual category. | `un-cpc3-2025` |
| validate_basis | Require Q>0, accepted H and timestamp closure; output1 Item(s), native property/unit and supplier R compatible. All row protocols must belong to their process; allocate before expansion and normalize once. | `ghg-product-2011` |
| validate_history | Check N0/R, prior posts, phase/capacity/beneficiary histories, conserved revisions and retirement residual, including idle/failed burden. Consumed/lost stock distinguishes already-posted versus carried vectors; no repeated manufacture or uncharged irreversible loss. | `ghg-product-2011` |
| validate_custody | Check waste generation/storage/dispatch/receipt/completion and original Q; completion evidence governs actual treatment. Separate pending scenarios and version actual replacement/delta once; lifetime obligation only with independent native L0/R and matched history/capacity. | `ghg-product-2011` |
| validate_routes | Check actual plant/medical chemistry and maker/operator route evidence, species-specific emission models and native empty-vehicle travel. Blank UUIDs and missing ranges/source scopes remain unresolved and prevent claiming complete conformance. | `rhs-houseplants`; `cdc-equipment-2008` |
| verify_stock_transfers | Match dispatch and receipt by lot before closing the ledger. Do not classify unexplained discrepancies as losses. | `rhs-houseplants`; `cdc-equipment-2008` |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Site/period/function-stratum-specific product-service inventory |
| downstream_use | secondary_dataset; background_dataset |
| allowed_use | Declared compatible rental function with explicit physical lifecycle and actual/scenario separation |
| excluded_use | Universal category factor; cross-stratum comparison; clinical advice/approval; default asset life; unspecified disposal; unverified complete all-impact conformance |
| required_metadata | All reference qualifiers, sources/R, native and expanded ledgers, phase/stock/beneficiary/custody histories, actual period and ownership |
| required_quality_disclosure | Verified and unresolved identities, actual versus modelled/scenario/pending stages, range gaps, uncertainties, exclusions and supplier included scopes |
| update_trigger | Function/configuration/species/device-risk change, revised capacity/stock history, source/technology/route change, actual treatment receipt/completion or corrected data |

## 11. Data Sources

| Source id | Type | Reference | Used for |
| --- | --- | --- | --- |
| un-cpc3-2025 | official_guidance | UNSD Central Product Classification3.0 explanatory notes,30June2025, PDF396,400–402. https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf | Complete class/parent/neighbour boundary only; no lifecycle or intensity factor |
| ghg-product-2011 | standard | WRI/WBCSD Product Life Cycle Accounting and Reporting Standard2011, chapters6/7/9, PDF29–33,38,64–65. https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf | Function/reference, life-cycle and allocation principles, GHG scope; exact rental ledgers are authored candidates; no all-impact authority, actual goods factor or lifetime |
| rhs-houseplants | extension_guidance | Royal Horticultural Society, How to grow houseplants, retrieved2026-12-04. https://www.rhs.org.uk/plants/types/houseplants/growing-guide | Species/conditions, watering/drainage, feeding/substrate and plant health; no universal dose, crop emission, nursery factor or disposal route adopted |
| cdc-equipment-2008 | official_guidance | US CDC, Disinfection of Healthcare Equipment, Guideline2008; Ambulatory/Home Care section, retrieved2026-12-04. https://www.cdc.gov/infection-control/hcp/disinfection-sterilization/healthcare-equipment.html | Context-dependent cleaning of noncritical equipment including crutches; no specific SDS/ethanol formulation, universal disinfection, current local legal compliance or clinical approval established |
| epa-package-2000 | official_guidance | US EPA, Wastewater Technology Fact Sheet: Package Plants, EPA832-F-00-016 September2000, PDF1,2,5,6,7; retrieved2026-12-04. https://www.epa.gov/sites/default/files/2015-06/documents/package_plant.pdf | Extended-aeration activated-sludge process, clarification and supplier-stage description only; no numerical design/life/efficiency factor adopted, actual wastewater acceptance, current law or clinical efficacy established |
