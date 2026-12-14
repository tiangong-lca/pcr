---
pcr_id: pcr.business-and-production-services.telecommunications-broadcasting-and-information-supply-services.internet-backbone-services
language: en-US
status: candidate
content_maturity: authored_methodology
translation_status: canonical
sync_with: pcr.zh-CN.md
---

# Internet backbone services

## 1. Scope and Applicability

This PCR covers carriage/exchange of Internet traffic by one ISP for another ISP: IP transit and paid or settlement-free peering, including public IXP, private interconnect and remote-peering arrangements when their actual ISP-carriage boundary is established. Payment, ASN count or a BGP session alone neither defines the service nor determines physical burden. Free peering still uses power, equipment, interconnection and support. `unsd-cpc3-2025` defines the ISP-to-ISP boundary; `isoc-peering-overview` illustrates settlement-free exchange without excluding paid peering or non-IXP routes.

Retail Internet access, mobile data access, customer-exclusive private networks, hosting/application delivery and generic non-Internet carrier transmission are distinct final outputs. A leased optical circuit may be an input to this service without becoming the Internet backbone output itself. Physical ownership is not required: identify each owned and purchased segment and its lifecycle stages.

The primary reference is one explicitly qualified annual ISP service. Directional traffic and capacity/SLA/reach remain part of its functional description; unlike contracts or route mixes cannot be averaged merely because both are one service-year. A per-GB result is an optional same-period derived intensity, available only with positive trustworthy scoped traffic. It is not an additional primary reference flow or a marginal/avoided-impact claim.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.telecommunications-broadcasting-and-information-supply-services.internet-backbone-services |
| classification_refs | CPC 3.0: 84210 |
| covered_products | ISP-to-ISP Internet transit and peering carriage, paid or settlement-free, with declared terrestrial/submarine/upstream and interconnection boundaries |
| excluded_products | Retail/customer Internet access; mobile access; client-exclusive private-network final output; generic carrier circuits alone; hosting or applications |
| representative_product | One qualified annual provider-side ISP-to-ISP backbone-service provision |
| production_route | Public/private/remote interconnection, actual core routing, terrestrial and conditional submarine paths, purchased upstream transit/capacity, lifecycle assets and operator support |
| market_state | Actually provisioned and accepted inter-ISP service with documented reach/capacity, performance and observed traffic; not a fee or nominal port speed |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Provide Internet-traffic carriage/exchange for another ISP across the declared provider service and canonical handoff accounting plane |
| How much | 1 Item(s): one specified annual ISP service class; disclose actual D_AB and D_BA octets, all handoffs and capacity/reach vector |
| How well | Declare ISP roles and prefix/reach policy, handoff locations, geography/route mix, directional committed and peak capacity, sharing/protection, and contractual SLA or explicit best-effort status plus achieved availability, latency, loss/jitter and throughput |
| How long or cycle | One specified consecutive year; H_ref is actual UTC elapsed hours. Preserve accepted provision/reservation time separately from uptime and traffic-active time |
| reference_flow_link | annual_backbone_service |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Annual ISP-to-ISP Internet-backbone provision service |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | Item(s) |
| Required qualifiers | ISP relationship/roles; peering/transit and settlement type; canonical handoff/direction map; accounting layer and framing/control scope; annual H_ref and accepted provision Q_c; D_AB/D_BA and traffic coverage; committed/peak capacity and protection; reach/prefix scope; actual route/geography mix; required/achieved SLA or best-effort status; provider-side versus complete-path boundary; supplier stage matrix; asset calendar lives; idle/variable allocation |

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| reference_service | annual_backbone_service | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` | Item(s) | One count is one explicitly qualified annual service, not one ASN, router, port or BGP session. Split materially different reach/capacity/SLA/route profiles instead of averaging unqualified counts. |
| annual_time | Annual provision | Time | h | Use actual annual elapsed H_ref, not assumed8760 h. Q_c=sum accepted whole-service provision hours of matched class c/H_ref. Handoff ports/paths do not multiply the same service interval. Zero customer traffic can coexist with a delivered available service. |
| traffic_measure | Directional reference traffic | Data volume | octet | Fix A/B directions and one canonical observation plane per eligible transfer. D=D_AB+D_BA for disjoint opposite-direction octets; never max(in,out), port rate or a95th-percentile bill. IF-MIB octets include framing and are not application payload. Specify actual counter/layer and scope before any comparison or conversion. |
| electricity_unit | Electricity cards | Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` | MJ | kWh*3.6=MJ at recorded use point; flow/property/unit identity does not establish voltage, geography, supply mix or upstream losses. Select a separate matching supply LCI. |
| gb_conversion | Optional traffic intensity | Data volume | GB | 1GB=10^9 octets at the declared accounting layer, not GiB, bits, bit-rate or guaranteed application delivery. Require D>0 finite with matched numerator period/scope; D=0 or unknown leaves GB intensity unavailable without erasing annual resources. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | An accepted ISP-to-ISP relationship and annual service configuration with physical segment, handoff and resource-pool map |
| starting_condition_role | Annual provider-side carriage capability and actual operations; existing assets still contribute allocated lifecycle burden |
| product_classification_scope | Internet traffic carried by one ISP for another; distinguish retail access/private networks and non-Internet carrier inputs |
| recursive_input_rule | Stop recursive upstream transit at a documented supplier module with known handoffs, reach/capacity/time or traffic basis and lifecycle stages, retaining its upstream LCI. Unknown supplier scope is a completeness gap, not zero burden |
| upstream_dataset_requirement | Matched power/fuel, terrestrial/submarine equipment and civil plant, deployment vessels/transport, maintenance and retirement; purchased IP/capacity/IXP modules disclose covered physical stages |
| disclosure | Provider segment versus complete route, canonical byte boundary, actual route mix, idle/protection, supplier overlap, asset/civil/end-of-life scope and measurement gaps |

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| sb_isp_role | Applicability | Verify actual ISP-to-ISP carriage and operational forwarding; settlement-free/paid and public/private/remote arrangements remain eligible on the same physical function. A session-up state, ASN or invoice is insufficient alone. | `unsd-cpc3-2025`; `isoc-peering-overview` |
| sb_lifecycle | Owned and shared resources | Include manufacture/civil works, deployment/transport, annual operation and standby/protection, software/control/support, repair, replacement and retirement. Separate non-use asset stages from metered use: disaggregate or substitute use-stage power/fuel already in a complete supplier asset package, never add both. | `itu-l1410-2024` |
| sb_route_supplier | Physical route and supplier modules | Map every terrestrial/submarine segment and stage once. Complete purchased capacity/transit/IXP modules replace their covered owned assets, power and retirement. Instantiate unlike supplier/interface/capacity/geography/protection/stage classes separately; unqualified circuit-hours are not additive. | `itu-l1410-2024` |
| sb_submarine | Submarine routes | When present, include actual wet plant, repeaters, landing terminals/power feed, laying/mobilization and repair vessels plus declared end-of-life. No per-km repeater, lifetime or vessel factor is presumed. Removal/recovery and in-situ retention are different scenarios requiring evidence; unknown marine-stage effects are not automatically zero. | `itu-l1410-2024` |
| sb_byte_boundary | Provider/path assembly | A provider-side module is not the entire Internet route or retail endpoint service. For a complete route join disjoint provider segments, counting the common transferred traffic once for the final intensity denominator. Each device may perform real work, but observations at both ends, core hops, mirrors, LAG parents/members or stacked layers do not create extra reference bytes. | `ietf-rfc2863-2000`; `itu-l1410-2024` |
| sb_extensions | Physical completeness | Add separately supported atomic cards for actual optical terminals, other cable/duct/civil materials, freight, other fuels/refrigerants, treatment, wastes and each combustion or other elementary species not covered. Do not invent NOx/CO/particulate or marine-release factors; unrepresented actual streams keep the full inventory incomplete. General-building exclusions need explicit scope/sensitivity. | `itu-l1410-2024` |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| isp_handoff | ISP interconnection and handoff | required | Declared public/private/remote interconnection; IXP inputs only when actually used | Annual backbone service module | 1 Item(s) |
| terrestrial_backbone | Terrestrial backbone transport | required | Actual routing/transport path and purchased upstream modules; covered owned stages are substituted | Annual backbone service module | 1 Item(s) |
| submarine_backbone | Submarine backbone transport | conditional | Only actual owned/attributable/purchased submarine paths in the represented service mix | Annual backbone service module | 1 Item(s) |
| network_support | Backbone control and support | required | Actual routing/control, monitoring, software, repair and operator-support activities | Annual backbone service module | 1 Item(s) |
| site_utilities | Cooling and backup utilities | conditional | Actual utility/cooling/backup technologies within the chosen physical paths | Annual backbone service module | 1 Item(s) |
| backbone_delivery | Annual backbone-service delivery | required | One declared homogeneous ISP service class and annual interval | Annual backbone service module | 1 Item(s) |

