---
pcr_id: pcr.metal-products-machinery-and-equipment.transport-equipment.spacecraft-and-spacecraft-launch-vehicles
language: en-US
status: candidate
sync_with: pcr.zh-CN.md
---

# Final assembly of complete nonpropulsive optical Earth-observation small spacecraft

## 1. Scope and Applicability

Own-account final manufacture of one complete dry uncrewed optical Earth-observation small spacecraft from a separately received complete nonpropulsive bus and optical imaging payload. The received bus includes its aluminium structure, photovoltaic power, filled lithium-ion battery, power management, communications and attitude-control hardware in the actual declared configuration. Foreground includes incoming/configuration checks, physical optical-payload and separately supplied interface-hardware integration, same-serial functional and tailored environmental acceptance, independent complete-spacecraft weighing and delivery protection. The actual flight payload is installed, accepted and included in output mass. This is a cross-brand complete spacecraft category of HS8802.60, not a platform kit or a spacecraft part.

Exclude payload-free buses, unfinished/unaccepted platform kits, independently supplied payloads/parts of HS8807, propulsion/propellant, radar/communications or other non-optical missions, crewed spacecraft, launch vehicles, in-house bus/payload fabrication, separately contracted integration-only services, launch/deployment/operation, repair and end of life. Retain the actual small-spacecraft configuration without adopting a CubeSat dimension, mass cap, resolution, orbit or lifetime.

Require complete configured spacecraft of HS8802.60, installed operational-purpose optical flight payload, same-serial product acceptance, owned inputs/finished product and own-account production. Payload simulators, separate kits, future integration promises and bare-bus marketing cannot satisfy completion; do not rely on unfinished-goods essential character.

