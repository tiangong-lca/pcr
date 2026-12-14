---
schema_version: 1
pcr_id: pcr.financial-and-related-services-real-estate-services-and-rental-and-leas-e49c6ad0.leasing-or-rental-services-without-operator.leasing-or-rental-services-concerning-goods-transport-motor-vehicles-without-operator
language: en-US
status: candidate
content_maturity: authored_methodology
translation_status: canonical
sync_with: pcr.zh-CN.md
---

# Leasing or rental services concerning goods transport motor vehicles without operator

## 1. Scope and Applicability

Cross-provider operational rental/hiring of goods-transport motor vehicles without driver, covering short and long contracts, semi-trailers, road freight tractors, lorries, freight vans and other utility vehicles principally designed for goods. A semi-trailer is retained because the classification explicitly includes it; do not exclude it for lacking its own propulsion. Standalone component rental and a declared compatible tractor–trailer combination are separate functional strata. Exclude with-driver freight transport and financial leasing. Rental duration does not decide classification (un-cpc3-2025).

Freight vans may overlap the adjacent cars/light-vans wording. Record principal goods design, actual configuration and documented classification decision; this PCR invents no tonnage threshold. An unresolved borderline case remains disclosed and cannot produce duplicate outputs under both classes. Coverage includes alternative powertrains, specialized bodies and refrigeration where present; required strata prevent their being represented by an unsupported average lorry.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.financial-and-related-services-real-estate-services-and-rental-and-leas-e49c6ad0.leasing-or-rental-services-without-operator.leasing-or-rental-services-concerning-goods-transport-motor-vehicles-without-operator |
| classification_refs | CPC 3.0 73112 |
| covered_products | All operational rental functions listed in section 1; provider/brand independent |
| excluded_products | With-driver transport; financial leasing; passenger-only rental; separately sold unrelated freight services |
| representative_product | One specified goods-vehicle rental configuration within one homogeneous functional stratum |
| production_route | Asset acquisition/manufacture share → maintained rental availability → actual operation and return → refurbishment/retirement |
| market_state | Serviceable operational rental without driver; ownership need not transfer |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Maintain exclusive usable availability of one declared goods-transport vehicle or compatible combination without operator |
| How much | One asset-hour; exactly one reference object, not each component of a combination |
| How well | Contracted payload, cargo volume, body/temperature function, coupling compatibility, roadworthiness, powertrain, range and geographical access declared; no cross-stratum equivalence without evidence |
| How long or cycle | One actual elapsed hour (3600 s); contract interval clipped to observation window; lifecycle allocation separately disclosed |
| reference_flow_link | rental_output |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Goods transport vehicle rental availability without operator |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | Item(s) |
| Required qualifiers | configuration and principal goods design; standalone asset or compatible combination; payload and cargo volume; body function and temperature service; powertrain energy and range; availability quality and outage rule; contract and observation window time zone; actual user operation and responsibility split; asset life phase and idle allocation; supplier scope and end-of-life scenario |

Declare every qualifier in dataset metadata. One counted Item(s) is explicitly one homogeneous service slice of 1 qualified asset*h, not one physical vehicle or one arbitrary contract. Physical availability H in asset*h converts to service count Q=H/(1 asset*h/Item(s)); a partial slice is a fractional service count. The official count chain verifies counting only, not rental identity or time equivalence. No labour-hour, vehicle-kilometre or tonne-kilometre conversion is implicit.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| reference_hours | rental_output | Asset-time | asset*h | H = sum of qualified per-object interval unions in seconds / 3600 (asset*h); Q=H/(1 asset*h/Item(s)). Use half-open [start,end) UTC timestamps retaining original zone; actual elapsed seconds handle leap/calendar boundaries; no fixed month/year hours. Exclude documented unavailability, pre-delivery cancellation and no-show without maintained availability; maintained reserved or parked availability counts. Same-object overlapping contracts cannot count twice. Q must be known, finite and positive. |
| usage_dimensions | p_use | Activity | km; t*km; h | Keep odometer vehicle-km, payload tonnes, cargo volume, empty kilometres, refrigerated hours and rental hours separate. tkm = sum actual carried tonnes times corresponding distance; no conversion to availability without matched same-object/window activity and nonzero evidenced ratios. Trailer and tractor distances are not two deliveries of one transport function. |
| electricity_energy | depot_electricity; vehicle_electricity | Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` | MJ | Units of energy `93a60a57-a3c8-11da-a746-0800200c9a66`; 1 kWh = 3.6 MJ. Match actual delivery meter, supplier geography, voltage and losses; identity alone supplies no factor. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Asset production and necessary infrastructure plus energy/material/service upstream; opening stocks carry prior-posting state |
| starting_condition_role | Attributional service lifecycle, separately identifying provider and user physical activities |
| product_classification_scope | CPC 3.0 73112 |
| recursive_input_rule | Expand external rental supplier only for nonoverlapping acquired service; no self-recursion or duplicate own fleet |
| upstream_dataset_requirement | Original reference quantity R, unit, life stage, geography, technology, ownership and already included components; R positive and compatible |
| disclosure | Inventory and responsibility matrix for each asset/use/repair/energy/waste; observed and projected future burdens kept distinct; every exclusion justified by study evidence |

Include manufacture, acquisition logistics, replacement/refurbishment, maintained idle fleet, rental support/depot and charging infrastructure, delivery/collection/repositioning, cleaning, maintenance, actual user driving/refrigeration, fuel/electricity upstream, direct exhaust/non-exhaust emissions and end-of-life. User purchase of fuel does not erase use-stage burdens: obtain user data or a separately tagged, evidenced usage scenario; missing data is an explicit completeness gap. Exclude unrelated cargo manufacture and unrelated tenant business, not the vehicle operation required for the rental function. Never infer transport service output from hiring a vehicle.

ec-vehicle-lca-2020 supports the vehicle stage map and size/utility distinctions, not rental duration or numerical defaults. Its roads/parking/charging/refuelling/manufacturing-infrastructure omissions are study-specific and are not adopted. Assess actual rental infrastructure, supplier-contained components and attributable user access trips separately; no universal cutoff. ghg-product-2011 supplies bounded GHG reference/allocation principles, not full all-impact approval. The equations below are authored accounting rules, not source-mandated coefficients.

Declare one result horizon. An observed-period inventory covers collected activity within its window plus its explicitly allocated manufacture shares and actual treatment responsibility; outstanding future replacement, maintenance and retirement obligations remain disclosed outside that observed result, so it cannot claim full lifecycle. A completed-lifetime result requires closed asset-life records and actual attributable replacement and retirement routes/masses for all beneficiaries. A prospective full-lifecycle result requires supported future replacement/use/retirement scenarios, dated service-life and route assumptions, uncertainty and separately tagged forecast quantities; missing material future obligations make full-lifecycle completeness inconclusive. Use the same reference service slice, but state horizon-specific Q and responsibility.

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| p_fleet | Fleet and capital provision | required | Actual attributable activity; conditional rows need occurrence/absence proof | foreground | 1 Item(s) = 1 asset*h |
| p_rental | Rental availability and servicing | required | Actual attributable activity; conditional rows need occurrence/absence proof | foreground | 1 Item(s) = 1 asset*h |
| p_use | Actual user operation and provider movement | required | Actual attributable activity; conditional rows need occurrence/absence proof | foreground | 1 Item(s) = 1 asset*h |
| p_treatment | Waste dispatch and owned treatment | required | Actual attributable activity; conditional rows need occurrence/absence proof | foreground | 1 Item(s) = 1 asset*h |

Cards name specific candidates, not a universal bill of materials. For an actual unlisted configuration, fuel, refrigerant, part, procurement service, waste or emission add a separate atomic card/protocol/identity gap before declaring completeness. No occurrence evidence means unresolved, not zero. Each card collects native B, applies at most one attribution, then uses supplier_reference OR elementary_once; do not feed expanded I back as B.

### Process: Fleet and capital provision (`p_fleet`)

#### Inputs

##### Product flows

###### Lorry (`asset_lorry`)

Mandatory quantity derivation: Use capital_phase on the evidenced original complete asset, not an assumed mass; supplier production vector excludes separately posted maintenance/use/end-of-life. Obtain attributed native B, then supplier_reference produces final inventory vector once.

Original collection and normalization context: per reference flow


This exchange is recorded only for its actual process boundary and disjoint posting owner.

- Selected flow: Lorry
- Flow property / unit: Number of items / item
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_fleet`
- Sources: `ec-vehicle-lca-2020`; `ghg-product-2011`

###### Road freight tractor (`asset_tractor`)

Mandatory quantity derivation: Use capital_phase on the evidenced original complete asset, not an assumed mass; supplier production vector excludes separately posted maintenance/use/end-of-life. Obtain attributed native B, then supplier_reference produces final inventory vector once.

Original collection and normalization context: per reference flow


This exchange is recorded only for its actual process boundary and disjoint posting owner.

- Selected flow: Road freight tractor
- Flow property / unit: Number of items / item
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_fleet`
- Sources: `ec-vehicle-lca-2020`; `ghg-product-2011`

###### Semi-trailer (`asset_trailer`)

Mandatory quantity derivation: Use capital_phase on the evidenced original complete asset, not an assumed mass; supplier production vector excludes separately posted maintenance/use/end-of-life. Obtain attributed native B, then supplier_reference produces final inventory vector once.

Original collection and normalization context: per reference flow


This exchange is recorded only for its actual process boundary and disjoint posting owner.

- Selected flow: Semi-trailer
- Flow property / unit: Number of items / item
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_fleet`
- Sources: `ec-vehicle-lca-2020`; `ghg-product-2011`

