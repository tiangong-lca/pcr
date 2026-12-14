---
status: candidate
pcr_id: pcr.financial-and-related-services-real-estate-services-and-rental-and-leas-e49c6ad0.leasing-or-rental-services-without-operator.leasing-or-rental-services-concerning-vessels-without-operator
language: en-US
sync_with: pcr.zh-CN.md
---

# Vessel rental availability without operator

## 1. Scope and Applicability

This cross-provider category covers non-financial leasing, rental and hiring of boats, ships and hovercraft without operators primarily designed to convey passengers and freight. Preserve passenger/freight/mixed, marine/inland, powered/unpowered and hovercraft strata; define hull, capacity, safety/technical fitness, propulsion and hotel configuration. Pleasure craft, vessel-with-operator transport and financial leasing are excluded. The subclass boundary follows UNSD parent 7311 and leaf 73115, not ownership of a particular brand. A tow procured for an unpowered rental is an input, not a reason to remove unpowered vessels.

The complete study links rental availability to assigned whole-lifecycle physical burdens, including actual lessee operation. Crew employment is outside the rental classification but does not erase propulsion, hotel/port energy, maintenance or residues caused by vessel use. Report a disjoint provision and operation breakdown so a transport model can reuse the provision portion without duplicating its own operation. Actual cargo manufacture, passengers’ unrelated consumption and independently caused cargo-handling activity are outside; assigned vessel hotel, ballast, sanitation and port duties remain. JRC2022 is a maritime review, not a bareboat-rental PCR and not evidence for every inland or hovercraft technology; those strata require supplier/foreground evidence and remain explicit evidence gaps. No life, mass, efficiency, emission factor, credit or empirical range is prescribed.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.financial-and-related-services-real-estate-services-and-rental-and-leas-e49c6ad0.leasing-or-rental-services-without-operator.leasing-or-rental-services-concerning-vessels-without-operator |
| classification_refs | CPC 3.0 73115; candidate exact semantic scope |
| covered_products | Cross-brand passenger/freight boats, ships and hovercraft rental without operator, marine and inland, powered and unpowered |
| excluded_products | Pleasure craft (73240); with-operator vessels (6602); financial leasing (71152) |
| representative_product | One identified, technically fit vessel made contractually available; no single model stands for all strata |
| production_route | Asset provision, handover, actual use, port duties, maintenance/refit, return and retirement |
| market_state | Non-financial availability contract without supplied operator |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Contractually accepted availability of one qualified vessel without operator |
| How much | 1 service Item(s), defined as one qualified vessel-duty slot available for 3600 elapsed seconds (one vessel-hour) |
| How well | Declared passenger/freight function, capacity, navigation waters, seaworthiness/technical fitness and installed configuration; compare only equivalent strata |
| How long or cycle | 3600 elapsed seconds of accepted availability, not engine hours, kilometres or billed days |
| reference_flow_link | rental_output |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Vessel availability rental service without operator |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | Item(s) |
| Required qualifiers | passenger/freight/mixed function; marine/inland/hovercraft stratum; powered/unpowered and propulsion configuration; vessel identity and capacity; technical fitness; contract with duty-slot/substitute linkage and availability intervals; operating profile and load; lifecycle mode and asset phase; maintenance and treatment ownership; supplier coverage and unresolved evidence |

Q is the sum of accepted independent vessel-duty-slot seconds divided by 3600 in the same stratum and inventory scope. A duty_slot_id identifies one promised vessel of qualified capacity, not each contract line or substitute hull. A contract promising two independently delivered simultaneous vessels has two slots. Link every accepted physical_vessel_id, substitute_of and spare allocation to its duty slot. Union overlapping coverage by originals, replacements and spares for the same slot, counting at most one delivered vessel at each instant; a maintained substitute contributes burdens but no additional output for that slot. Enforce physical-vessel exclusivity before summing: one physical vessel cannot fulfill incompatible simultaneous slots or be counted as independently supplied while assigned as another slot’s reserved substitute. Independently provided simultaneous vessels require distinct slots and distinct unencumbered physical assignments. Resolve contradictory commitments from actual acceptance and assignment records; unknown fulfillment blocks affected Q, never assumes both promises were delivered. Union duplicate contracts for the same duty slot before summing; clip half-open [start,end) intervals to the declared observation window using UTC elapsed seconds and explicit local-time offsets. Actual calendar leap days count; no assumed 30-day month or 365-day year. Maintained contracted availability counts even if unused; failed, cancelled before delivery, suspended or unavailable intervals do not. Record their burdens and uncontracted idle capacity in separate pools; they do not disappear. Missing, zero or nonfinite Q blocks normalization, never reports zero burden.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| availability_time | reference product | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` | Item(s) | Collect cp_rental; Q = sum_s integral c_s(t)dt / 3600, with dt in elapsed seconds and exclusive physical-vessel assignments; c_s(t) is 1 only for qualified accepted coverage of independent duty slot s, otherwise 0. Substitute/spare overlap within a slot counts once. Count property does not establish time equivalence. |
| native_units | all inventory rows | Row-specific native dimension | As stated on each card | Record raw units, conversion and supplier positive reference R. kWh=3.6 MJ; tonne=1000 kg only with matching measured quantity. Vessel-h, engine-h, berth-h, passenger-km and tonne-km are not interchangeable. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Identified original vessel and support assets, opening stocks, prior burdens and current phase, contract and operation records |
| starting_condition_role | Collection anchor, not an upstream cutoff |
| product_classification_scope | UNSD73115 entire vessel rental class, qualified by functional strata |
| recursive_input_rule | Subleased vessel rental uses compatible verified provider inventory once; replace matching capital/operations already contained, retain uncovered duties |
| upstream_dataset_requirement | Supplier product inventories must declare original configuration, positive reference R, technology/geography/time, stages, fuel combustion and treatment contents |
| disclosure | Declare observed-period, completed-life or prospective whole-life mode, use profile, source coverage, boundary ownership and remaining gaps |

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| sb_lifecycle | all processes | Include hull, propulsion, batteries and support assets; raw material/manufacture, delivery/repositioning, actual propulsion/hotel/port duties, maintenance/refit and EOL. A supplier whole-vessel vector replaces its contained components; never add them again. Include actual towing/crew-service environmental inventories where attributable, not wages as a physical input. | jrc-maritime-2022; ghg-product-2011 |
| sb_route | all strata | Unpowered vessels need evidenced absent onboard fuel plus actual towing, sanitation, port and maintenance. Preserve inland, hovercraft, sail, electric and alternative-fuel configurations. Add specific rows for actual motors, fuel cells, sails, composite hulls, urea, ballast treatment, scrubber washwater chemicals, zinc anodes, food/hotel supplies and hazardous substances when present; unlisted actual inputs or residues are gaps, not zero. | un-cpc3-2025; jrc-maritime-2022 |
| sb_time | all processes | Observed-period accounts preserve pending lifetime maintenance/replacement/EOL obligations as separately tagged scenarios or explicit gaps, allocated across responsible lifetime beneficiaries. Completed-life uses realized totals; prospective mode uses evidenced assumptions and uncertainty. Do not dump retirement into the retirement-period Q. Replace prior scenario by actual or versioned delta, never add both. | ghg-product-2011 |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| asset | Vessel and support capital | required | Applicable actual configuration and explicit absence evidence | Disjoint stage owner | Native period/lifetime quantity attributed to Q |
| operation | Actual vessel operation and port loads | required | Applicable actual configuration and explicit absence evidence | Disjoint stage owner | Native period/lifetime quantity attributed to Q |
| maintenance | Maintenance and refit | required | Applicable actual configuration and explicit absence evidence | Disjoint stage owner | Native period/lifetime quantity attributed to Q |
| retirement | Retirement and actual treatment | required | Applicable actual configuration and explicit absence evidence | Disjoint stage owner | Native period/lifetime quantity attributed to Q |
| rental | Contractual rental availability | required | Applicable actual configuration and explicit absence evidence | Disjoint stage owner | Native period/lifetime quantity attributed to Q |

Each listed selected flow is an individual candidate with unresolved flow UUID. kg and other dimension labels do not claim verified Tiangong support identity. Add concrete cards for every real additional exchange before completeness can be claimed. On every card, B is native attributable quantity, not an environmental vector. Protocols distinguish actual absence from unknown.

### Process: Vessel and support capital (`asset`)

#### Inputs

##### Product flows

###### Vessel hull assembly excluding separately inventoried propulsion and battery (`hull`)

Mandatory quantity derivation: capital_phase produces native B in original configured items; supplier_expansion gives I=(B/R)×V/Q once. Never infer B from V or apply another utilization/trip share.

Original collection and normalization context: per 1 vessel-h reference flow; collected native quantity attributed to the same Q


Original configured hull and permanently fitted non-overlapping equipment; different hull materials remain distinct supplier configurations.

- Selected flow: Vessel hull assembly excluding separately inventoried propulsion and battery
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345`; Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_asset`
- Sources: `jrc-maritime-2022`; `ghg-product-2011`

###### Marine propulsion engine (`engine`)

Mandatory quantity derivation: capital_phase produces native B in original configured items; supplier_expansion gives I=(B/R)×V/Q once. Never infer B from V or apply another utilization/trip share.

Original collection and normalization context: per 1 vessel-h reference flow; collected native quantity attributed to the same Q


Combustion-engine stratum only; separate auxiliary engines and replacement engines require their own cards.

- Selected flow: Marine propulsion engine
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345`; Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_asset`
- Sources: `jrc-maritime-2022`; `ghg-product-2011`

###### Lithium iron phosphate traction battery pack (`battery`)

Mandatory quantity derivation: capital_phase produces native B in original configured items; supplier_expansion gives I=(B/R)×V/Q once. Never infer B from V or apply another utilization/trip share.

Original collection and normalization context: per 1 vessel-h reference flow; collected native quantity attributed to the same Q


Only this chemistry/configuration when installed; other batteries, motors and fuel cells require specific additional cards.

- Selected flow: Lithium iron phosphate traction battery pack
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345`; Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_asset`
- Sources: `jrc-maritime-2022`; `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_battery)
  - Upper: max(H_battery)
  - Unit: Item(s)
  - Basis: Per reference flow, independently screened by qa_matched_records for battery
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Floating berth pontoon (`berth`)