### Process: ISP interconnection and handoff (`isp_handoff`)

#### Inputs

##### Product flows

###### Interconnection electricity (`handoff_electricity`)

Meter border interfaces and switching within the owned interconnection boundary, including idle ports/protection. Exclude power already inside a complete purchased IXP/cross-connect module; point-of-use AC identity requires a separately qualified supply LCI.

- Selected flow: Electricity, alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66`; unit group Units of energy `93a60a57-a3c8-11da-a746-0800200c9a66` / MJ
- Amount rule: Final attributable exchange amount per declared annual service; per declared reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_energy`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_handoff_electricity)
  - Upper: max(H_handoff_electricity)
  - Unit: MJ
  - Basis: Per reference flow, independently screened by qa_matched_records for handoff_electricity
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Border-router manufacture share (`border_router`)

Annualize the actual physical border-router stock and calendar useful life; a BGP session or virtual interface is not another whole router. Retain the service/resource share of ports and protection hardware.

- Selected flow: ISP border router
- Flow property / unit: Number of items / Item(s)
- Amount rule: Final attributable exchange amount per declared annual service; per declared reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`

###### Purchased IXP port service (`ixp_port`)

When an IXP supplies the forwarding port/fabric, retain port rate, sharing, active interval, geography and included power/assets. Zero peering settlement is not zero infrastructure burden; one purchased port does not itself establish all peer traffic volumes.

- Selected flow: Internet-exchange switch-port service
- Flow property / unit: Time / h
- Amount rule: Final attributable exchange amount per declared annual service; per declared reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_supplier`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_ixp_port)
  - Upper: max(H_ixp_port)
  - Unit: h
  - Basis: Per reference flow, independently screened by qa_matched_records for ixp_port
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Fibre cross-connect service (`cross_connect`)

Only actual local/remote interconnection cross-connects; declare both demarcation points, physical route and lifecycle stage coverage. A complete connectivity supplier module substitutes its included cross-connect, not an additional copy.

- Selected flow: Fibre-optic cross-connect service
- Flow property / unit: Time / h
- Amount rule: Final attributable exchange amount per declared annual service; per declared reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_supplier`
- Sources: `itu-l1410-2024`

### Process: Terrestrial backbone transport (`terrestrial_backbone`)

#### Inputs

##### Product flows

###### Terrestrial backbone electricity (`core_electricity`)

Meter actual core routing, terrestrial optical transport and associated power conversion; reconcile total and submeter hierarchy. Each physical device contributes its actual processing work even when the same packet crosses other devices; that work is not extra reference traffic.

- Selected flow: Electricity, alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66`; unit group Units of energy `93a60a57-a3c8-11da-a746-0800200c9a66` / MJ
- Amount rule: Final attributable exchange amount per declared annual service; per declared reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_energy`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_core_electricity)
  - Upper: max(H_core_electricity)
  - Unit: MJ
  - Basis: Per reference flow, independently screened by qa_matched_records for core_electricity
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Core-router manufacture share (`core_router`)

Use model/capacity-specific physical stock, actual shared-resource attribution and calendar life including idle, outages and protection. Do not substitute virtual routing-table count for physical equipment.

- Selected flow: Internet backbone core router
- Flow property / unit: Number of items / Item(s)
- Amount rule: Final attributable exchange amount per declared annual service; per declared reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`

###### Terrestrial optical line-terminal manufacture share (`land_line_terminal`)

Conditional on actual complete backbone optical line-terminal equipment at the represented terrestrial node; collect physical model/count, component scope and its own calendar life. It is distinct from a pluggable transceiver and power-feed equipment. If a complete router/line-system or purchased transmission module already includes it, substitute that coverage rather than add another chassis. Terminal operating power stays in the relevant site meter.

- Selected flow: Terrestrial optical line-terminal equipment
- Flow property / unit: Number of items / Item(s)
- Amount rule: Final attributable exchange amount per declared annual service; per declared reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_land_line_terminal)
  - Upper: max(H_land_line_terminal)
  - Unit: Item(s)
  - Basis: Per reference flow, independently screened by qa_matched_records for land_line_terminal
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Optical transceiver manufacture share (`optical_module`)

Include separately only if a host-router/optical-terminal package excludes the actual pluggable module. Retain optical interface, count and lifetime; module power already in a host meter is not added again.

- Selected flow: Optical transceiver module
- Flow property / unit: Number of items / Item(s)
- Amount rule: Final attributable exchange amount per declared annual service; per declared reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_optical_module)
  - Upper: max(H_optical_module)
  - Unit: Item(s)
  - Basis: Per reference flow, independently screened by qa_matched_records for optical_module
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Terrestrial optical cable manufacture share (`land_fibre`)

For owned or explicitly attributable terrestrial fibre, retain installed route length, cable construction, fibre count and calendar life. Supplier wavelength/circuit data replaces the covered cable stock and power.

- Selected flow: Terrestrial optical-fibre telecommunications cable
- Flow property / unit: Length / m
- Amount rule: Final attributable exchange amount per declared annual service; per declared reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_land_fibre)
  - Upper: max(H_land_fibre)
  - Unit: m
  - Basis: Per reference flow, independently screened by qa_matched_records for land_fibre
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Terrestrial concrete duct share (`land_duct`)

Only the actual concrete-duct route: use installed mass and documented life. Other civil materials, poles or towers require separate specific cards and actual construction/installation evidence.

- Selected flow: Precast concrete cable duct
- Flow property / unit: Mass / kg
- Amount rule: Final attributable exchange amount per declared annual service; per declared reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`

###### Purchased terrestrial carrier capacity (`carrier_capacity`)

Use for a purchased wavelength/circuit supporting IP carriage, with actual endpoints, directional capacity, protection, hours and covered asset/operation stages. Optical transport is an upstream input, not by itself an ISP-to-ISP Internet service.

- Selected flow: Terrestrial optical transmission-capacity service
- Flow property / unit: Time / h
- Amount rule: Final attributable exchange amount per declared annual service; per declared reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_supplier`
- Sources: `itu-l1410-2024`