###### Freight van (`asset_van`)

Mandatory quantity derivation: Use capital_phase on the evidenced original complete asset, not an assumed mass; supplier production vector excludes separately posted maintenance/use/end-of-life. Obtain attributed native B, then supplier_reference produces final inventory vector once.

Original collection and normalization context: per reference flow


This exchange is recorded only for its actual process boundary and disjoint posting owner.

- Selected flow: Freight van
- Flow property / unit: Number of items / item
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_fleet`
- Sources: `ec-vehicle-lca-2020`; `ghg-product-2011`

###### Goods utility motor vehicle (`asset_utility`)

Mandatory quantity derivation: Use capital_phase on the evidenced original complete asset, not an assumed mass; supplier production vector excludes separately posted maintenance/use/end-of-life. Obtain attributed native B, then supplier_reference produces final inventory vector once.

Original collection and normalization context: per reference flow


This exchange is recorded only for its actual process boundary and disjoint posting owner.

- Selected flow: Goods utility motor vehicle
- Flow property / unit: Number of items / item
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_fleet`
- Sources: `ec-vehicle-lca-2020`; `ghg-product-2011`

###### Vehicle rental depot building (`asset_depot`)

Mandatory quantity derivation: Conditional owned capital; capital_phase using original building/equipment size and original supplier reference. No blanket infrastructure exclusion. Obtain attributed native B, then supplier_reference produces final inventory vector once.

Original collection and normalization context: per reference flow


This exchange is recorded only for its actual process boundary and disjoint posting owner.

- Selected flow: Vehicle rental depot building
- Flow property / unit: Number of items / item
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_fleet`
- Sources: `ec-vehicle-lca-2020`; `ghg-product-2011`

###### Vehicle battery charger (`asset_charger`)

Mandatory quantity derivation: Conditional owned capital; capital_phase using original building/equipment size and original supplier reference. No blanket infrastructure exclusion. Obtain attributed native B, then supplier_reference produces final inventory vector once.

Original collection and normalization context: per reference flow


This exchange is recorded only for its actual process boundary and disjoint posting owner.

- Selected flow: Vehicle battery charger
- Flow property / unit: Number of items / item
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_fleet`
- Sources: `ec-vehicle-lca-2020`; `ghg-product-2011`

###### Office computer (`asset_computer`)

Mandatory quantity derivation: Conditional owned capital; capital_phase using original building/equipment size and original supplier reference. No blanket infrastructure exclusion. Obtain attributed native B, then supplier_reference produces final inventory vector once.

Original collection and normalization context: per reference flow


This exchange is recorded only for its actual process boundary and disjoint posting owner.

- Selected flow: Office computer
- Flow property / unit: Number of items / item
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_fleet`
- Sources: `ec-vehicle-lca-2020`; `ghg-product-2011`

### Process: Rental availability and servicing (`p_rental`)

#### Inputs

##### Product flows

###### Alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca` (`depot_electricity`)

Mandatory quantity derivation: Metered depot/admin energy after unit conversion; direct quantity or shared_pool once; exclude metered vehicle charging. Obtain attributed native B, then supplier_reference produces final inventory vector once.

Original collection and normalization context: per reference flow


This exchange is recorded only for its actual process boundary and disjoint posting owner.

- Selected flow: Electricity, alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- Flow property / unit: Net calorific value / MJ
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_rental`
- Sources: `ec-vehicle-lca-2020`; `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_depot_electricity)
  - Upper: max(H_depot_electricity)
  - Unit: MJ
  - Basis: Per reference flow, independently screened by qa_matched_records for depot_electricity
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Tap water (`wash_water`)

Mandatory quantity derivation: Actual cleaning water net supply including attributable irreversible losses; no second supply if in purchased cleaning vector. Obtain attributed native B, then supplier_reference produces final inventory vector once.

Original collection and normalization context: per reference flow


This exchange is recorded only for its actual process boundary and disjoint posting owner.

- Selected flow: Tap water
- Flow property / unit: Mass / kg
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_rental`
- Sources: `ec-vehicle-lca-2020`; `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_wash_water)
  - Upper: max(H_wash_water)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for wash_water
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Sodium carbonate (`wash_sodium_carbonate`)

Mandatory quantity derivation: Conditional actual cleaning chemical net supply including irreversible unused loss; stock_lots. Obtain attributed native B, then supplier_reference produces final inventory vector once.

Original collection and normalization context: per reference flow


This exchange is recorded only for its actual process boundary and disjoint posting owner.

- Selected flow: Sodium carbonate
- Flow property / unit: Mass / kg
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_rental`
- Sources: `ec-vehicle-lca-2020`; `ghg-product-2011`

###### Vehicle exterior washing service (`cleaning_service`)

Mandatory quantity derivation: Conditional actual purchased washing; supplier_reference; do not repeat its water, electricity, chemical or treatment. Obtain attributed native B, then supplier_reference produces final inventory vector once.

Original collection and normalization context: per reference flow


This exchange is recorded only for its actual process boundary and disjoint posting owner.

- Selected flow: Vehicle exterior washing service
- Flow property / unit: Washing event count / wash
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_rental`
- Sources: `ec-vehicle-lca-2020`; `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_cleaning_service)
  - Upper: max(H_cleaning_service)
  - Unit: wash
  - Basis: Per reference flow, independently screened by qa_matched_records for cleaning_service
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Road vehicle delivery by transporter service (`delivery_service`)

Mandatory quantity derivation: Conditional supplier transport of rented vehicle; actual moved vehicle count and route distance; supplier_reference. Obtain attributed native B, then supplier_reference produces final inventory vector once.

Original collection and normalization context: per reference flow


This exchange is recorded only for its actual process boundary and disjoint posting owner.

- Selected flow: Road vehicle delivery by transporter service
- Flow property / unit: Transported vehicle-distance / vehicle*km
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_rental`
- Sources: `ec-vehicle-lca-2020`; `ghg-product-2011`

###### Goods vehicle repair service (`repair_service`)

Mandatory quantity derivation: Conditional actual purchased repair; separate fault/task and supplier scope; do not repeat contained parts/energy/waste. Obtain attributed native B, then supplier_reference produces final inventory vector once.

Original collection and normalization context: per reference flow


This exchange is recorded only for its actual process boundary and disjoint posting owner.

- Selected flow: Goods vehicle repair service
- Flow property / unit: Repair event count / repair
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_rental`
- Sources: `ec-vehicle-lca-2020`; `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_repair_service)
  - Upper: max(H_repair_service)
  - Unit: repair
  - Basis: Per reference flow, independently screened by qa_matched_records for repair_service
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Truck tyre (`tyre`)

Mandatory quantity derivation: Conditional actual replacement tyre supply including irreversible loss using stock_lots; exclude factory tyres in original vehicle. Obtain attributed native B, then supplier_reference produces final inventory vector once.

Original collection and normalization context: per reference flow


This exchange is recorded only for its actual process boundary and disjoint posting owner.

- Selected flow: Truck tyre
- Flow property / unit: Number of items / item
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_rental`
- Sources: `ec-vehicle-lca-2020`; `ghg-product-2011`

###### Engine lubricating oil (`lubricant`)

Mandatory quantity derivation: Conditional actual new oil net supply via stock_lots, excluding repair-contained supply. Obtain attributed native B, then supplier_reference produces final inventory vector once.

Original collection and normalization context: per reference flow


This exchange is recorded only for its actual process boundary and disjoint posting owner.

- Selected flow: Engine lubricating oil
- Flow property / unit: Mass / kg
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_rental`
- Sources: `ec-vehicle-lca-2020`; `ghg-product-2011`

###### 1,1,1,2-Tetrafluoroethane (`r134a_supply`)

Mandatory quantity derivation: Conditional R134a supply B from refrigerant_ledger: previously unposted direct charge/use plus irreversible unused loss/discard, not all receipts. Prior-posted recovery is not new supply; remaining unused child stock retains its posting state. Other refrigerants need separate cards. Obtain attributed native B, then supplier_reference produces final inventory vector once.

Original collection and normalization context: per reference flow


This exchange is recorded only for its actual process boundary and disjoint posting owner.

- Selected flow: 1,1,1,2-Tetrafluoroethane
- Flow property / unit: Mass / kg
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_rental`
- Sources: `ec-vehicle-lca-2020`; `ghg-product-2011`

###### Nickel-manganese-cobalt lithium-ion traction battery pack (`replacement_nmc_pack`)

Mandatory quantity derivation: Conditional actual replacement of a matching NMC pack; exclude original pack already included in the vehicle supplier vector. Collect pack chemistry/configuration and child posting state; stock_lots. Other chemistry needs its own concrete card and source scope. Obtain attributed native B, then supplier_reference produces final inventory vector once.

Original collection and normalization context: per reference flow


This exchange is recorded only for its actual process boundary and disjoint posting owner.

- Selected flow: Nickel-manganese-cobalt lithium-ion traction battery pack
- Flow property / unit: Number of items / item
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_rental`
- Sources: `ec-vehicle-lca-2020`; `ghg-product-2011`

#### Outputs

##### Product flows

