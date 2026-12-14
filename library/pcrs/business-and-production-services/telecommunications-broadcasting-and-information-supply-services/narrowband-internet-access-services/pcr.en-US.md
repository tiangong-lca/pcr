---
pcr_id: pcr.business-and-production-services.telecommunications-broadcasting-and-information-supply-services.narrowband-internet-access-services
language: en-US
status: candidate
sync_with: pcr.zh-CN.md
---

# Narrowband Internet access services

## 1. Scope and Applicability

This PCR covers a direct narrowband connection to the Internet at downstream speeds strictly less than256kbit/s, including wired, wireless, satellite and terrestrial fixed-wireless Internet access. The boundary is the complete CPC3.0 84221 note on printed439 of `unsd-cpc30-narrowband`. Use that threshold; do not replace it with a modern jurisdiction's broadband definition. Exactly256kbit/s and higher are outside this subclass under the adjacent84222 note. Establish the offered/provisioned downstream service profile from contract and configuration, with operating evidence. A broadband plan temporarily slowed by congestion, outage or exhausted allowance is not automatically a narrowband product; ambiguous rate profiles require review. Raw modem/radio line rate and application throughput are not interchangeable with the declared access-service rate.

The actual ISP bundle may include e-mail, space for the customer's web page, simple web-design tools, chat, security software for virus/spyware protection and firewall, and technical support. It may also include remote/other access and upgrades such as international roaming and extra mailboxes. Record every offered component and its actual scope/availability, including free components; a zero price is not zero resource use. Unprovided optional features require contract/configuration evidence rather than a default zero. Mobile data service under84133 remains excluded. Roaming/remote access or a portable Wi-Fi user device does not by itself establish a mobile-data subscription; retain the actual Internet-access service type and rate profile. Independent hosting/content/Internet-telephony products are not silently added to the access bundle.

Cover actual analog dial-up, ISDN and other eligible low-rate wired access, as well as eligible fixed-radio and fixed-satellite routes. DSL, coaxial or fibre equipment is included only when the offered access service itself satisfies the narrowband boundary, not merely when a speed test is slow. The annual account-service function is primary. Contractual entitlement duration, connected session minutes, traffic and bundled mailbox/storage/compute use are different quantities. Retain zero-session/data accounts, idle/standby and failure/retry/outage resources, with service/device/supplier lifecycle boundaries that do not overlap.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.telecommunications-broadcasting-and-information-supply-services.narrowband-internet-access-services |
| classification_refs | CPC3.0 84221 Narrowband Internet access services; semantic context is not accepted mapping evidence |
| covered_products | Direct ISP access below256kbit/s downstream, via eligible wired/wireless/fixed-radio/satellite routes, with actual ancillary access/bundle/upgrades |
| excluded_products | Access at or above256kbit/s downstream; mobile-data subscriptions84133; independently supplied hosting/content/Internet applications outside the actual access package |
| representative_product | One equivalent annual narrowband ISP access account with defined downstream profile, SLA, session/traffic use, equipment and optional bundle |
| production_route | User access host/CPE through actual dial-up/ISDN/copper/coaxial/fibre/fixed-radio/satellite access, ISP authentication/routing and Internet transit, with separately bounded bundle computing/support |
| market_state | Operational direct Internet access under a traceable subscription or entitlement, not a nominal technology label or billing price |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Provide the declared narrowband Internet-access account entitlement and its actual connection/use and bundled features |
| How much | One equivalent annual account service; retain separately eligible entitlement account-hours, session minutes, attempts and delivered traffic/feature usage |
| How well | Proven positive downstream access-service rate below256kbit/s, declared upstream rate, availability, connection success, latency/loss, routing and feature quotas/quality; unlike plans/bundles are separate strata |
| How long or cycle | One specified consecutive twelve-month calendar period, with actual contractual entitlement, separately recorded outage, and session intervals |
| reference_flow_link | access_service |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Annual narrowband Internet access account service |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | Item(s) |
| Required qualifiers | offered/provisioned downstream rate and evidence; upstream rate; access type and service/applicability boundary; account entitlements/plan/SLA; study dates and actual calendar hours; eligible entitlement account-hours; connected session minutes and failed attempts; receiving/transmitting counter layer/header/duplicate definition; traffic quality and GB convention; user-host/CPE scope; optional email/webspace/web-tools/chat/security/support inclusion and quotas; remote access/roaming/extra mailbox conditions; supplier stage boundaries; asset dates/calendar lives/EOL mode; allocation and uncertainty |

Annual service use and a realistic scenario follow `itu-l1410-2024` clauses7.2.2.3–7.2.2.4. Let W=[study_start,study_end) be the actual observed twelve-month window with recorded timestamps/timezone. H is its actual duration in hours. A is the sum of commissioned, qualifying contractual account-entitlement intervals clipped to the explicit observed window W, with overlaps unioned; U=A/H is equivalent account-years. Idle/non-use, technical outage, congestion, shutdown and repair remain in A while the contractual entitlement is in force. Only dated cancellation or genuine contractual suspension changes entitlement; record its reason/evidence separately from service faults. Refunds or service-quality failures do not automatically reduce A. Authentication aliases/multiple logins and extra mailboxes do not create new accounts; genuinely distinct contracted service instances have distinct account keys. On-demand dial-up entitlement does not mean a circuit is occupied all year; measure its connected minutes separately. A zero-session/zero-data account still retains its attributable availability, equipment and bundle/support burdens. If U is zero/unknown, retain period inventory and report normalization unavailable, rather than claim a usable annual account dataset. The count property and the original unit-group reference unit Item(s), meanValue1, are verified; this PCR uses that native unit rather than claiming an official alias for another spelling; the exact annual narrowband service product UUID remains unresolved.

Measure traffic at declared source/receiving handovers and protocol layers. Offered, wire, billed, acknowledged, uniquely accepted and application-payload octets remain distinct. Do not add both ingress and egress observation of the same delivery. Separate genuine upload/download and intended recipients; suppress provider duplicate/retry copies at the stated layer, while retaining their resource burden. Record compression/header/padding rules and loss/corruption; an IP/transport acknowledgement is not proof of higher-layer application receipt. GB is decimal10^9 eight-bit bytes; GiB is2^30bytes (`nist-binary-prefixes`). Traffic may describe an annual account, but never replaces its supply denominator; optional traffic intensities require a positive same-period, same-layer delivery count and are annual throughput averages, not complete transaction/cohort footprints.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| narrowband_rate | service applicability | Data rate | kbit/s | Establish0<offered/provisioned downstream rate<256kbit/s under the declared service profile;256 is excluded. Preserve contract/configuration and observed quality, not a modern regulatory substitution or one transient slow test. Upstream rate is recorded separately and is not the subclass threshold. |
| annual_account | reference product and all exchanges | Number of items | Item(s) | One reference flow is one equivalent annual eligible account; all exchanges are per reference flow. Contractually valid entitlement hours include idle/outage/repair holding; only dated contractual cancellation/suspension removes entitlement. Operational availability and connected minutes are separate quality/use measures and cannot substitute for this denominator. |
| traffic_layer | traffic ledger | Data quantity | octet; GB | Fix protocol/layer/header, direction/recipient and receiving acceptance; separate attempts, duplicates, wire and billed counts. GB=1000000000octets, each8bits; convert recorded GiB explicitly. Do not infer application-unique data from lower-layer totals or nominal speed. |
| traffic_scope_context | traffic ledger and access_service | Data quantity | octet; GB | Measure traffic at declared source/receiving handovers and protocol layers. Offered, wire, billed, acknowledged, uniquely accepted and application-payload octets remain distinct. Do not add both ingress and egress observation of the same delivery. Separate genuine upload/download and intended recipients; suppress provider duplicate/retry copies at the stated layer, while retaining their resource burden. Record compression/header/padding rules and loss/corruption; an IP/transport acknowledgement is not proof of higher-layer application receipt. GB is decimal10^9 eight-bit bytes; GiB is2^30bytes (`nist-binary-prefixes`). Traffic may describe an annual account, but never replaces its supply denominator; optional traffic intensities require a positive same-period, same-layer delivery count and are annual throughput averages, not complete transaction/cohort footprints. |
| electrical_units | purchased electricity | Energy | MJ | Measured kWh multiplied by3.6 gives MJ. Count UPS/cooling/CPE supply losses once; do not repeat distribution losses already in end-use electricity. |
| electricity_lv_identity | network_power_lv, user_power, bundle_power, support_power | Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` | MJ | Verified Units of energy `93a60a57-a3c8-11da-a746-0800200c9a66` uses MJ1 and kWh3.6; medium-voltage identity is not established by this rule. |
| asset_overlap | network, user and bundle assets | Number of items; Length; Mass; Volume | Item(s); m; kg; m3 | Compute each actual asset/cohort's calendar overlap with the observed year using installation and actual retirement/service-exit dates; ongoing assets are censored at study end, not assigned a fabricated exit date. Idle/off/repair time held for service remains included. Distinguish modelled lifetime EOL equivalent from physical retirement observed within the year. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Defined narrowband ISP account population and actual yearly entitlement/session/traffic/bundle scenario, from required user equipment through access/ISP and bounded Internet-transit/bundle providers |
| starting_condition_role | Declares functional and handover boundaries, not a zero-burden start for existing/leased equipment or suppliers |
| product_classification_scope | Direct Internet access below256kbit/s downstream with actual bundle/upgrade; no automatic84133 mobile-data or84222 broadband substitution |
| recursive_input_rule | Link purchased access/transit/hosting segments at exact handovers and native quantity/stage scope; stop recursive expansion at provider boundary and do not re-add its network, energy, device, software or EOL stages |
| upstream_dataset_requirement | Compatible energy/materials, actual access/transit/availability and bundle services, network/user/bundle equipment manufacture/transport and EOL, with exact unit and supplier overlap evidence |
| disclosure | Rate/service eligibility, accounts and availability, sessions, traffic/layer, every bundle inclusion, user/CPE and provider boundaries, annual asset/date/EOL model, allocation, cut-offs and missing data/identity |

| rule_id | Rule | source_ids |
| --- | --- | --- |
| boundary_complete | Include attributable user access hosts/CPE, wired/fixed-radio/satellite access, dial-up/ISDN termination where used, ISP authentication/routing, Internet peering/transit, power/cooling, manufacture, transport, operation, software and EOL. Actual additional hardware/fuels/chemicals/waste/species are separate atomic exchanges. Unrelated application/content servers outside the declared access/bundle are excluded and disclosed. | itu-l1410-2024; unsd-cpc30-narrowband |
| boundary_bundle | Include actual email, customer webspace, simple web-design tools, chat, virus/spyware/firewall software and technical support, plus actual remote access/roaming/extra-mailbox upgrades. Model direct provider resources or a complete purchased service, not both. Software development/distribution, reserved capacity, user-side execution and support are included where attributable; feature absence and provider-included user stages require evidence. Zero price is not allocation evidence. | unsd-cpc30-narrowband; itu-l1410-2024 |
| boundary_supply | Preserve account availability, reserved access/hosting capacity, idle/standby/off/test/outage, failed connection/data attempts, retries and control. On-demand line/session service and availability-hour baseline are distinct; use one complete supplier model or disjoint baseline/variable components. Record the complete annual function even with zero sessions/data. | itu-l1410-2024 |
| boundary_satellite | Actual satellite access includes fixed terminal and attributable space, launch and ground lifecycle, power and disposal with documented life/capacity allocation. Retain incomplete high-altitude/re-entry characterization. Supplier-included terminal/ground resources are not duplicated. | arcep-ict-gap-2023; itu-l1410-2024 |
| boundary_omissions | Include attributable network/bundle management, provisioning, billing, offices and field travel. Existing or leased capital is not zero burden. Evaluate omissions jointly for mass, energy, environmental significance and cumulative effects, disclosing civil/building scope and material sensitivity. | itu-l1410-2024 |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| network | Narrowband ISP access operation | required | Every eligible access profile; rights persist through faults while in force, and exchanges follow actual route/stage scope | Entitlement/access, ISP/transit and fixed annual output | 1 Item(s) annual account |
| assets | Access-network capital and EOL | required | Actual owned/leased network equipment and disjoint capital freight/installation/EOL transport for linked network/user/bundle cohorts outside complete supplier stages | Calendar-overlap capital attribution and explicit EOL-mode attribution | Per reference flow |
| user | User access equipment and power | required | Actual hosts/CPE needed for the access function and not supplier-included | Device lifecycle and shared active/standby demand | Per reference flow |
| bundle | Bundled Internet features | conditional | Each documented feature actually provided, including free features | Own/purchased email, webspace, tools/chat/security and upgrades | Per reference flow |
| support | Provisioning and technical support | required | Actual technical support, software/service work, billing and field work | Staff/compute/travel/office resources | Per reference flow |

### Process: Narrowband ISP access operation (`network`)

#### Inputs

##### Product flows

###### Network low-voltage electricity (`network_power_lv`)

Calculation rules: `normalize_account`. Only actual end-use supply below1kV with compatible geography/year/consumption mix. Included MV-LV/distribution losses are not added again. Preserve idle, access/authentication, routing and cooling/UPS in disjoint pools. This UUID applies only to grid-average delivery below 1 kV in China (CN). Count generation, transmission, distribution and included losses once. For other locations or mixes retain measured demand and match a separate supply flow, leaving its identity unresolved until verified.

- Selected flow: Electricity, alternating current `50657322-939c-4829-a87b-47c093bfa6a7`
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` (Units of energy `93a60a57-a3c8-11da-a746-0800200c9a66`) / MJ
- Amount rule: Attributed quantity per reference flow from the linked collection protocol and declared lifecycle model.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_energy`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_network_power_lv)
  - Upper: max(H_network_power_lv)
  - Unit: MJ
  - Basis: Per reference flow, independently screened by qa_matched_records for network_power_lv
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Network medium-voltage electricity (`network_power_mv`)

Calculation rules: `normalize_account`. For actual medium-voltage purchase with its own conversion/delivery boundary; do not also count it as low-voltage purchase. UUID unverified.

- Selected flow: Electricity, alternating current, medium voltage
- Flow property / unit: Energy / MJ
- Amount rule: Attributed quantity per reference flow from the linked collection protocol and declared lifecycle model.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_energy`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_network_power_mv)
  - Upper: max(H_network_power_mv)
  - Unit: MJ
  - Basis: Per reference flow, independently screened by qa_matched_records for network_power_mv
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Backup diesel (`backup_diesel`)