###### Purchased upstream ISP transit (`upstream_transit`)

Bound the upstream ISP module by handoffs, reach, capacity, geography and actual provision hours. A supplier package/GB unit requires a verified function-matched conversion before linking to this hour-denominated input; do not multiply a generic transit fee into physical inventory.

- Selected flow: Upstream ISP Internet-transit provision service
- Flow property / unit: Time / h
- Amount rule: Final attributable exchange amount per declared annual service; per declared reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_supplier`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_upstream_transit)
  - Upper: max(H_upstream_transit)
  - Unit: h
  - Basis: Per reference flow, independently screened by qa_matched_records for upstream_transit
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

#### Outputs

##### Waste flows

###### Terrestrial optical-cable retirement share (`land_cable_waste`)

When cable upstream data excludes retirement, convert annual-equivalent installed length with measured/certified kg per metre for that complete cable construction. Retain actual treatment and recycling convention; no universal cable density is supplied.

- Selected flow: Waste terrestrial optical-fibre telecommunications cable
- Flow property / unit: Mass / kg
- Amount rule: Final attributable exchange amount per declared annual service; per declared reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_land_cable_waste)
  - Upper: max(H_land_cable_waste)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for land_cable_waste
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Router retirement share (`router_waste`)

Only manufacture-only router packages needing a separate end-of-life stage: use the same calendar stock/life basis and measured per-router retirement mass, with model-specific treatment evidence and no second supplier recovery credit.

- Selected flow: Waste electronic network router
- Flow property / unit: Mass / kg
- Amount rule: Final attributable exchange amount per declared annual service; per declared reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_router_waste)
  - Upper: max(H_router_waste)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for router_waste
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Optical-module retirement share (`optical_module_waste`)

Use measured/certified kg per module and the same module calendar-life share when separately modelled. A complete host-device retirement package substitutes this stage; never count the same module both ways.

- Selected flow: Waste optical transceiver module
- Flow property / unit: Mass / kg
- Amount rule: Final attributable exchange amount per declared annual service; per declared reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_optical_module_waste)
  - Upper: max(H_optical_module_waste)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for optical_module_waste
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Terrestrial optical line-terminal retirement share (`land_line_terminal_waste`)

Only retirement absent from the selected complete upstream terminal package: use model-specific measured/certified kg per complete terminal, its observation-year/calendar-life factor and actual recovered fraction/treatment. Embedded pluggables are not counted again. Nonrecovered/in-situ scenarios are disclosed and assessed separately, not given a recovered-waste credit.

- Selected flow: Waste terrestrial optical line-terminal equipment
- Flow property / unit: Mass / kg
- Amount rule: Final attributable exchange amount per declared annual service; per declared reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_land_line_terminal_waste)
  - Upper: max(H_land_line_terminal_waste)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for land_line_terminal_waste
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Concrete cable-duct retirement share (`land_duct_waste`)

Only where upstream duct data excludes retirement: the installed duct stock is already in kg; use that mass directly with the same observation-period/life factor and evidenced recovered fraction, without an invented item-to-kg coefficient. Retain demolition/treatment evidence; in-situ retained mass is a separate scenario, not collected waste.

- Selected flow: Waste precast concrete cable duct
- Flow property / unit: Mass / kg
- Amount rule: Final attributable exchange amount per declared annual service; per declared reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_land_duct_waste)
  - Upper: max(H_land_duct_waste)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for land_duct_waste
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

### Process: Submarine backbone transport (`submarine_backbone`)

#### Inputs

##### Product flows

###### Landing-station electricity (`landing_electricity`)

For owned submarine segments, meter landing terminal and power-feeding AC input, including conversion losses and power delivered to submerged repeaters. Do not add the same DC feed as another purchased-electricity input.

- Selected flow: Electricity, alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66`; unit group Units of energy `93a60a57-a3c8-11da-a746-0800200c9a66` / MJ
- Amount rule: Final attributable exchange amount per declared annual service; per declared reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_energy`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_landing_electricity)
  - Upper: max(H_landing_electricity)
  - Unit: MJ
  - Basis: Per reference flow, independently screened by qa_matched_records for landing_electricity
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Submarine cable manufacture share (`submarine_cable`)

Only attributable owned wet-plant cable: retain route/cable construction, shore-end and deep-sea sections, length and calendar useful life. A purchased complete submarine-capacity module substitutes its covered wet plant.

- Selected flow: Submarine optical-fibre telecommunications cable
- Flow property / unit: Length / m
- Amount rule: Final attributable exchange amount per declared annual service; per declared reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`

###### Submerged optical-repeater manufacture share (`subsea_repeater`)

Include actual repeaters on the represented wet path, not a default count per kilometre. Their stock, power-feed relationship, lifetime and manufacture/retirement coverage require supplier records.

- Selected flow: Submarine optical repeater
- Flow property / unit: Number of items / Item(s)
- Amount rule: Final attributable exchange amount per declared annual service; per declared reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_subsea_repeater)
  - Upper: max(H_subsea_repeater)
  - Unit: Item(s)
  - Basis: Per reference flow, independently screened by qa_matched_records for subsea_repeater
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Submarine landing optical line-terminal share (`landing_line_terminal`)

Conditional on actual landing-side optical line-terminal equipment carrying the represented submarine service. Record complete physical model, included optical modules, own calendar life and stage scope; this is neither the submerged repeater nor the electrical power-feed unit. Exclude it when already covered by a complete landing/capacity package; its operating electricity is included once in landing_electricity.

- Selected flow: Submarine optical line-terminal equipment
- Flow property / unit: Number of items / Item(s)
- Amount rule: Final attributable exchange amount per declared annual service; per declared reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_landing_line_terminal)
  - Upper: max(H_landing_line_terminal)
  - Unit: Item(s)
  - Basis: Per reference flow, independently screened by qa_matched_records for landing_line_terminal
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Submarine power-feed equipment share (`power_feed_unit`)

Use actual landing-side power-feed equipment and protection capacity, annualized over calendar life; operating feed energy belongs in landing_electricity. Exclude equipment already included in a complete landing/supplier module.

- Selected flow: Submarine-cable power-feeding equipment
- Flow property / unit: Number of items / Item(s)
- Amount rule: Final attributable exchange amount per declared annual service; per declared reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_power_feed_unit)
  - Upper: max(H_power_feed_unit)
  - Unit: Item(s)
  - Basis: Per reference flow, independently screened by qa_matched_records for power_feed_unit
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Cable-laying vessel operation (`cable_lay_vessel`)

Only deployment/mobilization/commissioning not already in the cable package; retain actual vessel, voyage/activity hours and complete service LCI scope. Annualize initial deployment with its cable asset life; service fuel/emissions are not added again if the vessel module includes them.