Mandatory quantity derivation: capital_phase produces native B in original configured items; supplier_expansion gives I=(B/R)×V/Q once. Never infer B from V or apply another utilization/trip share.

Original collection and normalization context: per 1 vessel-h reference flow; collected native quantity attributed to the same Q


Only attributed supporting berth capital not contained in a port service dataset.

- Selected flow: Floating berth pontoon
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345`; Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_asset`
- Sources: `jrc-maritime-2022`; `ghg-product-2011`

#### Outputs

### Process: Actual vessel operation and port loads (`operation`)

#### Inputs

##### Product flows

###### Alternating current (`electricity`)

Mandatory quantity derivation: native_supply converts raw quantity and reconciles stock/prior posting; attribute_once produces native B; supplier_expansion gives I=(B/R)×V/Q once. Fuel supply and actual burning/emissions are separate.

Original collection and normalization context: per 1 vessel-h reference flow; collected native quantity attributed to the same Q


Metered shore charging, hotel, port or office load; separate by voltage/provider and process owner.

- Selected flow: Alternating current
- Flow property / unit: Native quantity / kWh
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_operation`
- Sources: `jrc-maritime-2022`; `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_electricity)
  - Upper: max(H_electricity)
  - Unit: kWh
  - Basis: Per reference flow, independently screened by qa_matched_records for electricity
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Marine gas oil (`mgo`)

Mandatory quantity derivation: native_supply converts raw quantity and reconciles stock/prior posting; attribute_once produces native B; supplier_expansion gives I=(B/R)×V/Q once. Fuel supply and actual burning/emissions are separate.

Original collection and normalization context: per 1 vessel-h reference flow; collected native quantity attributed to the same Q


Diesel propulsion or generator configuration.

- Selected flow: Marine gas oil
- Flow property / unit: Native quantity / kg
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_operation`
- Sources: `jrc-maritime-2022`; `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_mgo)
  - Upper: max(H_mgo)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for mgo
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Heavy fuel oil (`hfo`)

Mandatory quantity derivation: native_supply converts raw quantity and reconciles stock/prior posting; attribute_once produces native B; supplier_expansion gives I=(B/R)×V/Q once. Fuel supply and actual burning/emissions are separate.

Original collection and normalization context: per 1 vessel-h reference flow; collected native quantity attributed to the same Q


Heavy-fuel configuration with actual sulfur/abatement specification.

- Selected flow: Heavy fuel oil
- Flow property / unit: Native quantity / kg
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_operation`
- Sources: `jrc-maritime-2022`; `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_hfo)
  - Upper: max(H_hfo)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for hfo
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Liquefied natural gas (`lng`)

Mandatory quantity derivation: native_supply converts raw quantity and reconciles stock/prior posting; attribute_once produces native B; supplier_expansion gives I=(B/R)×V/Q once. Fuel supply and actual burning/emissions are separate.

Original collection and normalization context: per 1 vessel-h reference flow; collected native quantity attributed to the same Q


LNG configuration including boil-off and methane-slip reconciliation.

- Selected flow: Liquefied natural gas
- Flow property / unit: Native quantity / kg
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_operation`
- Sources: `jrc-maritime-2022`; `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_lng)
  - Upper: max(H_lng)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for lng
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Methanol (`methanol`)

Mandatory quantity derivation: native_supply converts raw quantity and reconciles stock/prior posting; attribute_once produces native B; supplier_expansion gives I=(B/R)×V/Q once. Fuel supply and actual burning/emissions are separate.

Original collection and normalization context: per 1 vessel-h reference flow; collected native quantity attributed to the same Q


Methanol configuration; retain fossil/biogenic provenance separately.

- Selected flow: Methanol
- Flow property / unit: Native quantity / kg
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_operation`
- Sources: `jrc-maritime-2022`; `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_methanol)
  - Upper: max(H_methanol)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for methanol
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Hydrogen (`hydrogen`)

Mandatory quantity derivation: native_supply converts raw quantity and reconciles stock/prior posting; attribute_once produces native B; supplier_expansion gives I=(B/R)×V/Q once. Fuel supply and actual burning/emissions are separate.

Original collection and normalization context: per 1 vessel-h reference flow; collected native quantity attributed to the same Q


Hydrogen configuration; actual production and compression source.

- Selected flow: Hydrogen
- Flow property / unit: Native quantity / kg
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_operation`
- Sources: `jrc-maritime-2022`; `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_hydrogen)
  - Upper: max(H_hydrogen)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for hydrogen
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Tap water (`water`)

Mandatory quantity derivation: native_supply converts raw quantity and reconciles stock/prior posting; attribute_once produces native B; supplier_expansion gives I=(B/R)×V/Q once. Fuel supply and actual burning/emissions are separate.

Original collection and normalization context: per 1 vessel-h reference flow; collected native quantity attributed to the same Q


Actual potable/cleaning supply, excluding water already in purchased service.

- Selected flow: Tap water
- Flow property / unit: Native quantity / m3
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_operation`
- Sources: `jrc-maritime-2022`; `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_water)
  - Upper: max(H_water)
  - Unit: m3
  - Basis: Per reference flow, independently screened by qa_matched_records for water
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Tugboat towing service (`tow`)

Mandatory quantity derivation: native_supply converts raw quantity and reconciles stock/prior posting; attribute_once produces native B; supplier_expansion gives I=(B/R)×V/Q once. Fuel supply and actual burning/emissions are separate.

Original collection and normalization context: per 1 vessel-h reference flow; collected native quantity attributed to the same Q


Towed/unpowered vessel or actual manoeuvring assistance; supplier tug operation belongs here once.

- Selected flow: Tugboat towing service
- Flow property / unit: Native quantity / h
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_operation`
- Sources: `jrc-maritime-2022`; `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_tow)
  - Upper: max(H_tow)
  - Unit: h
  - Basis: Per reference flow, independently screened by qa_matched_records for tow
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Vessel berth service (`port`)