Calculation rules: `normalize_account`. Include actual tests and outages; fuel supply excludes separately inventoried onsite combustion.

- Selected flow: Diesel fuel
- Flow property / unit: Mass / kg
- Amount rule: Attributed quantity per reference flow from the linked collection protocol and declared lifecycle model.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_fuel`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_backup_diesel)
  - Upper: max(H_backup_diesel)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for backup_diesel
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Cooling make-up water (`cooling_water`)

Calculation rules: `water_balance`; `normalize_account`. Actual water-cooled systems only; reconcile storage, liquid streams and water-only releases.

- Selected flow: Tap water
- Flow property / unit: Volume / m3
- Amount rule: Attributed quantity per reference flow from the linked collection protocol and declared lifecycle model.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_cooling`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_cooling_water)
  - Upper: max(H_cooling_water)
  - Unit: m3
  - Basis: Per reference flow, independently screened by qa_matched_records for cooling_water
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Separately purchased R410A make-up (`r410a_input`)

Calculation rules: `normalize_account`. Only separately purchased bulk R410A. Factory precharge inside equipment LCI is not a second bulk input, but its contained mass is an external stock-boundary entry. Other actual refrigerants are separate specific rows.

- Selected flow: Refrigerant R410A
- Flow property / unit: Mass / kg
- Amount rule: Attributed quantity per reference flow from the linked collection protocol and declared lifecycle model.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_cooling`
- Sources: `itu-l1410-2024`

###### Purchased dial-up circuit carriage (`dialup_carriage`)

Calculation rules: `normalize_account`. Only actual connected/attempt work on the dial-up route, with native supplier minute/attempt definition and included network stages. Connected minutes are not entitlement hours. A supplier baseline already included here is not added again.

- Selected flow: Dial-up telephone access carriage service
- Flow property / unit: Time / min
- Amount rule: Attributed quantity per reference flow from the linked collection protocol and declared lifecycle model.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_supplier`
- Sources: `itu-l1410-2024`

###### Purchased narrowband access availability (`wholesale_access`)

Calculation rules: `normalize_account`. Actual configured sub256kbit/s access availability at one declared port/account. Use a complete bundle once or a baseline disjoint from variable dial-up/data service; retain zero sessions. Provider-included CPE is not re-added.

- Selected flow: Wholesale narrowband Internet access availability service
- Flow property / unit: Time / h
- Amount rule: Attributed quantity per reference flow from the linked collection protocol and declared lifecycle model.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_supplier`
- Sources: `itu-l1410-2024`

###### Purchased fixed satellite narrowband access (`satellite_access`)

Calculation rules: `normalize_account`. Actual offered sub256kbit/s Internet access, with orbit/beam/band/capacity/SLA, entitlement and supplier space/launch/ground/terminal scope. Keep provider and own terminal/power disjoint, including idle availability. Verify each required space/launch/ground/terminal stage against actual supplier coverage; uncovered stages remain explicit data/identity gaps requiring completion, never assumed zero.

- Selected flow: Fixed-site narrowband satellite Internet access service
- Flow property / unit: Time / h
- Amount rule: Attributed quantity per reference flow from the linked collection protocol and declared lifecycle model.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_supplier`
- Sources: `itu-l1410-2024`; `arcep-ict-gap-2023`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_satellite_access)
  - Upper: max(H_satellite_access)
  - Unit: h
  - Basis: Per reference flow, independently screened by qa_matched_records for satellite_access
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Purchased Internet transit traffic (`internet_transit`)

Calculation rules: `normalize_account`. Record provider-native traffic/header/direction units and actual octet conversion. Complete traffic factors and separately purchased port baseline must not duplicate; per-GB data alone does not establish a zero-use port burden.

- Selected flow: Internet transit service, one decimal GB at declared handover
- Flow property / unit: Number of items / Item(s)
- Amount rule: Attributed quantity per reference flow from the linked collection protocol and declared lifecycle model.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_supplier`
- Sources: `itu-l1410-2024`

###### Purchased Internet transit port availability (`transit_availability`)

Calculation rules: `normalize_account`. For actual reserved/shared port capacity and SLA, including zero traffic. Use only a baseline not already in a complete transit/access supplier inventory; preserve native configuration and actual hours.

- Selected flow: Internet transit port availability service
- Flow property / unit: Time / h
- Amount rule: Attributed quantity per reference flow from the linked collection protocol and declared lifecycle model.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_supplier`
- Sources: `itu-l1410-2024`

#### Outputs

##### Product flows

###### Annual narrowband account output (`access_service`)

Fixed reference output is1 Item(s); never allocate it or divide it by U again. The observed annual account function includes actual zero-use entitlements and bundle profile.

- Selected flow: Annual narrowband Internet access account service
- Flow property / unit: Number of items / Item(s)
- Amount rule: 1 Item(s)
- Value mode: Fixed value (`fixed_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Collection protocol: `cp_access`
- Sources: `itu-l1410-2024`

###### Recovered R410A bulk product export (`recovered_r410a`)

Calculation rules: `normalize_account`. Only separately recovered bulk gas accepted as reusable product. Internal storage transfers and charge remaining inside departing equipment are not a second gas export. No automatic avoided-production credit.

- Selected flow: Recovered refrigerant R410A
- Flow property / unit: Mass / kg
- Amount rule: Attributed quantity per reference flow from the linked collection protocol and declared lifecycle model.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_cooling`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_recovered_r410a)
  - Upper: max(H_recovered_r410a)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for recovered_r410a
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

##### Waste flows

###### Recovered R410A bulk waste export (`waste_r410a`)

Calculation rules: `normalize_account`. Actual separately exported waste for reclamation/destruction; charged-equipment exit is a separate contained-mass movement unless gas was recovered before exit. Later treatment release is not onsite leakage.

- Selected flow: Waste refrigerant R410A
- Flow property / unit: Mass / kg
- Amount rule: Attributed quantity per reference flow from the linked collection protocol and declared lifecycle model.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_cooling`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_waste_r410a)
  - Upper: max(H_waste_r410a)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for waste_r410a
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Cooling blowdown (`cooling_blowdown`)

Calculation rules: `water_balance`; `normalize_account`. Wastewater sent to treatment, separate from evaporated water and liquid drift; not a direct elementary discharge.

- Selected flow: Cooling tower blowdown wastewater
- Flow property / unit: Volume / m3
- Amount rule: Attributed quantity per reference flow from the linked collection protocol and declared lifecycle model.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_cooling`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_cooling_blowdown)
  - Upper: max(H_cooling_blowdown)
  - Unit: m3
  - Basis: Per reference flow, independently screened by qa_matched_records for cooling_blowdown
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

##### Elementary flows

###### Cooling evaporation (`water_vapour`)

Calculation rules: `water_balance`; `normalize_account`. Water-only mass, with measured density/composition/storage and all other water outputs supported. Unknown loss is not automatically evaporation; material chemicals in drift are separate species.

- Selected flow: Water vapour, to air
- Flow property / unit: Mass / kg
- Amount rule: Attributed quantity per reference flow from the linked collection protocol and declared lifecycle model.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_cooling`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_water_vapour)
  - Upper: max(H_water_vapour)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for water_vapour
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Cooling droplet drift (`water_drift`)

Calculation rules: `water_balance`; `normalize_account`. Water-only mass, with measured density/composition/storage and all other water outputs supported. Unknown loss is not automatically evaporation; material chemicals in drift are separate species.

- Selected flow: Water droplets, to air
- Flow property / unit: Mass / kg
- Amount rule: Attributed quantity per reference flow from the linked collection protocol and declared lifecycle model.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_cooling`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_water_drift)
  - Upper: max(H_water_drift)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for water_drift
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Generator CO2 (`diesel_co2`)

Calculation rules: `combustion_species`; `normalize_account`. Use actual engine/load/control-specific measurement or supported species factor and raw fuel consumption. Do not duplicate upstream electricity-generation emissions.

- Selected flow: Carbon dioxide, fossil, to air
- Flow property / unit: Mass / kg
- Amount rule: Attributed quantity per reference flow from the linked collection protocol and declared lifecycle model.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_fuel`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_diesel_co2)
  - Upper: max(H_diesel_co2)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for diesel_co2
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Generator NOx (`diesel_nox`)

Calculation rules: `combustion_species`; `normalize_account`. Use actual engine/load/control-specific measurement or supported species factor and raw fuel consumption. Do not duplicate upstream electricity-generation emissions.

- Selected flow: Nitrogen oxides, as NO2, to air
- Flow property / unit: Mass / kg
- Amount rule: Attributed quantity per reference flow from the linked collection protocol and declared lifecycle model.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_fuel`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_diesel_nox)
  - Upper: max(H_diesel_nox)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for diesel_nox
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Generator PM2.5 (`diesel_pm25`)

Calculation rules: `combustion_species`; `normalize_account`. Use actual engine/load/control-specific measurement or supported species factor and raw fuel consumption. Do not duplicate upstream electricity-generation emissions.

- Selected flow: Particulate matter, below 2.5 micrometres, to air
- Flow property / unit: Mass / kg
- Amount rule: Attributed quantity per reference flow from the linked collection protocol and declared lifecycle model.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_fuel`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_diesel_pm25)
  - Upper: max(H_diesel_pm25)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for diesel_pm25
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### HFC-32 release (`hfc32_air`)

Calculation rules: `refrigerant_release`; `normalize_account`. Use actual whole-boundary release and complete released-mixture fractions, finite/nonnegative and closing to1; chemical mass is not CO2-equivalent mass.

- Selected flow: Difluoromethane (HFC-32), to air
- Flow property / unit: Mass / kg
- Amount rule: Attributed quantity per reference flow from the linked collection protocol and declared lifecycle model.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_cooling`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_hfc32_air)
  - Upper: max(H_hfc32_air)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for hfc32_air
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### HFC-125 release (`hfc125_air`)

Calculation rules: `refrigerant_release`; `normalize_account`. Use actual whole-boundary release and complete released-mixture fractions, finite/nonnegative and closing to1; chemical mass is not CO2-equivalent mass.

- Selected flow: Pentafluoroethane (HFC-125), to air
- Flow property / unit: Mass / kg
- Amount rule: Attributed quantity per reference flow from the linked collection protocol and declared lifecycle model.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_cooling`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_hfc125_air)
  - Upper: max(H_hfc125_air)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for hfc125_air
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

### Process: Access-network capital and EOL (`assets`)

#### Inputs

##### Product flows

###### ISP packet router calendar-life equivalent (`isp_router_asset`)

Calculation rules: `asset_overlap_equivalents`; `normalize_account`. Actual routing model and port configuration, with complete hardware count once across functions. Only the actual observed-year holding overlap contributes. Integrated/supplier packages are mutually exclusive.

- Selected flow: ISP packet router
- Flow property / unit: Number of items / Item(s)
- Amount rule: Attributed quantity per reference flow from the linked collection protocol and declared lifecycle model.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`

###### Internet remote-access concentrator calendar-life equivalent (`access_concentrator_asset`)

Calculation rules: `asset_overlap_equivalents`; `normalize_account`. Actual dial-up/ISDN/authentication termination where owned; exclude complete carrier/supplier included nodes. Only the actual observed-year holding overlap contributes. Integrated/supplier packages are mutually exclusive.

- Selected flow: Internet remote-access concentrator
- Flow property / unit: Number of items / Item(s)
- Amount rule: Attributed quantity per reference flow from the linked collection protocol and declared lifecycle model.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`

###### DSL access multiplexer (DSLAM) calendar-life equivalent (`dslam_asset`)

Calculation rules: asset_overlap_equivalents; normalize_account. Actual separate DSLAM chassis/line-card configuration and shared ports; an integrated MSAN containing this function is not a second DSLAM asset. Include only actual own/leased infrastructure serving an eligible sub256kbit/s Internet profile; record physical ID, actual configuration, measured kg/Item(s), life and observed-year overlap. Complete wholesale access may replace these owned stages only with verified node/lifecycle coverage; uncovered stages remain gaps, never zero. No default topology, mass or power is supplied.

- Selected flow: DSL access multiplexer (DSLAM)
- Flow property / unit: Number of items / Item(s)
- Amount rule: Attributed quantity per reference flow from the linked records and explicit capital/EOL stage model.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Scenario-specific (`scenario_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_dslam_asset)
  - Upper: max(H_dslam_asset)
  - Unit: Item(s)
  - Basis: Per reference flow, independently screened by qa_matched_records for dslam_asset
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Multiservice access node (MSAN) calendar-life equivalent (`msan_asset`)

Calculation rules: asset_overlap_equivalents; normalize_account. Actual integrated MSAN package, with DSL/ISDN/voice/data functions and complete physical sharing; exclude already-counted concentrator, router or DSLAM components. Include only actual own/leased infrastructure serving an eligible sub256kbit/s Internet profile; record physical ID, actual configuration, measured kg/Item(s), life and observed-year overlap. Complete wholesale access may replace these owned stages only with verified node/lifecycle coverage; uncovered stages remain gaps, never zero. No default topology, mass or power is supplied.

