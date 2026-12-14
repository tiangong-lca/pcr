---
pcr_id: pcr.business-and-production-services.telecommunications-broadcasting-and-information-supply-services.private-network-services
language: en-US
status: candidate
content_maturity: authored_methodology
translation_status: canonical
sync_with: pcr.zh-CN.md
---

# Private network services

## 1. Scope and Applicability

This PCR covers the provision of wired or wireless telecommunications links between specified points for one client’s exclusive use, across brands, operators and ownership models. Actual point-to-point, point-to-multipoint, mesh and closed-user-group link services may use dedicated physical resources or isolated logical connectivity on shared infrastructure. Fibre, copper, microwave and exclusive satellite routes are considered when actually used; the label VPN or managed private network alone does not establish applicability. A closed user group must represent the contracted client domain and specified connectivity, not merely an application membership.

The output must be private connectivity delivered to the client. Carrier links supplied to a telecommunications service provider are wholesale inputs/another output under CPC84110; non-exclusive pay-as-you-use transmission is distinct under84150. Mere equipment sales/rental, stand-alone network consulting or management without link provision, and raw capacity brokerage/resale without responsibility for this delivered connectivity are not this reference output. Purchased wholesale capacity can support the final private-network service; physical ownership is not required. Classification boundaries follow `unsd-cpc3-2025`.

The reference is configuration-specific annual provision, not a universal average contract. Logical VPN implementations and customer/provider edge functions follow the terminology in `ietf-rfc4026-2005`, which is Informational rather than an Internet Standard or a CPC classification decision. Complete service studies include all disjoint access, backbone, supplier, support and necessary edge modules. A provider-only module is explicitly partial.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.telecommunications-broadcasting-and-information-supply-services.private-network-services |
| classification_refs | CPC 3.0: 84140 |
| covered_products | Client-exclusive specified-point links: physical private circuits or qualifying isolated L2/L3 VPN and closed-user-group connectivity; wired/wireless/satellite delivery |
| excluded_products | Wholesale carrier-to-provider links as final output; non-exclusive pay-per-use transmission; hardware alone; management/consulting without delivered links; unqualified generic Internet access |
| representative_product | One accepted annual private-network provision package of one explicitly defined configuration class |
| production_route | Provision specified interfaces and connectivity; dedicated or logically isolated access/backbone; customer-edge functions; management and support; actual protection/backup and supplier segments |
| market_state | Reserved and delivered private connectivity for a client, with measured achieved performance and declared annual usage scenario |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Provide exclusive telecommunications connectivity between the specified client endpoints according to the declared connectivity matrix |
| How much | 1 Item(s): one configured network service-year, not one endpoint, physical link or VPN instance; preserve endpoint count and all link-capacity descriptors |
| How well | Declare endpoint/interface set, topology/connectivity matrix, directional committed capacity and sharing, logical isolation, protection, geography and contract targets plus achieved availability, throughput, latency, loss/jitter and restoration performance. Passive optical delivery uses its optical/fibre-pair specification rather than an invented active bitrate. |
| How long or cycle | One specified consecutive annual interval; H_ref is its actual elapsed hours. Traffic may be zero while the exclusive capacity remains provisioned; record reserved time and outages separately. |
| reference_flow_link | private_network_package |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Annual private-network provision package |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | Item(s) |
| Required qualifiers | client-exclusive boundary; endpoint/interface inventory; topology and connectivity matrix; directional capacity or passive-link specification; isolation; protection/backup; service geography; annual start/end and H_ref; achieved and required QoS; accepted provision intervals and Q_c; traffic scenario; capacity sharing and idle allocation; supplier-stage coverage; customer-edge inclusion; asset lifetimes |

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| reference_package | private_network_package | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` | Item(s) | 1 Item(s) is exactly one declared annual configuration package; network endpoints or VPN instances are not interchangeable package counts. Different configurations have separate reference datasets. |
| service_time | Annual provision and supplier reservation | Time | h | H_ref is UTC elapsed time between declared annual endpoints, including leap/calendar effects; do not assume8760 h. Q_c = sum accepted provisioned network-hours of identical configuration c / H_ref. Count the whole network once per interval, not once per site, direction or protected path. |
| capacity_basis | Shared physical resources | Reserved capacity | One consistent resource unit per pool | Use the actual limiting resource: directional assured bit-rate, port, fibre pair, wavelength or radio-resource reservation as appropriate. Convert units explicitly, distinguish committed from peak/oversubscribed capacity, and never add unlike capacity dimensions. Traffic bytes are a separate load driver. |
| electricity_unit | Electricity cards | Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` | MJ | Measured kWh *3.6 = MJ at the recorded point of use. Do not infer generation mix, geography, voltage or losses from this unspecified-provider flow identity; connect an appropriately bounded electricity-supply dataset. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | A specified client network provisioned for the declared year, with an asset, supplier, endpoint and physical-resource ownership/stage matrix |
| starting_condition_role | Annual reserved service capability and actual operation; existing infrastructure still contributes its allocated life-cycle burden |
| product_classification_scope | Client-exclusive specified-point connectivity; upstream wholesale carrier circuits retain their supplier role, not the same final output |
| recursive_input_rule | Bound each purchased circuit/private-network module by documented interfaces, capacity-time and covered life-cycle stages. Stop recursive tracing at that verified supplier module without dropping its upstream LCI; unresolved supplier scope remains a completeness gap. |
| upstream_dataset_requirement | Compatible power/fuel supply, equipment/civil manufacture, installation, transport, maintenance and retirement; satellite route includes disclosed payload, launch, ground and end-of-life modules. |
| disclosure | Declare full client-to-client service versus partial provider module, necessary edge equipment, standby/protection, building scope, stage omissions, supplier overlaps and allocation/lifetime assumptions |

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| sb_identity | Service applicability | Apply only to actual exclusive-client specified-point connectivity. Logical isolation on shared infrastructure may implement the service, but a VPN label alone is insufficient; verify the contracted client/domain, interfaces and actual delivery. | `unsd-cpc3-2025`; `ietf-rfc4026-2005` |
| sb_lifecycle | Whole provision system | Include attributable equipment/civil manufacture, installation and transport, annual operation, standby, management/software support, repair, replacements and retirement. Hardware and facility datasets must disclose included stages; separate upstream asset stages from metered operation. If a full-life-cycle asset package contains use-stage electricity/fuel, disaggregate it or substitute the covered operational inventory rather than add it twice. Retain specific network foundations/ducts, and explicitly justify any general-building construction exclusion. | `itu-l1410-2024` |
| sb_supplier | Nested suppliers | Map each physical segment and stage once. A complete purchased carrier/satellite/private-network module substitutes covered owned assets, power and retirement; add only documented missing modules. Supplier invoices without lifecycle scope do not establish completeness. Instantiate purchased circuit/satellite exchanges separately by supplier, interface, directional capacity, protection, geography and stage-scope class; unqualified hours of unlike classes are not additive. | `itu-l1410-2024` |
| sb_edge | Client/provider interfaces | Include all connectivity-specific customer-edge devices needed for the chosen handoff, irrespective of ownership. Customer application servers/end-user business activities are outside this connectivity service unless separately added. Mark a provider-only handoff module partial; do not silently exclude necessary customer-edge power/equipment from a complete service claim. | `itu-l1410-2024`; `ietf-rfc4026-2005` |
| sb_atomic_extensions | Actual physical routes | The cards are common concrete exchanges, not a closed bill of materials. Add one specific card for each actual copper cable, optical terminal, antenna, tower material, other fuel/refrigerant, utility, waste, treatment and elementary species not already covered. Include actual diesel NOx/CO/particulate species separately with measurement/factor evidence; absence cannot be inferred from a blank UUID. | `itu-l1410-2024` |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| network_assets | Network infrastructure and installation | required | Owned/attributable equipment and civil infrastructure; purchased complete modules substitute covered assets | Annual connectivity service module | 1 Item(s) |
| network_operation | Dedicated connectivity operation | required | Actual wired/wireless path, including purchased circuits where used | Annual connectivity service module | 1 Item(s) |
| customer_edge | Customer demarcation and edge | required | Equipment/functions needed to supply the stated client interfaces; provider-only modules disclose omitted client-side stages | Annual connectivity service module | 1 Item(s) |
| network_management | Provisioning and network management | required | Activities directly supporting delivery of the client-exclusive connectivity | Annual connectivity service module | 1 Item(s) |
| site_utilities | Cooling and backup utilities | conditional | Only the actual site utility and backup technologies used in the represented paths | Annual connectivity service module | 1 Item(s) |
| service_delivery | Private-network service delivery | required | One fixed configuration class and declared annual service interval | Annual connectivity service module | 1 Item(s) |