- Selected flow: Cable-laying vessel operation service
- Flow property / unit: Time / h
- Amount rule: Final attributable exchange amount per declared annual service; per declared reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_transport`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_cable_lay_vessel)
  - Upper: max(H_cable_lay_vessel)
  - Unit: h
  - Basis: Per reference flow, independently screened by qa_matched_records for cable_lay_vessel
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Cable-repair vessel operation (`cable_repair_vessel`)

Use attributable actual annual fault-location, mobilization and repair voyage hours. Do not add actual annual repairs to a supplier lifetime package already containing the same expected/actual maintenance stage.

- Selected flow: Submarine-cable repair-vessel operation service
- Flow property / unit: Time / h
- Amount rule: Final attributable exchange amount per declared annual service; per declared reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_transport`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_cable_repair_vessel)
  - Upper: max(H_cable_repair_vessel)
  - Unit: h
  - Basis: Per reference flow, independently screened by qa_matched_records for cable_repair_vessel
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Purchased submarine capacity (`subsea_capacity`)

For leased/consortium capacity, document the service share, wet route, landing handoffs, committed capacity, time and lifecycle coverage of wet plant, landings, vessels, power, repair and end-of-life. Ownership fractions and usable capacity fractions are not automatically equivalent.

- Selected flow: Submarine optical transmission-capacity service
- Flow property / unit: Time / h
- Amount rule: Final attributable exchange amount per declared annual service; per declared reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_supplier`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_subsea_capacity)
  - Upper: max(H_subsea_capacity)
  - Unit: h
  - Basis: Per reference flow, independently screened by qa_matched_records for subsea_capacity
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

#### Outputs

##### Waste flows

###### Submarine cable end-of-life share (`subsea_cable_waste`)

Only cable physically recovered for the declared end-of-life route when not covered upstream. Use construction-specific measured kg per metre and calendar-life attribution. Leaving cable in situ is a distinct disclosed scenario, not recovered waste or automatic zero environmental burden.

- Selected flow: Waste submarine optical-fibre telecommunications cable
- Flow property / unit: Mass / kg
- Amount rule: Final attributable exchange amount per declared annual service; per declared reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_subsea_cable_waste)
  - Upper: max(H_subsea_cable_waste)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for subsea_cable_waste
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Submarine repeater end-of-life share (`repeater_waste`)

For physically recovered repeaters outside supplier end-of-life coverage, use measured kg per item, actual recovery/treatment plan and the same calendar-life basis. In-situ devices require separate scenario assessment and cannot receive a recovered-material credit.

- Selected flow: Waste submarine optical repeater
- Flow property / unit: Mass / kg
- Amount rule: Final attributable exchange amount per declared annual service; per declared reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_repeater_waste)
  - Upper: max(H_repeater_waste)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for repeater_waste
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Power-feed equipment end-of-life share (`power_feed_waste`)

Use measured/certified mass per recovered unit and treatment records if not inside a complete supplier landing-equipment package; keep the same asset stock/life allocation.

- Selected flow: Waste submarine-cable power-feeding equipment
- Flow property / unit: Mass / kg
- Amount rule: Final attributable exchange amount per declared annual service; per declared reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_power_feed_waste)
  - Upper: max(H_power_feed_waste)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for power_feed_waste
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Landing optical line-terminal retirement share (`landing_line_terminal_waste`)

Where supplier terminal data excludes end-of-life, use its measured/certified kg per unit, matched observation-period/calendar-life share and evidenced recovered fraction/treatment. A complete landing-terminal package substitutes this stage; do not duplicate embedded modules or power-feed units. Nonrecovery/in-situ retention is explicitly assessed without a recovery credit.

- Selected flow: Waste submarine optical line-terminal equipment
- Flow property / unit: Mass / kg
- Amount rule: Final attributable exchange amount per declared annual service; per declared reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_landing_line_terminal_waste)
  - Upper: max(H_landing_line_terminal_waste)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for landing_line_terminal_waste
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

### Process: Backbone control and support (`network_support`)

#### Inputs

##### Product flows

###### Backbone-support electricity (`support_electricity`)

Attribute monitoring, routing control, provisioning, software development, operations offices and support data centres. Control/test traffic and support work remain resource burdens even when excluded from the customer-carriage byte metric.

- Selected flow: Electricity, alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66`; unit group Units of energy `93a60a57-a3c8-11da-a746-0800200c9a66` / MJ
- Amount rule: Final attributable exchange amount per declared annual service; per declared reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_energy`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_support_electricity)
  - Upper: max(H_support_electricity)
  - Unit: MJ
  - Basis: Per reference flow, independently screened by qa_matched_records for support_electricity
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Management-server manufacture share (`management_server`)

Use actual physical stock, workload/resource allocation and calendar life. Virtual routing/control instances share hardware; a session/instance count cannot independently create a whole server input.

- Selected flow: Network-management server
- Flow property / unit: Number of items / Item(s)
- Amount rule: Final attributable exchange amount per declared annual service; per declared reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`

###### Diesel-van maintenance travel (`maintenance_van`)

Only actual terrestrial staff maintenance/repair movement absent from supplier support packages. Retain vehicle mode, occupancy, kilometres, purpose and route; other travel modes need separate cards.

- Selected flow: Passenger transport by diesel service van
- Flow property / unit: Transport service / passenger-km
- Amount rule: Final attributable exchange amount per declared annual service; per declared reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_transport`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_maintenance_van)
  - Upper: max(H_maintenance_van)
  - Unit: passenger-km
  - Basis: Per reference flow, independently screened by qa_matched_records for maintenance_van
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

#### Outputs

##### Waste flows

###### Management-server retirement share (`management_server_waste`)

Only when end-of-life is absent from the selected server package: use measured/certified kg per physical server and the same observation-period/calendar-life share with actual recovery/treatment evidence. A complete server lifecycle package replaces this stage; a virtual instance is not another retired server. Nonrecovered routes need their own disclosed assessment.

- Selected flow: Waste network-management server
- Flow property / unit: Mass / kg
- Amount rule: Final attributable exchange amount per declared annual service; per declared reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_management_server_waste)
  - Upper: max(H_management_server_waste)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for management_server_waste
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

### Process: Cooling and backup utilities (`site_utilities`)

#### Inputs

##### Product flows

###### Backup-generator diesel (`backup_diesel`)

Include actual fuel use for tests, outages and standby support from mass stock balance, with measured density/temperature for litre conversion. Do not add internally generated electricity as another purchased input.

- Selected flow: Diesel fuel
- Flow property / unit: Mass / kg
- Amount rule: Final attributable exchange amount per declared annual service; per declared reference flow.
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

###### External R134a product receipt (`r134a_receipt`)

Only actual R134a systems: P_in is external product received into represented equipment plus associated fresh/recovered on-site storage, with virgin/regenerated/returned routes separated. Internal recovery/recharge cancels and is not new production; charge inside acquired equipment is I_asset, not a second standalone receipt.

- Selected flow: 1,1,1,2-Tetrafluoroethane refrigerant
- Flow property / unit: Mass / kg
- Amount rule: Final attributable exchange amount per declared annual service; per declared reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_utilities`
- Sources: `itu-l1410-2024`

###### Cooling make-up water (`cooling_water`)

Only actual water-cooled/evaporative systems: retain native make-up m3 and its source/conditions. Reconcile every water-bearing inlet, blowdown, vapour, liquid drift, other transfer and storage on a common water-component mass basis using that stream's evidenced temperature/composition-specific density and water mass fraction. Other sources need their own atomic identity; do not add raw volumes at unlike conditions.

- Selected flow: Tap water
- Flow property / unit: Volume / m3
- Amount rule: Final attributable exchange amount per declared annual service; per declared reference flow.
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