- Selected flow: Multiservice access node (MSAN)
- Flow property / unit: Number of items / Item(s)
- Amount rule: Attributed quantity per reference flow from the linked records and explicit capital/EOL stage model.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Scenario-specific (`scenario_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_msan_asset)
  - Upper: max(H_msan_asset)
  - Unit: Item(s)
  - Basis: Per reference flow, independently screened by qa_matched_records for msan_asset
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Cable modem termination system (CMTS) calendar-life equivalent (`cmts_asset`)

Calculation rules: asset_overlap_equivalents; normalize_account. Actual separate CMTS access termination, with port/channel configuration; not an additional asset when integrated in the counted CCAP. Include only actual own/leased infrastructure serving an eligible sub256kbit/s Internet profile; record physical ID, actual configuration, measured kg/Item(s), life and observed-year overlap. Complete wholesale access may replace these owned stages only with verified node/lifecycle coverage; uncovered stages remain gaps, never zero. No default topology, mass or power is supplied.

- Selected flow: Cable modem termination system (CMTS)
- Flow property / unit: Number of items / Item(s)
- Amount rule: Attributed quantity per reference flow from the linked records and explicit capital/EOL stage model.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Scenario-specific (`scenario_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_cmts_asset)
  - Upper: max(H_cmts_asset)
  - Unit: Item(s)
  - Basis: Per reference flow, independently screened by qa_matched_records for cmts_asset
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Converged cable access platform (CCAP) calendar-life equivalent (`ccap_asset`)

Calculation rules: asset_overlap_equivalents; normalize_account. Actual integrated CCAP hardware and capacity share; included CMTS/chassis/line cards are not separate complete assets. Include only actual own/leased infrastructure serving an eligible sub256kbit/s Internet profile; record physical ID, actual configuration, measured kg/Item(s), life and observed-year overlap. Complete wholesale access may replace these owned stages only with verified node/lifecycle coverage; uncovered stages remain gaps, never zero. No default topology, mass or power is supplied.

- Selected flow: Converged cable access platform (CCAP)
- Flow property / unit: Number of items / Item(s)
- Amount rule: Attributed quantity per reference flow from the linked records and explicit capital/EOL stage model.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Scenario-specific (`scenario_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_ccap_asset)
  - Upper: max(H_ccap_asset)
  - Unit: Item(s)
  - Basis: Per reference flow, independently screened by qa_matched_records for ccap_asset
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### HFC optical node calendar-life equivalent (`hfc_node_asset`)

Calculation rules: asset_overlap_equivalents; normalize_account. Actual HFC optical/electrical access node outside a complete supplier/chassis package; record node and RF/optical configuration without assuming a default HFC topology. Include only actual own/leased infrastructure serving an eligible sub256kbit/s Internet profile; record physical ID, actual configuration, measured kg/Item(s), life and observed-year overlap. Complete wholesale access may replace these owned stages only with verified node/lifecycle coverage; uncovered stages remain gaps, never zero. No default topology, mass or power is supplied.

- Selected flow: HFC optical node
- Flow property / unit: Number of items / Item(s)
- Amount rule: Attributed quantity per reference flow from the linked records and explicit capital/EOL stage model.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Scenario-specific (`scenario_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_hfc_node_asset)
  - Upper: max(H_hfc_node_asset)
  - Unit: Item(s)
  - Basis: Per reference flow, independently screened by qa_matched_records for hfc_node_asset
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### PON optical line terminal (OLT) calendar-life equivalent (`pon_olt_asset`)

Calculation rules: asset_overlap_equivalents; normalize_account. Actual OLT chassis/ports and PON configuration, shared across all provisioned services; a modern physical line rate does not change the proven narrowband subscriber profile. Include only actual own/leased infrastructure serving an eligible sub256kbit/s Internet profile; record physical ID, actual configuration, measured kg/Item(s), life and observed-year overlap. Complete wholesale access may replace these owned stages only with verified node/lifecycle coverage; uncovered stages remain gaps, never zero. No default topology, mass or power is supplied.

- Selected flow: PON optical line terminal (OLT)
- Flow property / unit: Number of items / Item(s)
- Amount rule: Attributed quantity per reference flow from the linked records and explicit capital/EOL stage model.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Scenario-specific (`scenario_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_pon_olt_asset)
  - Upper: max(H_pon_olt_asset)
  - Unit: Item(s)
  - Basis: Per reference flow, independently screened by qa_matched_records for pon_olt_asset
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Active Ethernet access switch calendar-life equivalent (`ethernet_access_switch_asset`)

Calculation rules: asset_overlap_equivalents; normalize_account. Actual active-Ethernet access switch and capacity/port configuration, distinct from routing or integrated chassis already counted. Include only actual own/leased infrastructure serving an eligible sub256kbit/s Internet profile; record physical ID, actual configuration, measured kg/Item(s), life and observed-year overlap. Complete wholesale access may replace these owned stages only with verified node/lifecycle coverage; uncovered stages remain gaps, never zero. No default topology, mass or power is supplied.

- Selected flow: Active Ethernet access switch
- Flow property / unit: Number of items / Item(s)
- Amount rule: Attributed quantity per reference flow from the linked records and explicit capital/EOL stage model.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Scenario-specific (`scenario_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_ethernet_access_switch_asset)
  - Upper: max(H_ethernet_access_switch_asset)
  - Unit: Item(s)
  - Basis: Per reference flow, independently screened by qa_matched_records for ethernet_access_switch_asset
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Twisted-pair copper telecommunications cable calendar-life equivalent (`copper_cable_asset`)

Calculation rules: `asset_overlap_equivalents`; `normalize_account`. Actual eligible wired access; collect cable metres/pair count/gauge and kg/m, not conductor-metres. Avoid upstream carrier-line duplication. Only the actual observed-year holding overlap contributes. Integrated/supplier packages are mutually exclusive.

- Selected flow: Twisted-pair copper telecommunications cable
- Flow property / unit: Length / m
- Amount rule: Attributed quantity per reference flow from the linked collection protocol and declared lifecycle model.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`

###### Coaxial telecommunications cable calendar-life equivalent (`coaxial_cable_asset`)

Calculation rules: `asset_overlap_equivalents`; `normalize_account`. Only a proven narrowband service profile on this physical route; a cable technology name or slow test is not eligibility evidence. Only the actual observed-year holding overlap contributes. Integrated/supplier packages are mutually exclusive.

- Selected flow: Coaxial telecommunications cable
- Flow property / unit: Length / m
- Amount rule: Attributed quantity per reference flow from the linked collection protocol and declared lifecycle model.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`

###### Optical fibre cable calendar-life equivalent (`fibre_cable_asset`)

Calculation rules: `asset_overlap_equivalents`; `normalize_account`. Actual access/backhaul used by narrowband accounts, with capacity sharing and supplier boundaries declared. Only the actual observed-year holding overlap contributes. Integrated/supplier packages are mutually exclusive.

- Selected flow: Optical fibre cable
- Flow property / unit: Length / m
- Amount rule: Attributed quantity per reference flow from the linked collection protocol and declared lifecycle model.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`

###### Fixed-wireless Internet access base station calendar-life equivalent (`fixed_radio_asset`)

Calculation rules: `asset_overlap_equivalents`; `normalize_account`. Actual fixed-wireless narrowband access, not automatic inclusion of mobile-data subscription resources as a reference product. Only the actual observed-year holding overlap contributes. Integrated/supplier packages are mutually exclusive.

- Selected flow: Fixed-wireless Internet access base station
- Flow property / unit: Number of items / Item(s)
- Amount rule: Attributed quantity per reference flow from the linked collection protocol and declared lifecycle model.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_fixed_radio_asset)
  - Upper: max(H_fixed_radio_asset)
  - Unit: Item(s)
  - Basis: Per reference flow, independently screened by qa_matched_records for fixed_radio_asset
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Microwave backhaul transceiver calendar-life equivalent (`microwave_radio_asset`)

Calculation rules: `asset_overlap_equivalents`; `normalize_account`. Actual shared backhaul only; do not duplicate radio/site packages already within provider service. Only the actual observed-year holding overlap contributes. Integrated/supplier packages are mutually exclusive.

- Selected flow: Microwave backhaul transceiver
- Flow property / unit: Number of items / Item(s)
- Amount rule: Attributed quantity per reference flow from the linked collection protocol and declared lifecycle model.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`

###### Stationary lead-acid battery calendar-life equivalent (`lead_battery_asset`)

Calculation rules: `asset_overlap_equivalents`; `normalize_account`. This actual backup chemistry only; kg stock is not multiplied by kg/Item(s) again. Only the actual observed-year holding overlap contributes. Integrated/supplier packages are mutually exclusive.

- Selected flow: Stationary lead-acid battery
- Flow property / unit: Mass / kg
- Amount rule: Attributed quantity per reference flow from the linked collection protocol and declared lifecycle model.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`

###### Steel telecommunications tower calendar-life equivalent (`steel_tower_asset`)

Calculation rules: `asset_overlap_equivalents`; `normalize_account`. Actual site tower outside another complete asset/provider package. Only the actual observed-year holding overlap contributes. Integrated/supplier packages are mutually exclusive.

- Selected flow: Steel telecommunications tower
- Flow property / unit: Mass / kg
- Amount rule: Attributed quantity per reference flow from the linked collection protocol and declared lifecycle model.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_steel_tower_asset)
  - Upper: max(H_steel_tower_asset)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for steel_tower_asset
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Reinforced concrete radio-tower foundation calendar-life equivalent (`foundation_asset`)

Calculation rules: `asset_overlap_equivalents`; `normalize_account`. Actual foundation volume and kg/m3, with reinforcing steel included once in the complete foundation LCI. Only the actual observed-year holding overlap contributes. Integrated/supplier packages are mutually exclusive.

- Selected flow: Reinforced concrete radio-tower foundation
- Flow property / unit: Volume / m3
- Amount rule: Attributed quantity per reference flow from the linked collection protocol and declared lifecycle model.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`

###### Initial capital road freight, tonne-km basis (`capital_road_tkm`)

Calculation rules: capital_stage_attribution; normalize_account. Use actual initial equipment/cohort loads and route, matching a native tonne-km LCI; count only shipment stage outside complete supplier delivery. Alternative vehicle-km basis is mutually exclusive for the same haul. capital_stage_attribution assigns full stage quantities to actual linked cohorts before the matching life/observed-event factor, then one annual allocation and one account normalization.