Mandatory quantity derivation: native_supply converts raw quantity and reconciles stock/prior posting; attribute_once produces native B; supplier_expansion gives I=(B/R)×V/Q once. Fuel supply and actual burning/emissions are separate.

Original collection and normalization context: per 1 vessel-h reference flow; collected native quantity attributed to the same Q


Actual port/berth procurement with explicit electricity/capital/treatment content.

- Selected flow: Vessel berth service
- Flow property / unit: Native quantity / berth-h
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_operation`
- Sources: `jrc-maritime-2022`; `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_port)
  - Upper: max(H_port)
  - Unit: berth-h
  - Basis: Per reference flow, independently screened by qa_matched_records for port
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

#### Outputs

##### Waste flows

###### Oily bilge wastewater (`bilge`)

Mandatory quantity derivation: waste_ledger records measured attributable dispatch B and generation/storage reconciliation; D=B/Q is a dispatch ledger only, no treatment expansion or avoided-production credit. Actual treatment remains separately owned.

Original collection and normalization context: per 1 vessel-h reference flow; collected native quantity attributed to the same Q


Actual dispatched bilge stream with oil content.

- Selected flow: Oily bilge wastewater
- Flow property / unit: Native quantity / kg
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_operation`
- Sources: `jrc-maritime-2022`; `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_bilge)
  - Upper: max(H_bilge)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for bilge
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Vessel sewage (`sewage`)

Mandatory quantity derivation: waste_ledger records measured attributable dispatch B and generation/storage reconciliation; D=B/Q is a dispatch ledger only, no treatment expansion or avoided-production credit. Actual treatment remains separately owned.

Original collection and normalization context: per 1 vessel-h reference flow; collected native quantity attributed to the same Q


Actual collected sewage and transfer destination.

- Selected flow: Vessel sewage
- Flow property / unit: Native quantity / kg
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_operation`
- Sources: `jrc-maritime-2022`; `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_sewage)
  - Upper: max(H_sewage)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for sewage
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Exhaust-gas scrubber sludge (`scrubber`)

Mandatory quantity derivation: waste_ledger records measured attributable dispatch B and generation/storage reconciliation; D=B/Q is a dispatch ledger only, no treatment expansion or avoided-production credit. Actual treatment remains separately owned.

Original collection and normalization context: per 1 vessel-h reference flow; collected native quantity attributed to the same Q


Only installed scrubber configuration; water discharge needs separate chemistry-specific elementary cards.

- Selected flow: Exhaust-gas scrubber sludge
- Flow property / unit: Native quantity / kg
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_operation`
- Sources: `jrc-maritime-2022`; `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_scrubber)
  - Upper: max(H_scrubber)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for scrubber
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

##### Elementary flows

###### Carbon dioxide, fossil, to air (`co2_fossil`)

Mandatory quantity derivation: elementary_balance produces directly collected attributable B; E=B/Q once, without supplier expansion. Measured net exhaust is not reduced again for capture.

Original collection and normalization context: per 1 vessel-h reference flow; collected native quantity attributed to the same Q


Actual fossil carbon oxidized to CO2; no duplicate measured exhaust.

- Selected flow: Carbon dioxide, fossil, to air
- Flow property / unit: Native quantity / kg
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_operation`
- Sources: `jrc-maritime-2022`; `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_co2_fossil)
  - Upper: max(H_co2_fossil)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for co2_fossil
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Carbon dioxide, biogenic, to air (`co2_bio`)

Mandatory quantity derivation: elementary_balance produces directly collected attributable B; E=B/Q once, without supplier expansion. Measured net exhaust is not reduced again for capture.

Original collection and normalization context: per 1 vessel-h reference flow; collected native quantity attributed to the same Q


Only evidenced biogenic fuel carbon oxidized to CO2, reported separately.

- Selected flow: Carbon dioxide, biogenic, to air
- Flow property / unit: Native quantity / kg
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_operation`
- Sources: `jrc-maritime-2022`; `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_co2_bio)
  - Upper: max(H_co2_bio)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for co2_bio
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Methane, to air (`ch4`)

Mandatory quantity derivation: elementary_balance produces directly collected attributable B; E=B/Q once, without supplier expansion. Measured net exhaust is not reduced again for capture.

Original collection and normalization context: per 1 vessel-h reference flow; collected native quantity attributed to the same Q


Combustion slip, boil-off release or measured leakage by source.

- Selected flow: Methane, to air
- Flow property / unit: Native quantity / kg
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_operation`
- Sources: `jrc-maritime-2022`; `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_ch4)
  - Upper: max(H_ch4)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for ch4
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Nitrogen oxides, expressed as nitrogen dioxide, to air (`nox`)

Mandatory quantity derivation: elementary_balance produces directly collected attributable B; E=B/Q once, without supplier expansion. Measured net exhaust is not reduced again for capture.

Original collection and normalization context: per 1 vessel-h reference flow; collected native quantity attributed to the same Q


Combustion exhaust; retain NO/NO2 measurement conversion evidence.

- Selected flow: Nitrogen oxides, expressed as nitrogen dioxide, to air
- Flow property / unit: Native quantity / kg
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_operation`
- Sources: `jrc-maritime-2022`; `ghg-product-2011`

###### Sulfur dioxide, to air (`so2`)

Mandatory quantity derivation: elementary_balance produces directly collected attributable B; E=B/Q once, without supplier expansion. Measured net exhaust is not reduced again for capture.

Original collection and normalization context: per 1 vessel-h reference flow; collected native quantity attributed to the same Q


Sulfur balance or measured net stack exhaust after actual abatement.

- Selected flow: Sulfur dioxide, to air
- Flow property / unit: Native quantity / kg
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_operation`
- Sources: `jrc-maritime-2022`; `ghg-product-2011`

###### Particulate matter smaller than 2.5 micrometres, to air (`pm25`)

Mandatory quantity derivation: elementary_balance produces directly collected attributable B; E=B/Q once, without supplier expansion. Measured net exhaust is not reduced again for capture.

Original collection and normalization context: per 1 vessel-h reference flow; collected native quantity attributed to the same Q


Measured or evidenced size fraction; no assumed universal factor.

- Selected flow: Particulate matter smaller than 2.5 micrometres, to air
- Flow property / unit: Native quantity / kg
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_operation`
- Sources: `jrc-maritime-2022`; `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_pm25)
  - Upper: max(H_pm25)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for pm25
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Carbon monoxide, to air (`co`)

Mandatory quantity derivation: elementary_balance produces directly collected attributable B; E=B/Q once, without supplier expansion. Measured net exhaust is not reduced again for capture.

Original collection and normalization context: per 1 vessel-h reference flow; collected native quantity attributed to the same Q


Carbon-bearing exhaust reconciled separately from CO2.

- Selected flow: Carbon monoxide, to air
- Flow property / unit: Native quantity / kg
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_operation`
- Sources: `jrc-maritime-2022`; `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_co)
  - Upper: max(H_co)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for co
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Copper, to water (`copper`)

Mandatory quantity derivation: elementary_balance produces directly collected attributable B; E=B/Q once, without supplier expansion. Measured net exhaust is not reduced again for capture.

Original collection and normalization context: per 1 vessel-h reference flow; collected native quantity attributed to the same Q


Actual dissolved/released antifouling copper; not total purchased paint copper.

- Selected flow: Copper, to water
- Flow property / unit: Native quantity / kg
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_operation`
- Sources: `jrc-maritime-2022`; `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_copper)
  - Upper: max(H_copper)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for copper
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

### Process: Maintenance and refit (`maintenance`)

#### Inputs

##### Product flows

###### Steel plate (`steel`)

Mandatory quantity derivation: native_supply converts raw quantity and reconciles stock/prior posting; lifetime_obligation attributes the maintenance event to responsible lifetime beneficiaries once, with direct/already-attributed quantities bypassing another share, producing native B; supplier_expansion gives I=(B/R)×V/Q once. Fuel supply and actual burning/emissions are separate.