### Process: Network infrastructure and installation (`network_assets`)

#### Inputs

##### Product flows

###### Installed optical-fibre cable share (`optical_fibre_cable`)

For an owned optical route, annualize installed cable length by documented useful life under calc_asset, with fibre count, construction and route length retained. If a supplier circuit already covers that cable, do not add it again.

- Selected flow: Optical-fibre telecommunications cable
- Flow property / unit: Length / m
- Amount rule: Final attributable exchange amount for the declared annual configuration package; per declared reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_optical_fibre_cable)
  - Upper: max(H_optical_fibre_cable)
  - Unit: m
  - Basis: Per reference flow, independently screened by qa_matched_records for optical_fibre_cable
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Copper telecommunications cable manufacture share (`copper_cable`)

Only for an actual owned copper-link route: record cable construction, pair count, installed length and documented lifetime under calc_asset. Use the complete cable product, not a bare copper-wire substitute. Do not add cable already included in a purchased circuit or complete equipment package.

- Selected flow: Copper telecommunications cable
- Flow property / unit: Length / m
- Amount rule: Final attributable exchange amount for the declared annual configuration package; per declared reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_copper_cable)
  - Upper: max(H_copper_cable)
  - Unit: m
  - Basis: Per reference flow, independently screened by qa_matched_records for copper_cable
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Optical transceiver manufacture share (`optical_transceiver`)

Only the actual optical termination/transceiver route: retain module model, count, optical interface and lifetime. Count a separately modelled module only when it is excluded from the complete router, optical terminal or supplier service package; physical modules and logical ports are not interchangeable counts.

- Selected flow: Optical transceiver module
- Flow property / unit: Number of items / Item(s)
- Amount rule: Final attributable exchange amount for the declared annual configuration package; per declared reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_optical_transceiver)
  - Upper: max(H_optical_transceiver)
  - Unit: Item(s)
  - Basis: Per reference flow, independently screened by qa_matched_records for optical_transceiver
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Provider-edge router manufacture share (`provider_router`)

Include the actual provider router model and capacity share supporting this private network, including protection assets; calc_asset annualizes manufacture. A virtual routing instance is not an additional whole physical router.

- Selected flow: Provider-edge network router
- Flow property / unit: Number of items / Item(s)
- Amount rule: Final attributable exchange amount for the declared annual configuration package; per declared reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_provider_router)
  - Upper: max(H_provider_router)
  - Unit: Item(s)
  - Basis: Per reference flow, independently screened by qa_matched_records for provider_router
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Microwave radio-terminal manufacture share (`microwave_terminal`)

Only for an actual terrestrial wireless link: count transmitting/receiving terminals by physical equipment, frequency and capacity; include both ends when owned. Apply the stock/lifetime method in calc_asset.

- Selected flow: Point-to-point microwave radio terminal
- Flow property / unit: Number of items / Item(s)
- Amount rule: Final attributable exchange amount for the declared annual configuration package; per declared reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_microwave_terminal)
  - Upper: max(H_microwave_terminal)
  - Unit: Item(s)
  - Basis: Per reference flow, independently screened by qa_matched_records for microwave_terminal
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Satellite earth-terminal manufacture share (`satellite_terminal`)

Only for a client-exclusive satellite route with owned ground equipment; declare whether the purchased satellite module excludes this terminal. A ground terminal never represents satellite payload manufacture or launch.