###### Lead-acid backup-battery share (`backup_battery`)

Only the actual lead-acid route; retain model/capacity, stock, replacement history and calendar useful life including idle/protection. Other chemistries require separate cards and supplier LCIs.

- Selected flow: Lead-acid stationary battery
- Flow property / unit: Number of items / Item(s)
- Amount rule: Final attributable exchange amount per declared annual service; per declared reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`

#### Outputs

##### Product flows

###### Usable R134a product returned outside (`r134a_return`)

P_out records usable product actually exported/returned, distinct from recovered waste and air loss. It closes the balance and creates no automatic avoided-virgin-production credit.

- Selected flow: Reusable 1,1,1,2-Tetrafluoroethane refrigerant
- Flow property / unit: Mass / kg
- Amount rule: Final attributable exchange amount per declared annual service; per declared reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_utilities`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_r134a_return)
  - Upper: max(H_r134a_return)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for r134a_return
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

##### Waste flows

###### Lead-acid battery retirement share (`spent_battery`)

When not covered by upstream lifecycle data, use the same calendar stock/life share, measured battery mass and actual qualified treatment/recycling route. Do not double count a complete battery-package end-of-life stage.

- Selected flow: Spent lead-acid battery
- Flow property / unit: Mass / kg
- Amount rule: Final attributable exchange amount per declared annual service; per declared reference flow.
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

Meter actual blowdown in its native m3 with its own temperature, composition, density and water mass fraction; send to documented treatment. Use its water-component mass only for the balance, without converting the native exchange twice. Direct water discharge requires separately matched receiving-compartment/pollutant cards; collected liquid drift sent to treatment is not an air emission.

- Selected flow: Cooling-water blowdown
- Flow property / unit: Volume / m3
- Amount rule: Final attributable exchange amount per declared annual service; per declared reference flow.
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

###### Recovered R134a sent outside (`recovered_r134a`)

W_out is recovered waste leaving the equipment/storage boundary for external regeneration or treatment, with weights and destinations. It is neither internal recovery nor a direct air emission; avoid treatment overlap with complete supplier packages.

- Selected flow: Recovered 1,1,1,2-Tetrafluoroethane refrigerant waste
- Flow property / unit: Mass / kg
- Amount rule: Final attributable exchange amount per declared annual service; per declared reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_utilities`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_recovered_r134a)
  - Upper: max(H_recovered_r134a)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for recovered_r134a
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

##### Elementary flows

###### Diesel fossil CO2 to air (`diesel_co2`)

Integrate calibrated load-state-specific CO2 kg/h over matched actual generator operating hours including tests/startups, with fossil provenance. Missing test/load coverage is not a zero factor; other actual combustion species need separate supported cards.

- Selected flow: Carbon dioxide, fossil, to air
- Flow property / unit: Mass / kg
- Amount rule: Final attributable exchange amount per declared annual service; per declared reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_utilities`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_diesel_co2)
  - Upper: max(H_diesel_co2)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for diesel_co2
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### R134a loss to air (`r134a_air`)

Close the complete represented-equipment plus associated on-site storage mass balance under calc_utilities; account external product/waste/charged-equipment movements once. Purchases and internal recovery do not by themselves equal air losses.

- Selected flow: 1,1,1,2-Tetrafluoroethane, to air
- Flow property / unit: Mass / kg
- Amount rule: Final attributable exchange amount per declared annual service; per declared reference flow.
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

###### Cooling-water evaporation to air (`water_evaporation`)

Record water-vapour component kg, not humid-air or mixed-exhaust total mass. A balance-derived value is permitted only when all other water-mass terms including liquid drift, transfers and storage are supported; otherwise the vapour amount remains unresolved. Inventory kg is not converted again. Do not turn an unexplained volume residual or all make-up into evaporation.

- Selected flow: Water vapour, to air
- Flow property / unit: Mass / kg
- Amount rule: Final attributable exchange amount per declared annual service; per declared reference flow.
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

###### Liquid cooling-water drift to air (`water_liquid_drift`)

Conditional on actual liquid droplets leaving the cooling system into air: the elementary amount is water-component kg W_drift, obtained from measured droplet solution mass times its evidenced water mass fraction or a once-only volume/density bridge. Vapour is a separate exchange; salts/other carried species require their own cards. Captured drift returned internally is not an air output; a different actual receiving compartment needs a separately matched elementary flow.