Original collection and normalization context: per 1 vessel-h reference flow; collected native quantity attributed to the same Q


Actual repair/refit plate grade and mass, outside original hull supplier coverage.

- Selected flow: Steel plate
- Flow property / unit: Native quantity / kg
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_maintenance`
- Sources: `jrc-maritime-2022`; `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_steel)
  - Upper: max(H_steel)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for steel
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Copper(I)-oxide-based antifouling paint (`paint`)

Mandatory quantity derivation: native_supply converts raw quantity and reconciles stock/prior posting; lifetime_obligation attributes the maintenance event to responsible lifetime beneficiaries once, with direct/already-attributed quantities bypassing another share, producing native B; supplier_expansion gives I=(B/R)×V/Q once. Fuel supply and actual burning/emissions are separate.

Original collection and normalization context: per 1 vessel-h reference flow; collected native quantity attributed to the same Q


Actual formulated paint specification and coating event.

- Selected flow: Copper(I)-oxide-based antifouling paint
- Flow property / unit: Native quantity / kg
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_maintenance`
- Sources: `jrc-maritime-2022`; `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_paint)
  - Upper: max(H_paint)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for paint
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Lubricating oil (`oil`)

Mandatory quantity derivation: native_supply converts raw quantity and reconciles stock/prior posting; lifetime_obligation attributes the maintenance event to responsible lifetime beneficiaries once, with direct/already-attributed quantities bypassing another share, producing native B; supplier_expansion gives I=(B/R)×V/Q once. Fuel supply and actual burning/emissions are separate.

Original collection and normalization context: per 1 vessel-h reference flow; collected native quantity attributed to the same Q


Actual new lubricant supply outside purchased repair coverage.

- Selected flow: Lubricating oil
- Flow property / unit: Native quantity / kg
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_maintenance`
- Sources: `jrc-maritime-2022`; `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_oil)
  - Upper: max(H_oil)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for oil
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### 1,1,1,2-Tetrafluoroethane (R134a) (`r134a`)

Mandatory quantity derivation: native_supply converts raw quantity and reconciles stock/prior posting; lifetime_obligation attributes the maintenance event to responsible lifetime beneficiaries once, with direct/already-attributed quantities bypassing another share, producing native B; supplier_expansion gives I=(B/R)×V/Q once. Fuel supply and actual burning/emissions are separate.

Original collection and normalization context: per 1 vessel-h reference flow; collected native quantity attributed to the same Q


Only installed R134a equipment; other refrigerants need specific cards.

- Selected flow: 1,1,1,2-Tetrafluoroethane (R134a)
- Flow property / unit: Native quantity / kg
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_maintenance`
- Sources: `jrc-maritime-2022`; `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_r134a)
  - Upper: max(H_r134a)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for r134a
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Marine propulsion engine overhaul service (`repair`)

Mandatory quantity derivation: native_supply converts raw quantity and reconciles stock/prior posting; lifetime_obligation attributes the maintenance event to responsible lifetime beneficiaries once, with direct/already-attributed quantities bypassing another share, producing native B; supplier_expansion gives I=(B/R)×V/Q once. Fuel supply and actual burning/emissions are separate.

Original collection and normalization context: per 1 vessel-h reference flow; collected native quantity attributed to the same Q


Only actual or separately tagged prospective overhaul with specified supplier content.

- Selected flow: Marine propulsion engine overhaul service
- Flow property / unit: Native quantity / overhaul
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_maintenance`
- Sources: `jrc-maritime-2022`; `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_repair)
  - Upper: max(H_repair)
  - Unit: overhaul
  - Basis: Per reference flow, independently screened by qa_matched_records for repair
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

#### Outputs

##### Waste flows

###### Used lubricating oil (`wasteoil`)

Mandatory quantity derivation: waste_ledger records measured attributable dispatch B and generation/storage reconciliation; D=B/Q is a dispatch ledger only, no treatment expansion or avoided-production credit. Actual treatment remains separately owned.

Original collection and normalization context: per 1 vessel-h reference flow; collected native quantity attributed to the same Q


Actual separately collected used oil.

- Selected flow: Used lubricating oil
- Flow property / unit: Native quantity / kg
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_maintenance`
- Sources: `jrc-maritime-2022`; `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_wasteoil)
  - Upper: max(H_wasteoil)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for wasteoil
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Spent antifouling blasting abrasive containing copper (`blast`)

Mandatory quantity derivation: waste_ledger records measured attributable dispatch B and generation/storage reconciliation; D=B/Q is a dispatch ledger only, no treatment expansion or avoided-production credit. Actual treatment remains separately owned.

Original collection and normalization context: per 1 vessel-h reference flow; collected native quantity attributed to the same Q


Actual removed coating/abrasive stream, tested composition.

- Selected flow: Spent antifouling blasting abrasive containing copper
- Flow property / unit: Native quantity / kg
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_maintenance`
- Sources: `jrc-maritime-2022`; `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_blast)
  - Upper: max(H_blast)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for blast
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

##### Elementary flows

###### 1,1,1,2-Tetrafluoroethane (R134a), to air (`r134a_air`)

Mandatory quantity derivation: elementary_balance produces directly collected attributable B; E=B/Q once, without supplier expansion. Measured net exhaust is not reduced again for capture.

Original collection and normalization context: per 1 vessel-h reference flow; collected native quantity attributed to the same Q


Evidenced air release from separate unused-stock, installed-equipment and recovery balances.

- Selected flow: 1,1,1,2-Tetrafluoroethane (R134a), to air
- Flow property / unit: Native quantity / kg
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_maintenance`
- Sources: `jrc-maritime-2022`; `ghg-product-2011`

### Process: Retirement and actual treatment (`retirement`)

#### Inputs

##### Product flows

###### Oily bilge wastewater physical-chemical treatment service (`bilgetreat`)

Mandatory quantity derivation: lifetime_obligation produces native B from the actually treated quantity (or separately tagged future scenario), allocated to responsible beneficiaries; supplier_expansion gives I=(B/R)×V/Q once. Dispatch alone does not establish treatment.

Original collection and normalization context: per 1 vessel-h reference flow; collected native quantity attributed to the same Q


Actual bilge mass treated with oil separation; require downstream oil/sludge coverage.

- Selected flow: Oily bilge wastewater physical-chemical treatment service
- Flow property / unit: Native quantity / kg-treated
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_retirement`
- Sources: `jrc-maritime-2022`; `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_bilgetreat)
  - Upper: max(H_bilgetreat)
  - Unit: kg-treated
  - Basis: Per reference flow, independently screened by qa_matched_records for bilgetreat
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Vessel sewage onshore activated-sludge aeration and secondary-clarification treatment service (`sewagetreat`)

Mandatory quantity derivation: lifetime_obligation produces native B from the actually treated quantity (or separately tagged future scenario), allocated to responsible beneficiaries; supplier_expansion gives I=(B/R)×V/Q once. Dispatch alone does not establish treatment.

Original collection and normalization context: per 1 vessel-h reference flow; collected native quantity attributed to the same Q


Conditional candidate for actual segregated vessel domestic sewage accepted at an onshore conventional activated-sludge aeration and secondary-clarification plant. Require actual processor route and influent compatibility proof, or an explicitly tagged prospective route scenario; no route prevalence is assumed. Supplier scope must identify pumping/aeration, clarification, treated-water discharge and the actual downstream sludge/screenings treatment. Uncovered sludge, screenings and effluent species need specific cards or explicit gaps. Onboard treatment, membrane bioreactors and other technologies require separate specific cards or gaps, without excluding their vessels.

- Selected flow: Vessel sewage onshore activated-sludge aeration and secondary-clarification treatment service
- Flow property / unit: Native quantity / kg-treated
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_retirement`
- Sources: `jrc-maritime-2022`; `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_sewagetreat)
  - Upper: max(H_sewagetreat)
  - Unit: kg-treated
  - Basis: Per reference flow, independently screened by qa_matched_records for sewagetreat
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Used lubricating oil vacuum-distillation and hydrotreating re-refining service (`oilregen`)

Mandatory quantity derivation: lifetime_obligation produces native B from the actually treated quantity (or separately tagged future scenario), allocated to responsible beneficiaries; supplier_expansion gives I=(B/R)×V/Q once. Dispatch alone does not establish treatment.

Original collection and normalization context: per 1 vessel-h reference flow; collected native quantity attributed to the same Q


Conditional candidate for separately collected used marine lubricating oil accepted for dewatering, vacuum distillation and hydrotreating into re-refined base oil. Require actual processor route, oil composition and acceptance proof, or an explicitly tagged prospective route scenario. Supplier scope must identify collection/transport inclusion, dewatering, distillation, hydrotreating supplies and energy, product boundary, wastewater, light ends, distillation residue and actual downstream residue routes. Uncovered stages/residues need specific cards or gaps. Other regeneration technologies, combustion and disposal require separate specific cards or gaps; no default route share or avoided-virgin-oil credit.

- Selected flow: Used lubricating oil vacuum-distillation and hydrotreating re-refining service
- Flow property / unit: Native quantity / kg-treated
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_retirement`
- Sources: `jrc-maritime-2022`; `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_oilregen)
  - Upper: max(H_oilregen)
  - Unit: kg-treated
  - Basis: Per reference flow, independently screened by qa_matched_records for oilregen
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Copper-containing blasting abrasive stabilization and hazardous landfill service (`hazland`)

Mandatory quantity derivation: lifetime_obligation produces native B from the actually treated quantity (or separately tagged future scenario), allocated to responsible beneficiaries; supplier_expansion gives I=(B/R)×V/Q once. Dispatch alone does not establish treatment.

Original collection and normalization context: per 1 vessel-h reference flow; collected native quantity attributed to the same Q


Only documented actual stabilization/landfill route.

- Selected flow: Copper-containing blasting abrasive stabilization and hazardous landfill service
- Flow property / unit: Native quantity / kg-treated
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_retirement`
- Sources: `jrc-maritime-2022`; `ghg-product-2011`