- Selected flow: Satellite earth-station terminal
- Flow property / unit: Number of items / Item(s)
- Amount rule: Final attributable exchange amount for the declared annual configuration package; per declared reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_satellite_terminal)
  - Upper: max(H_satellite_terminal)
  - Unit: Item(s)
  - Basis: Per reference flow, independently screened by qa_matched_records for satellite_terminal
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Network cable-duct manufacture share (`concrete_duct`)

Only the actual concrete-duct route; use measured or certified installed mass and life under calc_asset. Polymer ducts, poles, steel towers and other civil components require their own atomic cards when present.

- Selected flow: Precast concrete cable duct
- Flow property / unit: Mass / kg
- Amount rule: Final attributable exchange amount for the declared annual configuration package; per declared reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_concrete_duct)
  - Upper: max(H_concrete_duct)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for concrete_duct
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Diesel-lorry equipment delivery (`equipment_freight`)

Only transport absent from the selected equipment supply package. Retain vehicle, shipped mass, actual distance, load factor and return-trip treatment; use calc_freight, with installation/replacement delivery attributed once.

- Selected flow: Road freight transport by diesel lorry
- Flow property / unit: Transport service / tkm
- Amount rule: Final attributable exchange amount for the declared annual configuration package; per declared reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_transport`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_equipment_freight)
  - Upper: max(H_equipment_freight)
  - Unit: tkm
  - Basis: Per reference flow, independently screened by qa_matched_records for equipment_freight
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

#### Outputs

##### Waste flows

###### Electronic router end-of-life share (`router_retirement`)

Only when router upstream data excludes retirement: derive annual-equivalent retired mass from the same stock/lifetime basis and documented per-router retirement mass and treatment. Supplier full-life-cycle assets replace, rather than add to, this treatment burden.

- Selected flow: Waste electronic network router
- Flow property / unit: Mass / kg
- Amount rule: Final attributable exchange amount for the declared annual configuration package; per declared reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_router_retirement)
  - Upper: max(H_router_retirement)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for router_retirement
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Copper cable end-of-life share (`copper_cable_retirement`)

When upstream cable data excludes retirement, derive annual-equivalent retired cable mass from the same installed length/calendar-life basis and measured or certified kg per metre for the exact complete cable construction. Retain treatment/recycling route; never invent a length-to-mass coefficient.

- Selected flow: Waste copper telecommunications cable
- Flow property / unit: Mass / kg
- Amount rule: Final attributable exchange amount for the declared annual configuration package; per declared reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_copper_cable_retirement)
  - Upper: max(H_copper_cable_retirement)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for copper_cable_retirement
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Optical transceiver end-of-life share (`optical_transceiver_retirement`)

When module upstream data excludes retirement, use the same physical module stock/calendar-life share and measured or certified mass per module with actual treatment evidence. Do not add a module already included in a complete-device retirement package.

- Selected flow: Waste optical transceiver module
- Flow property / unit: Mass / kg
- Amount rule: Final attributable exchange amount for the declared annual configuration package; per declared reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_optical_transceiver_retirement)
  - Upper: max(H_optical_transceiver_retirement)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for optical_transceiver_retirement
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Optical-fibre cable end-of-life share (`fibre_cable_retirement`)

When the selected optical-cable package excludes retirement, convert the annual-equivalent installed length using measured or certified kg per metre for that cable construction and the same calendar-life basis; retain treatment evidence. No universal fibre-cable mass per metre is supplied.

- Selected flow: Waste optical-fibre telecommunications cable
- Flow property / unit: Mass / kg
- Amount rule: Final attributable exchange amount for the declared annual configuration package; per declared reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_fibre_cable_retirement)
  - Upper: max(H_fibre_cable_retirement)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for fibre_cable_retirement
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

### Process: Dedicated connectivity operation (`network_operation`)

#### Inputs

##### Product flows

###### Transport-network electricity (`network_electricity`)

Meter nonoverlapping provider access, optical/microwave transport and routing loads including standby, protection and conversion losses. The point-of-use flow leaves geography, voltage and supply technology unspecified; select a separate qualified supply LCI.

- Selected flow: Electricity, alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66`; unit group Units of energy `93a60a57-a3c8-11da-a746-0800200c9a66` / MJ
- Amount rule: Final attributable exchange amount for the declared annual configuration package; per declared reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_energy`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_network_electricity)
  - Upper: max(H_network_electricity)
  - Unit: MJ
  - Basis: Per reference flow, independently screened by qa_matched_records for network_electricity
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Purchased carrier circuit (`carrier_circuit`)

Purchased client-service inputs may be carrier-to-provider wholesale links even though the final output is client-exclusive. Record each circuit/interface, directional assured capacity and reserved hours. Its h quantity is not comparable without those qualifiers; avoid a nested supplier/owned-route overlap.

- Selected flow: Carrier circuit reservation service
- Flow property / unit: Time / h
- Amount rule: Final attributable exchange amount for the declared annual configuration package; per declared reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_supplier`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_carrier_circuit)
  - Upper: max(H_carrier_circuit)
  - Unit: h
  - Basis: Per reference flow, independently screened by qa_matched_records for carrier_circuit
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Dedicated satellite circuit capacity (`satellite_capacity`)

For actual exclusive satellite links, record reserved capacity, beam/coverage, space/ground handoffs and service time. Supplier life-cycle evidence must identify orbital payload, launch, gateway and retirement coverage; do not assume these are included in a capacity invoice.