- Selected flow: Water, liquid aerosol, to air
- Flow property / unit: Mass / kg
- Amount rule: Final attributable exchange amount per declared annual service; per declared reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_utilities`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_water_liquid_drift)
  - Upper: max(H_water_liquid_drift)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for water_liquid_drift
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

### Process: Annual backbone-service delivery (`backbone_delivery`)

#### Outputs

##### Product flows

###### Annual ISP-to-ISP backbone service (`annual_backbone_service`)

One actual accepted annual provider-side service with declared ISP roles, handoffs, reach, capacity/protection, SLA and directional traffic scenario. A partial provider segment does not become an entire end-to-end Internet journey.

- Selected flow: Annual ISP-to-ISP Internet-backbone provision service
- Flow property / unit: Number of items / Item(s)
- Amount rule: 1 Item(s)
- Value mode: Fixed value (`fixed_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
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
| al_physical | Common resource pools | Separate directly metered service processes first. Otherwise use documented physical reservation/use relationships per actual pool. Settlement-free peering receives its physical burden; revenue-only allocation cannot assign it zero. An organization/economic fallback requires justification and sensitivity, not an invented equal split. | `itu-l1410-2024` |
| al_baseline | Idle and protection capacity | Retain baseline availability, active idle ports, unused necessary capacity, outage support and protection/spare assets. Allocate by demonstrated reserved/usable capacity-time or comparable active-port/resource commitment across all sharing services, even zero-traffic peers. Nominal port rate or consortium ownership alone is not proof of shared-core capacity share. | `itu-l1410-2024` |
| al_work | Load-dependent processing | Use comparable actual processing/traffic work for demonstrated load-dependent increments per physical device/segment. Work at distinct routers may legitimately repeat for one carried packet; repeated telemetry for the same device/layer may not. Keep those resource-work drivers distinct from deduplicated handoff reference traffic D. | `itu-l1410-2024` |
| al_support | Operator support | Attribute routing control, monitoring, software, offices and cooling through measured service workload, active service/port commitments or another supported physical driver. Baseline and variable pools reconcile to total measured resources; no avoided-cost/travel/latency benefit is credited as an environmental output. | `itu-l1410-2024` |
| al_assets | Asset and recovery stages | Annualize each asset’s included non-use lifecycle stages using a consistent in-service calendar life and service share. Preserve upstream recycling conventions; assess ITU7.3.3.6 before claiming alignment, including its100/0 fallback when input LCI cannot separate primary acquisition/recycling. No duplicate retirement or recovery credit is added to complete supplier modules. | `itu-l1410-2024` |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_service | backbone_delivery | Annual ISP service and acceptance | Operational agreement, provision and quality records | ISP roles/relationship; ASNs and actual service scope; paid/free peering/transit; reach/prefix policy; handoff map; geography/route mix; capacity/port/protection; SLA or best-effort; annual UTC bounds; accepted whole-service intervals; outage/quality records | Reconcile provision acceptance and actual data-plane capability to the operational relationship; free peering need not have a paid invoice. Split materially different profiles and retain nonconforming/failed-provisioning resources | h; Item(s); agreed QoS units | Event/time-slice collection; monthly reconciliation | Same declared continuous year; sampling/extrapolation explicit | All represented physical routes, suppliers and sharing services | per declared reference flow | Retain raw annual quantities, counter validity/gaps, calibrated measurements, supplier boundaries, all denominators and attribution/life workings before normalization |
| cp_traffic | isp_handoff; terrestrial_backbone; submarine_backbone | Directional handoff volume and resource work | Counter, interface-map and scoped flow records | A/B direction; canonical interface/peer/segment map; device/port identity and lifecycle; counter object/width/layer/framing; raw timestamp and in/out value; ifCounterDiscontinuityTime; sysUpTime; rate bounds/poll interval; LAG/subinterface/stack/mirror hierarchy; per-peer scope; control/test/error/out-of-scope partition; sampling weights/gaps; per-resource work | Collect validated64-bit counters where available; reconcile both sides as alternative QA observations, not additive output. Prove layer/scope, discontinuity handling and any sampling expansion. Shared IXP-port totals require a supported disjoint peer allocation before claiming peer-specific D | octet; bit/s; s | Event/time-slice collection; monthly reconciliation | Same declared continuous year; sampling/extrapolation explicit | All represented physical routes, suppliers and sharing services | per declared reference flow | Retain raw annual quantities, counter validity/gaps, calibrated measurements, supplier boundaries, all denominators and attribution/life workings before normalization |
| cp_capacity | isp_handoff; terrestrial_backbone; submarine_backbone; network_support | Resource reservation and allocation | Port/circuit/route and load records | physical pool; all sharing services; directional committed versus peak/oversubscribed resources; usable/guard/protection capacity; port/calendar duration; supplier ownership/share; route work; baseline/variable relationship | Map service commitments and actual route work to physical bottlenecks with consistent units; measure load relationships rather than assume all energy proportional to bytes or all ownership fractions equivalent to usable capacity | resource-specific units; h; octet | Event/time-slice collection; monthly reconciliation | Same declared continuous year; sampling/extrapolation explicit | All represented physical routes, suppliers and sharing services | per declared reference flow | Retain raw annual quantities, counter validity/gaps, calibrated measurements, supplier boundaries, all denominators and attribution/life workings before normalization |
| cp_energy | isp_handoff; terrestrial_backbone; submarine_backbone; network_support | Electricity and power states | Meters and state/load tests | meter hierarchy; wall kWh; physical device/site/segment; AC/DC boundary and losses; baseline/variable model; idle/outage/protection states; cooling inclusion; period; all service drivers | Reconcile annual top-down meters and nonoverlapping submeters using representative geography/technology/load strata; retain power-feed/standby and missing coverage, never add included DC output as new purchased AC | kWh; h | Event/time-slice collection; monthly reconciliation | Same declared continuous year; sampling/extrapolation explicit | All represented physical routes, suppliers and sharing services | per declared reference flow | Retain raw annual quantities, counter validity/gaps, calibrated measurements, supplier boundaries, all denominators and attribution/life workings before normalization |
| cp_assets | isp_handoff; terrestrial_backbone; submarine_backbone; network_support; site_utilities | Asset stock and lifecycle | Registry, supplier LCI and retirement plan/records | asset model and included components; physical count/length/kg stock by nonoverlapping dated slice; observation UTC bounds and H_ref; each asset in-service/held-for-service start/end including idle/off/outage/protection; T_g,s intersection, not age; calendar useful life and year bridge; non-use stage scope; measured/certified kg per metre/item; kg-stock direct; recovery fraction and recovery/in-situ plan; recycling convention; physical slice share | Reconcile stock, replacement and supplier stage coverage; measure exact cable/device mass conversions and actual service allocation. Do not reduce asset manufacture by traffic-active/powered-on hours or invent a cable density/life | Item(s); m; kg; year | Event/time-slice collection; monthly reconciliation | Same declared continuous year; sampling/extrapolation explicit | All represented physical routes, suppliers and sharing services | per declared reference flow | Retain raw annual quantities, counter validity/gaps, calibrated measurements, supplier boundaries, all denominators and attribution/life workings before normalization |
| cp_supplier | isp_handoff; terrestrial_backbone; submarine_backbone | Purchased IXP/transit/capacity | Supplier service activity and stage matrix | supplier and ISP/carrier role; interface/route; service unit/conversion; directional reach/capacity/protection; actual hours; geography; owned/purchased split; wet/land/landing/vessel/power/repair/end-of-life coverage; overlaps | Match each supplier module to the physical function and period; instantiate unlike qualified services separately. Require proven conversions to its actual unit; a payment or unspecified telecom label does not establish lifecycle completeness | h; supplier reference units | Event/time-slice collection; monthly reconciliation | Same declared continuous year; sampling/extrapolation explicit | All represented physical routes, suppliers and sharing services | per declared reference flow | Retain raw annual quantities, counter validity/gaps, calibrated measurements, supplier boundaries, all denominators and attribution/life workings before normalization |
| cp_transport | submarine_backbone; network_support | Vessel and maintenance travel | Voyage/activity and dispatch records | vessel/vehicle; initial deployment versus observation-year repair/support stage; associated cable/asset package or disjoint project share; initial voyage hours; asset/observation intersection T_g,s and L_g; route/mobilization/return; observed operating h or passengers/km; service LCI scope; supplier overlap; slice service share | Use actual vessel/activity or terrestrial visit records with complete supplier service scope. Distinguish lifetime initial deployment from actual annual repair, include applicable return/mobilization without duplicated fuel/ship capital | h; passenger-km; year | Event/time-slice collection; monthly reconciliation | Same declared continuous year; sampling/extrapolation explicit | All represented physical routes, suppliers and sharing services | per declared reference flow | Retain raw annual quantities, counter validity/gaps, calibrated measurements, supplier boundaries, all denominators and attribution/life workings before normalization |
| cp_utilities | site_utilities | Fuel, refrigerant, water and emissions | Stock, meter, service and emissions records | diesel stocks/use/density; calibrated CO2 kg/h and observed h; fossil provenance; R134a installed/storage B0/B1, source-specific P_in, usable P_out, waste W_out, equipment charge I_asset/O_asset and internal recovery; each water stream/source/destination/phase and native m3 or kg; its temperature/composition, density rho_i and water mass fraction f_water,i; vapour water kg; liquid-drift solution mass and water kg plus carried solutes; opening/closing water-component stocks; all water transfers | Reconcile the declared equipment-plus-storage and water boundaries with signed recovery/treatment and calibrated load/coverage evidence; do not replace missing intervals/factors with zero | kg; kg/h; h; m3; kg/m3; kg/kg; temperature | Event/time-slice collection; monthly reconciliation | Same declared continuous year; sampling/extrapolation explicit | All represented physical routes, suppliers and sharing services | per declared reference flow | Retain raw annual quantities, counter validity/gaps, calibrated measurements, supplier boundaries, all denominators and attribution/life workings before normalization |

### Calculation Rules

Class c fixes ISP role/reach, handoffs, capacity/protection, geography/route mix, annual interval and SLA/achieved profile. Split material changes rather than average heterogeneous services. Accepted provision follows actual commissioned/held-ready service, not billing alone, and is not restricted to uptime/traffic-active hours. Zero traffic does not remove a delivered availability burden; failed/unaccepted commissioning has no service output but its measured resources remain in a justified delivery pool or separate failed-service report.