###### Exhaust-gas scrubber sludge stabilization and hazardous landfill service (`scrubtreat`)

Mandatory quantity derivation: lifetime_obligation produces native B from the actually treated quantity (or separately tagged future scenario), allocated to responsible beneficiaries; supplier_expansion gives I=(B/R)×V/Q once. Dispatch alone does not establish treatment.

Original collection and normalization context: per 1 vessel-h reference flow; collected native quantity attributed to the same Q


Actual scrubber sludge route; no automatic equivalence to blasting waste.

- Selected flow: Exhaust-gas scrubber sludge stabilization and hazardous landfill service
- Flow property / unit: Native quantity / kg-treated
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_retirement`
- Sources: `jrc-maritime-2022`; `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_scrubtreat)
  - Upper: max(H_scrubtreat)
  - Unit: kg-treated
  - Basis: Per reference flow, independently screened by qa_matched_records for scrubtreat
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Sorted vessel scrap steel electric-arc-furnace melting and refining recycling service (`steeltreat`)

Mandatory quantity derivation: lifetime_obligation produces native B from the actually treated quantity (or separately tagged future scenario), allocated to responsible beneficiaries; supplier_expansion gives I=(B/R)×V/Q once. Dispatch alone does not establish treatment.

Original collection and normalization context: per 1 vessel-h reference flow; collected native quantity attributed to the same Q


Conditional candidate for identified sorted ferrous vessel scrap accepted by an electric arc furnace for melting and refining to secondary steel. Require actual processor route and scrap acceptance/contamination proof, or an explicitly tagged prospective route scenario. Supplier scope must state preprocessing/transport inclusion, furnace melting/refining, cast-steel gate, electricity and supplies, captured dust, slag, off-gas treatment and actual downstream residues. Uncovered cleaning, dust/slag treatment and release species need specific cards or explicit gaps. Other recycling technologies remain in the vessel category through additional specific cards or gaps; no default route share or automatic avoided-primary-steel credit.

- Selected flow: Sorted vessel scrap steel electric-arc-furnace melting and refining recycling service
- Flow property / unit: Native quantity / kg-treated
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_retirement`
- Sources: `jrc-maritime-2022`; `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_steeltreat)
  - Upper: max(H_steeltreat)
  - Unit: kg-treated
  - Basis: Per reference flow, independently screened by qa_matched_records for steeltreat
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Waste lithium iron phosphate battery hydrometallurgical recycling service (`battreat`)

Mandatory quantity derivation: lifetime_obligation produces native B from the actually treated quantity (or separately tagged future scenario), allocated to responsible beneficiaries; supplier_expansion gives I=(B/R)×V/Q once. Dispatch alone does not establish treatment.

Original collection and normalization context: per 1 vessel-h reference flow; collected native quantity attributed to the same Q


Actual matching pack chemistry and hydrometallurgical route; close residues.

- Selected flow: Waste lithium iron phosphate battery hydrometallurgical recycling service
- Flow property / unit: Native quantity / kg-treated
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_retirement`
- Sources: `jrc-maritime-2022`; `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_battreat)
  - Upper: max(H_battreat)
  - Unit: kg-treated
  - Basis: Per reference flow, independently screened by qa_matched_records for battreat
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Recovered R134a high-temperature destruction service (`gastreat`)

Mandatory quantity derivation: lifetime_obligation produces native B from the actually treated quantity (or separately tagged future scenario), allocated to responsible beneficiaries; supplier_expansion gives I=(B/R)×V/Q once. Dispatch alone does not establish treatment.

Original collection and normalization context: per 1 vessel-h reference flow; collected native quantity attributed to the same Q


Actual destruction service with residual gas and fluorinated-residue coverage.

- Selected flow: Recovered R134a high-temperature destruction service
- Flow property / unit: Native quantity / kg-treated
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_retirement`
- Sources: `jrc-maritime-2022`; `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_gastreat)
  - Upper: max(H_gastreat)
  - Unit: kg-treated
  - Basis: Per reference flow, independently screened by qa_matched_records for gastreat
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Vessel hull dismantling service (`dismantle`)

Mandatory quantity derivation: lifetime_obligation produces native B from the actually treated quantity (or separately tagged future scenario), allocated to responsible beneficiaries; supplier_expansion gives I=(B/R)×V/Q once. Dispatch alone does not establish treatment.

Original collection and normalization context: per 1 vessel-h reference flow; collected native quantity attributed to the same Q


Actual/prospective original configured hull dismantling with explicit scrap/treatment scope.

- Selected flow: Vessel hull dismantling service
- Flow property / unit: Native quantity / Item(s)
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_retirement`
- Sources: `jrc-maritime-2022`; `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_dismantle)
  - Upper: max(H_dismantle)
  - Unit: Item(s)
  - Basis: Per reference flow, independently screened by qa_matched_records for dismantle
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

#### Outputs

##### Waste flows

###### Scrap steel from vessel dismantling (`scrap`)

Mandatory quantity derivation: waste_ledger records measured attributable dispatch B and generation/storage reconciliation; D=B/Q is a dispatch ledger only, no treatment expansion or avoided-production credit. Actual treatment remains separately owned.

Original collection and normalization context: per 1 vessel-h reference flow; collected native quantity attributed to the same Q


Actual dispatched steel outside supplier-owned dismantling/treatment coverage.

- Selected flow: Scrap steel from vessel dismantling
- Flow property / unit: Native quantity / kg
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_retirement`
- Sources: `jrc-maritime-2022`; `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_scrap)
  - Upper: max(H_scrap)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for scrap
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Waste lithium iron phosphate traction battery pack (`wastebattery`)

Mandatory quantity derivation: waste_ledger records measured attributable dispatch B and generation/storage reconciliation; D=B/Q is a dispatch ledger only, no treatment expansion or avoided-production credit. Actual treatment remains separately owned.

Original collection and normalization context: per 1 vessel-h reference flow; collected native quantity attributed to the same Q


Actual retired pack of specified chemistry; supplier-covered pack not duplicated.