- Selected flow: Dedicated satellite circuit provision service
- Flow property / unit: Time / h
- Amount rule: Final attributable exchange amount for the declared annual configuration package; per declared reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_supplier`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_satellite_capacity)
  - Upper: max(H_satellite_capacity)
  - Unit: h
  - Basis: Per reference flow, independently screened by qa_matched_records for satellite_capacity
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

### Process: Customer demarcation and edge (`customer_edge`)

#### Inputs

##### Product flows

###### Customer-edge router manufacture share (`customer_router`)

Include when required to deliver the declared demarcation, irrespective of customer/provider ownership. Count physical routers once across co-resident VPNs and separate the customer application workload from connectivity functions.

- Selected flow: Customer-edge network router
- Flow property / unit: Number of items / Item(s)
- Amount rule: Final attributable exchange amount for the declared annual configuration package; per declared reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_customer_router)
  - Upper: max(H_customer_router)
  - Unit: Item(s)
  - Basis: Per reference flow, independently screened by qa_matched_records for customer_router
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Customer-edge switch manufacture share (`customer_switch`)

For the actual layer-2 edge-switch route, use model-specific lifetime and port/capacity allocation under calc_asset. A switch and router are separate exchanges when both physically exist; do not force a router into every private-network implementation.

- Selected flow: Customer-edge Ethernet switch
- Flow property / unit: Number of items / Item(s)
- Amount rule: Final attributable exchange amount for the declared annual configuration package; per declared reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_customer_switch)
  - Upper: max(H_customer_switch)
  - Unit: Item(s)
  - Basis: Per reference flow, independently screened by qa_matched_records for customer_switch
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Client-edge electricity (`edge_electricity`)

Meter connectivity-specific customer equipment, including actual tunnelling/encryption and access termination; include standby for the full reserved interval. A declared provider-only module reports the omitted customer-edge module explicitly and cannot claim complete site-to-site provision.

- Selected flow: Electricity, alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66`; unit group Units of energy `93a60a57-a3c8-11da-a746-0800200c9a66` / MJ
- Amount rule: Final attributable exchange amount for the declared annual configuration package; per declared reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_energy`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_edge_electricity)
  - Upper: max(H_edge_electricity)
  - Unit: MJ
  - Basis: Per reference flow, independently screened by qa_matched_records for edge_electricity
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

### Process: Provisioning and network management (`network_management`)

#### Inputs

##### Product flows

###### Network-management electricity (`management_electricity`)

Allocate provisioning, monitoring, authentication, routing control, fault management, software development, operations offices and customer support. Include data-centre cooling only here or in a separate utility meter, never both site totals and included submeters.

- Selected flow: Electricity, alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66`; unit group Units of energy `93a60a57-a3c8-11da-a746-0800200c9a66` / MJ
- Amount rule: Final attributable exchange amount for the declared annual configuration package; per declared reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_energy`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_management_electricity)
  - Upper: max(H_management_electricity)
  - Unit: MJ
  - Basis: Per reference flow, independently screened by qa_matched_records for management_electricity
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Management-server manufacture share (`management_server`)

Annualize the physical server stock using measured workload/capacity shares and useful lives. Virtual orchestration instances share the underlying hardware; instance count alone is not a physical asset count.

- Selected flow: Network-management server
- Flow property / unit: Number of items / Item(s)
- Amount rule: Final attributable exchange amount for the declared annual configuration package; per declared reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_management_server)
  - Upper: max(H_management_server)
  - Unit: Item(s)
  - Basis: Per reference flow, independently screened by qa_matched_records for management_server
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Diesel-van maintenance travel (`maintenance_travel`)

Only actual personnel movement for installation, maintenance and repair that is outside supplier equipment/support packages. Retain vehicle type, occupancy, distance and visit purpose; other modes require separate atomic cards.

- Selected flow: Passenger transport by diesel service van
- Flow property / unit: Transport service / passenger-km
- Amount rule: Final attributable exchange amount for the declared annual configuration package; per declared reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_transport`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_maintenance_travel)
  - Upper: max(H_maintenance_travel)
  - Unit: passenger-km
  - Basis: Per reference flow, independently screened by qa_matched_records for maintenance_travel
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

### Process: Cooling and backup utilities (`site_utilities`)

#### Inputs

##### Product flows

###### Backup-generator diesel (`backup_diesel`)

Only actual diesel-generator use including testing and outage operations; measure stock balance, with observed density/temperature if starting from litres. Generated electricity stays inside the site system and is not booked again as purchased electricity.

- Selected flow: Diesel fuel
- Flow property / unit: Mass / kg
- Amount rule: Final attributable exchange amount for the declared annual configuration package; per declared reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_utilities`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_backup_diesel)
  - Upper: max(H_backup_diesel)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for backup_diesel
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### External R134a product receipt (`r134a_charge`)

Only R134a actually used in the represented network: P_in is external R134a product received across the declared equipment-plus-storage boundary. Record virgin purchases, regenerated supply and externally returned material separately with their matching upstream routes; a returned/reused kilogram is not automatically new virgin production. Internal recovery and recharge within that boundary is a cancelling transfer, never a new product input. R134a carried in acquired charged equipment is I_asset, not a second standalone purchase. Other refrigerants require distinct cards and balances.

- Selected flow: 1,1,1,2-Tetrafluoroethane refrigerant
- Flow property / unit: Mass / kg
- Amount rule: Final attributable exchange amount for the declared annual configuration package; per declared reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_utilities`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_r134a_charge)
  - Upper: max(H_r134a_charge)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for r134a_charge
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Cooling make-up water (`cooling_water`)

Only actual water-cooled/evaporative systems; retain the withdrawal source, make-up meter and discharge destination. Under calc_utilities reconcile water input, blowdown, evaporation and storage rather than treating make-up as entirely consumed.

- Selected flow: Tap water
- Flow property / unit: Volume / m3
- Amount rule: Final attributable exchange amount for the declared annual configuration package; per declared reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_utilities`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_cooling_water)
  - Upper: max(H_cooling_water)
  - Unit: m3
  - Basis: Per reference flow, independently screened by qa_matched_records for cooling_water
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Backup battery manufacture share (`backup_battery`)

For an actual lead-acid backup route, annualize the documented battery model/capacity stock under calc_asset; replacement frequency comes from asset/service evidence. Lithium-ion replacements are different atomic inputs.

- Selected flow: Lead-acid stationary battery
- Flow property / unit: Number of items / Item(s)
- Amount rule: Final attributable exchange amount for the declared annual configuration package; per declared reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_backup_battery)
  - Upper: max(H_backup_battery)
  - Unit: Item(s)
  - Basis: Per reference flow, independently screened by qa_matched_records for backup_battery
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

#### Outputs

##### Product flows

###### Usable R134a returned outside the boundary (`r134a_product_return`)

Only actual usable product sent back to a supplier or another external system: record P_out separately from recovered waste and atmospheric loss. This closes the mass balance and does not automatically earn an avoided-virgin-production credit.

- Selected flow: Reusable 1,1,1,2-Tetrafluoroethane refrigerant
- Flow property / unit: Mass / kg
- Amount rule: Final attributable exchange amount for the declared annual configuration package; per declared reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_utilities`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_r134a_product_return)
  - Upper: max(H_r134a_product_return)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for r134a_product_return
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