- Selected flow: Road freight transport by heavy goods vehicle, tonne-km basis
- Flow property / unit: Transport / tkm
- Amount rule: Attributed quantity per reference flow from the linked records and explicit capital/EOL stage model.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Scenario-specific (`scenario_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_capital_stages`
- Sources: `itu-l1410-2024`

###### Initial capital road freight, vehicle-km basis (`capital_road_vkm`)

Calculation rules: capital_stage_attribution; normalize_account. Only actual native vehicle-km with documented load allocation and included empty/return legs; no automatic tonne-km conversion or default vehicle load. capital_stage_attribution assigns full stage quantities to actual linked cohorts before the matching life/observed-event factor, then one annual allocation and one account normalization.

- Selected flow: Road freight transport by heavy goods vehicle, vehicle-km basis
- Flow property / unit: Vehicle distance / vehicle-km
- Amount rule: Attributed quantity per reference flow from the linked records and explicit capital/EOL stage model.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Scenario-specific (`scenario_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_capital_stages`
- Sources: `itu-l1410-2024`

###### Initial capital sea freight (`capital_sea_freight`)

Calculation rules: capital_stage_attribution; normalize_account. Only actual initial sea shipment and matching native service, with measured load and route and provider port/return-leg scope. Container counts are not converted by an invented payload. capital_stage_attribution assigns full stage quantities to actual linked cohorts before the matching life/observed-event factor, then one annual allocation and one account normalization.

- Selected flow: Sea freight transport by container ship
- Flow property / unit: Transport / tkm
- Amount rule: Attributed quantity per reference flow from the linked records and explicit capital/EOL stage model.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Scenario-specific (`scenario_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_capital_stages`
- Sources: `itu-l1410-2024`

###### Initial capital air freight (`capital_air_freight`)

Calculation rules: capital_stage_attribution; normalize_account. Only actual initial air shipment with measured cargo and route and matching provider boundary; no default distance, load or emission factor. capital_stage_attribution assigns full stage quantities to actual linked cohorts before the matching life/observed-event factor, then one annual allocation and one account normalization.

- Selected flow: Air freight transport by cargo aircraft
- Flow property / unit: Transport / tkm
- Amount rule: Attributed quantity per reference flow from the linked records and explicit capital/EOL stage model.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Scenario-specific (`scenario_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_capital_stages`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_capital_air_freight)
  - Upper: max(H_capital_air_freight)
  - Unit: tkm
  - Basis: Per reference flow, independently screened by qa_matched_records for capital_air_freight
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Capital installation, configured-job basis (`capital_install_job`)

Calculation rules: capital_stage_attribution; normalize_account. Only actual native configured installation job and a matching complete installation LCI, including declared materials/tools/energy/travel. Alternative installer-hour or own-resource mode replaces overlapping stages; uncovered installation resources remain a gap. capital_stage_attribution assigns full stage quantities to actual linked cohorts before the matching life/observed-event factor, then one annual allocation and one account normalization.

- Selected flow: Telecommunications equipment installation service, one configured job
- Flow property / unit: Number of items / Item(s)
- Amount rule: Attributed quantity per reference flow from the linked records and explicit capital/EOL stage model.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Scenario-specific (`scenario_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_capital_stages`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_capital_install_job)
  - Upper: max(H_capital_install_job)
  - Unit: Item(s)
  - Basis: Per reference flow, independently screened by qa_matched_records for capital_install_job
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Capital installation, installer-hour basis (`capital_install_hour`)

Calculation rules: capital_stage_attribution; normalize_account. Only provider/foreground LCI genuinely expressed per actual installer-hour with configuration and complete stage scope. Hours are not a stand-alone environmental factor; do not invent job-to-hour conversion or add a complete overlapping job dataset. capital_stage_attribution assigns full stage quantities to actual linked cohorts before the matching life/observed-event factor, then one annual allocation and one account normalization.

- Selected flow: Telecommunications equipment installation service, one installer-hour
- Flow property / unit: Time / h
- Amount rule: Attributed quantity per reference flow from the linked records and explicit capital/EOL stage model.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Scenario-specific (`scenario_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_capital_stages`
- Sources: `itu-l1410-2024`

###### Initial installation crew travel (`capital_install_travel`)

Calculation rules: capital_stage_attribution; normalize_account. Only measured initial installation crew travel outside complete installation/provider inventory, not recurring annual maintenance. Actual passengers/route support person-km; no default occupancy. capital_stage_attribution assigns full stage quantities to actual linked cohorts before the matching life/observed-event factor, then one annual allocation and one account normalization.

- Selected flow: Passenger transport by diesel passenger car
- Flow property / unit: Transport / person-km
- Amount rule: Attributed quantity per reference flow from the linked records and explicit capital/EOL stage model.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Scenario-specific (`scenario_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_capital_stages`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_capital_install_travel)
  - Upper: max(H_capital_install_travel)
  - Unit: person-km
  - Basis: Per reference flow, independently screened by qa_matched_records for capital_install_travel
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### EOL road transport, tonne-km basis (`eol_road_tkm`)

Calculation rules: capital_stage_attribution; normalize_account. Match actual or evidenced EOL collection/treatment route to the declared EOL model and native tonne-km unit. Supplier treatment already including this transport excludes this duplicate row. capital_stage_attribution assigns full stage quantities to actual linked cohorts before the matching life/observed-event factor, then one annual allocation and one account normalization.

- Selected flow: EOL road freight transport by heavy goods vehicle, tonne-km basis
- Flow property / unit: Transport / tkm
- Amount rule: Attributed quantity per reference flow from the linked records and explicit capital/EOL stage model.
- Value mode: Modelled estimate (`modelled_estimate`)
- Specificity: Scenario-specific (`scenario_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol: `cp_capital_stages`
- Sources: `itu-l1410-2024`

###### EOL road transport, vehicle-km basis (`eol_road_vkm`)

Calculation rules: capital_stage_attribution; normalize_account. Alternative actual native vehicle-km for the same EOL stage, with load/route/return-leg evidence; never add to a tonne-km or complete treatment model covering the same haul. capital_stage_attribution assigns full stage quantities to actual linked cohorts before the matching life/observed-event factor, then one annual allocation and one account normalization.

- Selected flow: EOL road freight transport by heavy goods vehicle, vehicle-km basis
- Flow property / unit: Vehicle distance / vehicle-km
- Amount rule: Attributed quantity per reference flow from the linked records and explicit capital/EOL stage model.
- Value mode: Modelled estimate (`modelled_estimate`)
- Specificity: Scenario-specific (`scenario_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol: `cp_capital_stages`
- Sources: `itu-l1410-2024`

#### Outputs

##### Waste flows

###### Attributed ISP packet router EOL (`waste_isp_router`)

Calculation rules: `asset_overlap_equivalents`; `normalize_account`. Default is a modelled lifetime-attributed EOL equivalent from the same observed-year overlap, not a claim of physical waste handled that year. Retain actual retirement event dates/masses separately; never add them to already attributed/supplier-included EOL. Use measured kg/Item(s),kg/m or kg/m3 as appropriate, leaving kg stock unchanged.

- Selected flow: Waste ISP packet router
- Flow property / unit: Mass / kg
- Amount rule: Attributed quantity per reference flow from the linked collection protocol and declared lifecycle model.
- Value mode: Modelled estimate (`modelled_estimate`)
- Specificity: Scenario-specific (`scenario_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_waste_isp_router)
  - Upper: max(H_waste_isp_router)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for waste_isp_router
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Attributed internet remote-access concentrator EOL (`waste_access_concentrator`)

Calculation rules: `asset_overlap_equivalents`; `normalize_account`. Default is a modelled lifetime-attributed EOL equivalent from the same observed-year overlap, not a claim of physical waste handled that year. Retain actual retirement event dates/masses separately; never add them to already attributed/supplier-included EOL. Use measured kg/Item(s),kg/m or kg/m3 as appropriate, leaving kg stock unchanged.

- Selected flow: Waste internet remote-access concentrator
- Flow property / unit: Mass / kg
- Amount rule: Attributed quantity per reference flow from the linked collection protocol and declared lifecycle model.
- Value mode: Modelled estimate (`modelled_estimate`)
- Specificity: Scenario-specific (`scenario_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_waste_access_concentrator)
  - Upper: max(H_waste_access_concentrator)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for waste_access_concentrator
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Attributed DSL access multiplexer (DSLAM) EOL (`waste_dslam`)

Calculation rules: asset_overlap_equivalents; normalize_account. Modelled lifetime-attributed EOL equivalent for the same actual physical cohort and observed-year life factor, with measured kg/Item(s). Separate real retirement dates/masses from this equivalent, and do not add supplier-integrated EOL or duplicate integrated chassis.

- Selected flow: Waste DSL access multiplexer (DSLAM)
- Flow property / unit: Mass / kg
- Amount rule: Attributed quantity per reference flow from the linked records and explicit capital/EOL stage model.
- Value mode: Modelled estimate (`modelled_estimate`)
- Specificity: Scenario-specific (`scenario_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_waste_dslam)
  - Upper: max(H_waste_dslam)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for waste_dslam
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Attributed Multiservice access node (MSAN) EOL (`waste_msan`)

Calculation rules: asset_overlap_equivalents; normalize_account. Modelled lifetime-attributed EOL equivalent for the same actual physical cohort and observed-year life factor, with measured kg/Item(s). Separate real retirement dates/masses from this equivalent, and do not add supplier-integrated EOL or duplicate integrated chassis.

- Selected flow: Waste Multiservice access node (MSAN)
- Flow property / unit: Mass / kg
- Amount rule: Attributed quantity per reference flow from the linked records and explicit capital/EOL stage model.
- Value mode: Modelled estimate (`modelled_estimate`)
- Specificity: Scenario-specific (`scenario_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_waste_msan)
  - Upper: max(H_waste_msan)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for waste_msan
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Attributed Cable modem termination system (CMTS) EOL (`waste_cmts`)

Calculation rules: asset_overlap_equivalents; normalize_account. Modelled lifetime-attributed EOL equivalent for the same actual physical cohort and observed-year life factor, with measured kg/Item(s). Separate real retirement dates/masses from this equivalent, and do not add supplier-integrated EOL or duplicate integrated chassis.

- Selected flow: Waste Cable modem termination system (CMTS)
- Flow property / unit: Mass / kg
- Amount rule: Attributed quantity per reference flow from the linked records and explicit capital/EOL stage model.
- Value mode: Modelled estimate (`modelled_estimate`)
- Specificity: Scenario-specific (`scenario_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_waste_cmts)
  - Upper: max(H_waste_cmts)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for waste_cmts
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Attributed Converged cable access platform (CCAP) EOL (`waste_ccap`)

Calculation rules: asset_overlap_equivalents; normalize_account. Modelled lifetime-attributed EOL equivalent for the same actual physical cohort and observed-year life factor, with measured kg/Item(s). Separate real retirement dates/masses from this equivalent, and do not add supplier-integrated EOL or duplicate integrated chassis.

- Selected flow: Waste Converged cable access platform (CCAP)
- Flow property / unit: Mass / kg
- Amount rule: Attributed quantity per reference flow from the linked records and explicit capital/EOL stage model.
- Value mode: Modelled estimate (`modelled_estimate`)
- Specificity: Scenario-specific (`scenario_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_waste_ccap)
  - Upper: max(H_waste_ccap)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for waste_ccap
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Attributed HFC optical node EOL (`waste_hfc_node`)

Calculation rules: asset_overlap_equivalents; normalize_account. Modelled lifetime-attributed EOL equivalent for the same actual physical cohort and observed-year life factor, with measured kg/Item(s). Separate real retirement dates/masses from this equivalent, and do not add supplier-integrated EOL or duplicate integrated chassis.

- Selected flow: Waste HFC optical node
- Flow property / unit: Mass / kg
- Amount rule: Attributed quantity per reference flow from the linked records and explicit capital/EOL stage model.
- Value mode: Modelled estimate (`modelled_estimate`)
- Specificity: Scenario-specific (`scenario_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_waste_hfc_node)
  - Upper: max(H_waste_hfc_node)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for waste_hfc_node
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Attributed PON optical line terminal (OLT) EOL (`waste_pon_olt`)

Calculation rules: asset_overlap_equivalents; normalize_account. Modelled lifetime-attributed EOL equivalent for the same actual physical cohort and observed-year life factor, with measured kg/Item(s). Separate real retirement dates/masses from this equivalent, and do not add supplier-integrated EOL or duplicate integrated chassis.

- Selected flow: Waste PON optical line terminal (OLT)
- Flow property / unit: Mass / kg
- Amount rule: Attributed quantity per reference flow from the linked records and explicit capital/EOL stage model.
- Value mode: Modelled estimate (`modelled_estimate`)
- Specificity: Scenario-specific (`scenario_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_waste_pon_olt)
  - Upper: max(H_waste_pon_olt)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for waste_pon_olt
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Attributed Active Ethernet access switch EOL (`waste_ethernet_access_switch`)

Calculation rules: asset_overlap_equivalents; normalize_account. Modelled lifetime-attributed EOL equivalent for the same actual physical cohort and observed-year life factor, with measured kg/Item(s). Separate real retirement dates/masses from this equivalent, and do not add supplier-integrated EOL or duplicate integrated chassis.

- Selected flow: Waste Active Ethernet access switch
- Flow property / unit: Mass / kg
- Amount rule: Attributed quantity per reference flow from the linked records and explicit capital/EOL stage model.
- Value mode: Modelled estimate (`modelled_estimate`)
- Specificity: Scenario-specific (`scenario_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_waste_ethernet_access_switch)
  - Upper: max(H_waste_ethernet_access_switch)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for waste_ethernet_access_switch
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Attributed twisted-pair copper telecommunications cable EOL (`waste_copper_cable`)

Calculation rules: `asset_overlap_equivalents`; `normalize_account`. Default is a modelled lifetime-attributed EOL equivalent from the same observed-year overlap, not a claim of physical waste handled that year. Retain actual retirement event dates/masses separately; never add them to already attributed/supplier-included EOL. Use measured kg/Item(s),kg/m or kg/m3 as appropriate, leaving kg stock unchanged.

- Selected flow: Waste twisted-pair copper telecommunications cable
- Flow property / unit: Mass / kg
- Amount rule: Attributed quantity per reference flow from the linked collection protocol and declared lifecycle model.
- Value mode: Modelled estimate (`modelled_estimate`)
- Specificity: Scenario-specific (`scenario_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_waste_copper_cable)
  - Upper: max(H_waste_copper_cable)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for waste_copper_cable
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Attributed coaxial telecommunications cable EOL (`waste_coaxial_cable`)

Calculation rules: `asset_overlap_equivalents`; `normalize_account`. Default is a modelled lifetime-attributed EOL equivalent from the same observed-year overlap, not a claim of physical waste handled that year. Retain actual retirement event dates/masses separately; never add them to already attributed/supplier-included EOL. Use measured kg/Item(s),kg/m or kg/m3 as appropriate, leaving kg stock unchanged.

- Selected flow: Waste coaxial telecommunications cable
- Flow property / unit: Mass / kg
- Amount rule: Attributed quantity per reference flow from the linked collection protocol and declared lifecycle model.
- Value mode: Modelled estimate (`modelled_estimate`)
- Specificity: Scenario-specific (`scenario_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_waste_coaxial_cable)
  - Upper: max(H_waste_coaxial_cable)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for waste_coaxial_cable
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Attributed optical fibre cable EOL (`waste_fibre_cable`)

Calculation rules: `asset_overlap_equivalents`; `normalize_account`. Default is a modelled lifetime-attributed EOL equivalent from the same observed-year overlap, not a claim of physical waste handled that year. Retain actual retirement event dates/masses separately; never add them to already attributed/supplier-included EOL. Use measured kg/Item(s),kg/m or kg/m3 as appropriate, leaving kg stock unchanged.

- Selected flow: Waste optical fibre cable
- Flow property / unit: Mass / kg
- Amount rule: Attributed quantity per reference flow from the linked collection protocol and declared lifecycle model.
- Value mode: Modelled estimate (`modelled_estimate`)
- Specificity: Scenario-specific (`scenario_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_waste_fibre_cable)
  - Upper: max(H_waste_fibre_cable)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for waste_fibre_cable
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Attributed fixed-wireless internet access base station EOL (`waste_fixed_radio`)

Calculation rules: `asset_overlap_equivalents`; `normalize_account`. Default is a modelled lifetime-attributed EOL equivalent from the same observed-year overlap, not a claim of physical waste handled that year. Retain actual retirement event dates/masses separately; never add them to already attributed/supplier-included EOL. Use measured kg/Item(s),kg/m or kg/m3 as appropriate, leaving kg stock unchanged.

- Selected flow: Waste fixed-wireless internet access base station
- Flow property / unit: Mass / kg
- Amount rule: Attributed quantity per reference flow from the linked collection protocol and declared lifecycle model.
- Value mode: Modelled estimate (`modelled_estimate`)
- Specificity: Scenario-specific (`scenario_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_waste_fixed_radio)
  - Upper: max(H_waste_fixed_radio)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for waste_fixed_radio
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Attributed microwave backhaul transceiver EOL (`waste_microwave_radio`)

Calculation rules: `asset_overlap_equivalents`; `normalize_account`. Default is a modelled lifetime-attributed EOL equivalent from the same observed-year overlap, not a claim of physical waste handled that year. Retain actual retirement event dates/masses separately; never add them to already attributed/supplier-included EOL. Use measured kg/Item(s),kg/m or kg/m3 as appropriate, leaving kg stock unchanged.

- Selected flow: Waste microwave backhaul transceiver
- Flow property / unit: Mass / kg
- Amount rule: Attributed quantity per reference flow from the linked collection protocol and declared lifecycle model.
- Value mode: Modelled estimate (`modelled_estimate`)
- Specificity: Scenario-specific (`scenario_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_waste_microwave_radio)
  - Upper: max(H_waste_microwave_radio)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for waste_microwave_radio
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Attributed stationary lead-acid battery EOL (`waste_lead_battery`)

Calculation rules: `asset_overlap_equivalents`; `normalize_account`. Default is a modelled lifetime-attributed EOL equivalent from the same observed-year overlap, not a claim of physical waste handled that year. Retain actual retirement event dates/masses separately; never add them to already attributed/supplier-included EOL. Use measured kg/Item(s),kg/m or kg/m3 as appropriate, leaving kg stock unchanged.

- Selected flow: Waste stationary lead-acid battery
- Flow property / unit: Mass / kg
- Amount rule: Attributed quantity per reference flow from the linked collection protocol and declared lifecycle model.
- Value mode: Modelled estimate (`modelled_estimate`)
- Specificity: Scenario-specific (`scenario_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_waste_lead_battery)
  - Upper: max(H_waste_lead_battery)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for waste_lead_battery
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Attributed steel telecommunications tower EOL (`waste_steel_tower`)

Calculation rules: `asset_overlap_equivalents`; `normalize_account`. Default is a modelled lifetime-attributed EOL equivalent from the same observed-year overlap, not a claim of physical waste handled that year. Retain actual retirement event dates/masses separately; never add them to already attributed/supplier-included EOL. Use measured kg/Item(s),kg/m or kg/m3 as appropriate, leaving kg stock unchanged.

- Selected flow: Waste steel telecommunications tower
- Flow property / unit: Mass / kg
- Amount rule: Attributed quantity per reference flow from the linked collection protocol and declared lifecycle model.
- Value mode: Modelled estimate (`modelled_estimate`)
- Specificity: Scenario-specific (`scenario_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_waste_steel_tower)
  - Upper: max(H_waste_steel_tower)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for waste_steel_tower
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Attributed reinforced concrete radio-tower foundation EOL (`waste_foundation`)

Calculation rules: `asset_overlap_equivalents`; `normalize_account`. Default is a modelled lifetime-attributed EOL equivalent from the same observed-year overlap, not a claim of physical waste handled that year. Retain actual retirement event dates/masses separately; never add them to already attributed/supplier-included EOL. Use measured kg/Item(s),kg/m or kg/m3 as appropriate, leaving kg stock unchanged.

- Selected flow: Waste reinforced concrete radio-tower foundation
- Flow property / unit: Mass / kg
- Amount rule: Attributed quantity per reference flow from the linked collection protocol and declared lifecycle model.
- Value mode: Modelled estimate (`modelled_estimate`)
- Specificity: Scenario-specific (`scenario_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_waste_foundation)
  - Upper: max(H_waste_foundation)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for waste_foundation
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

### Process: User access equipment and power (`user`)

#### Inputs

##### Product flows

###### Analog dial-up modem calendar-life equivalent (`analog_modem_asset`)

Calculation rules: `asset_overlap_equivalents`; `normalize_account`. Actual analog dial-up configuration and telephone interface, not assumed full-time circuit use. Only the actual observed-year holding overlap contributes. Integrated/supplier packages are mutually exclusive.

- Selected flow: Analog dial-up modem
- Flow property / unit: Number of items / Item(s)
- Amount rule: Attributed quantity per reference flow from the linked collection protocol and declared lifecycle model.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_user_assets`
- Sources: `itu-l1410-2024`

###### ISDN terminal adapter calendar-life equivalent (`isdn_adapter_asset`)

Calculation rules: `asset_overlap_equivalents`; `normalize_account`. Actual channel/bonding configuration and sub256kbit/s offered profile; no invented standard channel count or rate. Only the actual observed-year holding overlap contributes. Integrated/supplier packages are mutually exclusive.

- Selected flow: ISDN terminal adapter
- Flow property / unit: Number of items / Item(s)
- Amount rule: Attributed quantity per reference flow from the linked collection protocol and declared lifecycle model.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_user_assets`
- Sources: `itu-l1410-2024`

###### DSL modem calendar-life equivalent (`dsl_modem_asset`)

Calculation rules: `asset_overlap_equivalents`; `normalize_account`. Only a contract/configuration-proven narrowband service, not a congested or allowance-throttled broadband plan automatically relabelled. Only the actual observed-year holding overlap contributes. Integrated/supplier packages are mutually exclusive.

- Selected flow: DSL modem
- Flow property / unit: Number of items / Item(s)
- Amount rule: Attributed quantity per reference flow from the linked collection protocol and declared lifecycle model.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_user_assets`
- Sources: `itu-l1410-2024`

###### Coaxial Internet access modem calendar-life equivalent (`cable_modem_asset`)

Calculation rules: `asset_overlap_equivalents`; `normalize_account`. Actual offered narrowband plan and complete device package; exclude modem already integrated or supplier-included. Only the actual observed-year holding overlap contributes. Integrated/supplier packages are mutually exclusive.

- Selected flow: Coaxial Internet access modem
- Flow property / unit: Number of items / Item(s)
- Amount rule: Attributed quantity per reference flow from the linked collection protocol and declared lifecycle model.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_user_assets`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_cable_modem_asset)
  - Upper: max(H_cable_modem_asset)
  - Unit: Item(s)
  - Basis: Per reference flow, independently screened by qa_matched_records for cable_modem_asset
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Optical network terminal calendar-life equivalent (`optical_terminal_asset`)

Calculation rules: `asset_overlap_equivalents`; `normalize_account`. Only actual CPE serving the eligible rate profile; exclude integrated components counted elsewhere. Only the actual observed-year holding overlap contributes. Integrated/supplier packages are mutually exclusive.

- Selected flow: Optical network terminal
- Flow property / unit: Number of items / Item(s)
- Amount rule: Attributed quantity per reference flow from the linked collection protocol and declared lifecycle model.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_user_assets`
- Sources: `itu-l1410-2024`

###### Fixed-wireless Internet access terminal calendar-life equivalent (`wireless_terminal_asset`)

Calculation rules: `asset_overlap_equivalents`; `normalize_account`. Actual fixed/wireless access service type and configured narrowband profile; device type alone does not establish84133 exclusion/applicability. Only the actual observed-year holding overlap contributes. Integrated/supplier packages are mutually exclusive.

- Selected flow: Fixed-wireless Internet access terminal
- Flow property / unit: Number of items / Item(s)
- Amount rule: Attributed quantity per reference flow from the linked collection protocol and declared lifecycle model.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_user_assets`
- Sources: `itu-l1410-2024`

###### Fixed satellite earth terminal calendar-life equivalent (`satellite_terminal_asset`)

Calculation rules: `asset_overlap_equivalents`; `normalize_account`. Complete actual antenna/RF/modem package where not already included in purchased satellite access. Only the actual observed-year holding overlap contributes. Integrated/supplier packages are mutually exclusive.

- Selected flow: Fixed satellite earth terminal
- Flow property / unit: Number of items / Item(s)
- Amount rule: Attributed quantity per reference flow from the linked collection protocol and declared lifecycle model.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_user_assets`
- Sources: `itu-l1410-2024`; `arcep-ict-gap-2023`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_satellite_terminal_asset)
  - Upper: max(H_satellite_terminal_asset)
  - Unit: Item(s)
  - Basis: Per reference flow, independently screened by qa_matched_records for satellite_terminal_asset
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Desktop computer calendar-life equivalent (`desktop_asset`)

Calculation rules: `asset_overlap_equivalents`; `normalize_account`. Actual user access host, allocated across Internet access/bundled use and all other functions without duplicate device stock. Only the actual observed-year holding overlap contributes. Integrated/supplier packages are mutually exclusive.

- Selected flow: Desktop computer
- Flow property / unit: Number of items / Item(s)
- Amount rule: Attributed quantity per reference flow from the linked collection protocol and declared lifecycle model.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_user_assets`
- Sources: `itu-l1410-2024`

###### Laptop computer calendar-life equivalent (`laptop_asset`)

Calculation rules: `asset_overlap_equivalents`; `normalize_account`. Actual portable access host; mobility of the hardware does not by itself make a cellular mobile-data subscription. Only the actual observed-year holding overlap contributes. Integrated/supplier packages are mutually exclusive.

- Selected flow: Laptop computer
- Flow property / unit: Number of items / Item(s)
- Amount rule: Attributed quantity per reference flow from the linked collection protocol and declared lifecycle model.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_user_assets`
- Sources: `itu-l1410-2024`

###### User host and CPE electricity (`user_power`)

Calculation rules: `normalize_account`. Measure complete actual input/socket demand and active/idle states; divide shared host functions using evidenced use/availability, never the whole device independently for every feature. Include power-supply losses once. This UUID applies only to grid-average delivery below 1 kV in China (CN). Count generation, transmission, distribution and included losses once. For other locations or mixes retain measured demand and match a separate supply flow, leaving its identity unresolved until verified.

- Selected flow: Electricity, alternating current `50657322-939c-4829-a87b-47c093bfa6a7`
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` (Units of energy `93a60a57-a3c8-11da-a746-0800200c9a66`) / MJ
- Amount rule: Attributed quantity per reference flow from the linked collection protocol and declared lifecycle model.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_user_power`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_user_power)
  - Upper: max(H_user_power)
  - Unit: MJ
  - Basis: Per reference flow, independently screened by qa_matched_records for user_power
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

#### Outputs

##### Waste flows

###### Attributed analog dial-up modem EOL (`waste_analog_modem`)

Calculation rules: `asset_overlap_equivalents`; `normalize_account`. Default is a modelled lifetime-attributed EOL equivalent from the same observed-year overlap, not a claim of physical waste handled that year. Retain actual retirement event dates/masses separately; never add them to already attributed/supplier-included EOL. Use measured kg/Item(s),kg/m or kg/m3 as appropriate, leaving kg stock unchanged.

- Selected flow: Waste analog dial-up modem
- Flow property / unit: Mass / kg
- Amount rule: Attributed quantity per reference flow from the linked collection protocol and declared lifecycle model.
- Value mode: Modelled estimate (`modelled_estimate`)
- Specificity: Scenario-specific (`scenario_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol: `cp_user_assets`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_waste_analog_modem)
  - Upper: max(H_waste_analog_modem)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for waste_analog_modem
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Attributed ISDN terminal adapter EOL (`waste_isdn_adapter`)

Calculation rules: `asset_overlap_equivalents`; `normalize_account`. Default is a modelled lifetime-attributed EOL equivalent from the same observed-year overlap, not a claim of physical waste handled that year. Retain actual retirement event dates/masses separately; never add them to already attributed/supplier-included EOL. Use measured kg/Item(s),kg/m or kg/m3 as appropriate, leaving kg stock unchanged.

- Selected flow: Waste ISDN terminal adapter
- Flow property / unit: Mass / kg
- Amount rule: Attributed quantity per reference flow from the linked collection protocol and declared lifecycle model.
- Value mode: Modelled estimate (`modelled_estimate`)
- Specificity: Scenario-specific (`scenario_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol: `cp_user_assets`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_waste_isdn_adapter)
  - Upper: max(H_waste_isdn_adapter)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for waste_isdn_adapter
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Attributed DSL modem EOL (`waste_dsl_modem`)

Calculation rules: `asset_overlap_equivalents`; `normalize_account`. Default is a modelled lifetime-attributed EOL equivalent from the same observed-year overlap, not a claim of physical waste handled that year. Retain actual retirement event dates/masses separately; never add them to already attributed/supplier-included EOL. Use measured kg/Item(s),kg/m or kg/m3 as appropriate, leaving kg stock unchanged.

- Selected flow: Waste DSL modem
- Flow property / unit: Mass / kg
- Amount rule: Attributed quantity per reference flow from the linked collection protocol and declared lifecycle model.
- Value mode: Modelled estimate (`modelled_estimate`)
- Specificity: Scenario-specific (`scenario_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol: `cp_user_assets`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_waste_dsl_modem)
  - Upper: max(H_waste_dsl_modem)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for waste_dsl_modem
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Attributed coaxial internet access modem EOL (`waste_cable_modem`)

Calculation rules: `asset_overlap_equivalents`; `normalize_account`. Default is a modelled lifetime-attributed EOL equivalent from the same observed-year overlap, not a claim of physical waste handled that year. Retain actual retirement event dates/masses separately; never add them to already attributed/supplier-included EOL. Use measured kg/Item(s),kg/m or kg/m3 as appropriate, leaving kg stock unchanged.

- Selected flow: Waste coaxial internet access modem
- Flow property / unit: Mass / kg
- Amount rule: Attributed quantity per reference flow from the linked collection protocol and declared lifecycle model.
- Value mode: Modelled estimate (`modelled_estimate`)
- Specificity: Scenario-specific (`scenario_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol: `cp_user_assets`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_waste_cable_modem)
  - Upper: max(H_waste_cable_modem)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for waste_cable_modem
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Attributed optical network terminal EOL (`waste_optical_terminal`)

Calculation rules: `asset_overlap_equivalents`; `normalize_account`. Default is a modelled lifetime-attributed EOL equivalent from the same observed-year overlap, not a claim of physical waste handled that year. Retain actual retirement event dates/masses separately; never add them to already attributed/supplier-included EOL. Use measured kg/Item(s),kg/m or kg/m3 as appropriate, leaving kg stock unchanged.

- Selected flow: Waste optical network terminal
- Flow property / unit: Mass / kg
- Amount rule: Attributed quantity per reference flow from the linked collection protocol and declared lifecycle model.
- Value mode: Modelled estimate (`modelled_estimate`)
- Specificity: Scenario-specific (`scenario_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol: `cp_user_assets`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_waste_optical_terminal)
  - Upper: max(H_waste_optical_terminal)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for waste_optical_terminal
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Attributed fixed-wireless internet access terminal EOL (`waste_wireless_terminal`)

Calculation rules: `asset_overlap_equivalents`; `normalize_account`. Default is a modelled lifetime-attributed EOL equivalent from the same observed-year overlap, not a claim of physical waste handled that year. Retain actual retirement event dates/masses separately; never add them to already attributed/supplier-included EOL. Use measured kg/Item(s),kg/m or kg/m3 as appropriate, leaving kg stock unchanged.

- Selected flow: Waste fixed-wireless internet access terminal
- Flow property / unit: Mass / kg
- Amount rule: Attributed quantity per reference flow from the linked collection protocol and declared lifecycle model.
- Value mode: Modelled estimate (`modelled_estimate`)
- Specificity: Scenario-specific (`scenario_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol: `cp_user_assets`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_waste_wireless_terminal)
  - Upper: max(H_waste_wireless_terminal)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for waste_wireless_terminal
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Attributed fixed satellite earth terminal EOL (`waste_satellite_terminal`)

Calculation rules: `asset_overlap_equivalents`; `normalize_account`. Default is a modelled lifetime-attributed EOL equivalent from the same observed-year overlap, not a claim of physical waste handled that year. Retain actual retirement event dates/masses separately; never add them to already attributed/supplier-included EOL. Use measured kg/Item(s),kg/m or kg/m3 as appropriate, leaving kg stock unchanged.

- Selected flow: Waste fixed satellite earth terminal
- Flow property / unit: Mass / kg
- Amount rule: Attributed quantity per reference flow from the linked collection protocol and declared lifecycle model.
- Value mode: Modelled estimate (`modelled_estimate`)
- Specificity: Scenario-specific (`scenario_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol: `cp_user_assets`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_waste_satellite_terminal)
  - Upper: max(H_waste_satellite_terminal)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for waste_satellite_terminal
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Attributed desktop computer EOL (`waste_desktop`)

Calculation rules: `asset_overlap_equivalents`; `normalize_account`. Default is a modelled lifetime-attributed EOL equivalent from the same observed-year overlap, not a claim of physical waste handled that year. Retain actual retirement event dates/masses separately; never add them to already attributed/supplier-included EOL. Use measured kg/Item(s),kg/m or kg/m3 as appropriate, leaving kg stock unchanged.

- Selected flow: Waste desktop computer
- Flow property / unit: Mass / kg
- Amount rule: Attributed quantity per reference flow from the linked collection protocol and declared lifecycle model.
- Value mode: Modelled estimate (`modelled_estimate`)
- Specificity: Scenario-specific (`scenario_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol: `cp_user_assets`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_waste_desktop)
  - Upper: max(H_waste_desktop)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for waste_desktop
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Attributed laptop computer EOL (`waste_laptop`)

Calculation rules: `asset_overlap_equivalents`; `normalize_account`. Default is a modelled lifetime-attributed EOL equivalent from the same observed-year overlap, not a claim of physical waste handled that year. Retain actual retirement event dates/masses separately; never add them to already attributed/supplier-included EOL. Use measured kg/Item(s),kg/m or kg/m3 as appropriate, leaving kg stock unchanged.

- Selected flow: Waste laptop computer
- Flow property / unit: Mass / kg
- Amount rule: Attributed quantity per reference flow from the linked collection protocol and declared lifecycle model.
- Value mode: Modelled estimate (`modelled_estimate`)
- Specificity: Scenario-specific (`scenario_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol: `cp_user_assets`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_waste_laptop)
  - Upper: max(H_waste_laptop)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for waste_laptop
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

### Process: Bundled Internet features (`bundle`)

#### Inputs

##### Product flows

###### Rack-mounted service server calendar-life equivalent (`bundle_server_asset`)

Calculation rules: `asset_overlap_equivalents`; `normalize_account`. Actual own-provider email/web/tools/chat/security hosting/development infrastructure. A shared physical host is recorded once across network and bundle functions, not once per application. Complete purchased providers exclude these duplicate assets. Only the actual observed-year holding overlap contributes. Integrated/supplier packages are mutually exclusive.

- Selected flow: Rack-mounted service server
- Flow property / unit: Number of items / Item(s)
- Amount rule: Attributed quantity per reference flow from the linked collection protocol and declared lifecycle model.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_bundle`
- Sources: `itu-l1410-2024`; `unsd-cpc30-narrowband`

###### Own bundle hosting electricity (`bundle_power`)

Calculation rules: `normalize_account`. Own email/webspace/tools/chat/security hosting/development power outside network/user/support meters and purchased providers. Retain reserved storage/idle; do not multiply an already whole-site meter by overhead again. This UUID applies only to grid-average delivery below 1 kV in China (CN). Count generation, transmission, distribution and included losses once. For other locations or mixes retain measured demand and match a separate supply flow, leaving its identity unresolved until verified.

- Selected flow: Electricity, alternating current `50657322-939c-4829-a87b-47c093bfa6a7`
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` (Units of energy `93a60a57-a3c8-11da-a746-0800200c9a66`) / MJ
- Amount rule: Attributed quantity per reference flow from the linked collection protocol and declared lifecycle model.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_bundle`
- Sources: `itu-l1410-2024`; `unsd-cpc30-narrowband`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_bundle_power)
  - Upper: max(H_bundle_power)
  - Unit: MJ
  - Basis: Per reference flow, independently screened by qa_matched_records for bundle_power
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Purchased bundled mailbox service (`email_service`)

Calculation rules: `normalize_account`. Actual enabled mailbox count-hours, quota, storage/retention and message/traffic profile, including extra mailboxes. Provider stage scope defines whether energy/hardware/user software is included. Use actual configured feature-hours with a declared unit configuration, or a documented exact provider conversion. Own implementation and complete purchased lifecycle are mutually exclusive.

- Selected flow: Email mailbox hosting service
- Flow property / unit: Time / h
- Amount rule: Attributed quantity per reference flow from the linked collection protocol and declared lifecycle model.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_bundle`
- Sources: `itu-l1410-2024`; `unsd-cpc30-narrowband`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_email_service)
  - Upper: max(H_email_service)
  - Unit: h
  - Basis: Per reference flow, independently screened by qa_matched_records for email_service
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Purchased customer webspace (`webspace_service`)

Calculation rules: `normalize_account`. Actual reserved webspace hours and capacity/traffic/availability; a customer page is not every independent website visited by the user. Use actual configured feature-hours with a declared unit configuration, or a documented exact provider conversion. Own implementation and complete purchased lifecycle are mutually exclusive.

- Selected flow: Customer web-page hosting service
- Flow property / unit: Time / h
- Amount rule: Attributed quantity per reference flow from the linked collection protocol and declared lifecycle model.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_bundle`
- Sources: `itu-l1410-2024`; `unsd-cpc30-narrowband`

###### Purchased simple web-design tools (`webdesign_service`)

Calculation rules: `normalize_account`. Actual bundled entitlement, configuration, development/distribution and execution scope; do not double-count own/user compute already included in a complete software service. Use actual configured feature-hours with a declared unit configuration, or a documented exact provider conversion. Own implementation and complete purchased lifecycle are mutually exclusive.

- Selected flow: Simple web-page design software service
- Flow property / unit: Time / h
- Amount rule: Attributed quantity per reference flow from the linked collection protocol and declared lifecycle model.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_bundle`
- Sources: `itu-l1410-2024`; `unsd-cpc30-narrowband`

###### Purchased bundled chat (`chat_service`)

Calculation rules: `normalize_account`. Only chat actually included in the access package, with user/concurrency/storage and provider lifecycle scope; unrelated independent chat subscriptions are outside the reference bundle. Use actual configured feature-hours with a declared unit configuration, or a documented exact provider conversion. Own implementation and complete purchased lifecycle are mutually exclusive.

- Selected flow: ISP-bundled chat service
- Flow property / unit: Time / h
- Amount rule: Attributed quantity per reference flow from the linked collection protocol and declared lifecycle model.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_bundle`
- Sources: `itu-l1410-2024`; `unsd-cpc30-narrowband`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_chat_service)
  - Upper: max(H_chat_service)
  - Unit: h
  - Basis: Per reference flow, independently screened by qa_matched_records for chat_service
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Purchased bundled endpoint security (`security_service`)

Calculation rules: `normalize_account`. Actual virus/spyware/firewall feature set, device licences, update/distribution and user-side execution scope. One combined provider service is not duplicated as multiple complete licence datasets. Use actual configured feature-hours with a declared unit configuration, or a documented exact provider conversion. Own implementation and complete purchased lifecycle are mutually exclusive.

- Selected flow: Endpoint security software service
- Flow property / unit: Time / h
- Amount rule: Attributed quantity per reference flow from the linked collection protocol and declared lifecycle model.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_bundle`
- Sources: `itu-l1410-2024`; `unsd-cpc30-narrowband`

#### Outputs

##### Waste flows

###### Attributed rack-mounted service server EOL (`waste_bundle_server`)

Calculation rules: `asset_overlap_equivalents`; `normalize_account`. Default is a modelled lifetime-attributed EOL equivalent from the same observed-year overlap, not a claim of physical waste handled that year. Retain actual retirement event dates/masses separately; never add them to already attributed/supplier-included EOL. Use measured kg/Item(s),kg/m or kg/m3 as appropriate, leaving kg stock unchanged.

- Selected flow: Waste rack-mounted service server
- Flow property / unit: Mass / kg
- Amount rule: Attributed quantity per reference flow from the linked collection protocol and declared lifecycle model.
- Value mode: Modelled estimate (`modelled_estimate`)
- Specificity: Scenario-specific (`scenario_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol: `cp_bundle`
- Sources: `itu-l1410-2024`; `unsd-cpc30-narrowband`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_waste_bundle_server)
  - Upper: max(H_waste_bundle_server)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for waste_bundle_server
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

### Process: Provisioning and technical support (`support`)

#### Inputs

##### Product flows

###### Support electricity (`support_power`)

Calculation rules: `normalize_account`. Separate actual provisioning/technical-support/software/billing/office power; keep network/user/bundle/cloud power pools disjoint. This UUID applies only to grid-average delivery below 1 kV in China (CN). Count generation, transmission, distribution and included losses once. For other locations or mixes retain measured demand and match a separate supply flow, leaving its identity unresolved until verified.

- Selected flow: Electricity, alternating current `50657322-939c-4829-a87b-47c093bfa6a7`
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` (Units of energy `93a60a57-a3c8-11da-a746-0800200c9a66`) / MJ
- Amount rule: Attributed quantity per reference flow from the linked collection protocol and declared lifecycle model.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_support`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_support_power)
  - Upper: max(H_support_power)
  - Unit: MJ
  - Basis: Per reference flow, independently screened by qa_matched_records for support_power
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Field maintenance travel (`field_travel`)

Calculation rules: `normalize_account`. Actual travel in this mode with a complete provider dataset; no duplicated fuel or vehicle lifecycle.

- Selected flow: Passenger transport by diesel passenger car
- Flow property / unit: Transport / person-km
- Amount rule: Attributed quantity per reference flow from the linked collection protocol and declared lifecycle model.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_support`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_field_travel)
  - Upper: max(H_field_travel)
  - Unit: person-km
  - Basis: Per reference flow, independently screened by qa_matched_records for field_travel
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Purchased management compute (`management_compute`)

Calculation rules: `normalize_account`. Actual external access-management/authentication/billing compute at stated vCPU/RAM/storage/availability and included stages, not duplicate own server/power.

- Selected flow: Virtual machine compute service
- Flow property / unit: Time / h
- Amount rule: Attributed quantity per reference flow from the linked collection protocol and declared lifecycle model.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_support`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_management_compute)
  - Upper: max(H_management_compute)
  - Unit: h
  - Basis: Per reference flow, independently screened by qa_matched_records for management_compute
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Purchased ISP technical support (`technical_support`)