- Selected flow: Waste lithium iron phosphate traction battery pack
- Flow property / unit: Native quantity / kg
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_retirement`
- Sources: `jrc-maritime-2022`; `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_wastebattery)
  - Upper: max(H_wastebattery)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for wastebattery
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Recovered R134a refrigerant for destruction (`recoveredgas`)

Mandatory quantity derivation: waste_ledger records measured attributable dispatch B and generation/storage reconciliation; D=B/Q is a dispatch ledger only, no treatment expansion or avoided-production credit. Actual treatment remains separately owned.

Original collection and normalization context: per 1 vessel-h reference flow; collected native quantity attributed to the same Q


Actual recovered gas leaving recovery stock; no presumed atmospheric emission.

- Selected flow: Recovered R134a refrigerant for destruction
- Flow property / unit: Native quantity / kg
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_retirement`
- Sources: `jrc-maritime-2022`; `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_recoveredgas)
  - Upper: max(H_recoveredgas)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for recoveredgas
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

### Process: Contractual rental availability (`rental`)

#### Inputs

#### Outputs

##### Product flows

###### Vessel availability rental service without operator (`rental_output`)

Mandatory quantity derivation: 1 vessel-h reference output; cp_rental collects Q and availability_time. This output is excluded from inventory impact sums.

Original collection and normalization context: per 1 vessel-h reference flow; collected native quantity attributed to the same Q


Accepted contractual availability, one eligible vessel and stratum.

- Selected flow: Vessel availability rental service without operator
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: 1 Item(s)
- Value mode: `fixed_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_rental`
- Sources: `un-cpc3-2025`; `ghg-product-2011`
- Range: Reference output normalization check
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: 1
  - Upper: 1
  - Unit: Item(s)
  - Basis: Qualified reference output per reference flow
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

## 7. Allocation and Co-product Handling

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| allocation_disjoint | all inventory rows | Subdivide and direct-meter first. Direct/already-attributed B bypasses another share. For a positive shared native pool S, B=S×d_target/sum(d_all); all drivers finite nonnegative, complete, target bounded by total; denominator includes other products, failed work and idle capacity. Zero pool bypasses division; unknown positive denominator is unresolved. Disclose separate idle burden and justified redistribution, never silently remove it. Money/rent is not a physical allocator. | ghg-product-2011 |
| allocation_capital | asset and lifetime obligations | Conserve original native capital quantity and original supplier vector. Use versioned restatement or conserved remaining fraction, never recompute entire historical life under new capacity and add old postings. Freeze residual and remaining-capacity denominator together for a phase, or update both consistently. Lifecycle obligations follow the responsible beneficiaries, including prior/current/remaining and idle, before Q normalization. No automatic recycling credit or financial depreciation factor. | ghg-product-2011 |

## 8. Foreground Data Collection, Calculation, and Quality Rules

Service-item convention: 1 Item(s) is exactly one accepted vessel-duty slot for 3600 elapsed seconds, the same service quantum previously denoted 1 vessel-h. Q, all capacity/quality qualifiers and physical assignment/exclusivity remain as defined here. This is a count of explicitly defined service quanta, not the count of vessels, contracts or engine operating hours. No service-flow database identity or conversion from an unqualified count is asserted.