##### Waste flows

###### Battery end-of-life share (`spent_battery`)

If manufacture-only battery data is used, allocate retirement mass and treatment from the same asset stock/lifetime basis using measured per-battery mass and actual treatment evidence. Omit duplicate foreground treatment when supplier data already covers the complete life cycle.

- Selected flow: Spent lead-acid battery
- Flow property / unit: Mass / kg
- Amount rule: Final attributable exchange amount for the declared annual configuration package; per declared reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_spent_battery)
  - Upper: max(H_spent_battery)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for spent_battery
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Cooling blowdown sent to treatment (`cooling_blowdown`)

Only blowdown actually sent for wastewater treatment; meter it and retain treatment destination/composition. Direct discharge requires matched water-receiving compartment and pollutant elementary cards instead of an unspecified treatment credit.

- Selected flow: Cooling-water blowdown
- Flow property / unit: Volume / m3
- Amount rule: Final attributable exchange amount for the declared annual configuration package; per declared reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_utilities`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_cooling_blowdown)
  - Upper: max(H_cooling_blowdown)
  - Unit: m3
  - Basis: Per reference flow, independently screened by qa_matched_records for cooling_blowdown
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Recovered R134a sent for external recovery or treatment (`recovered_r134a_out`)

Record W_out only when recovered refrigerant leaves the equipment-plus-on-site-storage boundary for external regeneration or treatment; retain weight, destination and treatment stage. Internal recovery/recharge is not W_out, and W_out is not a direct air emission. Avoid duplicate recovery treatment in an upstream complete service/asset package.

- Selected flow: Recovered 1,1,1,2-Tetrafluoroethane refrigerant waste
- Flow property / unit: Mass / kg
- Amount rule: Final attributable exchange amount for the declared annual configuration package; per declared reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_utilities`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_recovered_r134a_out)
  - Upper: max(H_recovered_r134a_out)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for recovered_r134a_out
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

##### Elementary flows

###### Fossil CO2 from diesel combustion (`diesel_co2_air`)

Use calibrated CO2 mass-flow rate by generator load state and corresponding operating hours, including tests/startups, under calc_utilities; retain fossil-fuel provenance. Missing measurement coverage is not a zero emission factor. Other actual combustion species need separate specific cards.

- Selected flow: Carbon dioxide, fossil, to air
- Flow property / unit: Mass / kg
- Amount rule: Final attributable exchange amount for the declared annual configuration package; per declared reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_utilities`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_diesel_co2_air)
  - Upper: max(H_diesel_co2_air)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for diesel_co2_air
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### R134a leakage to air (`r134a_air`)

For actual R134a systems, calc_utilities closes the complete represented-equipment plus on-site fresh/recovered-storage balance. Internal transfers cancel; external product receipts/returns, recovered-waste exports and charge carried in incoming/outgoing equipment are separate terms. Purchases alone do not equal emissions. Attribution and normalization occur exactly once.

- Selected flow: 1,1,1,2-Tetrafluoroethane, to air
- Flow property / unit: Mass / kg
- Amount rule: Final attributable exchange amount for the declared annual configuration package; per declared reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_utilities`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_r134a_air)
  - Upper: max(H_r134a_air)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for r134a_air
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Cooling-water evaporation (`water_evaporation`)

Only actual evaporation; reconcile measured make-up, blowdown, storage changes and other transfers, then convert evaporated volume with documented water density at the stated temperature. Do not assume all make-up evaporates.

- Selected flow: Water, to air
- Flow property / unit: Mass / kg
- Amount rule: Final attributable exchange amount for the declared annual configuration package; per declared reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_utilities`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_water_evaporation)
  - Upper: max(H_water_evaporation)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for water_evaporation
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

### Process: Private-network service delivery (`service_delivery`)

#### Outputs

##### Product flows

###### Delivered annual private-network package (`private_network_package`)

The reference output is one accepted annual package with the specified endpoint set, connectivity matrix, capacity, geography, reservation duration and declared achieved quality; it is not one unspecified link or a generic subscription.

- Selected flow: Annual private-network provision package
- Flow property / unit: Number of items / Item(s)
- Amount rule: 1 Item(s)
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_service`
- Sources: `itu-l1410-2024`
- Range: Reference output normalization check
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: 1
  - Upper: 1
  - Unit: Item(s)
  - Basis: Qualified reference output per reference flow
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