Every quantity/share is finite; investigate negative physical consumption. H_ref, Q_c, calendar life L, applicable summed resource drivers and conversion denominators are positive finite. D is required positive only for GB intensity, not annual service. Unknown/reset traffic intervals remain missing or transparently modelled with evidence/uncertainty, never silently zero.

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| calc_service | annual_backbone_service | H_ref=actual annual elapsed hours; Q_c=sum accepted whole-service hours of matched class c/H_ref, deduplicated across ports, directions, locations and protection paths. Primary output=1 Item(s), not Q_c; retain required/achieved performance and all annual resources. | cp_service; accepted service hours; H_ref | Q_c | `itu-l1410-2024` |
| calc_traffic | Annual handoff traffic D | Accept counter differences only for a verified unchanged interface/counter identity and valid discontinuity/uptime sequence. Changed ifCounterDiscontinuityTime or reset/incoherent sysUpTime invalidates the interval difference. A wrap correction requires documented width, no reset and a physical rate/poll bound proving a unique wrap count; never automatically add2^64 to a negative difference. Map eligible ISP data, framing and control/test/error/out-of-scope partitions on a consistent layer. Shared-port/flow sampling needs supported disjoint peer scope and expansion weights. Count each real handoff transfer once per direction; retain actual retransmitted data copies but deduplicate repeated telemetry, both-end copies and parent/member layers. D=D_AB+D_BA, not their max or95th percentile. Control/test resources remain in the inventory even if their traffic is excluded from D; unseparable scope makes D unavailable. | cp_traffic; scoped counters; width; rate/poll bounds; direction map | D_AB; D_BA; D; coverage and missing intervals | `ietf-rfc2863-2000` |
| calc_attribution | All non-reference exchange rows | Form raw annual X_p per disjoint physical pool. Direct-only service uses share1; shared baseline/variable quantities use demonstrated service weights. X_c=sum attributed raw annual quantities; A_x=X_c/Q_c. Attribute/divide each atomic exchange exactly once. The asset, energy, transport and utility formulas below are expansions of that same final A_x, never extra allocation/normalization rounds. Exclude the fixed reference output. | X_p; service weights; Q_c; cp_capacity | A_x per declared reference flow | `itu-l1410-2024` |
| calc_energy | handoff_electricity; core_electricity; landing_electricity; support_electricity | MJ=3.6*metered kWh. For each disjoint pool/time slice, w_c=r_c/sum(r_all) allocates measured baseline using comparable evidenced reservation/commitment; v_c=d_c/sum(d_all) allocates demonstrated variable load by actual resource work. X_c=direct+sum(B_p*w_c+V_p*v_c); A=X_c/Q_c. B+V and all service shares reconcile to total measured energy. Zero total work never permits division by zero or deletion of measured load: retain it as a supported availability baseline or report unresolved attribution. | cp_energy; cp_capacity; r_c; d_c; Q_c | MJ per declared reference flow | `itu-l1410-2024` |
| calc_assets | Asset manufacture and separate retirement cards | Split every physical asset/group into disjoint stock-change time slices s. T_g,s is only the elapsed overlap of the stated observation year, that asset's in-service/held-for-this-service interval and slice s, divided by H_ref; it is never total historical age. Idle, powered-off, outage and protection/spare time within that intersection remains included. Per physical asset the slices do not overlap and sum to at most one observation year. Express L_g in the same documented reference-calendar-year convention (lifetime elapsed hours/H_ref using evidenced dates or a declared calendar bridge, not an automatic8760 h). Raw annual-equivalent manufacture=sum_s(stock_g,s*T_g,s/L_g). For recovered cable kg apply measured kg_per_m_g to the length stock once; for counted equipment apply measured kg_per_item_g once; already-kg duct stock stays kg without another conversion. Each separate retirement row uses the same observation-period factor and evidenced recovery fraction f_rec,g in[0,1]; retained/in-situ material is not recovered waste. Apply service weights for the corresponding slice and Q_c once. A complete supplier stage substitutes its separate card. | cp_assets; observation bounds; asset held/service bounds; disjoint slices; stock_g,s; T_g,s; H_ref; L_g; kg_per_m_g; kg_per_item_g; f_rec,g; Q_c | Row-unit amount per declared reference flow | `itu-l1410-2024` |
| calc_transport | cable_lay_vessel; cable_repair_vessel; maintenance_van | Map each initial laying/mobilization voyage to its cable/asset package or disjoint project shares once. Its raw observation-year service hours=sum_s(initial deployment hours_g*T_g,s/L_g), using the same asset/observation intersection, disjoint slices and year convention as calc_assets and retirement; never total historical age or a second full voyage per repeater. Actual annual repair/support uses measured activity only within the observation year, or passenger-km=sum(passengers*actual km), with applicable dispatch/return and occupancy allocation. Choose actual annual repair or an already covered lifetime maintenance stage without duplication. Use matching complete vessel/vehicle service LCI or supported fuel/asset/emission modules; physical slice share and Q_c are applied once. | cp_transport; cp_assets; initial deployment hours_g; T_g,s; L_g; observation-year repair/support; actual passenger-km; Q_c | h or passenger-km per declared reference flow | `itu-l1410-2024` |
| calc_utilities | backup_diesel; r134a_receipt; r134a_return; recovered_r134a; r134a_air; diesel_co2; cooling_water; cooling_blowdown; water_evaporation; water_liquid_drift | Diesel use follows mass stock balance; fossil CO2 annual kg=sum(calibrated load-specific kg/h*matched h), including tests/startups. R134a boundary is represented network equipment plus associated on-site fresh/recovered storage: E=B0+P_in+I_asset-B1-P_out-W_out-O_asset. B0/B1 sum installed/storage stocks; P_in is external product by virgin/regenerated/returned route; P_out usable product exported; W_out recovered waste exported; I_asset/O_asset charge crossing inside equipment. Internal recovery/recharge cancels and is not new production; charge covered in acquired equipment is not another standalone receipt. Each outgoing kg has one class; drained charge is not also O_asset. Negative residuals require investigation. For water use one common water-component kg balance: W_makeup+W_other_in=W_blowdown+W_vapour+W_drift+W_other_out+delta_W_storage. For each liquid volume stream i separately, W_i=V_i*rho_i*f_water,i with its own evidenced temperature/composition density rho_i>0 finite and water mass fraction f_water,i finite in[0,1]. For a native liquid mass use W_i=m_i*f_water,i; native water-component vapour/drift kg is already W_i. Evaluate opening/closing storage water masses under their own conditions before taking delta_W_storage. Never add unlike raw m3 then apply one density to the residual, or allocate all unmeasured loss to vapour. Keep input/blowdown native m3 and elemental water kg in their respective exchanges; each applicable m3-to-kg bridge is used once for balance or supported output calculation, never repeated on an already converted quantity. Include other actual carried solutes as separate species. Attribute each raw annual row and divide by Q_c once. | cp_utilities; B0; B1; P_in; P_out; W_out; I_asset; O_asset; stream_i native V_i/m_i; temperature/composition; rho_i; f_water,i; water stocks; Q_c | kg or m3 per declared reference flow, per row | `itu-l1410-2024` |
| calc_per_gb | Optional same-period intensity | For a matched annual attributed resource X_c and trustworthy same-period scoped D>0: G=D/10^9; J_x=X_c/G. Equivalently J_x=A_x/((D/Q_c)/10^9), using traffic per reference service. Do not divide already normalized A_x by annual D without the Q_c correction. Retain D_AB/D_BA, layer/framing, coverage, geography/reach and SLA; D=0/unknown makes J unavailable while annual A_x remains. | X_c; A_x; D; Q_c; cp_traffic | Optional row-unit/GB, labelled by metric | `ietf-rfc2863-2000`; `itu-l1410-2024` |
| qa_matched_records | Inventory rows with QA intervals | Divide verified qualifying output by that same positive output to check that the normalized reference equals 1. For each other screened row r, form H_r from at least two verified observations independent of the value under test. Match service profile, process, technology, location, time window, load, material state and allocation boundary. Convert each observation once to the row unit per reference flow using its own positive denominator. Keep record IDs, denominators and versions. Investigate values outside the observed minimum and maximum without clipping or replacing measurements. Insufficient or incompatible observations leave the interval undetermined. Never impute a zero or a default quantity from this screen. | Independent comparable records and qualified output | Row-specific bounds or undetermined status |  |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_identity | Service and atomic identities | Verify actual ISP role and every product/supplier identity before production use. Generic telecom/software-distribution, a payment or technical count support alone cannot establish backbone-service identity or lifecycle completeness. | cp_service; cp_supplier |
| dq_counter | Traffic and derived GB | Retain actual counter definitions, layer/framing, direction/handoff mapping, reset/uptime proof, rate/poll bounds, peer partition and sampled/missing intervals. IF octets are not automatically IP/application bytes; unavailable scope stays unavailable. | cp_traffic; ietf-rfc2863-2000 |
| dq_temporal | Resource/traffic match | Match annual period, service population, routes/geography and workload between resources and denominators. Disclose power states, seasonality, sampling/extrapolation and uncertainty; a measured annual average is not a marginal factor. | cp_energy; cp_capacity; cp_traffic |
| dq_lifecycle | Terrestrial/submarine completeness | Disclose manufacture/civil, laying/transport, operation/repair and end-of-life coverage with actual calendar lives and mass conversions. Missing marine/landing/vessel or supplier stages require review or a partial boundary, not an assumed zero or global per-GB coefficient. | cp_assets; cp_transport; cp_supplier |