Collection-output contract: Amount rule states the final native exchange at the declared reference flow. Mandatory quantity derivations on flow cards and protocol collection methods remain normative, including every calculation-rule link, conversion, attribution, inventory balance, native-versus-expanded distinction and matching Q. Aggregation rule identifies the delivered result basis, not a claim that raw observations were already normalized. Supplier expansion yields a separate environmental inventory vector, not a physical numerator to repost as the same native exchange. Measurement-basis checking verifies the declared final basis only; it does not prove the arithmetic, empirical inputs, applicability or scientific approval of the retained derivations.

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_rental | rental | Reference output and failed/idle work | Contract, handover, return and availability log | physical_vessel_id; stratum; contract_id; duty_slot_id; promised vessel count and capacity; substitute_of; spare reservation linkage; physical assignment intervals; start_UTC; end_UTC; offsets; acceptance; suspension; failure; window; capacity | Verify handover, fitness and delivered independent slots; link original/substitute/spare coverage to each slot; union coverage per slot, enforce physical-vessel exclusivity and resolve incompatible commitments; retain unsuccessful and idle records | s; vessel-h | Each event | Declared clipped half-open window | All vessels in target stratum | Q=sum_s integral c_s(t)dt/3600 using elapsed seconds after slot union and exclusive physical assignment; c_s is binary; no duplicate substitute output or unavailable output | Signed acceptance, duty-slot/substitution roster, exclusive vessel-assignment reconciliation, time reconciliation and gap log |
| cp_asset | asset | Native capital and phase allocation | Asset bill, supplier inventory and capacity-phase ledger | asset_id; configuration; original N0; native unit; original R,V; supplier_scope; inherited original reference/unit/scope/mode and normalization state; exclusive inherited branch; phase_id; f_open; C_open; capacity/time drivers all beneficiaries; prior postings; current phase postings; retirement; prior posting state | Match original hull/engine/support specifications to supplier reference; inspect installed components and freeze phase opening with all beneficiaries/idle Mandatory derivation and reconciliation before delivery: capital_phase in native items; reconcile current-phase sum plus residual and whole-history sum separately Deliver the final row-specific native exchange quantity per declared reference flow only after this derivation and the mandatory row derivation, including all scope, original/historical Q and supplier-boundary conditions. Raw batch totals, attributed native exchanges and expanded supplier/carried vectors are distinct. Normalize each result once by its matching compatible Q; do not divide an already-normalized result again. Unknown quantities or Q<=0 retain burden and unresolved coverage; this output basis neither makes an unknown value zero nor creates another supplier expansion. | Item(s); h; dimensionless | Acquisition, revision and retirement | Original lifetime and all versioned phases | Vessel, engine, battery and supporting berth individually | per reference flow | Original supplier inventory, capacity basis and reconciled postings |
| cp_operation | operation | Actual supply, use, emissions and waste | Bunker, meter, voyage, port, exhaust and waste-transfer records | vessel_id; event_id; fuel grade/provenance; opening/closing lots; prior_posted fraction; receipts/returns/transfers; burned; losses/discard; shore kWh; hotel/port load; engine-hours; tow/berth reference; carbon/sulfur/species; measured air/water emissions; capture; generated/stored/dispatched waste; destination; inherited original reference/unit/scope/mode and normalization state; exclusive inherited branch; drivers | Read actual logs/meters and operating strata; reconcile lot stocks, fuel supplied versus burned, pollutants and measured dispatch; request supplier-contained scope Mandatory derivation and reconciliation before delivery: native_supply; attribute_once; elementary_balance; waste_ledger; direct quantities bypass sharing Deliver the final row-specific native exchange quantity per declared reference flow only after this derivation and the mandatory row derivation, including all scope, original/historical Q and supplier-boundary conditions. Raw batch totals, attributed native exchanges and expanded supplier/carried vectors are distinct. Normalize each result once by its matching compatible Q; do not divide an already-normalized result again. Unknown quantities or Q<=0 retain burden and unresolved coverage; this output basis neither makes an unknown value zero nor creates another supplier expansion. | kg; m3; kWh; h; berth-h | Each event and period reconciliation | All availability, repositioning, failure and idle intervals | Assigned vessel and actual port/tow suppliers | per reference flow | Calibrations, bunkering notes, port logs, analytical reports, manifests and absence evidence |
| cp_maintenance | maintenance | Repair/refit supplies, refrigerant and waste | Work order, coating/parts bill, three-boundary gas ledger and transfer note | event_id; vessel/configuration; original supplier coverage; part/paint/oil quantities; lot prior_posted fractions; used/discarded/returned stock; unused gas stock; installed charge; recovery stock; commissioning/retirement charged-equipment transfers; external direct charge; recovered transfers; measured air leak; non-emitted disposal; waste dispatch; lifetime beneficiaries/drivers; inherited original reference/unit/scope/mode and normalization state; exclusive inherited branch | Inspect service content; maintain separate unused/installed/recovered mass balances with paired internal transfers; identify actual material and chemical grades Mandatory derivation and reconciliation before delivery: native_supply and lifetime_obligation; only consumed unposted child mass plus irreversible unposted losses receives new upstream burden Deliver the final row-specific native exchange quantity per declared reference flow only after this derivation and the mandatory row derivation, including all scope, original/historical Q and supplier-boundary conditions. Raw batch totals, attributed native exchanges and expanded supplier/carried vectors are distinct. Normalize each result once by its matching compatible Q; do not divide an already-normalized result again. Unknown quantities or Q<=0 retain burden and unresolved coverage; this output basis neither makes an unknown value zero nor creates another supplier expansion. | kg; overhaul | Every service and stock reconciliation | Observed work plus separately tagged future obligations | Assigned vessel and each workshop | per reference flow | Work orders, scales, gas weighings, charge plates and transfer manifests |
| cp_retirement | retirement | Lifetime dismantling, dispatch and actually treated quantity | Retirement plan/record and processor receipt | asset_id; waste/event_id; original configuration; generated; storage opening/closing; dispatched; actually treated; route; chemistry; supplier R,V; inherited original reference/unit/scope/mode and normalization state; exclusive inherited branch; residues; treatment owner; future scenario ID/version; lifetime beneficiaries; prior/current postings | Verify dispatch independently of treatment; read concrete processor technology, compatible waste, actual/prospective route proof and downstream residues; verify inherited original reference, scope, normalization state and exclusive branch; acquire actual receipts when available; preserve pending treatment as a gap/scenario Mandatory derivation and reconciliation before delivery: waste_ledger records dispatch; lifetime_obligation attributes actual/future treatment once; replace prior scenario, do not append it Deliver the final row-specific native exchange quantity per declared reference flow only after this derivation and the mandatory row derivation, including all scope, original/historical Q and supplier-boundary conditions. Raw batch totals, attributed native exchanges and expanded supplier/carried vectors are distinct. Normalize each result once by its matching compatible Q; do not divide an already-normalized result again. Unknown quantities or Q<=0 retain burden and unresolved coverage; this output basis neither makes an unknown value zero nor creates another supplier expansion. | kg; kg-treated; Item(s) | Each transfer/treatment, planning revision and closure | Responsible whole life, not only retirement period | Every retained or retired vessel/component and treatment site | per reference flow | Actual transfer notes need no completed-treatment proof; actual treatment needs route receipt, composition, stage coverage and residue closure |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| availability_time | rental_output | Q=sum_s integral_window c_s(t)dt/3600, dt in elapsed seconds; c_s(t) is binary accepted qualified coverage of independent promised vessel-duty slot s. Clip [start,end), union original/substitute/spare coverage per slot and enforce physical-vessel exclusivity across incompatible slots before summing. Independent simultaneous vessel provision requires separate slots and distinct available physical vessels. Require finite Q>0; unresolved conflicting assignments block affected Q. | cp_rental; accepted slot seconds; exclusive physical-vessel assignments | Q vessel-h |  |
| native_supply | all inventory rows | Convert raw receipts/stock using evidenced native units. New upstream B covers previously unposted consumed child quantity plus previously unposted irreversible loss/discard, not every purchase again. Paired transfers retain lot prior-posting state. Net supply excluding unused returns cannot also credit those returns. Fuel burned is separate from supply. | cp_operation; cp_maintenance; stock and prior posting | native quantities | ghg-product-2011 |
| attribute_once | all inventory rows | Direct B stays direct. Shared B=S*d_target/sum(d_all); zero S bypasses division. Require finite nonnegative complete drivers and positive denominator for positive S, target<=sum(d_all); retain failed/idle beneficiaries. | cp_asset; cp_operation; cp_maintenance; cp_retirement; drivers | native B | ghg-product-2011 |
| capital_phase | hull; engine; battery; berth | Let N0 be original native item count, V original supplier vector per positive original R items. For phase p freeze f_p in [0,1] and C_p>0 together; B_pk=N0*f_p*d_pk/C_p, with finite N0>0 and complete finite nonnegative d, sum(d_pk)<=C_p. f_close=f_p-sum_k B_pk/N0 subtracts only current-phase postings. Whole-history reconciliation separately includes prior phases. At retirement post residual N0*f_close to responsible lifetime/idle beneficiaries once; never subtract prior postings again. New phase uses conserved residual fraction and new remaining capacity; no inversion of V to item count. | cp_asset; original N0,R,V; phase f_p,C_p; capacity-time drivers | native item B |  |
| lifetime_obligation | all inventory rows | For each maintenance/replacement/dismantling/treatment obligation, record original native total T, actual or tagged future status and evidence. Attribute T across all responsible lifetime beneficiaries including idle using disjoint evidenced drivers; phase changes conserve remaining T like capital_phase. Treatment retains the originating waste event and responsibility shares: event-specific operational waste follows its generating beneficiaries and original Q, whereas asset retirement follows responsible whole-life beneficiaries. Already attributed shares bypass a second allocation. Match only target native B to its Q. Actual treatment replaces corresponding future scenario or a versioned delta; unknown future totals remain gaps, not zero. | cp_maintenance; cp_retirement; T; lifetime drivers | native B by beneficiary | ghg-product-2011 |
| elementary_balance | all inventory rows | Direct E=B/Q; no supplier expansion. Fuel carbon partitions as C_fuel=C_oxidized_to_CO2_gross+C_in_CH4+C_in_CO+C_other+C_retained; captured carbon is a subset of C_oxidized_to_CO2_gross, not another partition. CO2 before capture=C_oxidized_to_CO2_gross*44/12; subtract captured kgC*44/12 only when C_oxidized_to_CO2_gross includes it; measured net exhaust receives no second subtraction. Require evidence for complete oxidation. Keep fossil/biogenic carbon separate; measure/justify each non-CO2 species and water release. Unexplained stock residual is not automatically air emission. | cp_operation; cp_maintenance; carbon/species/stock records | direct E | ghg-product-2011 |
| waste_ledger | all inventory rows | Generation=dispatch+closing_storage-opening_storage with paired transfers; measured dispatch is primary and is not changed again by this reconciliation. Dispatch D=B/Q is not treated mass. Separate destination, actually treated quantity and treatment supplier coverage; no automatic recycling credit. | cp_operation; cp_maintenance; cp_retirement; dispatch and storage | dispatch D; actual treated ledger | ghg-product-2011 |
| supplier_expansion | all inventory rows | Use post-Q supplier expansion for native B: for disjoint purchased products P and owned actual-treatment services T, I_j=(B_j/R_j)*V_j/Q with finite positive native-compatible R_j and original configuration V_j. Inherited vectors use exactly one exclusive basis branch per burden. H_total is an already-expanded but UNNORMALIZED attributable total for exactly the same target inventory scope, duty-slot Q definition and observation/lifecycle mode; its reference is the whole target scope, not 1 vessel-h, and contribution is H_total/Q once. Alternatively K_ref is already expanded, attributed and normalized per 1 vessel-h of the verified matching target scope, stratum, Q definition and mode; contribution is K_ref unchanged, with no second Q division. Never enter the same burden in both branches. An inherited inventory on another supplier reference or scope must first undergo evidenced unit/reference conversion and disjoint responsibility attribution to the target scope, preserving its original denominator; unknown compatibility blocks use. Neither branch receives another supplier expansion or repeats completed attribution. Direct elementary E=B/Q. Final inventory I_total=sum_P I_j+sum_T I_j+sum_direct E+sum_inherited_total H_total/Q+sum_inherited_normalized K_ref. Exclude reference output and waste dispatch ledger; add no supplier-contained operation/treatment twice. Pending treatment scenario is separately tagged, replaced by actual, never mixed silently into observed totals. | cp_asset; cp_operation; cp_maintenance; cp_retirement; B,R,V,H_total,K_ref,Q; inherited original reference and scope | I_total per vessel-h | ghg-product-2011 |
| qa_matched_records | Inventory rows with QA intervals | Divide verified qualifying output by that same positive output to check that the normalized reference equals 1. For each other screened row r, form H_r from at least two verified observations independent of the value under test. Match service profile, process, technology, location, time window, load, material state and allocation boundary. Convert each observation once to the row unit per reference flow using its own positive denominator. Keep record IDs, denominators and versions. Investigate values outside the observed minimum and maximum without clipping or replacing measurements. Insufficient or incompatible observations leave the interval undetermined. Never impute a zero or a default quantity from this screen. | Independent comparable records and qualified output | Row-specific bounds or undetermined status |  |