## 7. Allocation and Co-product Handling

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| al_direct | Shared resources | Avoid allocation through direct meters or subdivision where possible. Dedicated client resources are attributed directly, including their unused reserved time and protection equipment. Otherwise use a demonstrated physical relationship by resource pool; organization/economic fallback needs justification and sensitivity, not an arbitrary equal split. | `itu-l1410-2024` |
| al_capacity | Reserved and idle capability | For each shared physical bottleneck, distinguish measured baseline availability from load-dependent use. Allocate baseline and necessary unoccupied/spare/guard capacity using documented reserved-resource/time drivers that actually explain the exclusive service commitment. Include all customers/services sharing that pool and its protection paths. A zero-traffic reserved contract still receives its baseline share; traffic-only allocation cannot erase it. | `itu-l1410-2024` |
| al_traffic | Load-dependent resources | Use comparable measured traffic/processing demand for demonstrated load-dependent increments. Baseline and variable pools are disjoint and reconcile to the same metered totals; ports, fibre pairs, bandwidth and bytes never share a mixed-unit denominator. Describe power-saving states, congestion and oversubscription; promised peak bandwidth is not proven reserved capacity. | `itu-l1410-2024` |
| al_support | Management and edge activity | Use actual service-specific provisioning, support workload, active subscriptions or appropriately reserved resources for shared management/cooling. Consolidated CPE and server hardware are apportioned once across functions. Client applications are separate; no avoided-travel or productivity benefit is credited to this service inventory. | `itu-l1410-2024` |
| al_lifecycle | Asset lifetime and recycling | Use the same documented useful life and service shares for one asset’s included lifecycle stages. Preserve the selected recycling convention; for ITU alignment assess clause7.3.3.6, including its100/0 fallback where input LCI cannot separate primary acquisition/recycling. Never add another recovery credit or retirement burden to a full-lifecycle supplier package. | `itu-l1410-2024` |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_service | service_delivery | Annual configuration and acceptance | Contract, commissioning and performance logs | client/domain; contract/configuration ID; endpoints/interfaces; connectivity matrix; directional committed/peak capacity; physical/virtual isolation; protection; geography; start/end UTC; accepted provision intervals; outages/maintenance; actual QoS; configuration changes | Reconcile client acceptance to provisioning and independent performance counters; split differing configurations, deduplicate topology/path records and retain actual achieved service quality | h; Item(s); agreed QoS units | Time-slice/event records; monthly reconciliation | Same declared consecutive year; sampling and extrapolation stated | All represented sites, paths, suppliers and customer classes sharing the pools | per declared reference flow | Retain annual raw totals, numerator/denominator population, calibration, supplier stage proof and allocation/lifetime workings before normalization |
| cp_capacity | network_operation; network_management | Shared resource commitments | Resource reservation and workload records | pool/physical device; topology paths; all customer/service commitments; directional assured resources; usable/spare/protection capacity; time slices; traffic bytes and processing load; congestion/overbooking; driver units | Map logical networks to actual bottlenecks and nonoverlapping physical pools; validate reserved resources and all denominator populations rather than infer capacity from fees or VPN counts | resource-specific units; h; bytes | Time-slice/event records; monthly reconciliation | Same declared consecutive year; sampling and extrapolation stated | All represented sites, paths, suppliers and customer classes sharing the pools | per declared reference flow | Retain annual raw totals, numerator/denominator population, calibration, supplier stage proof and allocation/lifetime workings before normalization |
| cp_energy | network_operation; customer_edge; network_management | Electricity and idle/load model | Meters and equipment load tests | meter hierarchy; kWh; device/site; time interval; baseline and load-dependent readings; standby/protection; losses; cooling inclusion; actual customer traffic/commitment drivers | Use annual top-down meters reconciled with nonoverlapping submeters and representative load tests; preserve zero-traffic standby and correlate power-saving states with time/traffic | kWh; h | Time-slice/event records; monthly reconciliation | Same declared consecutive year; sampling and extrapolation stated | All represented sites, paths, suppliers and customer classes sharing the pools | per declared reference flow | Retain annual raw totals, numerator/denominator population, calibration, supplier stage proof and allocation/lifetime workings before normalization |
| cp_assets | network_assets; customer_edge; network_management; site_utilities | Installed assets and lifecycle evidence | Asset registry, supplier LCI and retirement records | model; count/length/mass; installation/retirement; calendar useful lifetime; represented in-service calendar duration including idle/outages/protection; construction and capacity; manufacturing/transport/install/retirement coverage; measured/certified kg per complete cable metre and kg per device/module; treatment; recycling convention; allocation driver | Reconcile physical stock, replacements and supplier stage scopes. Measure installed/retired quantities or retain certified values; do not invent machine mass or lifespan. Missing shared-life/retirement evidence remains unresolved | Item(s); m; kg; year | Time-slice/event records; monthly reconciliation | Same declared consecutive year; sampling and extrapolation stated | All represented sites, paths, suppliers and customer classes sharing the pools | per declared reference flow | Retain annual raw totals, numerator/denominator population, calibration, supplier stage proof and allocation/lifetime workings before normalization |
| cp_supplier | network_operation | Purchased carrier/satellite module | Supplier contract, activity and lifecycle records | supplier; interface/segment; client/provider role; reserved capacity; circuit-hours; topology/geography; endpoint equipment; upstream submodules; manufacture/launch/operation/maintenance/end-of-life coverage; overlaps | Reconcile reserved supplier circuit-hours to the delivered network and obtain a segment-stage matrix; reject a price-only or unspecified telecom dataset as a complete physical module | h; capacity units | Time-slice/event records; monthly reconciliation | Same declared consecutive year; sampling and extrapolation stated | All represented sites, paths, suppliers and customer classes sharing the pools | per declared reference flow | Retain annual raw totals, numerator/denominator population, calibration, supplier stage proof and allocation/lifetime workings before normalization |
| cp_transport | network_assets; network_management | Delivery and maintenance movement | Shipment and service-visit logs | trip/asset; vehicle/fuel; cargo kg; route km; occupancy; load/empty return; purpose; supplier stage overlap; asset lifetime attribution | Use bills of lading and dispatch/visit records with measured mass/distance; attribute once to initial/replacement asset lifecycle or actual annual support as appropriate | kg; km; tkm; passenger-km | Time-slice/event records; monthly reconciliation | Same declared consecutive year; sampling and extrapolation stated | All represented sites, paths, suppliers and customer classes sharing the pools | per declared reference flow | Retain annual raw totals, numerator/denominator population, calibration, supplier stage proof and allocation/lifetime workings before normalization |
| cp_utilities | site_utilities | Fuel, cooling, water and emissions | Meters, stocks, service and stack measurements | diesel stock/purchases/use; observed volume density/temperature; generator load/hours; calibrated CO2 kg/h; fossil provenance; R134a opening/closing installed, fresh-storage and recovered-storage masses B0/B1; external product receipts P_in by virgin/regenerated/returned route; usable product exports P_out; recovered waste exports W_out; incoming/outgoing equipment charge I_asset/O_asset; internal recovery/recharge transfer log; water make-up/blowdown; direct discharge; storage changes; evaporated water/density; treatment destinations | Reconcile actual technology-specific balances; calibrated measurement coverage includes standby tests and failures; retain signed refrigerant recovery and water-treatment records | kg; kg/h; h; m3 | Time-slice/event records; monthly reconciliation | Same declared consecutive year; sampling and extrapolation stated | All represented sites, paths, suppliers and customer classes sharing the pools | per declared reference flow | Retain annual raw totals, numerator/denominator population, calibration, supplier stage proof and allocation/lifetime workings before normalization |