The cited manufacturer examples establish product architecture, not a universal recipe, a required brand/model or actual factory quantities. The selected route and material require current producer records. This is a candidate method awaiting scientific review; a classification decision neither completes a dataset nor approves safety or performance. Sources: `unsd-cpc3-white-2026`; `aac-optical-spacecraft`; `isispace-platform`; `wco-spacecraft-2022`。

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.metal-products-machinery-and-equipment.transport-equipment.spacecraft-and-spacecraft-launch-vehicles |
| classification_refs | CPC 3.0:49630; narrower; accepted scoped classification; docs/adr/pcr91-nine-classification-review-20261209.md |
| covered_products | Accepted complete dry nonpropulsive optical Earth-observation spacecraft with installed optical payload |
| excluded_products | Exclude payload-free buses, unfinished/unaccepted platform kits, independently supplied payloads/parts of HS8807, propulsion/propellant, radar/communications or other non-optical missions, crewed spacecraft, launch vehicles, in-house bus/payload fabrication, separately contracted integration-only services, launch/deployment/operation, repair and end of life. Retain the actual small-spacecraft configuration without adopting a CubeSat dimension, mass cap, resolution, orbit or lifetime. |
| representative_product | Accepted complete dry nonpropulsive optical Earth-observation spacecraft with installed optical payload |
| production_route | Bus, optical payload and interface-hardware integration; Same-serial complete-spacecraft acceptance and weighing; Separate protective packing and dispatch |
| market_state | New independently accepted complete declared product at this manufacturing gate; removable packaging is separate. |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Manufacture the declared complete accepted product |
| How much | 1 kg accepted net product; per-unit inventory divided by actual M |
| How well | Require complete configured spacecraft of HS8802.60, installed operational-purpose optical flight payload, same-serial product acceptance, owned inputs/finished product and own-account production. Payload simulators, separate kits, future integration promises and bare-bus marketing cannot satisfy completion; do not rely on unfinished-goods essential character. Reconcile independently measured complete dry spacecraft mass with the received bus, installed optical payload, separately supplied retained mounts, harness and thermal pad, less actual returns/removals. Purchased modules include their contents once; do not add their internal structure/battery twice. Dry mass includes battery electrolyte and installed flight payload, but excludes launch adapter, propellant, test fixtures/simulators and removable packaging. Tailored acceptance resources need actual equipment/time/meters; no universal test levels, temperature, duration or mission performance. |
| How long or cycle | One manufacturing/acceptance cycle at the declared gate; no service-life or equal-performance assumption. |
| reference_flow_link | finished_product |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Accepted complete dry nonpropulsive optical Earth-observation spacecraft with installed optical payload |
| Reference flow property | Mass `93a60a56-a3c8-11da-a746-0800200b9a66` |
| Reference unit group | Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` |
| Reference unit | kg |
| Required qualifiers | part/model and released drawing/BOM revision; actual material/constituent state and supplier gate; complete accepted configuration/serial/lot; mandatory classification and ownership evidence; actual site/period and accepted count; same-configuration calibrated net M, raw readings/tare/uncertainty; actual consumed supplies and separately measured waste/emissions; meter and stock records; actual causal allocation and exclusions; bus and installed optical flight-payload manufacturer/model/serial and included contents; optical observation purpose; actual PV technology and stowed/detached integral-panel delivery; filled battery chemistry and post-acceptance state of charge; no propulsion; actual retained interface hardware and same-serial payload acceptance; tailored functional/environmental plan and measured chamber resources |

The exact reference-product UUID is unresolved. Keep this physical definition and measured mass basis; do not force a broad category, an old product UUID or an unmatched candidate. All required qualifiers belong in the later dataset metadata and original records.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| `reference_mass` | reference product | Mass | kg | M = accepted net mass of one complete unit of the same configuration in kg; collect using cp_mass. |
| `electricity_unit` | integration_electricity; acceptance_electricity | Energy | MJ | Collect actual kWh and convert using1 kWh =3.6 MJ before applying normalize_mass; retain raw meter records and supply boundary. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Separately received complete dry nonpropulsive spacecraft bus and complete optical imaging payload at the final integrator gate |
| starting_condition_role | upstream_abstraction |
| product_classification_scope | CPC 3.0:49630; narrower |
| recursive_input_rule | Purchased input parts/rough blanks/modules retain their actual less-complete supply gate. Do not consume a finished same-output product to manufacture itself. Internal transfer is not a second external purchase; bought-module contents are not duplicated as separate raw inputs. |
| upstream_dataset_requirement | Match each actual input material/module, energy supplier, transport and waste receiver by composition, completion, technology, geography and period. Missing upstream links remain disclosed gaps, not zero burdens. |
| disclosure | Declared foreground only; input production/casting or subsystem manufacture is upstream. Extend missing actual operations atomically before quantitative completion; no automatic complete cradle-to-gate or comparative-performance claim. |

### Boundary Rules

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `classification_boundary` | dataset | Require complete configured spacecraft of HS8802.60, installed operational-purpose optical flight payload, same-serial product acceptance, owned inputs/finished product and own-account production. Payload simulators, separate kits, future integration promises and bare-bus marketing cannot satisfy completion; do not rely on unfinished-goods essential character. | `unsd-cpc3-white-2026`; `aac-optical-spacecraft`; `isispace-platform`; `wco-spacecraft-2022` |
| `completion_boundary` | reference product | Reconcile independently measured complete dry spacecraft mass with the received bus, installed optical payload, separately supplied retained mounts, harness and thermal pad, less actual returns/removals. Purchased modules include their contents once; do not add their internal structure/battery twice. Dry mass includes battery electrolyte and installed flight payload, but excludes launch adapter, propellant, test fixtures/simulators and removable packaging. Tailored acceptance resources need actual equipment/time/meters; no universal test levels, temperature, duration or mission performance. | `unsd-cpc3-white-2026`; `aac-optical-spacecraft`; `isispace-platform`; `wco-spacecraft-2022` |
| `actual_operations` | all_processes | Include actual setup, extraction/support, attributable rejects/rework, inspection and protection. Do not charge future customer operation or permanent equipment mass to the accepted product. Outsourced processing/services need explicit unit and scope without double counting. | `foreground-records` |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| `integration` | Bus, optical payload and interface-hardware integration | required | Received complete modules and actual separately supplied retained interfaces; no duplicate module internals. | foreground | one accepted complete finished unit normalized using M |
| `acceptance` | Same-serial complete-spacecraft acceptance and weighing | required | Actual flight payload installed and accepted; actual functional/tailored environmental tests and support resource records. | foreground | one accepted complete finished unit normalized using M |
| `protection` | Separate protective packing and dispatch | required | Accepted complete spacecraft before detachable shipping protection; no post-gate payload integration. | foreground | one accepted complete finished unit normalized using M |

### Process: Bus, optical payload and interface-hardware integration (`integration`)

Received complete modules and actual separately supplied retained interfaces; no duplicate module internals.

#### Inputs

##### Product flows

###### Complete dry nonpropulsive aluminium-frame photovoltaic lithium-ion spacecraft bus without optical payload (`received_bus`)

Actual net measured exchange; record lot, state and transfer gate.

- Selected flow: Complete dry nonpropulsive aluminium-frame photovoltaic lithium-ion spacecraft bus without optical payload
- Flow property / unit: Mass / kg
- Amount rule: Apply normalize_mass to q_item; reference_mass; cp_integration.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per 1 kg reference flow; collected per one accepted finished unit
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_integration`
- Sources: `foreground-records`