###### Goods transport vehicle rental availability without operator (`rental_output`)

Mandatory quantity derivation: Exactly 1 Item(s) reference output, explicitly one service unit of 1 qualified asset*h. Q counts those service units from reference_hours, excluding outages.

Original collection and normalization context: per reference flow


This exchange is recorded only for its actual process boundary and disjoint posting owner.

- Selected flow: Goods transport vehicle rental availability without operator
- Flow property / unit: Number of items / Item(s)
- Amount rule: 1 Item(s)
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_rental`
- Sources: `ec-vehicle-lca-2020`; `ghg-product-2011`

##### Elementary flows

###### 1,1,1,2-Tetrafluoroethane, to air (`r134a_air`)

Mandatory quantity derivation: Conditional emitted R134a from refrigerant_ledger; recovered mass is not emission; elementary_once.

Original collection and normalization context: per reference flow


This exchange is recorded only for its actual process boundary and disjoint posting owner.

- Selected flow: 1,1,1,2-Tetrafluoroethane, to air
- Flow property / unit: Mass / kg
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_rental`
- Sources: `ec-vehicle-lca-2020`; `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_r134a_air)
  - Upper: max(H_r134a_air)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for r134a_air
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

### Process: Actual user operation and provider movement (`p_use`)

#### Inputs

##### Product flows

###### Diesel fuel (`diesel`)

Mandatory quantity derivation: Conditional actual propulsion/repositioning/refrigeration or exhaust-treatment supply via stock_lots; keep provider and user amounts disjoint. Burned amount differs from net supplied amount. Obtain attributed native B, then supplier_reference produces final inventory vector once.

Original collection and normalization context: per reference flow


This exchange is recorded only for its actual process boundary and disjoint posting owner.

- Selected flow: Diesel fuel
- Flow property / unit: Mass / kg
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_use`
- Sources: `ec-vehicle-lca-2020`; `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_diesel)
  - Upper: max(H_diesel)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for diesel
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Motor gasoline (`petrol`)

Mandatory quantity derivation: Conditional actual propulsion/repositioning/refrigeration or exhaust-treatment supply via stock_lots; keep provider and user amounts disjoint. Burned amount differs from net supplied amount. Obtain attributed native B, then supplier_reference produces final inventory vector once.

Original collection and normalization context: per reference flow


This exchange is recorded only for its actual process boundary and disjoint posting owner.

- Selected flow: Motor gasoline
- Flow property / unit: Mass / kg
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_use`
- Sources: `ec-vehicle-lca-2020`; `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_petrol)
  - Upper: max(H_petrol)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for petrol
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Compressed natural gas (`cng`)

Mandatory quantity derivation: Conditional actual propulsion/repositioning/refrigeration or exhaust-treatment supply via stock_lots; keep provider and user amounts disjoint. Burned amount differs from net supplied amount. Obtain attributed native B, then supplier_reference produces final inventory vector once.

Original collection and normalization context: per reference flow


This exchange is recorded only for its actual process boundary and disjoint posting owner.

- Selected flow: Compressed natural gas
- Flow property / unit: Mass / kg
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_use`
- Sources: `ec-vehicle-lca-2020`; `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_cng)
  - Upper: max(H_cng)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for cng
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Liquefied natural gas (`lng`)

Mandatory quantity derivation: Conditional actual propulsion/repositioning/refrigeration or exhaust-treatment supply via stock_lots; keep provider and user amounts disjoint. Burned amount differs from net supplied amount. Obtain attributed native B, then supplier_reference produces final inventory vector once.

Original collection and normalization context: per reference flow


This exchange is recorded only for its actual process boundary and disjoint posting owner.

- Selected flow: Liquefied natural gas
- Flow property / unit: Mass / kg
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_use`
- Sources: `ec-vehicle-lca-2020`; `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_lng)
  - Upper: max(H_lng)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for lng
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Hydrogen fuel (`hydrogen`)

Mandatory quantity derivation: Conditional actual propulsion/repositioning/refrigeration or exhaust-treatment supply via stock_lots; keep provider and user amounts disjoint. Burned amount differs from net supplied amount. Obtain attributed native B, then supplier_reference produces final inventory vector once.

Original collection and normalization context: per reference flow


This exchange is recorded only for its actual process boundary and disjoint posting owner.

- Selected flow: Hydrogen fuel
- Flow property / unit: Mass / kg
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_use`
- Sources: `ec-vehicle-lca-2020`; `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_hydrogen)
  - Upper: max(H_hydrogen)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for hydrogen
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Aqueous urea solution for exhaust treatment (`urea`)

Mandatory quantity derivation: Conditional actual propulsion/repositioning/refrigeration or exhaust-treatment supply via stock_lots; keep provider and user amounts disjoint. Burned amount differs from net supplied amount. Obtain attributed native B, then supplier_reference produces final inventory vector once.

Original collection and normalization context: per reference flow


This exchange is recorded only for its actual process boundary and disjoint posting owner.

- Selected flow: Aqueous urea solution for exhaust treatment
- Flow property / unit: Mass / kg
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_use`
- Sources: `ec-vehicle-lca-2020`; `ghg-product-2011`

###### Alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca` (`vehicle_electricity`)

Mandatory quantity derivation: Conditional charging/refrigeration electricity at evidenced delivery meter; keep charger losses and battery delivered energy distinct; do not repost grid energy with another efficiency. Obtain attributed native B, then supplier_reference produces final inventory vector once.

Original collection and normalization context: per reference flow


This exchange is recorded only for its actual process boundary and disjoint posting owner.

- Selected flow: Electricity, alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- Flow property / unit: Net calorific value / MJ
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_use`
- Sources: `ec-vehicle-lca-2020`; `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_vehicle_electricity)
  - Upper: max(H_vehicle_electricity)
  - Unit: MJ
  - Basis: Per reference flow, independently screened by qa_matched_records for vehicle_electricity
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

#### Outputs

##### Elementary flows

###### Carbon dioxide, fossil, to air (`co2`)

Mandatory quantity derivation: Conditional actual direct emitted mass from measured/modelled operation; elementary_once; no supplier expansion. Carbon accounting uses oxidized carbon to CO2 only.

Original collection and normalization context: per reference flow


This exchange is recorded only for its actual process boundary and disjoint posting owner.

- Selected flow: Carbon dioxide, fossil, to air
- Flow property / unit: Mass / kg
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_use`
- Sources: `ec-vehicle-lca-2020`; `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_co2)
  - Upper: max(H_co2)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for co2
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Methane, to air (`ch4`)

Mandatory quantity derivation: Conditional actual direct emitted mass from measured/modelled operation; elementary_once; no supplier expansion. Carbon accounting uses oxidized carbon to CO2 only.

Original collection and normalization context: per reference flow


This exchange is recorded only for its actual process boundary and disjoint posting owner.

- Selected flow: Methane, to air
- Flow property / unit: Mass / kg
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_use`
- Sources: `ec-vehicle-lca-2020`; `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_ch4)
  - Upper: max(H_ch4)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for ch4
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Dinitrogen monoxide, to air (`n2o`)

Mandatory quantity derivation: Conditional actual direct emitted mass from measured/modelled operation; elementary_once; no supplier expansion. Carbon accounting uses oxidized carbon to CO2 only.

Original collection and normalization context: per reference flow


This exchange is recorded only for its actual process boundary and disjoint posting owner.

- Selected flow: Dinitrogen monoxide, to air
- Flow property / unit: Mass / kg
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_use`
- Sources: `ec-vehicle-lca-2020`; `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_n2o)
  - Upper: max(H_n2o)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for n2o
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Carbon monoxide, to air (`co`)

Mandatory quantity derivation: Conditional actual direct emitted mass from measured/modelled operation; elementary_once; no supplier expansion. Carbon accounting uses oxidized carbon to CO2 only.

Original collection and normalization context: per reference flow


This exchange is recorded only for its actual process boundary and disjoint posting owner.

- Selected flow: Carbon monoxide, to air
- Flow property / unit: Mass / kg
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_use`
- Sources: `ec-vehicle-lca-2020`; `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_co)
  - Upper: max(H_co)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for co
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Nitrogen oxides, to air (`nox`)

Mandatory quantity derivation: Conditional actual direct emitted mass from measured/modelled operation; elementary_once; no supplier expansion. Carbon accounting uses oxidized carbon to CO2 only. Use one reporting path in kg NO2 equivalent for this row.

Original collection and normalization context: per reference flow


This exchange is recorded only for its actual process boundary and disjoint posting owner.

- Selected flow: Nitrogen oxides, to air
- Flow property / unit: Mass / kg
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_use`
- Sources: `ec-vehicle-lca-2020`; `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_nox)
  - Upper: max(H_nox)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for nox
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Exhaust particulate matter, to air (`pm`)

Mandatory quantity derivation: Conditional actual direct emitted mass from measured/modelled operation; elementary_once; no supplier expansion. Carbon accounting uses oxidized carbon to CO2 only.

Original collection and normalization context: per reference flow


This exchange is recorded only for its actual process boundary and disjoint posting owner.

- Selected flow: Exhaust particulate matter, to air
- Flow property / unit: Mass / kg
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_use`
- Sources: `ec-vehicle-lca-2020`; `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_pm)
  - Upper: max(H_pm)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for pm
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Tyre wear particles, to air (`tyre_wear`)