### Calculation Rules

Configuration class c fixes the endpoint set, connectivity matrix, directional capacity/passive-link specification, geography, protection, duration and required/achieved quality profile. Split configuration changes and nonconforming service profiles; never average unlike contracts into one package. Accepted provision hours represent actually delivered/held exclusive connectivity, not payment alone. They follow the accepted scheduled reservation interval, not just traffic-active or uptime hours; retain outages as achieved-performance information within that delivered service profile. Unaccepted/wholly failed provisioning cannot create output. Keep its measured burdens in a justified common delivery pool or report a separate failed-provisioning inventory; never delete them to improve the delivered package result. The aggregation fields above state the final exchange basis while the original annual records are retained.

All quantities and fractions must be finite; investigate negative physical balances. H_ref, Q_c, asset lifetime L, every summed allocation driver and any density/occupancy conversion denominator must be positive and finite when used. Zero traffic is allowed for reserved service, but a missing/zero allocation denominator or no accepted provision requires separate reporting/review rather than an invented default or division by zero.

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| calc_service | private_network_package | H_ref = actual elapsed hours of the stated annual interval. Q_c = sum of accepted provisioned hours for identical configuration c / H_ref. Deduplicate network intervals across sites, paths, VPN instances and protection; retain achieved availability and nonconforming profiles separately. Reference output =1 Item(s), not Q_c units. | cp_service; accepted intervals; H_ref | Q_c | `itu-l1410-2024` |
| calc_attribution | All non-reference exchange rows | First form raw annual quantity X_p. Direct client-only pools use share1; shared pools use documented w_p,c. X_c = sum(X_p*w_p,c); A_x = X_c/Q_c for each atomic row x. Attribute and divide exactly once. calc_asset, calc_freight and calc_utilities are expansions yielding that same final A_x, not extra rounds. The fixed private_network_package output is excluded. | X_p; w_p,c; Q_c; cp_capacity | A_x per declared reference flow | `itu-l1410-2024` |
| calc_energy | network_electricity; edge_electricity; management_electricity | Annual MJ =3.6*metered kWh. For disjoint pool/time slices, baseline share w_c =r_c/sum(r_all) from comparable reserved-resource drivers; load-dependent share v_c =d_c/sum(d_all) from measured comparable demand. Attributed energy = direct energy + sum(baseline*w_c + variable*v_c), then divide by Q_c once. Meter total equals baseline+variable across all customers/services. If total demand is zero, do not divide by it: retain actual availability load as baseline or flag an unresolved model; do not drop measured energy. | cp_energy; cp_capacity; r_c; d_c; Q_c | MJ per declared reference flow | `itu-l1410-2024` |
| calc_asset | optical_fibre_cable; copper_cable; optical_transceiver; copper_cable_retirement; optical_transceiver_retirement; fibre_cable_retirement; provider_router; microwave_terminal; satellite_terminal; concrete_duct; router_retirement; customer_router; customer_switch; management_server; backup_battery; spent_battery | For each homogeneous group g, raw annual-equivalent asset quantity =stock_g*T_g/L_g, with stock in the row unit and T_g represented in-service calendar years in this annual inventory, including idle, outages and protection/spare standby; never reduce manufacture by powered-on or traffic-active hours. L_g is documented calendar useful years. For count-based retirement mass use N_g*T_g/L_g*m_EOL,g with measured/certified per-asset mass; for cable use stock_length,g*T_g/L_g*kg_per_m,g supported for the exact complete cable construction. N_g is the physical asset count, m_EOL,g its measured/certified retirement kg per item, and kg_per_m,g the corresponding complete cable kg per metre. Keep the same calendar-life/stage basis. Apply its service share and divide by Q_c once. Full-life-cycle supplier asset data replaces separately covered manufacture/transport/retirement stages. | cp_assets; stock_g; stock_length,g; N_g; T_g; L_g; m_EOL,g; kg_per_m,g; Q_c | Row-unit quantity per declared reference flow | `itu-l1410-2024` |
| calc_freight | equipment_freight; maintenance_travel | Freight tkm =sum(shipped kg/1000 * actual km * attributed trip share); personnel passenger-km =sum(represented passengers*actual km), with service-vehicle occupancy/empty-return treatment explicit. Initial/replacement delivery is annualized with its asset lifetime; actual annual repair travel is not amortized again. Apply the physical client share and Q_c normalization once; do not also add the transport service’s included fuel/emissions. | cp_transport; cp_assets; Q_c | tkm or passenger-km per declared reference flow | `itu-l1410-2024` |
| calc_utilities | backup_diesel; r134a_charge; r134a_product_return; recovered_r134a_out; cooling_water; cooling_blowdown; diesel_co2_air; r134a_air; water_evaporation | Diesel use follows mass stock balance; CO2 annual kg=sum(calibrated state-specific kg/h*matched h), including tests/startups and documented fossil provenance. For R134a the boundary includes all represented network-equipment charge plus its on-site fresh/recovered refrigerant storage. B0/B1 are the opening/closing sum of those stocks; P_in is external product receipts, P_out is usable product exported/returned, W_out is recovered waste sent outside for recovery/treatment, and I_asset/O_asset are charge entering/leaving inside equipment. Annual air loss E = B0+P_in+I_asset-B1-P_out-W_out-O_asset. Each exported kilogram belongs to exactly one outflow class. Refrigerant drained before equipment leaves is an internal transfer until it is exported and is not also counted in O_asset. Internal recovery/recharge is recorded but cancels, with no new-production input. Charge already covered by an acquired equipment package is tracked as I_asset without duplicate standalone refrigerant production. Preserve external receipt source classes and returned-material upstream coverage. Investigate negative residuals and incomplete boundaries rather than silently clipping or equating purchases with leaks. Water balance V_makeup=V_blowdown+V_evap+delta_storage+V_other; evaporated kg=V_evap*documented density. Keep water destinations and refrigerant purchases/emissions separate. Attribute each raw annual quantity to the client and divide by Q_c once; missing measurement intervals are not zero. | cp_utilities; cp_capacity; B0; B1; P_in; P_out; W_out; I_asset; O_asset; density; Q_c | kg or m3 per declared reference flow, per atomic row | `itu-l1410-2024` |
| qa_matched_records | Inventory rows with QA intervals | Divide verified qualifying output by that same positive output to check that the normalized reference equals 1. For each other screened row r, form H_r from at least two verified observations independent of the value under test. Match service profile, process, technology, location, time window, load, material state and allocation boundary. Convert each observation once to the row unit per reference flow using its own positive denominator. Keep record IDs, denominators and versions. Investigate values outside the observed minimum and maximum without clipping or replacing measurements. Insufficient or incompatible observations leave the interval undetermined. Never impute a zero or a default quantity from this screen. | Independent comparable records and qualified output | Row-specific bounds or undetermined status |  |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_configuration | Reference equivalence | Keep each endpoint/topology/capacity/geography/protection/QoS class distinct. No per-contract, per-site or per-Mbit/s result is comparable without matching the complete service function and boundary. | cp_service; cp_capacity |
| dq_year | Annual inputs and output | Match year/geography and customer population across meters, reservations, acceptance, suppliers and asset groups. Disclose extrapolation, zero traffic, peak/average workload and sample representativeness. | cp_service; cp_energy; cp_supplier |
| dq_physical | Inventory and identity | Verify each atomic flow and supplier stage coverage before production use. Retain raw quantities, usable/guard capacity, lifetimes, balances and uncertainty. No generic default capacity, energy intensity, lifespan, quality threshold or emission factor is provided without matching evidence. | cp_assets; cp_utilities; cp_supplier |
| dq_missing | Completeness | Distinguish measured, calculated, estimated, absent and missing. Supplier payload/launch, client-edge equipment, standby energy, retirement or emissions missing from a claimed complete service require repair or an explicit partial dataset boundary. | cp_assets; cp_energy; cp_supplier; cp_utilities |