## 9. Validation Rules

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| vr_reference | Annual service | Require all ISP/reach/handoff/capacity/SLA/route qualifiers, accepted actual provision, positive finite H_ref/Q_c and exactly1 Item(s) output. Free peering may not be rejected for lacking a paid bill; an ASN/session/fee alone cannot create output. | `unsd-cpc3-2025`; `isoc-peering-overview`; `itu-l1410-2024` |
| vr_traffic | Counter validity and deduplication | Reject interval deltas with unresolved counter identity, reset/discontinuity or unsupported wrap. Validate disjoint A/B traffic, one observation plane per transfer and peer/layer scope; no summed both-end/core-hop duplicates, max(in,out) or95th-percentile substitution. Distinct device work is retained in resource allocation. | `ietf-rfc2863-2000` |
| vr_allocation | Shared physical pools | Fractions are finite in[0,1] and sum to one across all sharing services for every disjoint pool/time slice. Reconcile baseline+variable energy and idle/protection; zero-price/zero-traffic services keep evidenced baseline shares. No mixed-unit denominators or unproven port/ownership shortcuts. | `itu-l1410-2024` |
| vr_finite_stages | Calculations and lifecycle | Every used denominator/life/conversion density is positive finite, quantities finite and physical negatives investigated; water mass fractions and recovery fractions are finite in[0,1]. Validate disjoint observation/asset-held intersections, not historical ages, and the common water-mass balance with per-stream conditions; native m3/kg quantities are not converted twice. Attribution/Q_c normalization occurs once; GB derives from matched annual X_c and D or correctly normalized traffic. Check owned/purchased and use/non-use stages, cable-vessel-lifetime, retirement and refrigerant/water balances for overlap/omission. | `itu-l1410-2024` |
| vr_claims | Scope and interpretation | Unverified reference/supplier identities and required evidence remain explicit. A partial ISP segment is not a whole Internet/user journey; average GB intensity is not marginal impact or avoided peering benefit. Structural checks do not establish scientific approval, counter conformity or full ITU alignment. | `itu-l1410-2024` |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Annual qualified ISP-to-ISP backbone-service inventory with optional same-period directional-traffic intensity; provider-side scope explicit |
| downstream_use | secondary_dataset; background_dataset |
| allowed_use | A matching ISP-carriage segment in a larger ICT system; full-route assembly from disjoint modules with one final transferred-traffic denominator |
| excluded_use | Retail access/application delivery by default; unqualified global per-GB factor; unlike SLA/reach/route comparisons; billing-rate traffic; marginal or avoided impacts |
| required_metadata | All reference qualifiers; H_ref/Q_c; annual resources and D_AB/D_BA; accounting layer/framing/control scope and gaps; capacity/route work; supplier segment/stage matrix; asset calendar lives; conversion/retirement scenarios; exact upstream dataset pins |
| required_quality_disclosure | Counter/reset/wrap/peer-scope proof, missing/modelled traffic, baseline allocation, lifetime and marine-stage uncertainty, supplier/UUID gaps, complete-versus-partial status; GB metric unavailable if denominator unsupported |
| update_trigger | Interconnection/ISP role/reach or capacity/SLA change; material route/geography/submarine supplier change; counter/layer firmware or topology change; load/idle power/life/cooling change |

## 11. Data Sources

| Source id | Type | Reference | Used for |
| --- | --- | --- | --- |
| unsd-cpc3-2025 | official_guidance | UNSD CPC Version3.0 Explanatory Notes,30June2025, original PDF439 subclass84210 and adjacent8422;84110 exclusion onPDF436. https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf | ISP-to-ISP Internet traffic carriage versus retail access/generic carrier boundary; no environmental factor |
| itu-l1410-2024 | standard | ITU-T L.1410(11/2024), Methodology for environmental life cycle assessments of information and communication technology goods, networks and services;7.2.2.4,7.2.3.4–5,7.3.2.3,7.3.3.1,7.3.3.6,7.3.3.8–9. https://www.itu.int/rec/T-REC-L.1410-202411-I/en | Annual ICT service, network/asset lifecycle, idle and transport/service allocation hierarchy. Foreground reservation/work, vessel and utility equations implement the declared boundary; no universal life, distance or per-GB coefficient adopted. |
| ietf-rfc2863-2000 | standard | IETF RFC2863, The Interfaces Group MIB,June2000, section3.1.6 and objects ifHCInOctets/ifHCOutOctets/ifCounterDiscontinuityTime, printed pp.40–41,44–45. https://www.rfc-editor.org/rfc/rfc2863.txt | Interface octet/framing semantics and discontinuity context; actual counter conformance, rate/poll proof, peer scope and payload conversion require foreground evidence |
| isoc-peering-overview | official_guidance | Internet Society, Peering: Building an Affordable and Reliable Internet, Peering/IXP FAQs, retained current webpage. https://www.internetsociety.org/our-work/connectivity/peering/ | Settlement-free exchange and physical/virtual interconnection at IXP or other facilities; overview does not exclude paid peering or determine CPC classification, and supplies no LCA coefficient |