Mandatory quantity derivation: Conditional actual direct emitted mass from measured/modelled operation; elementary_once; no supplier expansion. Carbon accounting uses oxidized carbon to CO2 only.

Original collection and normalization context: per reference flow


This exchange is recorded only for its actual process boundary and disjoint posting owner.

- Selected flow: Tyre wear particles, to air
- Flow property / unit: Mass / kg
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_use`
- Sources: `ec-vehicle-lca-2020`; `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_tyre_wear)
  - Upper: max(H_tyre_wear)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for tyre_wear
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Brake wear particles, to air (`brake_wear`)

Mandatory quantity derivation: Conditional actual direct emitted mass from measured/modelled operation; elementary_once; no supplier expansion. Carbon accounting uses oxidized carbon to CO2 only.

Original collection and normalization context: per reference flow


This exchange is recorded only for its actual process boundary and disjoint posting owner.

- Selected flow: Brake wear particles, to air
- Flow property / unit: Mass / kg
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_use`
- Sources: `ec-vehicle-lca-2020`; `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_brake_wear)
  - Upper: max(H_brake_wear)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for brake_wear
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

### Process: Waste dispatch and owned treatment (`p_treatment`)

#### Inputs

##### Product flows

###### Aerobic biological treatment of pre-separated vehicle-wash wastewater (`treat_wastewater`)

Mandatory quantity derivation: Conditional actually treated native waste mass matched to the specifically named route/configuration and receipt. Apply lifecycle_horizon responsibility before supplier_reference once. Supplier scope must identify depollution, contained components, energy, emissions and all resulting residues/next treatment stages; exclude separately posted ones. A route/chemistry mismatch needs a new specific card or an explicit gap, not this selector. Pending dispatch retains a gap or tagged scenario replaced by actual treatment; no automatic recovery credit. Obtain attributed native B, then supplier_reference produces final inventory vector once.

Original collection and normalization context: per reference flow


This exchange is recorded only for its actual process boundary and disjoint posting owner.

- Selected flow: Aerobic biological treatment of pre-separated vehicle-wash wastewater
- Flow property / unit: Mass / kg
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_treatment`
- Sources: `ec-vehicle-lca-2020`; `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_treat_wastewater)
  - Upper: max(H_treat_wastewater)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for treat_wastewater
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Re-refining of used engine lubricating oil (`treat_oil`)

Mandatory quantity derivation: Conditional actually treated native waste mass matched to the specifically named route/configuration and receipt. Apply lifecycle_horizon responsibility before supplier_reference once. Supplier scope must identify depollution, contained components, energy, emissions and all resulting residues/next treatment stages; exclude separately posted ones. A route/chemistry mismatch needs a new specific card or an explicit gap, not this selector. Pending dispatch retains a gap or tagged scenario replaced by actual treatment; no automatic recovery credit. Obtain attributed native B, then supplier_reference produces final inventory vector once.

Original collection and normalization context: per reference flow


This exchange is recorded only for its actual process boundary and disjoint posting owner.

- Selected flow: Re-refining of used engine lubricating oil
- Flow property / unit: Mass / kg
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_treatment`
- Sources: `ec-vehicle-lca-2020`; `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_treat_oil)
  - Upper: max(H_treat_oil)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for treat_oil
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Mechanical granulation of worn truck tyres (`treat_tyre`)

Mandatory quantity derivation: Conditional actually treated native waste mass matched to the specifically named route/configuration and receipt. Apply lifecycle_horizon responsibility before supplier_reference once. Supplier scope must identify depollution, contained components, energy, emissions and all resulting residues/next treatment stages; exclude separately posted ones. A route/chemistry mismatch needs a new specific card or an explicit gap, not this selector. Pending dispatch retains a gap or tagged scenario replaced by actual treatment; no automatic recovery credit. Obtain attributed native B, then supplier_reference produces final inventory vector once.

Original collection and normalization context: per reference flow


This exchange is recorded only for its actual process boundary and disjoint posting owner.

- Selected flow: Mechanical granulation of worn truck tyres
- Flow property / unit: Mass / kg
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_treatment`
- Sources: `ec-vehicle-lca-2020`; `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_treat_tyre)
  - Upper: max(H_treat_tyre)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for treat_tyre
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### High-temperature thermal destruction of recovered R134a (`treat_refrigerant`)

Mandatory quantity derivation: Conditional actually treated native waste mass matched to the specifically named route/configuration and receipt. Apply lifecycle_horizon responsibility before supplier_reference once. Supplier scope must identify depollution, contained components, energy, emissions and all resulting residues/next treatment stages; exclude separately posted ones. A route/chemistry mismatch needs a new specific card or an explicit gap, not this selector. Pending dispatch retains a gap or tagged scenario replaced by actual treatment; no automatic recovery credit. Obtain attributed native B, then supplier_reference produces final inventory vector once.

Original collection and normalization context: per reference flow


This exchange is recorded only for its actual process boundary and disjoint posting owner.

- Selected flow: High-temperature thermal destruction of recovered R134a
- Flow property / unit: Mass / kg
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_treatment`
- Sources: `ec-vehicle-lca-2020`; `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_treat_refrigerant)
  - Upper: max(H_treat_refrigerant)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for treat_refrigerant
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Mechanical pretreatment and hydrometallurgical recovery of spent nickel-manganese-cobalt lithium-ion traction battery packs (`treat_battery`)

Mandatory quantity derivation: Conditional actually treated native waste mass matched to the specifically named route/configuration and receipt. Apply lifecycle_horizon responsibility before supplier_reference once. Supplier scope must identify depollution, contained components, energy, emissions and all resulting residues/next treatment stages; exclude separately posted ones. A route/chemistry mismatch needs a new specific card or an explicit gap, not this selector. Pending dispatch retains a gap or tagged scenario replaced by actual treatment; no automatic recovery credit. Obtain attributed native B, then supplier_reference produces final inventory vector once.

Original collection and normalization context: per reference flow


This exchange is recorded only for its actual process boundary and disjoint posting owner.

- Selected flow: Mechanical pretreatment and hydrometallurgical recovery of spent nickel-manganese-cobalt lithium-ion traction battery packs
- Flow property / unit: Mass / kg
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_treatment`
- Sources: `ec-vehicle-lca-2020`; `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_treat_battery)
  - Upper: max(H_treat_battery)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for treat_battery
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Depollution and mechanical dismantling of end-of-life lorry (`treat_lorry`)

Mandatory quantity derivation: Conditional actually treated native waste mass matched to the specifically named route/configuration and receipt. Apply lifecycle_horizon responsibility before supplier_reference once. Supplier scope must identify depollution, contained components, energy, emissions and all resulting residues/next treatment stages; exclude separately posted ones. A route/chemistry mismatch needs a new specific card or an explicit gap, not this selector. Pending dispatch retains a gap or tagged scenario replaced by actual treatment; no automatic recovery credit. Obtain attributed native B, then supplier_reference produces final inventory vector once.

Original collection and normalization context: per reference flow


This exchange is recorded only for its actual process boundary and disjoint posting owner.

- Selected flow: Depollution and mechanical dismantling of end-of-life lorry
- Flow property / unit: Mass / kg
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_treatment`
- Sources: `ec-vehicle-lca-2020`; `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_treat_lorry)
  - Upper: max(H_treat_lorry)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for treat_lorry
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Depollution and mechanical dismantling of end-of-life road freight tractor (`treat_tractor`)

Mandatory quantity derivation: Conditional actually treated native waste mass matched to the specifically named route/configuration and receipt. Apply lifecycle_horizon responsibility before supplier_reference once. Supplier scope must identify depollution, contained components, energy, emissions and all resulting residues/next treatment stages; exclude separately posted ones. A route/chemistry mismatch needs a new specific card or an explicit gap, not this selector. Pending dispatch retains a gap or tagged scenario replaced by actual treatment; no automatic recovery credit. Obtain attributed native B, then supplier_reference produces final inventory vector once.

Original collection and normalization context: per reference flow


This exchange is recorded only for its actual process boundary and disjoint posting owner.

- Selected flow: Depollution and mechanical dismantling of end-of-life road freight tractor
- Flow property / unit: Mass / kg
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_treatment`
- Sources: `ec-vehicle-lca-2020`; `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_treat_tractor)
  - Upper: max(H_treat_tractor)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for treat_tractor
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Depollution and mechanical dismantling of end-of-life semi-trailer (`treat_trailer`)

Mandatory quantity derivation: Conditional actually treated native waste mass matched to the specifically named route/configuration and receipt. Apply lifecycle_horizon responsibility before supplier_reference once. Supplier scope must identify depollution, contained components, energy, emissions and all resulting residues/next treatment stages; exclude separately posted ones. A route/chemistry mismatch needs a new specific card or an explicit gap, not this selector. Pending dispatch retains a gap or tagged scenario replaced by actual treatment; no automatic recovery credit. Obtain attributed native B, then supplier_reference produces final inventory vector once.

Original collection and normalization context: per reference flow


This exchange is recorded only for its actual process boundary and disjoint posting owner.

- Selected flow: Depollution and mechanical dismantling of end-of-life semi-trailer
- Flow property / unit: Mass / kg
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_treatment`
- Sources: `ec-vehicle-lca-2020`; `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_treat_trailer)
  - Upper: max(H_treat_trailer)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for treat_trailer
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Depollution and mechanical dismantling of end-of-life freight van (`treat_van`)