###### Complete spacecraft optical Earth-imaging payload assembly (`optical_payload`)

Actual net measured exchange; record lot, state and transfer gate.

- Selected flow: Complete spacecraft optical Earth-imaging payload assembly
- Flow property / unit: Mass / kg
- Amount rule: Apply normalize_mass to q_item; reference_mass; cp_integration.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per 1 kg reference flow; collected per one accepted finished unit
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_integration`
- Sources: `foreground-records`

###### Separately supplied aluminium-alloy optical-payload mounting bracket (`payload_mount`)

Actual net measured exchange; record lot, state and transfer gate.

- Selected flow: Separately supplied aluminium-alloy optical-payload mounting bracket
- Flow property / unit: Mass / kg
- Amount rule: Apply normalize_mass to q_item; reference_mass; cp_integration.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per 1 kg reference flow; collected per one accepted finished unit
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_integration`
- Sources: `foreground-records`

###### Separately supplied insulated-copper optical-payload electrical harness (`payload_harness`)

Actual net measured exchange; record lot, state and transfer gate.

- Selected flow: Separately supplied insulated-copper optical-payload electrical harness
- Flow property / unit: Mass / kg
- Amount rule: Apply normalize_mass to q_item; reference_mass; cp_integration.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per 1 kg reference flow; collected per one accepted finished unit
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_integration`
- Sources: `foreground-records`

###### Separately supplied silicone thermal-interface pad for the optical payload (`thermal_pad`)

Actual net measured exchange; record lot, state and transfer gate.

- Selected flow: Separately supplied silicone thermal-interface pad for the optical payload
- Flow property / unit: Mass / kg
- Amount rule: Apply normalize_mass to q_item; reference_mass; cp_integration.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per 1 kg reference flow; collected per one accepted finished unit
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_integration`
- Sources: `foreground-records`

###### Alternating-current electricity (`integration_electricity`)

Meter actual attributable kWh including declared extraction/support, then multiply by3.6 MJ/kWh. On-site generation and purchased supply must not duplicate each other; no catalogue machine power times assumed hours.

- Selected flow: Alternating-current electricity
- Flow property / unit: Energy / MJ
- Amount rule: Apply normalize_mass to q_item; reference_mass; cp_integration.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per 1 kg reference flow; collected per one accepted finished unit
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_integration`
- Sources: `foreground-records`

###### Supplied isopropanol for actual local interface cleaning (`isopropanol`)

Conditional actual use and supplier purity; measure net issue, returns, retained liquid, waste and actual evaporation. No universal cleaning recipe.

- Selected flow: Supplied isopropanol for actual local interface cleaning
- Flow property / unit: Mass / kg
- Amount rule: Apply normalize_mass to q_item; reference_mass; cp_integration.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per 1 kg reference flow; collected per one accepted finished unit
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_integration`
- Sources: `foreground-records`