Synthetic dimensional checks (not empirical vessel values): two accepted intervals [0,7200) and [3600,10800) for one vessel yield Q=3 vessel-h, not4. With Q=3, native B=6 kg fuel and supplier R=2 kg, V is multiplied by1 per vessel-h; burning4 kg is separately balanced. An opening10 kg lot already60% posted, with4 kg consumed and1 kg irreversible discard, posts only2 kg new upstream (5×0.4); remaining5 kg retains its prior-posting fraction.

Capital check: N0=2 original items, prior phase allocated0.5 item, hence new f_p=0.75. Revised evidenced remaining capacity is two items×100 h=200 item-h. Target uses2 items×20 h=40 item-h; other users100 and idle60 complete200. B_target=2×0.75×40/200=0.3 item, other0.75, idle0.45, total1.5; f_close=0.75-1.5/2=0. Whole history0.5+1.5=2, not subtracting0.5 twice. A phase ending after target only has residual1.2 items, allocated to remaining responsible beneficiaries at retirement.

Obligation check: an evidenced12 kg-treated lifetime treatment obligation with target/other/idle drivers40/100/60 of200 assigns target2.4 kg-treated before dividing by its Q=3, giving0.8 kg-treated/vessel-h. A later actual14 kg-treated replaces12 through a versioned2 kg delta allocated on the same responsibility basis. Carbon check:12 kg fuel carbon partitions10 to CO2 oxidation,1 to CH4 carbon and1 retained;1 kgC of the10 is captured. Net fossil CO2=(10-1)×44/12=33 kg, CH4=1×16/12 kg. Applying complete oxidation to12 and adding CH4 would violate carbon conservation.

Duty-slot check: one promised slot is covered by vessel A on [0,7200) s and its accepted replacement B on [3600,10800) s. Its union is 10800 s, so Q=3 vessel-h, not4. B's overlapping spare coverage contributes no extra output, but its attributable burdens remain. An independently promised second slot covered by unencumbered vessel C on [3600,10800) s adds2 vessel-h, for total Q=5. Assigning A simultaneously to that incompatible second slot is invalid; unresolved allocation blocks the affected output rather than adding both promises.

Inherited-vector check, using one inventory coordinate only: target Q=5 vessel-h and an already-expanded unnormalized attributable H_total=30 kg CO2 give6 kg CO2/vessel-h. Alternatively a verified matching K_ref=6 kg CO2/vessel-h contributes6 unchanged, not6/5=1.2. A compatible supplier vector18 kg CO2 per3 vessel-h first converts to6 per1 vessel-h with original reference retained and any necessary disjoint target attribution completed; unknown functional/scope equivalence blocks this conversion. These are alternative representations of one burden, never contributions to be summed.

Refrigerant reconciliation uses three separate boundaries, with finite nonnegative measured native kg and paired event IDs. Unused stock: U_close=U_open+new_receipts+unused_transfer_in-unused_charge_issued-unused_returns-unused_transfer_out-unused_irreversible_loss. Installed equipment: E_close=E_open+unused_charge_issued+external_direct_charge+charged_equipment_in-recovered_from_equipment-charged_equipment_out-air_release_E-nonemitted_disposal_E. Recovered stock: G_close=G_open+recovered_from_equipment+recovered_transfer_in-reused_charge-recovered_dispatch-air_release_G-nonemitted_disposal_G. Reused charge is also installed-equipment input with the same paired event; add it to E_close once. Unused-stock air versus non-emitted loss is measured separately, never inferred from an unexplained residual. Equipment transfers carry the actual installed charge; distinguish it from unused cylinders. External direct charge and unposted irreversible unused losses post virgin supply once; prior-posted recovery/internal transfers are not virgin manufacture. Partial child lots retain their posted/unposted fractions on remaining stock. Destruction dispatch and actual destruction remain separate ledgers. These authored balances reconcile measurements; they do not turn every refrigerant stock loss into an emission.

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_scope | all strata | No unsupported proxy across passenger/freight, inland/marine/hovercraft or power configurations; retain technology evidence gaps | Original specification, contract, navigation/fitness and supplier scope |
| dq_identity | all inventory rows | Verify each selected flow and support chain before final dataset use; blank UUID is unresolved, not absent exchange | Direct official records and unit-conversion evidence |
| dq_coverage | all processes | Full component/stage/residue coverage, explicit absence and pending/scenario ledgers; no unexplained zero or universal life/mass factors | Coverage matrix, primary records, supplier inclusions/exclusions and uncertainty |

## 9. Validation Rules

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| validate_Q | reference output | Require finite positive Q, one linked rental_output and complete equivalent strata/qualifiers. Verify duty-slot IDs, substitute/spare linkage, per-slot union and exclusive physical assignments; count genuine simultaneous independent vessels, reject duplicate substitute output and incompatible double commitments. Reject unresolved fulfillment, engine-h or tkm substitution | un-cpc3-2025; ghg-product-2011 |
| validate_conservation | all inventory rows | Audit native B units, stage ownership, lot posting, phase and whole-history conservation, original R,V and exactly one Q division for unnormalized target totals. For each inherited vector verify original scope/reference, conversions and exclusive H_total/Q or already-normalized K_ref branch; forbid second division of K_ref and duplicate branches. Reconcile fuel-carbon, refrigerant and dispatch/treatment ledgers | ghg-product-2011 |
| validate_completeness | all processes | Report performed/skipped checks and unresolved identity/evidence; a finite measurement checker cannot certify these lifecycle equations. Missing actual operation, future obligations, pollutants or treatment residues makes full-lifecycle completeness inconclusive. Do not delete a difficult stratum to pass. | jrc-maritime-2022; ghg-product-2011 |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | secondary_dataset |
| downstream_use | Stratum-matched vessel availability or transparent provision/operation breakdown |
| allowed_use | Compatible Q and source-bound lifecycle mode with explicit actual/scenario coverage |
| excluded_use | Unqualified shipping tkm, comparison across incompatible strata, scientific approval or fully validated methodology claim |
| required_metadata | Qualifiers, Q/window, original asset phases, supplier references, inventory ownership, source versions and treatment route |
| required_quality_disclosure | Identity gaps, actual/prospective and pending treatment, uncovered strata/stages/pollutants, manual-review checks and uncertainty |
| update_trigger | Contract/fit configuration, fuel, route, supplier, capacity/life phase or actual maintenance/EOL evidence changes |

## 11. Data Sources

| Source id | Type | Reference | Used for |
| --- | --- | --- | --- |
| un-cpc3-2025 | official_guidance | UNSD, CPC Ver.3.0 Explanatory Notes,30 June2025, PDF397–398, parent7311/leaf73115. https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf | Classification inclusions/exclusions only; no inventory factors |
| jrc-maritime-2022 | official_guidance | Istrate et al., Quantifying Emissions in the European Maritime Sector, EUR31050EN,JRC128870,2022, DOI10.2760/496363; PDF33–38,76–78. https://publications.jrc.ec.europa.eu/repository/bitstream/JRC128870/JRC128870_01.pdf | Bounded maritime LCA review: distinct functional objects, whole-vessel versus power-system stages, fuel supply versus combustion and port omissions; not rental/inland/hovercraft defaults or current law |
| ghg-product-2011 | standard | GHG Protocol, Product Life Cycle Accounting and Reporting Standard,2011, chapters6,7,9; PDF29–32,34–40,67–69. https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf | Functional reference, attributable lifecycle and allocation principles for product GHG; not all-impact LCA proof or source-mandated rental equations. Equations here are authored accounting rules requiring foreground evidence. |