Mandatory quantity derivation: Conditional actually treated native waste mass matched to the specifically named route/configuration and receipt. Apply lifecycle_horizon responsibility before supplier_reference once. Supplier scope must identify depollution, contained components, energy, emissions and all resulting residues/next treatment stages; exclude separately posted ones. A route/chemistry mismatch needs a new specific card or an explicit gap, not this selector. Pending dispatch retains a gap or tagged scenario replaced by actual treatment; no automatic recovery credit. Obtain attributed native B, then supplier_reference produces final inventory vector once.

Original collection and normalization context: per reference flow


This exchange is recorded only for its actual process boundary and disjoint posting owner.

- Selected flow: Depollution and mechanical dismantling of end-of-life freight van
- Flow property / unit: Mass / kg
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_treatment`
- Sources: `ec-vehicle-lca-2020`; `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_treat_van)
  - Upper: max(H_treat_van)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for treat_van
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Depollution and mechanical dismantling of end-of-life goods utility motor vehicle (`treat_utility`)

Mandatory quantity derivation: Conditional actually treated native waste mass matched to the specifically named route/configuration and receipt. Apply lifecycle_horizon responsibility before supplier_reference once. Supplier scope must identify depollution, contained components, energy, emissions and all resulting residues/next treatment stages; exclude separately posted ones. A route/chemistry mismatch needs a new specific card or an explicit gap, not this selector. Pending dispatch retains a gap or tagged scenario replaced by actual treatment; no automatic recovery credit. Obtain attributed native B, then supplier_reference produces final inventory vector once.

Original collection and normalization context: per reference flow


This exchange is recorded only for its actual process boundary and disjoint posting owner.

- Selected flow: Depollution and mechanical dismantling of end-of-life goods utility motor vehicle
- Flow property / unit: Mass / kg
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_treatment`
- Sources: `ec-vehicle-lca-2020`; `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_treat_utility)
  - Upper: max(H_treat_utility)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for treat_utility
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### High-temperature thermal destruction of discarded unused R134a (`treat_unused_refrigerant`)

Mandatory quantity derivation: Conditional actually treated native waste mass matched to the specifically named route/configuration and receipt. Apply lifecycle_horizon responsibility before supplier_reference once. Supplier scope must identify depollution, contained components, energy, emissions and all resulting residues/next treatment stages; exclude separately posted ones. A route/chemistry mismatch needs a new specific card or an explicit gap, not this selector. Pending dispatch retains a gap or tagged scenario replaced by actual treatment; no automatic recovery credit. Obtain attributed native B, then supplier_reference produces final inventory vector once.

Original collection and normalization context: per reference flow


This exchange is recorded only for its actual process boundary and disjoint posting owner.

- Selected flow: High-temperature thermal destruction of discarded unused R134a
- Flow property / unit: Mass / kg
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_treatment`
- Sources: `ec-vehicle-lca-2020`; `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_treat_unused_refrigerant)
  - Upper: max(H_treat_unused_refrigerant)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for treat_unused_refrigerant
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### High-temperature hazardous-waste incineration of oil-contaminated vehicle-wash sludge (`treat_wash_sludge`)

Mandatory quantity derivation: Conditional actually treated native waste mass matched to the specifically named route/configuration and receipt. Apply lifecycle_horizon responsibility before supplier_reference once. Supplier scope must identify depollution, contained components, energy, emissions and all resulting residues/next treatment stages; exclude separately posted ones. A route/chemistry mismatch needs a new specific card or an explicit gap, not this selector. Pending dispatch retains a gap or tagged scenario replaced by actual treatment; no automatic recovery credit. Obtain attributed native B, then supplier_reference produces final inventory vector once.

Original collection and normalization context: per reference flow


This exchange is recorded only for its actual process boundary and disjoint posting owner.

- Selected flow: High-temperature hazardous-waste incineration of oil-contaminated vehicle-wash sludge
- Flow property / unit: Mass / kg
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_treatment`
- Sources: `ec-vehicle-lca-2020`; `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_treat_wash_sludge)
  - Upper: max(H_treat_wash_sludge)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for treat_wash_sludge
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

#### Outputs

##### Waste flows

###### Pre-separated vehicle-wash wastewater (`waste_wastewater`)

Mandatory quantity derivation: Conditional measured actual dispatch via waste_ledger; mass balance reconciles, never adjusts measured dispatch again. Dispatch is not proof of treatment. Report dispatch/Q as waste ledger; downstream expansion has one treatment owner.

Original collection and normalization context: per reference flow


This exchange is recorded only for its actual process boundary and disjoint posting owner.

- Selected flow: Pre-separated vehicle-wash wastewater
- Flow property / unit: Mass / kg
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_treatment`
- Sources: `ec-vehicle-lca-2020`; `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_waste_wastewater)
  - Upper: max(H_waste_wastewater)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for waste_wastewater
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Used engine lubricating oil (`waste_oil`)

Mandatory quantity derivation: Conditional measured actual dispatch via waste_ledger; mass balance reconciles, never adjusts measured dispatch again. Dispatch is not proof of treatment. Report dispatch/Q as waste ledger; downstream expansion has one treatment owner.

Original collection and normalization context: per reference flow


This exchange is recorded only for its actual process boundary and disjoint posting owner.

- Selected flow: Used engine lubricating oil
- Flow property / unit: Mass / kg
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_treatment`
- Sources: `ec-vehicle-lca-2020`; `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_waste_oil)
  - Upper: max(H_waste_oil)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for waste_oil
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Worn truck tyre (`waste_tyre`)

Mandatory quantity derivation: Conditional measured actual dispatch via waste_ledger; mass balance reconciles, never adjusts measured dispatch again. Dispatch is not proof of treatment. Report dispatch/Q as waste ledger; downstream expansion has one treatment owner.

Original collection and normalization context: per reference flow


This exchange is recorded only for its actual process boundary and disjoint posting owner.

- Selected flow: Worn truck tyre
- Flow property / unit: Mass / kg
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_treatment`
- Sources: `ec-vehicle-lca-2020`; `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_waste_tyre)
  - Upper: max(H_waste_tyre)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for waste_tyre
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Recovered R134a for treatment (`waste_refrigerant`)

Mandatory quantity derivation: Conditional measured actual dispatch via waste_ledger; mass balance reconciles, never adjusts measured dispatch again. Dispatch is not proof of treatment. Report dispatch/Q as waste ledger; downstream expansion has one treatment owner.

Original collection and normalization context: per reference flow


This exchange is recorded only for its actual process boundary and disjoint posting owner.

- Selected flow: Recovered R134a for treatment
- Flow property / unit: Mass / kg
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_treatment`
- Sources: `ec-vehicle-lca-2020`; `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_waste_refrigerant)
  - Upper: max(H_waste_refrigerant)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for waste_refrigerant
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Spent nickel-manganese-cobalt lithium-ion traction battery pack (`waste_battery`)

Mandatory quantity derivation: Conditional measured actual dispatch via waste_ledger; mass balance reconciles, never adjusts measured dispatch again. Dispatch is not proof of treatment. Report dispatch/Q as waste ledger; downstream expansion has one treatment owner.

Original collection and normalization context: per reference flow


This exchange is recorded only for its actual process boundary and disjoint posting owner.

- Selected flow: Spent nickel-manganese-cobalt lithium-ion traction battery pack
- Flow property / unit: Mass / kg
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_treatment`
- Sources: `ec-vehicle-lca-2020`; `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_waste_battery)
  - Upper: max(H_waste_battery)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for waste_battery
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### End-of-life lorry (`waste_lorry`)

Mandatory quantity derivation: Conditional measured actual dispatch via waste_ledger; mass balance reconciles, never adjusts measured dispatch again. Dispatch is not proof of treatment. Report dispatch/Q as waste ledger; downstream expansion has one treatment owner.

Original collection and normalization context: per reference flow


This exchange is recorded only for its actual process boundary and disjoint posting owner.

- Selected flow: End-of-life lorry
- Flow property / unit: Mass / kg
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_treatment`
- Sources: `ec-vehicle-lca-2020`; `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_waste_lorry)
  - Upper: max(H_waste_lorry)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for waste_lorry
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### End-of-life road freight tractor (`waste_tractor`)

Mandatory quantity derivation: Conditional measured actual dispatch via waste_ledger; mass balance reconciles, never adjusts measured dispatch again. Dispatch is not proof of treatment. Report dispatch/Q as waste ledger; downstream expansion has one treatment owner.

Original collection and normalization context: per reference flow


This exchange is recorded only for its actual process boundary and disjoint posting owner.

- Selected flow: End-of-life road freight tractor
- Flow property / unit: Mass / kg
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_treatment`
- Sources: `ec-vehicle-lca-2020`; `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_waste_tractor)
  - Upper: max(H_waste_tractor)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for waste_tractor
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### End-of-life semi-trailer (`waste_trailer`)

Mandatory quantity derivation: Conditional measured actual dispatch via waste_ledger; mass balance reconciles, never adjusts measured dispatch again. Dispatch is not proof of treatment. Report dispatch/Q as waste ledger; downstream expansion has one treatment owner.

Original collection and normalization context: per reference flow


This exchange is recorded only for its actual process boundary and disjoint posting owner.