##### Waste flows

##### Elementary flows

#### Outputs

##### Product flows

##### Waste flows

###### Collected isopropanol cleaning waste solvent for external treatment (`spent_isopropanol`)

Actual net measured exchange; record lot, state and transfer gate.

- Selected flow: Collected isopropanol cleaning waste solvent for external treatment
- Flow property / unit: Mass / kg
- Amount rule: Apply normalize_mass to q_item; reference_mass; cp_integration.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per 1 kg reference flow; collected per one accepted finished unit
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_integration`
- Sources: `foreground-records`

##### Elementary flows

###### Isopropanol released to the actual receiving air subcompartment (`isopropanol_air`)

Only actual quantified release after recovery/collection; avoid treating all solvent purchase as air emission.

- Selected flow: Isopropanol released to the actual receiving air subcompartment
- Flow property / unit: Mass / kg
- Amount rule: Apply normalize_mass to q_item; reference_mass; cp_integration.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per 1 kg reference flow; collected per one accepted finished unit
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_integration`
- Sources: `foreground-records`

### Process: Same-serial complete-spacecraft acceptance and weighing (`acceptance`)

Actual flight payload installed and accepted; actual functional/tailored environmental tests and support resource records.

#### Inputs

##### Product flows

###### Alternating-current electricity (`acceptance_electricity`)

Meter actual attributable kWh including declared extraction/support, then multiply by3.6 MJ/kWh. On-site generation and purchased supply must not duplicate each other; no catalogue machine power times assumed hours.

- Selected flow: Alternating-current electricity
- Flow property / unit: Energy / MJ
- Amount rule: Apply normalize_mass to q_item; reference_mass; cp_acceptance.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per 1 kg reference flow; collected per one accepted finished unit
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_acceptance`
- Sources: `foreground-records`

###### Gaseous nitrogen supplied for actual acceptance-enclosure purge (`purge_nitrogen`)

Only where the actual approved acceptance plan uses purge; no universal purge mass, pressure, rate or duration.

- Selected flow: Nitrogen gas `4f19ca0f-7b3b-11dd-ad8b-0800200c9a66`
- Flow property / unit: Mass / kg
- Amount rule: Apply normalize_mass to q_item; reference_mass; cp_acceptance.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per 1 kg reference flow; collected per one accepted finished unit
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_acceptance`
- Sources: `foreground-records`

###### Liquid nitrogen supplied for actual thermal-vacuum cold-shroud acceptance (`liquid_nitrogen`)

Conditional actual approved chamber plan, delivered state and net metered mass. Separate it from gaseous purge and count actual retention or discharge once; no universal thermal test is imposed.

- Selected flow: Liquid nitrogen supplied for actual thermal-vacuum cold-shroud acceptance
- Flow property / unit: Mass / kg
- Amount rule: Apply normalize_mass to q_item; reference_mass; cp_acceptance.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per 1 kg reference flow; collected per one accepted finished unit
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_acceptance`
- Sources: `foreground-records`

##### Waste flows

##### Elementary flows

#### Outputs

##### Product flows

###### Accepted complete dry nonpropulsive optical Earth-observation spacecraft with installed optical payload (`finished_product`)

Reconcile independently measured complete dry spacecraft mass with the received bus, installed optical payload, separately supplied retained mounts, harness and thermal pad, less actual returns/removals. Purchased modules include their contents once; do not add their internal structure/battery twice. Dry mass includes battery electrolyte and installed flight payload, but excludes launch adapter, propellant, test fixtures/simulators and removable packaging. Tailored acceptance resources need actual equipment/time/meters; no universal test levels, temperature, duration or mission performance.

- Selected flow: Accepted complete dry nonpropulsive optical Earth-observation spacecraft with installed optical payload
- Flow property / unit: Mass / kg
- Amount rule: 1 kg
- Value mode: `fixed_value`
- Specificity: `site_specific`
- Normalization basis: per 1 kg reference flow; collected per one accepted finished unit
- Basis kind: `reference_flow`
- Evidence kind: `method_formula`
- Collection protocol: `cp_mass`
- Sources: `foreground-records`

##### Waste flows

##### Elementary flows

###### Nitrogen released to the actual receiving air subcompartment (`nitrogen_air`)

Record actual purge discharge/retention balance and receiving compartment; purchased gas is not an assumed quantitative release.

- Selected flow: Nitrogen released to the actual receiving air subcompartment
- Flow property / unit: Mass / kg
- Amount rule: Apply normalize_mass to q_item; reference_mass; cp_acceptance.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per 1 kg reference flow; collected per one accepted finished unit
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_acceptance`
- Sources: `foreground-records`