Calculation rules: `normalize_account`. Actual purchased support work with complete provider office/compute/travel scope. Own staff hours are collection/allocation records; own resources and a complete outsourced support service are not both charged.

- Selected flow: ISP technical helpdesk service
- Flow property / unit: Time / h
- Amount rule: Attributed quantity per reference flow from the linked collection protocol and declared lifecycle model.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_support`
- Sources: `itu-l1410-2024`

#### Outputs

## 7. Allocation and Co-product Handling

| rule_id | Rule | source_ids |
| --- | --- | --- |
| allocation_direct | Directly assign actual dedicated resources first; partition shared network/user/bundle/support pools across all services/users with complete denominators. Physical device IDs deduplicate shared hosts, modems, embedded parts and supplier packages; one function does not create a second device. | itu-l1410-2024 |
| allocation_supply | Separate measured traffic/session-sensitive demand from load-independent account/access/hosting availability. Allocate control/access by measured use time or another evidenced load driver where material, and standby/reserved capacity by justified availability/capacity-time across all sharing services. Dedicated account/feature supply remains burden-bearing at zero sessions/data. No universal linear kWh/GB or per-session factor is assumed. | itu-l1410-2024 |
| allocation_user | Allocate user host/CPE lifecycle and active power using evidenced Internet-access/bundled use versus all other functions, and standby using a disclosed defensible availability model. Do not independently charge the whole host to access, email, chat and security. Provider-included user execution/device stages are mutually exclusive with own host inventory. | itu-l1410-2024 |
| allocation_bundle | Use actual offered and consumed feature configuration: mailbox/storage-capacity-time, webspace/traffic, software execution/development and technical-support work as appropriate. Free and paid features have physical burdens; price does not prove resource share. Own-provider resources and complete purchased feature LCIs are alternative boundary modes. Distinct feature profiles remain separate strata rather than a price-weighted fictitious account. | unsd-cpc30-narrowband; itu-l1410-2024 |
| allocation_supplier | Match every access/session/transit/bundle input to native reference unit and included lifecycle. Choose one full provider bundle or disjoint availability baseline and variable service; do not repeat idle/failure/retry/CPE/EOL already included. Missing annual zero-use baseline evidence remains a gap. | itu-l1410-2024 |
| allocation_once | Produce raw unallocated annual records, asset overlap equivalents and each pollutant first. annual_allocation applies the target physical share once to Q_year; normalize_account only divides that already attributed Q_year by U. The fixed access_service output remains1 Item(s) and is excluded from both operations. | itu-l1410-2024 |
| allocation_eol_support | Default capital/EOL is lifetime-attributed using actual observed-year holding overlap; distinguish its modelled EOL equivalent from actual retirement-event inventory. A separately justified observed-retirement/cohort model replaces, never adds to, the same supplier/lifetime EOL stage. Support uses measured work/transactions or a justified compatible physical driver; economic fallback and recycling conventions require disclosure/sensitivity, not automatic avoided-production credits. | itu-l1410-2024 |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_access | network | annual account/reference and eligibility | contracts, provisioning and access logs | primary contracted account-service key; authentication/login aliases; distinct service instances; account/plan; offered/configured down/up rate and units; configuration changes; eligibility; study start/end/timezone/H; contractual entitlement intervals; cancellation/contractual-suspension dates and reasons; separate fault/outage/idle/repair intervals; entitlement hours A; connected session minutes; attempts/success/failure; route/CPE; feature matrix/upgrades | Reconcile primary contracted service keys/profile and operating evidence; deduplicate aliases, multiple logins and mailbox upgrades while retaining genuinely separate contracted services. Clip/union qualifying rights within W, including faults/idle/repair while rights remain valid; dated actual contractual suspension/cancellation is separate. Operational availability and on-demand connection time do not reduce A. Establish positive sub256kbit/s downstream service; segregate upgrades crossing the class boundary. Compute account_years without replacing availability by sessions/data | kbit/s; h; min; Item(s) | Every profile/entitlement/session change; monthly close | Actual consecutive twelve months | Defined coherent eligible account population, including zero-use accounts | per reference flow | Contract/configuration; rate evidence; outage/session reconciliation; inclusion/exclusion and bundle matrix |
| cp_traffic | network | actual receive/transmit and quality | source/receiving counters and session ledger | port; protocol/layer/header; offered/wire/billed/accepted octets; direction/recipient/ID/offset; duplicates/retries/control; compression; timestamps/reset; latency/loss/corruption; opening/closing work; later follow-up | Reconcile same-layer source/receiving data and unique delivered units, not both observations of the same unit. Keep upload/download and overhead distinct; record same-year events and queue boundaries, with later cohort follow-up separate. No unsupported application-payload inference | octet; bit; GB; min; time | Continuous counters with monthly closure | Same resource year; follow-up cutoff separately dated | All declared user/ISP/transit handovers and target traffic | per reference flow | Counter schema; unit/layer bridge; acceptance evidence; deduplication and unknown coverage |
| cp_energy | network | own network power | meters and bills | site; voltage; delivered mix/year; meter hierarchy; kWh; access/authentication/routing/cooling/UPS; idle/off/test/outage states; complete drivers | Reconcile purchase and disjoint submeters; include actual zero-session standby and failure resources. Convert kWh to MJ; form raw annual pools, then one annual_allocation and one normalize_account | kWh; MJ; h | Interval meters/monthly bills | Same complete twelve months | Included owned/leased access and ISP facilities | per reference flow | Calibration; bills; load-state/model validation; meter overlap and missing fraction |
| cp_fuel | network | backup diesel and each exhaust species | tanks and generators | opening/closing stock; external receipts/exports; density; mass; model/load/control/hours; species factor/unit or measurement Fuel carbon content and origin by lot, oxidation and capture by source, net measurement boundary, fossil share of net emissions and supporting evidence. Opening and closing stock by fuel lot, external movements, metered burner feed, measured pre-combustion leakage and discard by destination, prior supply postings. | Reconcile fuel mass and run logs, using actual positive density for volume conversion; calculate each unallocated combustion species from matched evidence, then allocate/normalize once Reconcile source-specific releases with the net total on the same boundary. | kg; h; kg pollutant/kg fuel | Each receipt/run and annual balance | Same complete year | Included actual backup generators | per reference flow | Stock/density proof; matched engine evidence and factor source; uncertainty |
| cp_cooling | network | water/refrigerant and exports | meters, stocks and service events | water storage/input/blowdown/vapour/drift/other exports; density/temperature/water fraction; installed/store refrigerant; bulk receipts/exports; precharged equipment entry and charged-equipment exit; internal transfer; complete release composition; recovered product/waste classification; treatment | Apply water_balance. Reconcile equipment-plus-store refrigerant with disjoint bulk and equipment-contained boundary movements; internal recovery cancels. Do not duplicate factory fill as bulk make-up or charged-equipment exit as a second gas export; retain full species closure, then allocate/normalize once | m3; kg | Monthly meters and every service/asset/export event | Same complete year | Included actual cooling systems and on-site stores | per reference flow | Calibrated meters; stocks/service and equipment-charge records; species/blend data; treatment/transfer routes |
| cp_supplier | network | access/carriage/transit/availability | provider contracts, native counters and LCI | provider/handover; native minute/hour/GB/attempt unit; down/up rate; configuration/capacity/SLA; actual session/available hours; traffic/layer; bundled/baseline/variable mode; own/provider CPE; manufacture/use/EOL; satellite space/launch/ground | Match native service quantities to actual states and units, including zero-use availability. No annual-entitlement-to-connected-minute assumption. Partition complete bundles and disjoint components, and every included hardware/user stage; exact provider conversions are documented | min; h; Item(s); GB; octet | Monthly and route/contract changes | Same complete year | Every purchased access, PSTN, transit or satellite segment | per reference flow | Provider unit/boundary; native counters; annual baseline; handover/lifecycle and CPE overlap map |
| cp_assets | assets | each network asset and EOL | dated physical register, GIS and supplier LCI | unique asset/cohort; nominal Item(s)/m/kg/m3; install/actual exit dates; ongoing/censored status; observed-year intersection; evidenced total life hours; model/line specification; kg/Item(s),kg/m,kg/m3; functions; EOL mode; actual retirement date/mass; treatment/retention; included stages | Reconcile actual equipment and routes, not hypothetical full-year stock. Compute asset_overlap_equivalents from actual date intersection and evidenced total life. Retain observed retirement events separately and enforce one EOL mode per cohort/stage; integrated/provider package is entered once | Item(s); m; kg; m3; h | Annual register plus each install/exit/retirement | Exact observed-year half-open interval; lifetime evidence separately dated | Actual ISP/concentrator/DSLAM/MSAN/CMTS/CCAP/HFC/PON/active-Ethernet/wired/radio/site cohorts | per reference flow | Register/dates; censored-status proof; supplier LCI/specification; weighing; life scenario and observed retirement/treatment records |
| cp_user_assets | user | actual hosts/CPE and EOL | endpoint inventory and supplier packages | unique physical device; host/modem/adapter/interface; plan/rate eligibility; complete package; actual install/exit; observed overlap; evidenced total life hours; measured kg/Item(s); all functions/users; provider inclusion; EOL mode/event/date/mass | Sample actual required user population; add any actual additional host/device type as a specific atomic row. Deduplicate integrated components and provider inclusion. Date-intersect real holding and lifetime evidence; modelled lifetime EOL is not the actual event ledger | Item(s); kg; h | Annual population survey and changes | Same observed year and documented lifetime/cohort scope | Actual access host and analog/ISDN/DSL/coaxial/optical/wireless/satellite CPE | per reference flow | Population sample; configuration/complete package; actual dates/weighing/life proof; event and overlap audit |
| cp_user_power | user | host/CPE active and standby demand | socket meters and usage samples | device; socket kWh; input/supply loss; active session/Internet/bundle versus other use; standby/off/repair holding; entitlement/session hours; provider-included client stages | Measure actual user states and complete input power; allocate shared use and standby only with supported drivers across all functions. An enabled free feature is not an extra whole-device inventory. Keep provider/user and power-supply boundaries disjoint | kWh; MJ; h; min | State trials and repeated monthly/profile sampling | Representative of actual complete year and plan/device mix | Actual user access hosts/CPE | per reference flow | Meter calibration; sample coverage; state/annual reconciliation; allocation uncertainty |
| cp_bundle | bundle | actual optional features, own host and purchased services | feature/configuration, server and provider records | each email/webspace/web-tools/chat/virus/spyware/firewall/support inclusion; remote/other-access/roaming/extra-mailbox upgrade; effective dates; mailbox count/quota/storage-time; webspace/traffic; licences/execution; own-server uniqueID/dates/life/mass/EOL; own kWh; provider unit and included development/distribution/user stages | Build complete offered-feature matrix, proving absence as well as presence; price is not a physical driver. Record configured feature-hours/capacity and actual work/traffic. Choose own resources or complete provider stage, deduplicate shared physical servers/client compute, and date-intersect owned capital before single allocation/normalization | h; Item(s); kg; kWh; GB; quota/time | Monthly usage and every feature/asset/contract change | Same observed year; feature entitlements clipped to actual dates | Actual bundle hosts/software and providers | per reference flow | Feature terms/configuration; native capacity/usage; provider LCI unit/stages; own register/meter and overlap proof |
| cp_support | support | service/technical work, power/travel/cloud | work orders, bills and provider LCI | provisioning/technical-support/software/billing time; targets and all supported services; kWh; travel mode/occupancy/person-km; VM h/vCPU/RAM; outsourced helpdesk h and scope | Directly assign supported work first; reconcile shared work to complete service pools. Own physical resources and complete purchased helpdesk/cloud/travel stages are disjoint; retain failure and zero-use support, then single allocation/normalization | kWh; h; person-km | Monthly and each support/visit event | Same complete observed year | Operations/support offices, field routes and providers | per reference flow | Work sampling; invoices/receipts/configuration; full-pool and lifecycle overlap evidence |
| cp_capital_stages | assets | initial freight/installation and EOL transport | delivery, installer and collection records with supplier lifecycle coverage | stage/cohort IDs; initial/event dates; actual native LCI unit; shipment kg and packaging/load definition; actual route/km/mode; vehicle-km/empty/return scope; actual crew/person-km; configured jobs/installer-hours and included tools/materials/energy; full-stage quantity by cohort; overlap_h/L_h; EOL mode/event/carry-in-out; supplier/package/treatment coverage | Prove complete provider delivery/installation/EOL-transport coverage or measure disjoint actual stages. Preserve native tonne-km,vehicle-km,person-km,configured-job or installer-hour units; bridge only with actual measured load/distance/occupancy and matching LCI scope. Allocate multi-asset stages to cohorts with complete supported weights, then capital_stage_attribution. Annual maintenance remains current-year cp_support, not a lifetime-scaled capital trip | tkm; vehicle-km; person-km; Item(s); h; kg; km | Every initial delivery/install/EOL shipment; annual coverage reconciliation | Initial stages may precede W but require actual records and matching cohort factor; observed EOL events use their actual dates | Actual linked network/user/bundle cohorts outside complete supplier stages | per reference flow | Bills of lading/dispatch; actual weights/routes; crew and installation logs; native LCI/stage matrix; cohort bridge and measured sharing |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| eligibility_and_bundle | access_service | Establish the offered/configured downstream service in consistent kbit/s with0<rate<256;256 is excluded and upstream is separate. Contract/configuration and operations distinguish actual narrowband from transient slow broadband. Record each complete optional-feature/upgrade matrix entry with effective dates; mobile-data84133 remains excluded even if roaming words occur. Unknown scope/rate/bundle coverage requires review. | cp_access; cp_bundle; contracts; configuration | Eligible plan/bundle stratum and explicit exclusions | unsd-cpc30-narrowband |
| account_years | access_service | W=[study_start,study_end) is the explicit consecutive twelve-month observation window; H is its actual duration in hours. For each primary qualifying contracted service instance, intersect valid commissioned entitlement with W and union overlap,0<=A_i<=H. A=sum A_i; U=A/H. Include idle, outage, shutdown, congestion and repair while rights remain in force. Remove only dated cancellation or genuine contractual suspension with its reason/evidence; faults, refunds and zero use do not automatically remove rights. Deduplicate authentication aliases/multiple logins/mailbox upgrades; genuinely separate contracted services remain separate. Record operational availability and connected minutes separately, never as substitutes for A or continuous circuit occupation. | cp_access; H; A_i | Positive U equivalent annual account services, with zero-use accounts retained | itu-l1410-2024 |
| annual_allocation | all inventory rows except access_service | Raw annual pool quantity multiplied by f gives target Q_year, where f=target physical-driver total/complete all-function/service/user total. Directly attributed records use f=1; complete pool shares sum to1. Separate use-sensitive, availability/standby and bundle/support drivers using measurements or validated models. Raw asset, water and species quantities are not already allocated. | Raw annual pools; complete drivers; relevant protocols | Attributed annual Q_year before normalization | itu-l1410-2024 |
| normalize_account | all inventory rows except access_service | Exchange per reference flow=already allocated Q_year/U, only for finite positive U. Do not reapply f here. Fixed access_service remains1 Item(s) and is never allocated/divided. Preserve period Q_year and report unavailable normalization if U=0/unknown. Zero sessions/data do not invalidate positive entitlement supply or remove burdens. | annual_allocation Q_year; account_years U | Quantity per1 Item(s) annual account | itu-l1410-2024 |
| asset_overlap_equivalents | isp_router_asset, access_concentrator_asset, dslam_asset, msan_asset, cmts_asset, ccap_asset, hfc_node_asset, pon_olt_asset, ethernet_access_switch_asset, copper_cable_asset, coaxial_cable_asset, fibre_cable_asset, fixed_radio_asset, microwave_radio_asset, lead_battery_asset, steel_tower_asset, foundation_asset, waste_isp_router, waste_access_concentrator, waste_dslam, waste_msan, waste_cmts, waste_ccap, waste_hfc_node, waste_pon_olt, waste_ethernet_access_switch, waste_copper_cable, waste_coaxial_cable, waste_fibre_cable, waste_fixed_radio, waste_microwave_radio, waste_lead_battery, waste_steel_tower, waste_foundation, analog_modem_asset, isdn_adapter_asset, dsl_modem_asset, cable_modem_asset, optical_terminal_asset, wireless_terminal_asset, satellite_terminal_asset, desktop_asset, laptop_asset, waste_analog_modem, waste_isdn_adapter, waste_dsl_modem, waste_cable_modem, waste_optical_terminal, waste_wireless_terminal, waste_satellite_terminal, waste_desktop, waste_laptop, bundle_server_asset, waste_bundle_server | For each actual cohort, a=max(actual service-entry,study_start); b=min(actual service-exit,study_end), or study_end for documented ongoing/censored assets; overlap_h=max(0,b-a) in hours. Raw lifetime-equivalent input=q_installed*overlap_h/L_h, with evidenced positive total calendar life L_h consistent with known age/dates. Include idle/off/repair holding; no powered-on-hour substitution or fabricated retirement. Default modelled EOL equivalent uses the same fraction and measured kg/Item(s),kg/m,kg/m3, leaving kg stock unchanged, with complete treatment/retention fractions. It is not actual-year handled waste. Actual observed retirement mass/date is a separate ledger and enters an observed-retirement model only when its event lies in[study_start,study_end); such a separately justified consistent cohort model replaces the same lifetime/supplier EOL, never adds to it. Then allocate once and normalize once. | cp_assets; cp_user_assets; cp_bundle; actual dates; nominal stock; L_h; measured mass conversions; EOL mode/destinations | Raw date-supported annual capital/EOL equivalents and distinct observed-event evidence | itu-l1410-2024 |
| traffic_and_intensities | access_service | Reconcile same-year receiving/transmitting data by layer/header/ID/direction/recipient, with retries/failures/control and source/billing counters separate;1GB=1000000000octets and1GiB=1073741824octets. Optional traffic/session intensity uses annual target Q_year divided by positive same-period compatible D_GB or connected minutes; equivalently divide per-account inventory by the corresponding per-account counter, not raw yearly counts. Keep carried-in/out work and later follow-up separate. This is an annual throughput ratio, not full-cohort or marginal impact. At zero counters withhold that intensity while retaining the annual access result. | cp_traffic; cp_access; Q_year; U; same-period positive D_GB or connected minutes | Traffic/quality description and optional qualified annual intensity | nist-binary-prefixes; itu-l1410-2024 |
| combustion_species | diesel_co2, diesel_nox, diesel_pm25 | Raw fuel consumed=opening stock+external receipts-closing stock-non-generator external exports - pre-combustion leakage and discard, with actual density for volume conversion. Each species uses measured total or actual engine/load/control-specific factor with traceable unit; no universal factor supplied. Form raw annual species before one allocation and one normalization. For the fossil CO2 row, use only net fossil emissions. In a carbon balance convert fossil carbon actually oxidized to CO2 and deduct corresponding capture once. Use a net fossil measurement or factor directly. For mixed exhaust multiply total net CO2 mass by the evidenced fossil fraction of net emitted CO2 (0 to 1) and report biogenic CO2 separately. Do not substitute the fuel blend ratio, deduct capture again or repeat allocation. Use disjoint terms on one lot and mass basis. Apply combustion factors only to actual burner feed reconciled to meters. Supply includes feed plus pre-combustion losses, excluding any duplicate upstream posting. Record leakage or waste separately by actual fate. Use measurements or factors once per emission. | cp_fuel; density/mass; each matched factor or measurement | Each annual/per-account combustion species | itu-l1410-2024 |
| refrigerant_release | hfc32_air, hfc125_air | Raw release=opening installed-plus-store mass+bulk receipts+contained charge in entering/precharged equipment-closing installed-plus-store mass-bulk exports-contained charge in departing equipment. Categories are disjoint. Factory charge already in equipment LCI is not duplicated as make-up input; charged-equipment exit is not a second recovered-gas export. Internal recovery/charging cancels. Complete actual release fractions are finite, nonnegative,in[0,1] and reconcile to1 within documented measurement/rounding uncertainty; unknown components remain gaps, not silent renormalization. Calculate each actual species, then allocate/normalize once; negative balances require investigation. | cp_cooling; bulk/equipment boundary movements; stocks; complete release composition | Individual annual/per-account species masses | itu-l1410-2024 |
| water_balance | cooling_water, cooling_blowdown, water_vapour, water_drift | Opening water storage+external water input=closing storage+blowdown+vapour+liquid drift+other water exports. Convert liquid volume with finite strictly positive measured density and water mass fraction in[0,1], separating chemicals/solids where material. Evaporation residual requires all non-vapour/storage terms supported; otherwise explicitly measure/model and flag the gap. Produce raw annual streams before sole allocation/normalization; reject negative or unclosed residuals. | cp_cooling; storage; volume/density/water fractions; all outputs | Separate annual/per-account water, wastewater, vapour and drift | itu-l1410-2024 |
| capital_stage_attribution | capital_road_tkm, capital_road_vkm, capital_sea_freight, capital_air_freight, capital_install_job, capital_install_hour, capital_install_travel, eol_road_tkm, eol_road_vkm | For an initial full delivery/installation stage already quantified for cohort j, raw annual quantity=q_stage,j*phi_j, where phi_j=overlap_h_j/L_h_j from asset_overlap_equivalents. Do not multiply the full-cohort shipment/job again by installed asset count. Partition multi-cohort stages once with measured complete load/work weights before their respective phi. Initial dates can precede W; this lifetime-attributed equivalent is not current-year observed transport. Native tkm=(actual carried kg/1000)*actual attributable km only with a matching tonne-km dataset; native vehicle-km and person-km preserve actual route/load/occupancy and included return legs, without default conversion. EOL lifetime mode uses full evidenced cohort EOL-stage quantity*the same phi; observed EOL mode uses actual stage events in W with an explicit retirement/storage/transport carry-in-out cohort bridge and no second phi. Modes replace overlapping supplier/EOL stages. Missing capital delivery/installation/satellite coverage stays a gap, never zero. Then annual_allocation once and normalize_account once; recurring maintenance stays observed-year cp_support. | cp_capital_stages; linked cohort stage quantities; native unit/LCI; actual mass/distance/occupancy; overlap_h; L_h; EOL mode and event dates | Native-unit lifetime-attributed or explicitly observed capital/EOL stage quantities, then per annual account | itu-l1410-2024 |
| qa_matched_records | Inventory rows with QA intervals | Divide verified qualifying output by that same positive output to check that the normalized reference equals 1. For each other screened row r, form H_r from at least two verified observations independent of the value under test. Match service profile, process, technology, location, time window, load, material state and allocation boundary. Convert each observation once to the row unit per reference flow using its own positive denominator. Keep record IDs, denominators and versions. Investigate values outside the observed minimum and maximum without clipping or replacing measurements. Insufficient or incompatible observations leave the interval undetermined. Never impute a zero or a default quantity from this screen. | Independent comparable records and qualified output | Row-specific bounds or undetermined status |  |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| annual_function | annual access result | Report actual account population, eligibility/rate/SLA, H/A/U, connected sessions/attempts and quality, actual routes/hosts, every bundle/upgrade inclusion and complete annual Q_year before normalization, including zero-use accounts. | cp_access; all protocols; itu-l1410-2024 |
| bundle_matrix | bundle | Every email/webspace/web-design/chat/virus/spyware/firewall/technical-support and remote/other-access/roaming/extra-mailbox component has a dated offered/absent decision, quantity/configuration, provider/own lifecycle mode and quality disclosure. Free price is never absence or zero burden. | cp_bundle; contracts/configuration; unsd-cpc30-narrowband |
| dq_eligibility | class boundary | Use exact UN downstream threshold, not regulatory updates, mobile-data inclusion by roaming language or equipment-type assumptions. Ambiguous service profiles are unresolved. | cp_access; unsd-cpc30-narrowband |
| dq_meter | all resources | Reconcile complete meter/state/allocation pools, preserving standby, failures and zero-use supply; all additional actual utilities/chemicals/waste/emissions are distinct atomic rows. | cp_energy; cp_user_power; cp_cooling; cp_support |
| dq_dates | asset capital/EOL | Actual entry/exit/censoring and observed-year intersection are traceable, life is consistent with known age, and event-dated retirement is not confused with modelled lifetime equivalent. One EOL/cohort stage is counted once. | cp_assets; cp_user_assets; cp_bundle; register and event ledger |
| dq_traffic | use quality | State layer/header/receiving/duplicate and GB rules; no silent double ingress/egress or application-goodput inference. Unknown, failed and later-cohort outcomes remain distinct from same-year acceptance. | cp_traffic; nist-binary-prefixes |
| dq_capital_stages | capital freight, installation and EOL transport | Each asset/provider package explicitly covers or excludes initial delivery, installation and EOL transport. Own actual stage records/native units and cohort life/event factors complete uncovered stages; uncertainty or missing satellite space/launch/ground coverage is explicit. Do not substitute annual maintenance person-km, invent a default haul/load/occupancy, or sum supplier-covered stages. | cp_capital_stages; cp_assets; cp_user_assets; cp_bundle; supplier stage matrix |
| dq_identity | identities | Reference service and non-verified atomic UUIDs remain explicit until exact direct confirmation; generic telecom/hosting products cannot establish sub256kbit/s annual-account identity. Count/energy support does not establish applicability or scientific approval. | Manifest gaps; actual direct-read evidence outside canonical content |

## 9. Validation Rules

| rule_id | Rule | source_ids |
| --- | --- | --- |
| validation_scope | Require complete reference qualifiers and proven offered positive downstream profile below256kbit/s; exclude256and higher and84133 mobile data. Preserve the full actual optional-feature list and remote/roaming distinctions. No modern threshold substitution or transient-slow-test relabelling. | unsd-cpc30-narrowband |
| validation_supply | Validate W/H/A/U, primary account keys and interval union; valid entitlement includes fault/idle/repair while rights remain, while actual dated contractual cancellation/suspension is separate. Alias/login/mailbox duplication cannot inflate A; genuinely distinct service instances remain separate. Operational availability and connected time are not the entitlement denominator. Preserve annual zero-session/data and idle/off/failure burdens. Fixed output stays1 Item(s); raw resource allocation occurs once and U division once, only for positive U. | itu-l1410-2024 |
| validation_dates | Asset overlap uses actual entry/exit and study dates; ongoing status is evidenced, unknown dates/life are not invented, and known age/life conflicts require review. Modelled EOL equivalent and actual retirement events are labelled separately; observed events outside the year cannot be passed as this year's waste and the same EOL stage is never charged twice. | itu-l1410-2024 |
| validation_boundaries | Reconcile physical device IDs, integrated CPE/server parts, own/purchased bundles, supplier full versus baseline/variable modes, user-side software and EOL to avoid duplicated lifecycle. Preserve unavailable baseline/data as gaps, not zeros. | itu-l1410-2024 |
| validation_numeric | All amounts, rates, dates/durations, drivers, densities, lives, composition and metrics must be finite; quantities/weights nonnegative. H,U,L_h and applicable driver totals/densities are strictly positive. Availability/overlap/allocation/retrieval/treatment/water/species fractions lie in[0,1], and complete released-mixture species reconcile to1 with documented uncertainty. Date intervals are ordered; negative stock/water residuals, absent denominators or unknown scope trigger error/manual review. Optional data/session ratios require positive compatible counters; zero use retains annual inventory. | itu-l1410-2024; nist-binary-prefixes |
| validation_identity | Verify exact flow/property/group, unit and official bilingual identity before identity-complete release. Candidate mechanical checks do not establish complete identity, scientific approval or publication authority. | itu-l1410-2024 |
| verify_fossil_origin | Keep fossil CO2 unresolved if provenance is missing. Reject posting an undifferentiated total as wholly fossil. | itu-l1410-2024 |
| verify_fuel_draw | Reject stock drawdown as a proxy for combustion. Reconcile supply, burner feed and pre-combustion losses. Leave unexplained differences unresolved. | itu-l1410-2024 |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Attributional annual narrowband ISP account-service inventory with actual rate/SLA, session/traffic, lifecycle/date and bundle profile |
| downstream_use | secondary_dataset; background_dataset |
| allowed_use | Same eligible sub256kbit/s service, annual entitlement/SLA, user/CPE/route and actual feature bundle after identity/method review |
| excluded_use | Broadband/current-regulatory-threshold or mobile-data substitute; universal perGB/per-session factor; unqualified different-bundle comparison; actual annual-waste claim from lifetime EOL equivalents; marginal/complete-cohort or avoided-carbon claims |
| required_metadata | UN rate eligibility and contract/configuration; actual H/A/U and sessions; all feature/upgrades decisions; access/traffic layer and quality; user/CPE/host/provider boundaries; actual asset dates/intersection/life/EOL mode; energy mix/voltage; allocation and source versions |
| required_quality_disclosure | Primary-data/unknown-date coverage; no-use/idle attribution; bundle and supplier/user overlap; observed versus modelled EOL; composition/factor/life and sample uncertainty; extrapolation/cut-offs and sensitivity |
| update_trigger | Rate/plan eligibility change including threshold crossing; entitlement/SLA, access technology/route, user/device or bundle upgrade; asset dates/lives/EOL model, supply mix, provider scope or material new evidence/identity |

## 11. Data Sources

| Source id | Type | Reference | Used for |
| --- | --- | --- | --- |
| unsd-cpc30-narrowband | official_guidance | UNSD CPC Version3.0 Explanatory Notes,30June2025, printed439–440,8422/84221/84222, https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf | Exact downstream<256kbit/s threshold, access technologies, complete optional bundle/upgrades and84133 exclusion;256and higher adjacent broadband boundary |
| itu-l1410-2024 | standard | ITU-T L.1410 (11/2024), https://www.itu.int/rec/T-REC-L.1410-202411-I/en ; clauses7.2.2.3–7.2.2.4,7.2.3–7.2.5,7.3.1–7.3.3.9 | Annual service-use function/scenario, user/network/software lifecycle, data quality and allocation. Date/stock and foreground implementations here require actual evidence; no universal intensity or life factor prescribed. |
| nist-binary-prefixes | official_guidance | NIST Definitions of the SI units: The binary prefixes, https://pml.nist.gov/cuu/Units/binary.html | Decimal/binary data units and eight-bit bytes; no kWh or usage factor |
| arcep-ict-gap-2023 | official_guidance | ARCEP/ADEME Technical Experts Committee, Assessment of the environmental impact of the ICT sector: methodological gap analysis, April2023, AppendixIV, https://en.arcep.fr/uploads/tx_gspublication/environment-impact-ICT-sector-methdological-gap-analysis_april2023.pdf | Conditional satellite space/launch/ground boundary and impact-method gaps |