- Selected flow: End-of-life semi-trailer
- Flow property / unit: Mass / kg
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_treatment`
- Sources: `ec-vehicle-lca-2020`; `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_waste_trailer)
  - Upper: max(H_waste_trailer)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for waste_trailer
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### End-of-life freight van (`waste_van`)

Mandatory quantity derivation: Conditional measured actual dispatch via waste_ledger; mass balance reconciles, never adjusts measured dispatch again. Dispatch is not proof of treatment. Report dispatch/Q as waste ledger; downstream expansion has one treatment owner.

Original collection and normalization context: per reference flow


This exchange is recorded only for its actual process boundary and disjoint posting owner.

- Selected flow: End-of-life freight van
- Flow property / unit: Mass / kg
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_treatment`
- Sources: `ec-vehicle-lca-2020`; `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_waste_van)
  - Upper: max(H_waste_van)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for waste_van
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### End-of-life goods utility motor vehicle (`waste_utility`)

Mandatory quantity derivation: Conditional measured actual dispatch via waste_ledger; mass balance reconciles, never adjusts measured dispatch again. Dispatch is not proof of treatment. Report dispatch/Q as waste ledger; downstream expansion has one treatment owner.

Original collection and normalization context: per reference flow


This exchange is recorded only for its actual process boundary and disjoint posting owner.

- Selected flow: End-of-life goods utility motor vehicle
- Flow property / unit: Mass / kg
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_treatment`
- Sources: `ec-vehicle-lca-2020`; `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_waste_utility)
  - Upper: max(H_waste_utility)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for waste_utility
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Discarded unused R134a (`waste_unused_refrigerant`)

Mandatory quantity derivation: Conditional measured actual dispatch via waste_ledger; mass balance reconciles, never adjusts measured dispatch again. Dispatch is not proof of treatment. Report dispatch/Q as waste ledger; downstream expansion has one treatment owner.

Original collection and normalization context: per reference flow


This exchange is recorded only for its actual process boundary and disjoint posting owner.

- Selected flow: Discarded unused R134a
- Flow property / unit: Mass / kg
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_treatment`
- Sources: `ec-vehicle-lca-2020`; `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_waste_unused_refrigerant)
  - Upper: max(H_waste_unused_refrigerant)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for waste_unused_refrigerant
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Oil-contaminated vehicle-wash sludge (`waste_wash_sludge`)

Mandatory quantity derivation: Conditional measured actual dispatch via waste_ledger; mass balance reconciles, never adjusts measured dispatch again. Dispatch is not proof of treatment. Report dispatch/Q as waste ledger; downstream expansion has one treatment owner.

Original collection and normalization context: per reference flow


This exchange is recorded only for its actual process boundary and disjoint posting owner.

- Selected flow: Oil-contaminated vehicle-wash sludge
- Flow property / unit: Mass / kg
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_treatment`
- Sources: `ec-vehicle-lca-2020`; `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_waste_wash_sludge)
  - Upper: max(H_waste_wash_sludge)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for waste_wash_sludge
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

Treatment cards are conditional concrete routes, not interchangeable technology selectors. The NMC battery cards apply only to that evidenced chemistry and pack boundary; other lithium-ion chemistries, lead-acid batteries and actual alternate oil/tyre/wastewater/vehicle routes require additional specific cards or a disclosed gap. This does not narrow the rental class. For whole-vehicle dismantling record whether the pack, fluids and tyres remain in the supplier vehicle mass/scope; if removed to separately owned treatment, subtract the matching components from that scope and expand each once. The supplier must close material balance through recovered products, emissions, treatment residues and actual downstream residue treatment. Uncontained sludge, oil, electrolyte, flue-gas-cleaning residue or other actual residue needs its own chemically/physically specific card and treatment receipt; never assume the first treatment makes residues disappear. Supplier-contained residue treatment is not posted again.

## 7. Allocation and Co-product Handling

Subdivide direct vehicle, contract, maintenance job and journey data first. shared_pool applies only to a genuinely shared native pool: B_target = B_pool*d_target/D, D=sum all disjoint beneficiary drivers including unsuccessful work, other services and idle capacity. Direct/already attributed B bypasses this share. B_pool=0 bypasses division; a positive pool requires known finite nonnegative drivers, D>0 and 0<=d_target<=D; unknown pools cannot become zero. Rent, deposits, vehicle value, payload rating and invoice totals are not universal physical allocation drivers. Match drivers to mechanism and retain sensitivity for contested alternatives (ghg-product-2011).

capital_phase uses native quantities, never inversion of an environmental vector. Let N0>0 be the measured original asset quantity in the supplier-compatible native unit, and r_p the dimensionless remaining original fraction at the start of phase p. Freeze r_p and evidenced remaining capacity C_p together. r_p = 1 − sum(all previous native equivalent postings)/N0, with 0<=r_p<=1. For a final beneficiary collect raw finite nonnegative driver d_j and post B_j=N0*r_p*d_j/C_p in the original native unit; C_p must be positive finite, and disjoint beneficiary/idle/failed drivers sum to at most C_p. All attributable idle capacity has one final beneficiary. Before a new phase, subtract every current-phase B_j/N0 from r_p and freeze the new residual fraction and remaining capacity together; alternatively restate affected datasets by version. No arbitrary supplier vector is converted back to B. Feed native B to supplier_reference once; inherited already-expanded vectors use the exclusive inherited path. Retirement residual manufacture responsibility is reconciled across lifetime beneficiaries under lifecycle_horizon, not discarded or automatically dumped into the last period.

A standalone trailer/tractor and a compatible combination have different reference objects. For a combination allocate each component burden once to the combination output; never add standalone availability outputs for those same intervals. Ancillary insurance/warranty procurement is assessed as an actual service with defined reference and additional atomic cards; not the insured vehicle value or a duplicate replacement vehicle. End-of-life supplier allocation/credits require a disclosed consistent method and supplier evidence; no automatic resale or recycling credit.

For attributable maintained idle fleet, d_target includes its documented reserved-capacity contribution alongside occupied use in the same frozen phase driver; each hour/capacity portion has one final beneficiary. Disclose nonattributable idle closure separately and retain its full burden without a zero-output intensity. Never discard idle burden from a claimed whole-fleet service result.

## 8. Foreground Data Collection, Calculation, and Quality Rules