## 9. Validation Rules

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| vr_service | Reference service | Require all configuration qualifiers, actual exclusive specified-point delivery and accepted provision intervals. H_ref and Q_c must be positive finite; reference output is exactly1 Item(s). Failed provisioning/payment alone and duplicate site/path/instance counts cannot create output. | `unsd-cpc3-2025`; `itu-l1410-2024` |
| vr_resources | Shared resource balances | All allocation fractions are finite in[0,1] and sum to one over all sharing services/customers in each nonoverlapping pool/time slice. Positive metered baseline/idle/protection loads remain allocated even with zero customer traffic; capacity/traffic denominators are dimensionally consistent and documented. | `itu-l1410-2024` |
| vr_finite | Calculations | Every denominator, lifetime and conversion support is positive finite when used; inputs/totals are finite and physical negatives are investigated. Zero/missing driver totals or unproven lifetimes require review/failure, not a replacement constant. Apply attribution/normalization once and exclude the fixed output from input formulas. | `itu-l1410-2024` |
| vr_stages | Lifecycle and supplier completeness | Check asset/segment/stage mapping, necessary client edge, satellite payload/launch, manufacture/transport/retirement and utility balances for omissions and overlap. A purchased complete module cannot be added to its covered owned inventory; unresolved physical reference/supplier identities remain explicit. | `itu-l1410-2024` |
| vr_claims | Use and comparison | Do not label a provider-only handoff module a complete private network, average unlike configurations, infer marginal impacts from allocated averages or infer scientific approval/ITU conformity from structural validation. Review unverified product identities and evidence before production use. | `itu-l1410-2024` |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Annual client-exclusive connectivity resource inventory, normalized to one fully declared configuration package; partial modules explicitly marked |
| downstream_use | secondary_dataset; background_dataset |
| allowed_use | Matching client-network connectivity service in a larger ICT product system; comparison only after complete configuration/boundary/performance equivalence assessment |
| excluded_use | An unspecified global private-network average; per-site/contract or bandwidth-only comparison of unlike services; generic Internet traffic; bare management consulting; marginal/avoided impacts |
| required_metadata | All reference qualifiers; client/provider demarcation; configuration class; H_ref and Q_c; annual activity/traffic; reserved/guard resources; actual QoS; supplier stage matrix; asset lifetimes; allocation; upstream dataset pins |
| required_quality_disclosure | Raw data coverage, extrapolation, zero-traffic baseline, capacity model, lifetime/recycling sensitivity, UUID/evidence gaps and complete-versus-partial lifecycle status |
| update_trigger | Endpoint/topology/capacity/QoS/protection changes; new geography or supplier path; significant load/idle-power or asset-life change; major software/network migration |

## 11. Data Sources

| Source id | Type | Reference | Used for |
| --- | --- | --- | --- |
| unsd-cpc3-2025 | official_guidance | UNSD CPC Version3.0 Explanatory Notes,30June2025, PDF p.438 subclass84140 and adjacent84150; p.43684110. https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf | Exclusive-client/specified-point link scope and wholesale versus pay-per-use boundary; no lifecycle coefficients |
| itu-l1410-2024 | standard | ITU-T L.1410(11/2024), Methodology for environmental life cycle assessments of information and communication technology goods, networks and services; clauses7.2.2.4,7.2.3.4–5,7.3.2.3,7.3.3.1,7.3.3.6,7.3.3.8–9. https://www.itu.int/rec/T-REC-L.1410-202411-I/en | Annual service and asset lifecycle accounting, fixed-access idle load, physical allocation hierarchy and service/provider edge scope. The reservation model is this PCR’s disclosed physical-accounting implementation, not a universal coefficient or full-conformity claim. |
| ietf-rfc4026-2005 | official_guidance | IETF/RFC Editor, RFC4026, Provider Provisioned Virtual Private Network(VPN) Terminology,March2005, Informational, sections4–5. https://www.rfc-editor.org/rfc/rfc4026.txt | Logical isolation on shared provider resources, L2/L3 point/multipoint VPN architecture and CE/PE demarcation; terminology only, not current protocol endorsement or a CPC decision |