### Process: Separate protective packing and dispatch (`protection`)

Accepted complete spacecraft before detachable shipping protection; no post-gate payload integration.

#### Inputs

##### Product flows

###### Uncombined non-adhesive low-density-polyethylene protective film (`ldpe_wrap`)

Actual separately weighed removable protection only. Any crate, foam or support crossing the boundary needs its own row before quantitative completeness.

- Selected flow: Low-density polyethylene foil (PE-LD) `2cecd3a7-d90e-44b4-aec5-1d9dfb907477`
- Flow property / unit: Mass / kg
- Amount rule: Apply normalize_mass to q_item; reference_mass; cp_protection.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per 1 kg reference flow; collected per one accepted finished unit
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_protection`
- Sources: `foreground-records`

##### Waste flows

##### Elementary flows

#### Outputs

##### Product flows

##### Waste flows

##### Elementary flows

## 7. Allocation and Co-product Handling

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `allocation_campaign` | shared resources | First subdivide by actual order/configuration and submeter. Allocate unavoidable shared station/test/extraction burdens by evidenced causal time/load or another measured driver, with complete same-period denominator and sensitivity. Reject/rework burdens remain divided by actual accepted same-configuration output; never increase accepted count with rejects. | `foreground-records` |
| `scrap_disposition` | waste outputs | Keep unused stock return, internal reuse, external waste and a separately justified co-product distinct. Record actual recipient and treatment; no automatic avoided-material recycling credit, zero waste or co-product status merely from sale value. | `foreground-records` |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `cp_mass` | acceptance | reference product | weighing_record | model; configuration; serial/lot; accepted net mass M; measured tare; calibrated scale readings; uncertainty; complete BOM and release identity | Weigh the accepted complete unit on a calibrated scale, excluding transport packaging; reconcile the same configuration and acceptance record. | kg | each accepted configuration/lot | actual stated period | declared product release gate | accepted net mass per unit | Original readings, calibration/tare/uncertainty and independent complete-configuration closure |
| `cp_integration` | integration | individual exchanges | production_record | row_id; order/configuration/lot; accepted units; original quantity/unit; issues/returns/opening/closing stock; meter allocation; actual waste recipient/species; rejects/rework; classification evidence | Collect each actual row separately with calibrated weighing or raw electricity meters. Net issues by returns and actual stock movement; keep retained product constituents, waste transfers and final emissions distinct. Convert electricity kWh to MJ before aggregation. Missing records, true zero and documented non-applicability are distinct. | kg for mass; MJ for electricity | each order/lot and actual observation | complete stated period and stock dates | Bus, optical payload and interface-hardware integration | attributable exchange amount / accepted units | Raw quantity and stock records, actual same-configuration counts, supplier/receiver records and calibration |
| `cp_acceptance` | acceptance | individual exchanges | production_record | row_id; order/configuration/lot; accepted units; original quantity/unit; issues/returns/opening/closing stock; meter allocation; actual waste recipient/species; rejects/rework; classification evidence | Collect each actual row separately with calibrated weighing or raw electricity meters. Net issues by returns and actual stock movement; keep retained product constituents, waste transfers and final emissions distinct. Convert electricity kWh to MJ before aggregation. Missing records, true zero and documented non-applicability are distinct. | kg for mass; MJ for electricity | each order/lot and actual observation | complete stated period and stock dates | Same-serial complete-spacecraft acceptance and weighing | attributable exchange amount / accepted units | Raw quantity and stock records, actual same-configuration counts, supplier/receiver records and calibration |
| `cp_protection` | protection | individual exchanges | production_record | row_id; order/configuration/lot; accepted units; original quantity/unit; issues/returns/opening/closing stock; meter allocation; actual waste recipient/species; rejects/rework; classification evidence | Collect each actual row separately with calibrated weighing or raw electricity meters. Net issues by returns and actual stock movement; keep retained product constituents, waste transfers and final emissions distinct. Convert electricity kWh to MJ before aggregation. Missing records, true zero and documented non-applicability are distinct. | kg for mass; MJ for electricity | each order/lot and actual observation | complete stated period and stock dates | Separate protective packing and dispatch | attributable exchange amount / accepted units | Raw quantity and stock records, actual same-configuration counts, supplier/receiver records and calibration |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `normalize_mass` | all inventory rows | q_ref = q_item / M; q_item = exchange amount per one accepted finished unit; q_ref = exchange amount per 1 kg reference flow. | q_item; M; cp_mass | q_ref |  |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| `product_completion` | reference product | Reconcile independently measured complete dry spacecraft mass with the received bus, installed optical payload, separately supplied retained mounts, harness and thermal pad, less actual returns/removals. Purchased modules include their contents once; do not add their internal structure/battery twice. Dry mass includes battery electrolyte and installed flight payload, but excludes launch adapter, propellant, test fixtures/simulators and removable packaging. Tailored acceptance resources need actual equipment/time/meters; no universal test levels, temperature, duration or mission performance. | Same-configuration BOM/drawing, independent original whole-product scale record and actual acceptance |
| `classification_evidence` | dataset | Require complete configured spacecraft of HS8802.60, installed operational-purpose optical flight payload, same-serial product acceptance, owned inputs/finished product and own-account production. Payload simulators, separate kits, future integration promises and bare-bus marketing cannot satisfy completion; do not rely on unfinished-goods essential character. | Non-operational supplier/product classification, ownership and production-account records |
| `quantity_evidence` | all inventory rows | No actual producer quantities, M or defensible empirical ranges were supplied. Require original acquisition, uncertainties and actual conditional observations; never invent a weight, recipe or factor to fill a warning. The exact reference-product UUID and inventory identities without an explicitly selected UUID remain unverified; the UUID-bearing selected flows retain their declared physical and supply-state scope. | Actual acquisition and separate identity review before quantitative completion/publication |

## 9. Validation Rules

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `validate_classification` | dataset | Require complete configured spacecraft of HS8802.60, installed operational-purpose optical flight payload, same-serial product acceptance, owned inputs/finished product and own-account production. Payload simulators, separate kits, future integration promises and bare-bus marketing cannot satisfy completion; do not rely on unfinished-goods essential character. | `unsd-cpc3-white-2026`; `aac-optical-spacecraft`; `isispace-platform`; `wco-spacecraft-2022` |
| `validate_mass` | all inventory rows | Require independently measured positive same-configuration M and cp_mass. Every non-reference row applies normalize_mass using its actual protocol; the finished_product row is exactly1kg. Original counts, actual meter conversions and units must reconcile in both languages. |  |
| `validate_boundary` | dataset | Exclude payload-free buses, unfinished/unaccepted platform kits, independently supplied payloads/parts of HS8807, propulsion/propellant, radar/communications or other non-optical missions, crewed spacecraft, launch vehicles, in-house bus/payload fabrication, separately contracted integration-only services, launch/deployment/operation, repair and end of life. Retain the actual small-spacecraft configuration without adopting a CubeSat dimension, mass cap, resolution, orbit or lifetime. Reconcile independently measured complete dry spacecraft mass with the received bus, installed optical payload, separately supplied retained mounts, harness and thermal pad, less actual returns/removals. Purchased modules include their contents once; do not add their internal structure/battery twice. Dry mass includes battery electrolyte and installed flight payload, but excludes launch adapter, propellant, test fixtures/simulators and removable packaging. Tailored acceptance resources need actual equipment/time/meters; no universal test levels, temperature, duration or mission performance. | `unsd-cpc3-white-2026`; `aac-optical-spacecraft`; `isispace-platform`; `wco-spacecraft-2022` |
| `validate_atomic` | inventory | Every row names one physical or chemical exchange. Add any missing actual material, packaging, utility, waste or species separately; no pooled placeholder, unverified UUID, assumed emission or hidden upstream burden may be called verified or complete. | `foreground-records` |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | foreground manufacturing dataset |
| downstream_use | Declared compatible product input after quantitative completion and separate study/scientific review |
| allowed_use | Accepted complete dry nonpropulsive optical Earth-observation spacecraft with installed optical payload |
| excluded_use | Exclude payload-free buses, unfinished/unaccepted platform kits, independently supplied payloads/parts of HS8807, propulsion/propellant, radar/communications or other non-optical missions, crewed spacecraft, launch vehicles, in-house bus/payload fabrication, separately contracted integration-only services, launch/deployment/operation, repair and end of life. Retain the actual small-spacecraft configuration without adopting a CubeSat dimension, mass cap, resolution, orbit or lifetime. |
| required_metadata | part/model and released drawing/BOM revision; actual material/constituent state and supplier gate; complete accepted configuration/serial/lot; mandatory classification and ownership evidence; actual site/period and accepted count; same-configuration calibrated net M, raw readings/tare/uncertainty; actual consumed supplies and separately measured waste/emissions; meter and stock records; actual causal allocation and exclusions; bus and installed optical flight-payload manufacturer/model/serial and included contents; optical observation purpose; actual PV technology and stowed/detached integral-panel delivery; filled battery chemistry and post-acceptance state of charge; no propulsion; actual retained interface hardware and same-serial payload acceptance; tailored functional/environmental plan and measured chamber resources |
| required_quality_disclosure | Scoped candidate method; actual M/count/stock/uncertainty and allocation; classified product/ownership evidence; unresolved identities and range evidence; actual upstream/transport/receiver links and scientific review status. No classification acceptance establishes product safety or a completed footprint. |
| update_trigger | Changed physical output, completion, material, route, classification/ownership, configuration, supplier or receiver requires renewed applicability and data review. |

## 11. Data Sources

| Source id | Type | Reference | Used for |
| --- | --- | --- | --- |
| unsd-cpc3-white-2026 | official_guidance | UNSD CPC Version3.0, October2026 white-cover pre-edited publication, code49630; https://unsdsna.azure-api.net/files/pages/cpc/CPC3_Ver3_Draft_Publication_2026-10-23_for_Website.pdf | Classification and linked HS branch only; not all-leaf coverage or methodology approval. |
| aac-optical-spacecraft | handbook | AAC Clyde Space EPIC VIEW, undated current manufacturer page, ready-for-launch and in-built optical payload paragraphs; https://www.aac-clyde.space/what-we-do/space-missions/epic-view-satellite | Evidence for a complete integrated optical Earth-observation spacecraft product family. No model, U-size, power, imaging performance, lifetime, hardware brand or claimed lead time required. |
| isispace-platform | handbook | ISISPACE Platforms, undated current manufacturer page, specification and platform/payload FAQ; https://www.isispace.nl/product/platforms/ | Counterboundary: a supplied platform is distinct from payload integration and the final complete spacecraft; module contents must be recorded once. No catalogue values adopted. |
| wco-spacecraft-2022 | official_guidance | WCO HS2022 Chapter88, headings8802.60 and8807; https://www.wcoomd.org/-/media/wco/public/global/pdf/topics/nomenclature/instruments-and-tools/hs-nomenclature-2022/2022/1788_2022e.pdf | Complete spacecraft versus separately supplied parts only; no reliance on incomplete-goods equivalence or a present customs ruling. |
| foreground-records | dataset | Required future actual producer records; no measured factory dataset supplied. | Raw calibrated measurements, stock/lot records, supplier and receiver identity and actual release evidence; no quantitative default. |