Collection-output contract: Amount rule states the final native exchange at the declared reference flow. Mandatory quantity derivations on flow cards and protocol collection methods remain normative, including every calculation-rule link, conversion, attribution, inventory balance, native-versus-expanded distinction and matching Q. Aggregation rule identifies the delivered result basis, not a claim that raw observations were already normalized. Supplier expansion yields a separate environmental inventory vector, not a physical numerator to repost as the same native exchange. Measurement-basis checking verifies the declared final basis only; it does not prove the arithmetic, empirical inputs, applicability or scientific approval of the retained derivations.

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_fleet | p_fleet | capital | Original asset and phase capacity ledger | asset ID; original native N0 and unit; supplier R/vector scope; life start; phase ID; all prior native B postings; remaining dimensionless fraction; frozen remaining capacity; raw elapsed time or measured wear; idle/outage/other beneficiaries; retirement | Reconcile purchase/serial/configuration records with original supplier dataset and dated capacity revision approvals; collect raw driver intervals before deriving shares. Mandatory derivation and reconciliation before delivery: capital_phase; retain original native N0 and supplier denominator; reconcile retirement residual across lifetime responsibility, not only retirement-period Q Deliver the final row-specific native exchange quantity per declared reference flow only after this derivation and the mandatory row derivation, including all scope, original/historical Q and supplier-boundary conditions. Raw batch totals, attributed native exchanges and expanded supplier/carried vectors are distinct. Normalize each result once by its matching compatible Q; do not divide an already-normalized result again. Unknown quantities or Q<=0 retain burden and unresolved coverage; this output basis neither makes an unknown value zero nor creates another supplier expansion. | item; h; km; kg | Per event and closed reporting window | Full window, opening/closing stocks and relevant asset life phases | Fleet and capital provision | per reference flow | Serial registers; supplier boundaries; phase reconciliation; finite capacity evidence |
| cp_rental | p_rental | rental and servicing | Contract availability and maintenance record | reference object ID; component IDs; UTC start/end; zone; outages; accepted readiness; window; cancellation; maintained reservation; meter; chemical/water quantities; wash/repair events; tyre/oil lots; R134a U/E/R opening receipts closing; paired transfer IDs; charged-equipment in/out; child masses and prior posting state; separate air/nonemitted losses/discard; responsibility; shared raw drivers | Union same-object intervals and reconcile delivery/return/maintenance logs; sample meters and stock lots; inspect supplier wash/repair scope; obtain user access journey evidence if attributable. Mandatory derivation and reconciliation before delivery: reference_hours; stock_lots; refrigerant_ledger; shared_pool only on shared native quantities Deliver the final row-specific native exchange quantity per declared reference flow only after this derivation and the mandatory row derivation, including all scope, original/historical Q and supplier-boundary conditions. Raw batch totals, attributed native exchanges and expanded supplier/carried vectors are distinct. Normalize each result once by its matching compatible Q; do not divide an already-normalized result again. Unknown quantities or Q<=0 retain burden and unresolved coverage; this output basis neither makes an unknown value zero nor creates another supplier expansion. | s; asset*h; Item(s); MJ; kg; item; wash; repair; vehicle*km | Per event and closed reporting window | Full window, opening/closing stocks and relevant asset life phases | Rental availability and servicing | per reference flow | Contracts; handover condition; outage evidence; calibration; stock posting history; receipts |
| cp_use | p_use | operation | Matched actual vehicle energy and usage record | vehicle/component ID; user/provider responsibility; odometer start/end; trip purpose; distance; carried payload; empty legs; cooling hours; charging meter; fuel opening/receipts/returns/closing; losses; burned quantity; posting history; emissions method; oxidized carbon; CH4/CO/other carbon; capture Fuel carbon content and origin by lot, oxidation and capture by source, net measurement boundary, fossil share of net emissions and supporting evidence. Separate NO and NO2 masses or aggregate NOx, original reporting basis, units, covered interval and conversion evidence. | Match user fuel/meter and telematics data to same vehicle/time window; separate delivery, return, reposition, customer driving and refrigeration; if unavailable use separately labelled supported scenario and disclose gap. Mandatory derivation and reconciliation before delivery: usage_dimensions; stock_lots; carbon_balance; elementary_once; no double provider/user attribution Deliver the final row-specific native exchange quantity per declared reference flow only after this derivation and the mandatory row derivation, including all scope, original/historical Q and supplier-boundary conditions. Raw batch totals, attributed native exchanges and expanded supplier/carried vectors are distinct. Normalize each result once by its matching compatible Q; do not divide an already-normalized result again. Unknown quantities or Q<=0 retain burden and unresolved coverage; this output basis neither makes an unknown value zero nor creates another supplier expansion. Reconcile source-specific releases with the net total on the same boundary. Report NOx as kg NO2 equivalent. For separate NO and NO2 on the same boundary use kg NO × 46/30 + kg NO2. Alternatively multiply NOx reported as kg N by 46/14. Ratios use nominal molar masses. Use amounts already expressed as NO2 equivalents directly. Exclude N2O. | km; t; t*km; h; kg; MJ | Per event and closed reporting window | Full window, opening/closing stocks and relevant asset life phases | Actual user operation and provider movement | per reference flow | Odometer reconciliation; load records; energy receipts; factor derivation and carbon balance |
| cp_treatment | p_treatment | waste and treatment | Stream-specific dispatch and treatment record | stream and asset ID; result horizon; lifetime obligation ID and beneficiary drivers; prior forecast/actual postings; chemistry; named treatment route; supplier residue/next-treatment boundary; generation; opening storage; measured dispatch; closing storage; actual treated quantity; treatment date/route; supplier R; receiving and treatment receipts; scenario replacement ID; already contained treatment | Weigh dispatch separately from generation and treatment; reconcile transfer/receiving/treatment documents and select one downstream expansion owner per batch. Mandatory derivation and reconciliation before delivery: waste_ledger; lifecycle_horizon; supplier_reference only for owned actual treatment or distinct replacement scenario Deliver the final row-specific native exchange quantity per declared reference flow only after this derivation and the mandatory row derivation, including all scope, original/historical Q and supplier-boundary conditions. Raw batch totals, attributed native exchanges and expanded supplier/carried vectors are distinct. Normalize each result once by its matching compatible Q; do not divide an already-normalized result again. Unknown quantities or Q<=0 retain burden and unresolved coverage; this output basis neither makes an unknown value zero nor creates another supplier expansion. | kg | Per event and closed reporting window | Full window, opening/closing stocks and relevant asset life phases | Waste dispatch and owned treatment | per reference flow | Scale tickets; manifests; treatment certificate; ownership and scope matrix |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| reference_hours | rental_output | H = sum seconds(union qualified intervals per reference object clipped to window)/3600 (asset*h); Q=H/(1 asset*h/Item(s)); one combination counts once; Q>0 finite, unknown/zero Q blocks normalization. | cp_rental; intervals; window | Q Item(s) | ghg-product-2011; ec-vehicle-lca-2020 |
| shared_pool | all inventory rows | B_target = B_pool*d_target/sum d_all only for shared native B; zero pool bypasses; direct B bypasses; all beneficiaries/idle/failed included, positive finite denominator. | cp_fleet; cp_rental; cp_use; cp_treatment; native pool; drivers | attributed native B | ghg-product-2011; ec-vehicle-lca-2020 |
| capital_phase | asset_lorry; asset_tractor; asset_trailer; asset_van; asset_utility; asset_depot; asset_charger; asset_computer | N0>0 original native quantity; freeze r_p=1−sum prior B/N0 and C_p>0 finite together, 0<=r_p<=1. B_j=N0*r_p*d_j/C_p; all raw d_j finite nonnegative and sum d_j<=C_p. New phase r_next=r_p−sum current-phase B_j/N0, freezing C_next too. Expand B_j through supplier_reference once; never invert V or feed I back as B. | cp_fleet; original native N0; phase fraction; raw drivers; capacity | B original asset-equivalent | ghg-product-2011; ec-vehicle-lca-2020 |
| stock_lots | wash_water; wash_sodium_carbonate; tyre; lubricant; diesel; petrol; cng; lng; hydrogen; urea; replacement_nmc_pack | Opening + receipts = used + irreversible unused loss + unused returns + closing + transfers out − transfers in (matching same boundary). Supply B posts only previously unposted child mass consumed or irreversibly lost; prior-posted opening lots/internal transfers retain history, not new manufacture. Net receipts deduct unused returns once, never credit them again. Burned quantity excludes spillage/waste/closing stock. | cp_rental; cp_use; lot child mass; prior postings | B native supply; separate burned mass | ghg-product-2011; ec-vehicle-lca-2020 |
| refrigerant_ledger | r134a_supply; r134a_air; waste_refrigerant; treat_refrigerant; waste_unused_refrigerant; treat_unused_refrigerant | Use three mass boundaries: U unused external stock, E installed equipment, R recovered storage. U_open+external receipts+paired U_in = U_close+charge_U_to_E+unused returns+paired U_out+air_U+nonemitted irreversible loss/discard_U. E_open+direct external charge+charge_U_to_E+charge_R_to_E+charged-equipment_in = E_close+recover_E_to_R+air_E+nonemitted disposal_E+charged-equipment_out. R_open+recover_E_to_R+external recovered receipts+paired R_in = R_close+charge_R_to_E+actual dispatch_R+paired R_out+air_R+nonemitted loss_R. Internal pairs carry child identity and prior upstream postings, never new manufacture or air. Supply B posts only attributable previously unposted child mass directly charged, consumed or irreversibly lost/discarded, including unused losses; partial unused stock remains unposted, and unused returns are deducted once. Recovered prior-posted mass is not new virgin supply. Upstream reclamation procurement, if real, has a separately scoped specific card. Air=air_U+air_E+air_R only from evidence; nonemitted dispatch goes to waste_ledger, actual treatment/pending distinct. Unexplained residual is a gap, not presumed air. | cp_rental; U E R child ledgers; prior postings; transfer pairs; air and disposal evidence | B external supply; direct emitted kg | ghg-product-2011; ec-vehicle-lca-2020 |
| carbon_balance | diesel; petrol; cng; lng; urea; co2; ch4; co | Carbon actually oxidized to CO2 gives CO2_before_capture=kgC_CO2*44/12; independently reconcile fuel carbon to CO2, CH4, CO, other carbon, residual and capture. If capture expressed kgC convert by44/12 before subtracting kgCO2; measured net exhaust gets no second capture subtraction. Full oxidation requires evidence and cannot silently coexist with additional carbon-bearing exhaust. For the fossil CO2 row, use only net fossil emissions. In a carbon balance convert fossil carbon actually oxidized to CO2 and deduct corresponding capture once. Use a net fossil measurement or factor directly. For mixed exhaust multiply total net CO2 mass by the evidenced fossil fraction of net emitted CO2 (0 to 1) and report biogenic CO2 separately. Do not substitute the fuel blend ratio, deduct capture again or repeat allocation. | cp_use; actual oxidized carbon; measured exhaust; capture | direct emitted kg by species | ghg-product-2011; ec-vehicle-lca-2020 |
| waste_ledger | waste_wastewater; treat_wastewater; waste_oil; treat_oil; waste_tyre; treat_tyre; waste_refrigerant; treat_refrigerant; waste_battery; treat_battery; waste_lorry; treat_lorry; waste_tractor; treat_tractor; waste_trailer; treat_trailer; waste_van; treat_van; waste_utility; treat_utility; waste_unused_refrigerant; treat_unused_refrigerant; waste_wash_sludge; treat_wash_sludge | Generation = dispatch + closing_storage − opening_storage − transfers_in + transfers_out for same waste boundary. Measured dispatch remains primary and is not adjusted again by this balance. T_actual comes from treatment certificates, not dispatch. Pending mass retains explicit gap/scenario; lifecycle_horizon assigns lifetime obligation responsibility. Actual replaces corresponding scenario, never adds to it. | cp_treatment; dispatch; storage; treatment | dispatch ledger; actual treatment B | ghg-product-2011; ec-vehicle-lca-2020 |
| supplier_reference | asset_lorry; asset_tractor; asset_trailer; asset_van; asset_utility; asset_depot; asset_charger; asset_computer; depot_electricity; wash_water; wash_sodium_carbonate; cleaning_service; delivery_service; repair_service; tyre; lubricant; r134a_supply; diesel; petrol; cng; lng; hydrogen; urea; vehicle_electricity; treat_wastewater; treat_oil; treat_tyre; treat_refrigerant; treat_battery; treat_lorry; treat_tractor; treat_trailer; treat_van; treat_utility; treat_unused_refrigerant; treat_wash_sludge; replacement_nmc_pack | After conversion and disjoint attribution, I_i=(B_i/R_i)*V_i/Q; R_i>0, finite and unit-compatible with B_i, V_i is supplier vector for original R_i. Whole asset vector retains original full asset size. No later normalize_once or repeated share. | native B; supplier R; supplier V; Q | final vector I_i per declared service unit (1 asset*h) | ghg-product-2011; ec-vehicle-lca-2020 |
| elementary_once | co2; ch4; n2o; co; nox; pm; tyre_wear; brake_wear; r134a_air | I_e=E_e/Q with direct elementary mass E_e already attributed once; never attach a product supplier expansion. | cp_rental; cp_use; attributed E; Q | normalized direct elementary I_e | ghg-product-2011; ec-vehicle-lca-2020 |
| inventory_sum | all inventory rows | I_total = sum disjoint purchased-product expansions + sum owned actual-treatment expansions + sum direct E/Q + inherited already-expanded normalized vectors. Each inherited vector retains its reference/window mapping without supplier re-expansion; normalize once only if still unnormalized. Exclude reference output; waste dispatch ledger is not a second treatment expansion; pending scenarios remain tagged and replaceable. Sum only one declared result horizon; completed/prospective full-lifecycle totals require lifecycle_horizon completeness, and actual retirement is assigned to lifetime beneficiaries before their matching Q, not only the retirement window. | cp_fleet; cp_rental; cp_use; cp_treatment; I_i; I_e; inherited vectors | I_total per declared service unit (1 asset*h) | ghg-product-2011; ec-vehicle-lca-2020 |
| lifecycle_horizon | all inventory rows | Observed-period, completed-lifetime and prospective-full results remain distinct. For lifetime retirement/replacement obligation native amount T, use frozen lifetime responsibility w_j=d_life,j/D_life with D_life=sum all disjoint actual or supported forecast beneficiary/idle/failed drivers, D_life>0 finite, 0<=w_j<=1 and sum w_j=1; B_j=T*w_j. Lifetime driver and treatment ledgers retain all prior phase postings; do not apply manufacture fraction again. This rule emits only native B_j and its matching beneficiary Q_j mapping; supplier_reference alone performs B_j/R*V/Q_j once and emits the vector. No vector is emitted here and no manufacture fraction is reapplied. Include only the target-window beneficiary share in a period result; prior-window beneficiaries receive versioned reconciliation, not the current Q. No automatic assignment to only retirement-period Q. Zero-current-output responsibility stays an unnormalized obligation ledger until justified beneficiary mapping. Forecast and later actual share the same obligation ID: replace/restated prior forecast postings by actual, or versioned actual-minus-forecast true-up with reconciled lifetime beneficiaries; never add both. Full lifecycle requires all material obligations supported and eventual residual responsibility closed. | cp_fleet; cp_rental; cp_treatment; horizon; lifetime drivers; obligation IDs; prior actual forecast postings | horizon-specific native B and Q mapping | ghg-product-2011; ec-vehicle-lca-2020 |
| qa_matched_records | Inventory rows with QA intervals | Divide verified qualifying output by that same positive output to check that the normalized reference equals 1. For each other screened row r, form H_r from at least two verified observations independent of the value under test. Match service profile, process, technology, location, time window, load, material state and allocation boundary. Convert each observation once to the row unit per reference flow using its own positive denominator. Keep record IDs, denominators and versions. Investigate values outside the observed minimum and maximum without clipping or replacing measurements. Insufficient or incompatible observations leave the interval undetermined. Never impute a zero or a default quantity from this screen. | Independent comparable records and qualified output | Row-specific bounds or undetermined status |  |

Synthetic tests, not observed values: overlapping [0,3 h),[2,5 h) less outage[3,3.5 h) gives H=4.5 asset*h and Q=4.5 Item(s). Shared90 MJ with raw target18,other27,idle15 h gives B=27 MJ and6 MJ/Item(s). Capital N0=3 item, prior B=0.9 item gives r=0.7; frozen C=18+12+30=60 h gives target B=0.63 and other0.42 item. New r=0.7−(0.63+0.42)/3=0.35, C_next=8+6+6=20 h yields target B=0.42 item. With supplier R=2 item,V=100 environmental units,Q=4.5 Item(s), final I=(0.42/2)*100/4.5=4.6667 units/Item(s), once. No vector inversion. Refrigerant U opening10 unposted+receipts4=charge6+air loss0.25+nonemitted spill0.75+discard0.5+unused return1+closing5.5 kg; new supply B=7.5 kg, not14. E opening8 prior-posted+U charge6+R charge2=closing12+recovery3+air1 kg. R opening4 prior-posted+recovery3=charge2+treatment dispatch1+closing4 kg; recovered charge2 is not new manufacture. Total air1.25, nonemitted unused disposal1.25 and recovered dispatch1 remain distinct. Lifetime actual retirement T=24 kg with raw beneficiary drivers12,18,idle6 h has weights1/3,1/2,1/6: B=8,12,4 kg. First beneficiary Q=2 Item(s),R=4 kg,V=20 units gives I=20 units/Item(s); not24 kg divided only by retirement-period Q. Forecast T=21 gave7,10.5,3.5 kg; actual replaces it or true-up adds only1,1.5,0.5 kg by same obligation ID. Measured waste dispatch7 kg with generation8/storage increase1 stays7; actual treatment5 leaves2 pending.

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_scope | Whole category and each stratum | Include every leaf function or disclose unsupported stratum; no invented van threshold; define combination and nonduplicated output | Classification design evidence; compatibility and contract matrix |
| dq_denominator | rental_output | Known positive finite Q and actual maintained availability; outage/cancelled/idle distinctions and clipping auditable | Timestamp union and acceptance records |
| dq_inventory | Every row | Occurrence/absence, specific identity, native amount, one owner and supplier scope; add actual unlisted atomic flows | Meters; stock and fuel/refrigerant/carbon/waste balances; supplier references |
| dq_lifecycle | p_fleet; p_treatment | Conserve capital burden and capacity phases; separate forecast retirement from actual treatment; no automatic recycling credits | Phase residual ledger and treatment certificates |
| dq_use | p_use | User physical activity retained regardless of payer; unavailable observations remain tagged scenario/gap, not zero | Matched user/operator records and sensitivity disclosure |
| dq_identity | All UUID fields | Unresolved identity blocks final interoperable identity claims; official object and full reference chain required | Original object and receipt integrity verification |

## 9. Validation Rules

Reject a data package with unknown/nonpositive Q, double counted interval or combination, incompatible reference strata, unidentified actual flow, absent responsibility, negative/unbounded drivers, duplicated supplier stage, unreconciled carbon/refrigerant/stock balance, or unsupported zero/cutoff. Record checks performed, skipped and unresolved findings; a finite checker manual_review is not methodology approval. Verify bilingual parsed sections and fields, not just identifiers. Every cp_* reference must resolve to its process-owned protocol.

Keep fossil CO2 unresolved if provenance is missing. Reject posting an undifferentiated total as wholly fossil.

Reject combining NOx totals with their components. Keep unresolved any amount whose species or mass basis prevents conversion.

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Attributional goods-vehicle rental inventory with mandatory observed-period, completed-lifetime or prospective-full horizon label |
| downstream_use | secondary_dataset; background_dataset; retain declared horizon and actual/forecast labels |
| allowed_use | Declared configuration and availability stratum with disclosed actual/use scenario boundary |
| excluded_use | With-driver freight service; finance; automatic tkm conversion; unqualified cross-fleet comparison; full-lifecycle claim from observed-period-only data |
| required_metadata | All reference qualifiers; original asset and supplier R; result horizon; ownership/phase and lifetime obligation posting history; Q/window; use and concrete treatment/chemistry/residue routes |
| required_quality_disclosure | Source/geography/time representativeness, unresolved identities, missing user activity, scenario scope, exclusions, uncertainty and review status |
| update_trigger | New configuration or powertrain; changed usage/responsibility; capacity/lifetime revision; actual treatment replacing scenario; supplier or identity correction |

## 11. Data Sources

| Source id | Type | Reference | Used for |
| --- | --- | --- | --- |
| un-cpc3-2025 | official_guidance | UNSD CPC Version 3.0 explanatory notes, 30 June2025; https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf | PDF396–398: division73 duration/finance rule, parent7311 and73112 inclusions/exclusions; adjacent73111 overlap |
| ec-vehicle-lca-2020 | literature | European Commission, Ricardo/ifeu/E4tech, Determining the environmental impacts of conventional and alternatively fuelled vehicles through LCA, Final report issue3,13July2020; https://climate.ec.europa.eu/document/download/799b37ba-7d91-484a-97e2-f0cb36dd57f0_en?filename=2020_study_main_report_en.pdf | PDF69–72,302–305 (printed26–29,259–262), FigureA35: bounded lifecycle stages and size/utility/payload distinctions; no rental reference, numeric default, infrastructure exclusion or credit adopted |
| ghg-product-2011 | standard | WRI/WBCSD, Product Life Cycle Accounting and Reporting Standard,2011; https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf | PDF29–31,33,38,44,64–65: function/magnitude/duration, service reference, lifecycle disclosure, allocation hierarchy; GHG-only scope; no rental coefficients or all-impact certification |
