---
pcr_id: pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.mail-order-or-internet-retail-trade-services-of-coffee-tea-and-spices
language: en-US
status: candidate
sync_with: pcr.zh-CN.md
---

# UK private express-door Internet retail of original English-Breakfast black-teabag cartons

## 1. Scope and Applicability

This candidate methodology covers new dry factory-sealed retail cartons of English-Breakfast-style unflavoured100% black tea in individual teabags, one-time private nonbusiness UK express residential-door Internet retail with merchandise included under the supported b_route and class_scope rules. Brand/retailer/SKU, actual tea species/cultivar/origin/blend and manufacturing/oxidation evidence, bagcount/netfill, teabag/filter/string/tag and carton/wrapper/BOM define g; no Twinings/EB0324-100/80bag/200g gate.100% blacktea is the class ingredient declaration, not measured mass, blend proportions or impact factor; own supplier source/recipe and actual measured quantities needed. One complete original carton is one reference, not bagcount; retain all successful and failed manufacture/originalpack W and actual all-mode I once inside tea_supplied under b_inclusive. Actual express parcel provider/contract/native stages/modes and nominated customer-door acceptance required, no advertised carrier or transit-day default. Exclude SafePlace/neighbour/pickup/international/subscription/mixedgift/loose tea and brewing; actual governing order/return terms prospectively captured. Brand/model/code/region and nominal dimensions, capacity, mass or pack size are actual traceability/configuration parameters unless the physical class expressly fixes a construction or reference grouping. Manufacturer cases are not exclusive eligibility. Retain existing process-specific collection, allocation, QA, return/loss, source-stage de-duplication and complete service-vs-goods responsibility rules. Scope remains a narrower classification subset; field/source and independent scientific completion are explicit.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.mail-order-or-internet-retail-trade-services-of-coffee-tea-and-spices |
| classification_refs | CPC 3.0 62327 — Mail order or Internet retail trade services, of coffee, tea and spices; broader than this product/channel subset. |
| covered_products | new dry factory-sealed retail cartons of English-Breakfast-style unflavoured100% black tea in individual teabags, one-time private nonbusiness UK express residential-door Internet retail with merchandise included; actual homogeneous g and private residential-door Internet/mail route, no literal brand/model gate |
| excluded_products | Other tea/ingredient/flavour/herbal/loose/cooked beverage/coffee/spice products; mixedgifts/subscribe/tradebusinesswholesale/resale/pickup/SafePlace/neighbour/international; consumer brewing/use/disposal per b_inclusive |
| representative_product | Twinings English Breakfast 80 Tea Bags, SKU EB0324-100, nominal net 200 g, 100% black tea; actual lot and seal required.; evidence example only, no universal product/quantity/LCI or actual site default |
| production_route | Website offer/confirmation/payment; original supplied carton; storage; additional shipping object; UK express parcel door acceptance; linked refusal/return/final fates. |
| market_state | New dry factory-sealed original retail carton; no in-scope brewing or tea opening/repacking. |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Door-delivered retail service for one sealed English-Breakfast black-teabag carton |
| How much | One final-valid carton-level retail service. |
| How well | Specified SKU/lot/seal, fully paid private order and actual recipient door acceptance, closed known rescission/fate cases under cp_events. |
| How long or cycle | One original order/item lifecycle through actual final disposition; unresolved/late events reopen the original history. No advertised delivery time is a compliance limit. |
| reference_flow_link | retail_service |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Door-delivered retail service for one sealed English-Breakfast black-teabag carton |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | Item(s) |
| Required qualifiers | SKU; lot; factory_seal; nominal_pack; actual_original_mass; private_purpose; website_channel; order_policy_version; policy_conflict_resolution; signed_door_acceptance; payment_state; source_owner; source_stage_version; fulfilment_period; return_fate_closure; Q |

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| m_reference | retail_service | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` | Item(s) | Reference quantity is one final-valid service, not 200 g or one gross order. cp_events establishes Q independently. |
| m_normalize | all inventory rows |  |  | Every row uses per reference flow; calc_normalize divides its actual owned numerator by Q once, preserving each numerator unit. Intermediate quantities are not fixed to final service 1. |
| m_mass | discarded_tea; shipping_residual; complete_treatment | Mass `93a60a56-a3c8-11da-a746-0800200b9a66` | kg | Independently weigh actual stated carrier or pre-treatment portion state with separate tare; never use nominal net tea fill, shipping tariff or D=R=U assumptions. |
| m_ac | local_ac | Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` | MJ | Point-of-use AC energy: 1 kWh=3.6 MJ, applied once after actual attribution; native provider-voltage/geography/mix remains unverified until collected. |
| m_native_web_compute | web_compute | Core duration | core*h | For web_compute only, Core duration is the physical core*h activity of its exact described configuration/state and linked protocol, not an official property binding. Collect independent native D/B/V in that same activity; derive time from exclusive synchronized start/end seconds divided by 3600, retain original all-beneficiary reservations and actual idle/failure/partial stages. Multiply each interval h by evidenced reserved physical core count once; virtual counts require physical mapping. Apply the existing row-specific source, driver and calculation rules; actual activity then divides by Q once. Preserve missing/zero-output positive resources as incomplete, never invent activity. Before binding, obtain official exact property/unit-group and flow evidence for this precise role and unit. |
| m_native_network_link | network_link | Duration | h | For network_link only, Duration is the physical h activity of its exact described configuration/state and linked protocol, not an official property binding. Collect independent native D/B/V in that same activity; derive time from exclusive synchronized start/end seconds divided by 3600, retain original all-beneficiary reservations and actual idle/failure/partial stages. One actual endpoint, crew, facility, device, dedicated line or conveyance clock as explicitly defined by this row is one h before its fixed owner share; no arbitrary conversion from completed Count, kg, distance or money. Apply the existing row-specific source, driver and calculation rules; actual activity then divides by Q once. Preserve missing/zero-output positive resources as incomplete, never invent activity. Before binding, obtain official exact property/unit-group and flow evidence for this precise role and unit. |
| m_native_payment_reserved | payment_reserved | Duration | h | For payment_reserved only, Duration is the physical h activity of its exact described configuration/state and linked protocol, not an official property binding. Collect independent native D/B/V in that same activity; derive time from exclusive synchronized start/end seconds divided by 3600, retain original all-beneficiary reservations and actual idle/failure/partial stages. One actual endpoint, crew, facility, device, dedicated line or conveyance clock as explicitly defined by this row is one h before its fixed owner share; no arbitrary conversion from completed Count, kg, distance or money. Apply the existing row-specific source, driver and calculation rules; actual activity then divides by Q once. Preserve missing/zero-output positive resources as incomplete, never invent activity. Before binding, obtain official exact property/unit-group and flow evidence for this precise role and unit. |
| m_native_supply_open | supply_open | Duration | h | For supply_open only, Duration is the physical h activity of its exact described configuration/state and linked protocol, not an official property binding. Collect independent native D/B/V in that same activity; derive time from exclusive synchronized start/end seconds divided by 3600, retain original all-beneficiary reservations and actual idle/failure/partial stages. One actual endpoint, crew, facility, device, dedicated line or conveyance clock as explicitly defined by this row is one h before its fixed owner share; no arbitrary conversion from completed Count, kg, distance or money. Apply the existing row-specific source, driver and calculation rules; actual activity then divides by Q once. Preserve missing/zero-output positive resources as incomplete, never invent activity. Before binding, obtain official exact property/unit-group and flow evidence for this precise role and unit. |
| m_native_climate_service | climate_service | Area duration | m2*h | For climate_service only, Area duration is the physical m2*h activity of its exact described configuration/state and linked protocol, not an official property binding. Collect independent native D/B/V in that same activity; derive time from exclusive synchronized start/end seconds divided by 3600, retain original all-beneficiary reservations and actual idle/failure/partial stages. Multiply each interval h by surveyed actual net served/reserved m2 once; record geometry and all-owner shares. Apply the existing row-specific source, driver and calculation rules; actual activity then divides by Q once. Preserve missing/zero-output positive resources as incomplete, never invent activity. Before binding, obtain official exact property/unit-group and flow evidence for this precise role and unit. |
| m_native_hygiene_service | hygiene_service | Crew duration | h | For hygiene_service only, Crew duration is the physical h activity of its exact described configuration/state and linked protocol, not an official property binding. Collect independent native D/B/V in that same activity; derive time from exclusive synchronized start/end seconds divided by 3600, retain original all-beneficiary reservations and actual idle/failure/partial stages. One actual endpoint, crew, facility, device, dedicated line or conveyance clock as explicitly defined by this row is one h before its fixed owner share; no arbitrary conversion from completed Count, kg, distance or money. Apply the existing row-specific source, driver and calculation rules; actual activity then divides by Q once. Preserve missing/zero-output positive resources as incomplete, never invent activity. Before binding, obtain official exact property/unit-group and flow evidence for this precise role and unit. |
| m_native_sanitary_service | sanitary_service | Duration | h | For sanitary_service only, Duration is the physical h activity of its exact described configuration/state and linked protocol, not an official property binding. Collect independent native D/B/V in that same activity; derive time from exclusive synchronized start/end seconds divided by 3600, retain original all-beneficiary reservations and actual idle/failure/partial stages. One actual endpoint, crew, facility, device, dedicated line or conveyance clock as explicitly defined by this row is one h before its fixed owner share; no arbitrary conversion from completed Count, kg, distance or money. Apply the existing row-specific source, driver and calculation rules; actual activity then divides by Q once. Preserve missing/zero-output positive resources as incomplete, never invent activity. Before binding, obtain official exact property/unit-group and flow evidence for this precise role and unit. |
| m_native_packing_open | packing_open | Duration | h | For packing_open only, Duration is the physical h activity of its exact described configuration/state and linked protocol, not an official property binding. Collect independent native D/B/V in that same activity; derive time from exclusive synchronized start/end seconds divided by 3600, retain original all-beneficiary reservations and actual idle/failure/partial stages. One actual endpoint, crew, facility, device, dedicated line or conveyance clock as explicitly defined by this row is one h before its fixed owner share; no arbitrary conversion from completed Count, kg, distance or money. Apply the existing row-specific source, driver and calculation rules; actual activity then divides by Q once. Preserve missing/zero-output positive resources as incomplete, never invent activity. Before binding, obtain official exact property/unit-group and flow evidence for this precise role and unit. |
| m_native_parcel_conveyance | parcel_conveyance | Duration | h | For parcel_conveyance only, Duration is the physical h activity of its exact described configuration/state and linked protocol, not an official property binding. Collect independent native D/B/V in that same activity; derive time from exclusive synchronized start/end seconds divided by 3600, retain original all-beneficiary reservations and actual idle/failure/partial stages. One actual endpoint, crew, facility, device, dedicated line or conveyance clock as explicitly defined by this row is one h before its fixed owner share; no arbitrary conversion from completed Count, kg, distance or money. Apply the existing row-specific source, driver and calculation rules; actual activity then divides by Q once. Preserve missing/zero-output positive resources as incomplete, never invent activity. Before binding, obtain official exact property/unit-group and flow evidence for this precise role and unit. |
| m_native_waste_conveyance | waste_conveyance | Duration | h | For waste_conveyance only, Duration is the physical h activity of its exact described configuration/state and linked protocol, not an official property binding. Collect independent native D/B/V in that same activity; derive time from exclusive synchronized start/end seconds divided by 3600, retain original all-beneficiary reservations and actual idle/failure/partial stages. One actual endpoint, crew, facility, device, dedicated line or conveyance clock as explicitly defined by this row is one h before its fixed owner share; no arbitrary conversion from completed Count, kg, distance or money. Apply the existing row-specific source, driver and calculation rules; actual activity then divides by Q once. Preserve missing/zero-output positive resources as incomplete, never invent activity. Before binding, obtain official exact property/unit-group and flow evidence for this precise role and unit. |
| m_native_partial_treatment | partial_treatment | Duration | h | For partial_treatment only, Duration is the physical h activity of its exact described configuration/state and linked protocol, not an official property binding. Collect independent native D/B/V in that same activity; derive time from exclusive synchronized start/end seconds divided by 3600, retain original all-beneficiary reservations and actual idle/failure/partial stages. One actual endpoint, crew, facility, device, dedicated line or conveyance clock as explicitly defined by this row is one h before its fixed owner share; no arbitrary conversion from completed Count, kg, distance or money. Apply the existing row-specific source, driver and calculation rules; actual activity then divides by Q once. Preserve missing/zero-output positive resources as incomplete, never invent activity. Before binding, obtain official exact property/unit-group and flow evidence for this precise role and unit. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Consumed website/request and original merchandise-sourcing authorization; new complete sealed carton W/I through retail receiving is included. |
| starting_condition_role | Merchandise-inclusive Internet retail service, with independent original source and physical custody ledgers. |
| product_classification_scope | Strict tea-only narrower subset of CPC 3.0 62327 under group 623 new-goods customer-door route. |
| recursive_input_rule | Trace same-category bought retail services to an actual disjoint upstream source or disclose unresolved recursion; do not recursively duplicate the same original W/I or stage. |
| upstream_dataset_requirement | Actual native source denominators, environmental vectors, resource/component identities and explicit complete-stage ownership under b_native and calc_native. |
| disclosure | Declare included successful and failed merchandise, excluded consumer use/disposal, actual providers/site/channel, all unbound identities/open resources and policy conflict. |

| rule_id | Rule | source_ids |
| --- | --- | --- |
| b_route | Apply new original dry factory-sealed cartons of English-Breakfast-style unflavoured100% black tea in individual teabags, any evidenced manufacturer/retailer/bagcount/fill g, one-time private nonbusiness Internet orders via actual UK express parcel delivery to nominated private customer doors. No Twinings/EB0324-100/80bags/200g/brandwebsite requirement. Verify actual supplier tea identity/origins/blend/processing release, current lot/seal/label and full bag/filter/string/tag/carton/film/ink/adhesive/packing BOM plus own native sources and original quantities. Nominal count/fill/marketing never measured mass or environmental factor. Explicit merchandise-inclusive b_inclusive W/I and all real storage/digital/payment/packing/freight/reverse/fates preserved, no incremental-success-W exclusion. Actual carrier full bounded express service/native unit/stages/modes/attempts and legal acceptance/return terms/version/origin/deadline prospectively fixed; prices/advertised carriers or days prove no activity or limits. Exclude trade/businesswholesale even ownuse/resaleacquisition/subscription/mixedgift/loose/flavoured/herbal/prepared drinks/coffee/spice/pickup/SafePlace/neighbour/international. Failed alternatives retain resources, never qualify nominated-door Q or become zero. Brand/model/code/region and nominal dimensions, capacity, mass or pack size are actual traceability/configuration parameters unless the physical class expressly fixes a construction or reference grouping. Manufacturer cases are not exclusive eligibility. Retain existing process-specific collection, allocation, QA, return/loss, source-stage de-duplication and complete service-vs-goods responsibility rules. | twinings-product; twinings-shipping; un-623; un-62327 |
| class_scope | This class gate applies to all inventory rows: Reusable class: new dry factory-sealed retail cartons of English-Breakfast-style unflavoured100% black tea in individual teabags, one-time private nonbusiness UK express residential-door Internet retail with merchandise included. Brand/retailer/SKU, actual tea species/cultivar/origin/blend and manufacturing/oxidation evidence, bagcount/netfill, teabag/filter/string/tag and carton/wrapper/BOM define g; no Twinings/EB0324-100/80bag/200g gate.100% blacktea is the class ingredient declaration, not measured mass, blend proportions or impact factor; own supplier source/recipe and actual measured quantities needed. One complete original carton is one reference, not bagcount; retain all successful and failed manufacture/originalpack W and actual all-mode I once inside tea_supplied under b_inclusive. Actual express parcel provider/contract/native stages/modes and nominated customer-door acceptance required, no advertised carrier or transit-day default. Exclude SafePlace/neighbour/pickup/international/subscription/mixedgift/loose tea and brewing; actual governing order/return terms prospectively captured. Define homogeneous configuration g before collection by manufacturer/site/region, actual recipe and species/material identity, manufacturing/preservation route, lot, original container/BOM/closure, nominal and measured net/gross fill, released storage/life and acceptance specification. Each admitted manufacturer, model or size supplies its own actual labels/release, BOM, measured quantities and original source/provider/stage version; case dimensions, masses, composition, density and upstream vectors are never defaults. Keep g and source versions separate with their own goods/background W/I, stock and S/F/T/O histories, waste state, freight and shared-support drivers; apply the existing fixed collection, allocation and calculation methods within each stratum. Aggregate only actual attributed totals divided by the matching final-valid service Q once, disclosing the mix; no mean specimen or repeated normalization. Unknown class evidence blocks applicability and missing quantity/identity remains explicitly incomplete, never zero. The commercial examples do not establish actual local lots, entire-leaf coverage or compliance limits. | un-623; un-62327; twinings-product; twinings-terms; twinings-shipping; twinings-refund; twinings-faq |
| b_gates | The service begins with consumed retailer website/request resources and original product sourcing authorization, not merely order acceptance. Preserve offer, provider order-confirmation/confirmed-dispatch, payment authorization/capture, goods receipt, allocation, packing, each dispatch/attempt, actual door acceptance/refusal, return dispatch/receipt, refund and final disposition gates separately. Formal terms form a contract on Order Confirmation and cover only confirmed-dispatch products; order acknowledgement is not automatically that evidence. End after final-valid acceptance and all linked return, failed-goods, packaging and contracted resource dispositions have traceable ownership. Pending fates retain an open pool. | twinings-terms |
| b_inclusive | This is an expressly merchandise-inclusive retail system. For every original carton currently source-owned by the target pool include manufacture/original primary packing W and actual original all-mode inbound I through first retail receiving exactly once, as separate stage components inside tea_supplied. Successful merchandise is not excluded. Extra retailer shipping-object sourcing/preparation, storage, digital/payment, local premises, delivery/return and residual treatment are additional disjoint stages. Exclude consumer brewing/use and ordinary consumer disposal of retained successful goods and shipping packaging after the accepted handover; any retailer-controlled takeback is included. Do not compare directly with an incremental service that excludes successful W/I. |  |
| b_native | Each complete object/service is eligible only after an actual bounded native source is documented: source_ID/version, real provider/configuration/state/period, independent native denominator D_native and environmental numerator V_native, adopted extent B_native BEFORE target ownership, except an explicitly proved already-owned direct extent under a_source, resource/stage membership and exclusions, utilities/assets/repair/transport/fates and metrology. Restore V_full=V_native*B_native/D_native once. List each actual lower resource, its identity/unit/raw quantity/native source, owner layer and receiving medium for true releases. A fee, broad supplier assertion or list of possible resources is insufficient. No provider, contract or complete source is claimed acquired by this PCR; missing source closure makes the dataset incomplete, never zero. |  |
| b_assets | Include all actual required building, racks, benches, handling, retailer workstation, weighing/calibration/timekeeping and collection-vessel instances. Sale stock cannot silently become an operational asset: this subset requires independently sourced operational assets; otherwise retain a separately reviewed original-stock lineage before applicability. Partition building shell/fixed fitout, HVAC plant, sanitary components, separately listed devices and provider-contained assets by exact component/stage IDs. Calibration standards/instruments, staff, energy, transport and specimen fates are contained in a proved named native parent stage or explicitly constructed within its source; certificates/clocks are not free. |  |
| b_conditions | Inventory actual website/software/email, payment, network, warehousing, electricity, HVAC/combustion/refrigerants, hygiene, sanitation, maintenance, packaging, weighing, transport and residual stages. A conditional row is absent only with signed full-period/site/landlord/shared/temporary/standby and closed-hours evidence covering its physical scope. Unknown identity, provider, quantity or fate is incomplete. Any wet opening/processing or uncontained release outside the defined dry sealed-goods route requires a revised explicit species/medium/metrology card, not a generic zero emission. Do not invent a compliance threshold or assume nominal weight is measured mass. |  |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| order | Website, communications and payment | required | Actual resource and source-stage closure; conditional absence requires b_conditions evidence. | foreground | per reference flow |
| supply | Original merchandise supply | required | Actual resource and source-stage closure; conditional absence requires b_conditions evidence. | foreground | per reference flow |
| site | Storage, fulfilment premises and equipment | required | Actual resource and source-stage closure; conditional absence requires b_conditions evidence. | foreground | per reference flow |
| packing | Additional shipping-carton preparation | required | Actual resource and source-stage closure; conditional absence requires b_conditions evidence. | foreground | per reference flow |
| delivery | Door delivery, refusal and physical return | required | Actual resource and source-stage closure; conditional absence requires b_conditions evidence. | foreground | per reference flow |
| recovery | Physical residual custody and treatment | required | Actual resource and source-stage closure; conditional absence requires b_conditions evidence. | foreground | per reference flow |

### Process: Website, communications and payment (`order`)

#### Inputs

##### Product flows

###### Reserved physical-core-hour website hosting service (`web_compute`)

One actual hosting configuration, including storefront, order database and retailer email application execution plus reserved idle capacity. The native source covers its own data-centre assets, utilities, maintenance and fates; it excludes separately declared external access links and local retailer devices.

- Selected flow: Reserved physical-core-hour website hosting service
- Flow property / unit: Core duration / core*h
- Amount rule: H_compute / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: calculated_from_collection
- Collection protocol: `cp_order`
- Sources:

###### Reserved Internet access-port-hour service (`network_link`)

One actual contracted access endpoint configuration, with fixed measured provisioned bandwidth shares; covers retailer/provider communications and actual upstream network stages in the native source. Includes real reserved no-traffic time; bytes alone cannot erase standby. Customer-owned terminals and customer Internet use are outside this retailer service.

- Selected flow: Reserved Internet access-port-hour service
- Flow property / unit: Duration / h
- Amount rule: H_link / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: calculated_from_collection
- Collection protocol: `cp_order`
- Sources:

###### Executed electronic payment-instruction service (`payment_attempt`)

One original payment instruction reaching provider execution, including actual rejected, reversed and refunded attempts as distinct executed instructions. This Count is an event activity; its vector is constructed from actual resource stages, not inferred from money or multiplied by an event-count ratio again.

- Selected flow: Executed electronic payment-instruction service
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345`; Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: N_attempt / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: calculated_from_collection
- Collection protocol: `cp_order`
- Sources:

###### Consumed pre-execution payment-reservation-hour service (`payment_reserved`)

Actual provider capacity already consumed under an original request before execution, including cancelled requests with no attempt. Merely future unconsumed reservations are excluded. Completed-source migration is stage-specific and withdraws the former active open contribution.

- Selected flow: Consumed pre-execution payment-reservation-hour service
- Flow property / unit: Duration / h
- Amount rule: H_payment_open / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: calculated_from_collection
- Collection protocol: `cp_order`
- Sources:

### Process: Original merchandise supply (`supply`)

#### Inputs

##### Product flows

###### Factory-sealed English-Breakfast black-teabag carton supplied to retail receiving (`tea_supplied`)

One complete original carton of the admitted configuration g, with its own actual manufacturer/SKU/lot, tea declaration, bag count, measured net/gross quantities and complete original teabag/filter/string/tag/carton/wrapper BOM. The Twinings EB0324-100 nominal 200 g/80-bag carton and foil wrap are evidence examples, never required configurations or measured defaults. Its separately constructed W and I stages cover manufacture and actual original inbound to retail receiving once. Both successfully retained and failed originals owned by this pool are included; no later copy of merchandise production is added.

- Selected flow: Factory-sealed English-Breakfast black-teabag carton supplied to retail receiving
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345`; Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: C_owned / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: calculated_from_collection
- Collection protocol: `cp_supply`
- Sources: `twinings-product`

###### Consumed unfinished original-supply reservation-hour service (`supply_open`)

Actual dedicated source resources consumed before a complete original carton reaches receiving, including interrupted preparation, pre-execution handling and transport. Record native stage quantities and physical clock independently of received-carton Count. Never apply zero completed-carton denominators.

- Selected flow: Consumed unfinished original-supply reservation-hour service
- Flow property / unit: Duration / h
- Amount rule: H_supply_open / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: calculated_from_collection
- Collection protocol: `cp_supply`
- Sources:

###### Activated pre-execution procurement-instruction service for one original sealed black-teabag carton (`supply_early`)

A real provider-agreed original procurement instruction for exactly one specified original carton; the bounded pre-execution phase contains only actual source materials/packing/inbound reservations consumed before the independently observed preparation/conveyance clocks. The service Count must be an independently verifiable native contract unit, not a number invented to carry a vector; actual quantities and lower-resource identities remain mandatory. No actual contract is claimed acquired.

- Selected flow: Activated pre-execution procurement-instruction service for one original sealed black-teabag carton
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345`; Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: N_early / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: calculated_from_collection
- Collection protocol: `cp_early_supply`
- Sources:

### Process: Storage, fulfilment premises and equipment (`site`)

#### Inputs

##### Product flows

###### Complete fulfilment building shell and fixed fitout (`building_shell`)

Surveyed net reserved floor area multiplied by actual interval hours; exclude separately listed rack/bench/device/HVAC/sanitary components from its BOM. Each actual instance retains its own complete lifecycle source and history; this is a fractional complete object, not its principal material.

- Selected flow: Complete fulfilment building shell and fixed fitout
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345`; Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: sum_a(f_a) / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: calculated_from_collection
- Collection protocol: `cp_assets`
- Sources:

###### Complete storage-rack assembly (`storage_rack`)

Net reserved shelf support area multiplied by actual interval hours; union polygons and subtract holes within each shelf_level_ID, then sum distinct levels even where XY overlaps. Each actual instance retains its own complete lifecycle source and history; this is a fractional complete object, not its principal material.

- Selected flow: Complete storage-rack assembly
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345`; Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: sum_a(f_a) / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: calculated_from_collection
- Collection protocol: `cp_assets`
- Sources:

###### Complete packing-workbench assembly (`packing_bench`)

Surveyed net reserved work surface area multiplied by actual interval hours, using the same actual surface set for exposure and lifetime. Each actual instance retains its own complete lifecycle source and history; this is a fractional complete object, not its principal material.

- Selected flow: Complete packing-workbench assembly
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345`; Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: sum_a(f_a) / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: calculated_from_collection
- Collection protocol: `cp_assets`
- Sources:

###### Complete tea-carton handling trolley (`handling_device`)

One physical trolley clock in device*h; fixed original reservation share, including idle and failed handling. Each actual instance retains its own complete lifecycle source and history; this is a fractional complete object, not its principal material.

- Selected flow: Complete tea-carton handling trolley
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345`; Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: sum_a(f_a) / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: calculated_from_collection
- Collection protocol: `cp_assets`
- Sources:

###### Complete retailer order-processing workstation (`workstation`)

One physical workstation clock in device*h; actual original desk/device reservation shares, including standby, administration and cancelled orders. Each actual instance retains its own complete lifecycle source and history; this is a fractional complete object, not its principal material.

- Selected flow: Complete retailer order-processing workstation
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345`; Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: sum_a(f_a) / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: calculated_from_collection
- Collection protocol: `cp_assets`
- Sources:

###### Complete calibrated fulfilment weighing device (`weighing_device`)

One physical weighing-device clock in device*h; actual original measurement-reservation shares including calibration and standby; never invent device mass. Each actual instance retains its own complete lifecycle source and history; this is a fractional complete object, not its principal material.

- Selected flow: Complete calibrated fulfilment weighing device
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345`; Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: sum_a(f_a) / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: calculated_from_collection
- Collection protocol: `cp_assets`
- Sources:

###### Complete hand-operated packaging cutter (`packing_cutter`)

One physical cutter clock in device*h, including original receiving-piece preparation, carton opening and actual maintenance; source each real instance separately. Each actual instance retains its own complete lifecycle source and history; this is a fractional complete object, not its principal material.

- Selected flow: Complete hand-operated packaging cutter
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345`; Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: sum_a(f_a) / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: calculated_from_collection
- Collection protocol: `cp_assets`
- Sources:

###### Electricity, alternating current (`local_ac`)

Actual point-of-use AC for local office, storage, packing, devices and all open/closed/standby hours outside proved provider-contained stages. Provider, voltage and mix remain required foreground descriptors. 3.6 converts kWh to MJ once.

- Selected flow: Electricity, alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66`; Units of energy `93a60a57-a3c8-11da-a746-0800200c9a66` / MJ
- Amount rule: 3.6 * E_site_kWh / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: calculated_from_collection
- Collection protocol: `cp_site`
- Sources:

###### Managed storage-and-packing-zone environmental-control service (`climate_service`)

One actual surveyed zone and environmental-control configuration. Its complete native service covers plant capital, heating/cooling/ventilation, their fuel/electricity/water, actual refrigerant identity/leaks, filters, maintenance and terminal stages. Building shell, non-HVAC retailer devices and separate hygiene/sanitary services are excluded from this source. Absence or unknown HVAC is never assumed.

- Selected flow: Managed storage-and-packing-zone environmental-control service
- Flow property / unit: Area duration / m2*h
- Amount rule: E_zone / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: calculated_from_collection
- Collection protocol: `cp_site`
- Sources:

###### Dedicated premises-hygiene crew-hour service (`hygiene_service`)

One actually defined crew configuration, from consumed mobilization through preparation, cleaning, interruption and demobilization. Full native source includes actual crew travel, agents, water, equipment, calibration and resulting effluent/residue transfer/treatment; these contained stages are not added to retailer waste or delivery again. Completed clean area is QA, not the denominator for consumed partial work.

- Selected flow: Dedicated premises-hygiene crew-hour service
- Flow property / unit: Crew duration / h
- Amount rule: H_hygiene / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: calculated_from_collection
- Collection protocol: `cp_site`
- Sources:

###### Reserved sanitary-facility-hour service (`sanitary_service`)

One actual sanitary facility configuration, including its facility components, cleaning, supplies, utilities and wastewater treatment. Actual accessor persons and their reservation/shift histories determine ownership; no customer or visitor borrows an employee shift. Reserved empty periods retain their original named beneficiary.

- Selected flow: Reserved sanitary-facility-hour service
- Flow property / unit: Duration / h
- Amount rule: H_sanitary / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: calculated_from_collection
- Collection protocol: `cp_site`
- Sources:

### Process: Additional shipping-carton preparation (`packing`)

#### Inputs

##### Product flows

###### Complete prepared shipping carton for one sealed black-teabag carton (`shipping_carton`)

A genuinely completed physical shipping object with one measured BOM/configuration, including its actual board, attached label, closure and any actual protective fill. This is a complete-object source, not a material menu. Native component origins, supplier wrappers/cores and their fates remain mandatory; no assumed polymer or default geometry.

- Selected flow: Complete prepared shipping carton for one sealed black-teabag carton
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345`; Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: N_pack / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: calculated_from_collection
- Collection protocol: `cp_pack`
- Sources:

###### Consumed unfinished shipping-carton preparation-hour service (`packing_open`)

Original packing authorization resources consumed before a complete prepared carton exists, including detached failed labels, blank damage and setup. Each early component/stage has its own native quantity and V/B/D; it never inherits completed-carton Count.

- Selected flow: Consumed unfinished shipping-carton preparation-hour service
- Flow property / unit: Duration / h
- Amount rule: H_pack_open / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: calculated_from_collection
- Collection protocol: `cp_pack`
- Sources:

###### Activated pre-execution shipping-carton-material instruction service (`packing_early`)

A real provider-agreed original material-preparation instruction for one named shipping-object configuration; the bounded pre-execution phase contains actual component originals, detached failed labels, supplier wrappers/cores and related actually consumed source stages before an observed preparation-workstation clock. The service Count must be an independently verifiable native contract unit, not a number invented to carry a vector; actual quantities and lower-resource identities remain mandatory. No actual contract is claimed acquired.

- Selected flow: Activated pre-execution shipping-carton-material instruction service
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345`; Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: N_early / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: calculated_from_collection
- Collection protocol: `cp_early_pack`
- Sources:

### Process: Door delivery, refusal and physical return (`delivery`)

#### Inputs

##### Product flows

###### Reserved parcel-conveyance-hour service for door delivery and return (`parcel_conveyance`)

One actual native conveyance/configuration/state-hour service, including retailer-controlled outward, failed, redelivery, refusal and physical-return legs and actual consumed waiting/repositioning. It is measured as complete native conveyance time, not a fabricated conversion of tonne-km to hours. Loaded tonne-km, empty km and idle h remain distinct source-construction records.

- Selected flow: Reserved parcel-conveyance-hour service for door delivery and return
- Flow property / unit: Duration / h
- Amount rule: H_parcel / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: calculated_from_collection
- Collection protocol: `cp_delivery`
- Sources: `twinings-shipping`; `twinings-terms`

#### Outputs

##### Product flows

###### Door-delivered retail service for one sealed English-Breakfast black-teabag carton (`retail_service`)

One final-valid, fully paid, factory-sealed specified carton delivered to the nominated private customer door with actual recipient acceptance, no unresolved rescission and complete fate/source history. A multi-carton order contributes its individually identified final-valid cartons, not one order Count.

- Selected flow: Door-delivered retail service for one sealed English-Breakfast black-teabag carton
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345`; Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: 1 Item(s)
- Value mode: Fixed value (`fixed_value`)
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: method_formula
- Collection protocol: `cp_events`
- Sources: `twinings-product`; `un-623`; `un-62327`

### Process: Physical residual custody and treatment (`recovery`)

#### Inputs

##### Product flows

###### Reserved residual-carrier conveyance-hour service (`waste_conveyance`)

One actual native conveyance state-hour for physical carrier dispatch, receiver-return and re-dispatch, with independent gross movement records and the same fixed original-reservation space driver as parcel carriage. Waste mass movement and transport service are different exchanges.

- Selected flow: Reserved residual-carrier conveyance-hour service
- Flow property / unit: Duration / h
- Amount rule: H_waste_move / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: calculated_from_collection
- Collection protocol: `cp_recovery`
- Sources:

###### Completely executed residual-treatment service at matched pre-treatment mass (`complete_treatment`)

Actual unique original portions whose terminal treatment is demonstrably complete, measured at their own pre-treatment state. Receiver receipt alone is insufficient. Completed treatment of historical stock remains included when current D is zero.

- Selected flow: Completely executed residual-treatment service at matched pre-treatment mass
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66`; Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` / kg
- Amount rule: U_owned / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: calculated_from_collection
- Collection protocol: `cp_recovery`
- Sources:

###### Consumed dedicated residual-treatment-line-hour service (`partial_treatment`)

Actual original-owner dedicated treatment-line reservations covering pre-intake preparation, interruption, waiting and incomplete execution; every contained resource is directly metered or source-clock assigned, even if U is zero. Completed migration adopts the same old stages exactly once.

- Selected flow: Consumed dedicated residual-treatment-line-hour service
- Flow property / unit: Duration / h
- Amount rule: H_treat_open / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: calculated_from_collection
- Collection protocol: `cp_recovery`
- Sources:

###### Complete reusable residual-collection vessel (`collection_vessel`)

Each actual reusable vessel has separate tare, physical device-hour history, manufacture/repair/return/terminal responsibility and native source. Its tare is excluded from residual kg; its lifecycle is never environmentally free.

- Selected flow: Complete reusable residual-collection vessel
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345`; Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: sum_a(f_a) / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: calculated_from_collection
- Collection protocol: `cp_vessels`
- Sources:

###### Activated pre-intake dry-residual collection-and-treatment instruction service (`treatment_early`)

A real provider-agreed original collection/treatment instruction for one named closed dry carrier lot; the bounded pre-line phase contains actual collection-sack/source-component manufacture/inbound and consumed pre-intake reservations before any observed dedicated processing-line hours or completed U. Reusable vessel capital remains separate. The service Count must be an independently verifiable native contract unit, not a number invented to carry a vector; actual quantities and lower-resource identities remain mandatory. No actual contract is claimed acquired. For collection sacks this route admits only actual uncoated kraft paper with verified supplier composition; no actual sack is asserted acquired. The early source contains sack manufacture/inbound through its actual receipt/first-use/pre-use-loss gate ONLY. Subsequent physical sack custody/movement/terminal stages are excluded from this source and recorded with its genuine closed discarded_tea or shipping_residual carrier and separate local transport/treatment services.

- Selected flow: Activated pre-intake dry-residual collection-and-treatment instruction service
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345`; Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: N_early / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: calculated_from_collection
- Collection protocol: `cp_early_treat`
- Sources:

#### Outputs

##### Waste flows

###### Discarded original tea-carton residual batch (`discarded_tea`)

One physically co-collected, independently weighed residual batch of original tea and its actual original primary packing, with closed unique portion membership. Retained liquid or contamination belongs only in this actual carrier if measured; uncontained free liquid cannot be silently included. No separate duplicate contained-tea exchange. An actual uncoated kraft-paper collection sack holding THIS closed batch is included in this whole physical carrier, identified by sack_ID and independently measured actual bag kg/composition; no plastic coating, laminate or separate liner is admitted in this defined route. The sack cannot belong to both carrier classes. Its manufacture/inbound is owned once by treatment_early until exact-stage migration; its post-use movement and terminal treatment belong only to waste_conveyance and complete_treatment/partial_treatment, not to the early service source.

- Selected flow: Discarded original tea-carton residual batch
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66`; Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` / kg
- Amount rule: D_tea / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: calculated_from_collection
- Collection protocol: `cp_recovery`
- Sources:

###### Co-collected secondary shipping-packaging residual batch (`shipping_residual`)

One real closed collection batch of actual shipping-box/label/closure/fill and actual detached preparation scrap, identified by individual original portions and composition, weighed net of the separately owned reusable vessel. A supplier wrapper/core is a member only if actually co-collected; never describe all fragments as attached to one carton. An actual uncoated kraft-paper collection sack holding THIS closed batch is included in this whole physical carrier, identified by sack_ID and independently measured actual bag kg/composition; no plastic coating, laminate or separate liner is admitted in this defined route. The sack cannot belong to both carrier classes. Its manufacture/inbound is owned once by treatment_early until exact-stage migration; its post-use movement and terminal treatment belong only to waste_conveyance and complete_treatment/partial_treatment, not to the early service source.

- Selected flow: Co-collected secondary shipping-packaging residual batch
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66`; Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` / kg
- Amount rule: D_pack / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: calculated_from_collection
- Collection protocol: `cp_recovery`
- Sources:

## 7. Allocation and Co-product Handling

| rule_id | Rule | source_ids |
| --- | --- | --- |
| a_source | Direct physical subdivision has priority. At each actual resource-stage, independently record V_direct_all and V_common, prove V_direct_all+V_common=V_full, then use V_target=V_direct_target+V_common*d_target/d_all. Apply the fixed causal driver only to remaining common stages. d_all covers all owners including failure, idle, empty, reserved and named residual owners in the same unit/state/period. Positive common resources with absent/nonpositive d_all remain incomplete. Already target-owned vectors enter direct and do not receive the same fraction again. Do not infer missing physical resources from vector subtraction or renormalize unknown beneficiaries. |  |
| a_goods | Use exclusive original-carton source states S=final retained success, F=final failed/discarded, T=source responsibility transferred to an identified successor pool, O=unresolved original responsibility. C_owned=count unique S+F originals; exclude current T/O from this closed owner numerator while retaining their full source/resources in named transfer/suspense pools. Q counts only final-valid successful carton acceptances. Physical custody is separate. A sealed return later qualifying as new retail keeps the original W/I; transfer source-owned Count and W/I together, never manufacture again. A financial-only partial price adjustment preserves valid Q; full rescission without movement removes Q but retains original custody/source in F/T/O as actually resolved. Physical refusal/return removes that prior acceptance; later qualifying same-original acceptance replaces its owner/history. No discarded cohort or automatic avoided-production credit. |  |
| a_clocks | Freeze original authorization/reservation IDs and beneficiary maps before resource consumption. Partition each actual outer object clock into exclusive measured intervals; duration_i=(end_i-start_i)/3600 and exposure_i=duration_i*same_i_capacity*same_i_owner_share. Sum these intervals once, never repeat the outer duration inside the sum. Include failed, cancelled, standby, closed-hours and reserved-empty resources. Staff person-time partitions actual individual timelines and determines support ownership only; wages are not an LCI factor, and commuting/food is excluded unless explicitly contained in a complete provider source. No retrospective owner inference from later successful loading. |  |
| a_assets | For each instance a, restore its own V_a=V_native_a*B_native_a/D_native_a, including disjoint manufacture/installation, actually adopted repair/part/transport and terminal stages, excluding operation accounted elsewhere. Use its class-specific exposure e_a and independently evidenced total expected life L_a in the SAME dimension, f_a=e_a/L_a. A_row=sum_a f_a; V_row=sum_a(V_a_direct_target+f_a*V_a_common_full); no representative V for multiple instances. Building/rack/bench use the surveyed corresponding net m2*h; trolley/workstation/scale/vessel use one actual device*h. All-owner cumulative exposure must not exceed L_a and cumulative fractions must not exceed 1. Expected L_a is at least actual elapsed total; retirement replaces L_a with final actual E_a and recomputes all old owners/periods/Q. Repair and terminal changes replace the original lifecycle numerator and redistribute by this same complete lifetime history, never only the last beneficiary. |  |
| a_transport | The retained post-receipt parcel route uses fixed volume/space reservation, not billing DIM or an optional mass/volume choice. At each original authorization measure exclusive reserved internal-load-space m3 by actual package/slot polygons or cuboids, subtract overlaps/holes, and include occupied and unused reserved members exactly once. For loaded stages use contemporaneous measured reservations of all beneficiaries; for empty repositioning, waiting and pre-execution use the ORIGINAL reservation map and same-state same-clock m3*h shares, not later load geometry. Repack/rebooking creates measured new intervals with signed old history replacement. Independently construct each full native state-hour source from actual loaded t*km, empty km, idle h, fuels/energy, conveyance capital/maintenance and other real stages; V_target=V_direct_target+V_common*space_time_target/space_time_all. H_target uses the same state/period native clock denominator D_h; do not multiply H_target by a second owner ratio. Original pre-receipt I may use all actual modes; construct its unique root/leg stages with the same measured space driver, without applying the UK customer-route restriction. |  |
| a_fates | Keep original source ownership, request ownership and physical carrier ownership separately linked by unique portion IDs. No co-product or automatic recycling/substitution credit is assumed. The same material portion cannot remain in merchandise, detached packaging scrap and a residual carrier simultaneously. Whole measured carriers retain their actual contained material once; reusable vessel tare/lifecycle is separate. Contracted cleaning/sanitary/HVAC/provider waste and transport remain in their proved parent stage, not duplicated in local residual rows. Pending unassigned owners or unknown fates remain incomplete. |  |
| a_exchange_vector | The card activity A_owned and the constructed owned environmental vector V_owned are two representations of the SAME source responsibility, not two additive inventories. For Product inputs use an upstream dataset constructed for the exact card/source/state with factor V_owned/A_owned, then multiply by A_owned/Q once; do not separately add V_owned again or apply a second native/source/owner ratio. Positive V_owned with zero/unknown A_owned is an unresolved source or belongs to its actual open-resource card, never a zero factor. Physical Waste outputs D/Q carry custody only; treatment/transport is represented by the separate explicit Product service inputs and must not be attached a second time through an automatic waste-treatment default. |  |
| a_component_origins | For the shipping-object BOM, freeze each original consumable supply object at retail receiving with its independent full manufacture/packing/inbound source, actual complete usable pieces and individually measured original-state piece kg g0. Sum usable-piece g0 to m0; retain core/wrapper manufacture/inbound inside that original full source. This route uses complete identified pieces at whole-piece first use or pre-use loss: G=sum frozen g0 of those unique pieces; current/wet withdrawal mass is QA only. If continuous stock is used, physically define and measure its pieces at this original gate with actual cutter/energy/scrap records before later use; do not substitute a later mass or invented conversion. Source share=G/m0 in identical original-state kg; keep unconsumed original pieces and unopened losses in named original-owner stock/suspense and conserve all pieces across owners/versions. Each original core/wrapper physical fate is separately observed and allocated once by that original object's cumulative G/m0 owner history; it is not omitted or charged only to the last user. Reclassifications replace all affected original-piece histories and Q. |  |
| a_stage_exclusions | The shipping_carton source includes its actual component origins and physical preparation materials; separately inventoried retailer building/device capital, local electricity, IT/payment, climate, hygiene/sanitary, outward/return freight and residual treatment are excluded by exact stage IDs from that complete-object source. Its remaining common material/source stages use original packing-device reservation hours only after direct component-original subdivision; local device capital/energy themselves are not re-added there. Source-provider assets inside genuinely complete hosting/network/payment/climate/hygiene/sanitary/transport/treatment sources follow the same a_assets per-instance class dimensions and complete lifetime history, using provider surveyed m2*h for premises/surfaces and actual device*h or physical core*h for device/core classes. Their source-provider assignment layer and target service-owner layer remain distinct; already target-owned stages enter direct. |  |
| a_device_capacity | For handling_device use each trolley's surveyed net usable loading-space m3; for collection_vessel use each vessel's measured net usable internal m3, separately from tare. At original reservation and every interval change record exclusive actual 3D reserved volumes for all owners, occupied AND unused; assign the remainder of the same measured physical capacity to its named idle/residual owner. owner_share_i=reserved_m3_target_i/all_reserved_m3_i, with all_reserved_m3_i equal to that instance's measured usable capacity, never later loaded mass/geometry. For workstation, weighing_device and packing_cutter, each real device has exactly one exclusive physical reservation slot per interval. Record that slot's actual original task_ID, including setup/calibration/failed/idle/residual tasks. Within a genuinely shared original batch task, freeze each owner's actual planned device-reservation seconds before consumption; slot_share_owner=original_reserved_seconds_owner/original_reserved_seconds_all for that same task, including cancelled/unused reservations. All original slot shares sum to 1; no positive denominator means incomplete. A dedicated task has its one actual owner share 1, not a presumed successful-sale owner. device exposure is interval h*slot_share_owner; never repeat an outer device clock. Source/provider allocation into one full instance precedes the final target lifetime fraction; a vector already finally target-lifetime-owned is direct and is not multiplied by e/L again. |  |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_events | delivery | retail_service | foreground_record | ledger_ID; record_ID; order_ID; request_ID; original_carton_ID; SKU; lot; seal; label; private_purpose; offer_time; confirmation_time; confirmed_dispatch_items; capture_ID; door_acceptance_ID; recipient; paid_state; notice_time; return_dispatch_time; return_receipt_time; refund_kind; source_owner; S_F_T_O; original_pool; version; closure_evidence; Q | Retailer reconciles immutable item-level order, actual confirmation/confirmed dispatch, payment, signed door delivery, refusal, return and disposition originals. Record all policy versions accepted by the particular order. Formal terms/refund policy state 14 days from delivery for cancellation and return within 14 days after notice; FAQ states 30 days from receipt. Preserve this conflict and obtain order-specific actual resolution; do not choose the convenient value. Faulty-product terms describe six months from purchase; shipping missing-order contact clocks use order/despatch origins and are not all-rights expiry. Keep unresolved policy/fate cases open; do not claim legal compliance or a universally closed window. Aggregation before final normalization: Q=count unique current final-valid accepted cartons; no gross orders or revenue denominator; retain all original source/resources for failure/open cases. Keep FAQ damage notification 14 working days from receipt, missing/wrong-item notification 5 days from receipt and UK non-arrival contact 18 days from order distinct from cancellation, return, faulty-product and reimbursement clocks. Retain terms descriptions of card refund up to 90 days from order and possible gift card thereafter, without treating that payment mechanism as physical fate or all rights expiry. Northern Ireland warehouse/return gates can require actual sea/air/road stages to Great Britain; no post-receipt road-only restriction is imposed. FAQ paperless operation and optional gift card do not establish the actual parcel BOM: confirm occurrence/absence of labels, paper notes/gift cards and all packing components. | Item(s); UTC | Every request, item transition, notice, payment change and period close | Full declared period plus all original prior/late event, source and lifetime histories. | Actual retailer/provider/receiver and every shared beneficiary within the original physical source clock. | per reference flow | Actual signed receipt, full payment, SKU/lot/seal inspection, channel/private-purpose evidence, policy conflict resolution and signed correction chain. |
| cp_order | order | web_compute; network_link; payment_attempt; payment_reserved | foreground_record | ledger_ID; record_ID; source_ID; stage_ID; source_version; request_ID; attempt_ID; event_state; host_ID; physical_core_count; endpoint_ID; bandwidth_bps; start_i; end_i; owner_share_i; D_native; B_native; V_native; V_direct_all; V_direct_target; V_common; d_target; d_all; H_compute; H_link; N_attempt; H_payment_open | Provider and retailer read the SAME immutable native_resource ledger_ID/record_ID where views overlap. Meter physical cores/configuration and port clocks at installation, interval boundaries and allocation changes; dedicated stages use original requests, common hosting uses reserved physical core*h, common endpoint uses bandwidth_bps*h, common payment compute uses reserved physical core*h under each original instruction; preserve all-beneficiary denominators and idle/failed capacity. Obtain native resource-by-resource lifecycle/utility/maintenance/metrology records and independent native D AND V. Executed attempt IDs and consumed pre-execution reservations are distinct; no financial-factor inference. Aggregation before final normalization: Apply calc_native at resource stage, then sum actual owned core*h/link h/attempt Count/open h and stage vectors; divide by Q once. | core*h; h; bit/s; Item(s); native source unit | Installation; every interval/request/attempt/state/reservation change; period close | Full declared period plus all original prior/late event, source and lifetime histories. | Actual retailer/provider/receiver and every shared beneficiary within the original physical source clock. | per reference flow | Clock synchronization/uncertainty, actual core/bandwidth evidence, full native source closure, stage exclusions and cancelled-request audit. |
| cp_supply | supply | tea_supplied; supply_open | foreground_record | ledger_ID; record_ID; original_carton_ID; original_pool; source_owner; source_version; W_source_ID; I_root_ID; I_leg_ID; W_V; W_B; W_D; I_V; I_B; I_D; original_receiving_state; actual_original_mass_kg; component_BOM; S_F_T_O; C_owned; H_supply_open; native_resource_ID; native_quantity; native_unit; D_native; B_native; V_native; start_i; end_i; space_time_target; space_time_all; configuration_g; manufacturer_ID; production_site_region; species_material_identity; actual_recipe_components_forms_proportions; processing_route; batch_release_evidence; original_pack_BOM; nominal_fill; measured_net_gross_state; storage_acceptance_specification; source_evidence_version | Receiving staff match actual sealed SKU/lot and unique originals to supplier primary production/packing W and all original inbound I source/consignment originals. Weigh actual original receiving-state complete cartons with calibrated scale, record tare/configuration/state; nominal 200 g cannot substitute. Construct disjoint W and I per original from independent native V/B/D; I roots contain child legs once, actual mode/state clocks and measured original reservation geometry. Open supply resources retain their independent stage quantity and original authorization before any receiving Count; migrate only identified stages on later receipt with signed history withdrawal. Aggregation before final normalization: calc_goods constructs original-level V_goods=W_original+I_original and sums only current source-owned S/F originals; their Count and vector move together. Read shared original_event records once. Before collection establish configuration_g from each actual manufacturer/lot label, released material/species identity, full ingredient chemical forms/proportions and processing/fortification/pressing evidence as applicable, original pack BOM and calibrated net/gross state measurements. Link every original_ID, W/I source version, owner/custody history and final Q to that g. Verify full class inclusion/exclusions and actual route; retain variants separately, never copy case recipe, fill, wrapper, source vector or policy to another g. | Item(s); kg; h; m3; t*km; km; native source unit | Authorization; supplier stage; receiving; every custody/source-state change; period close | Full declared period plus all original prior/late event, source and lifetime histories. | Actual retailer/provider/receiver and every shared beneficiary within the original physical source clock. | per reference flow | Full supplier/route/source native evidence, original-state mass/BOM, phase ownership, no duplicated inbound, all S/F/T/O source conservation. |
| cp_assets | site | building_shell; storage_rack; packing_bench; handling_device; workstation; weighing_device; packing_cutter | foreground_record | ledger_ID; record_ID; asset_ID; class; configuration; BOM; source_ID; stage_ID; D_native; B_native; V_native; start_i; end_i; owner_share_i; surface_polygon; shelf_level_ID; net_area_m2; e_a; L_a; actual_total_E_a; repair_ID; terminal_ID; original_pool; history_version; reservation_ID; task_ID; source_scope_owner; usable_capacity_m3; reserved_m3_target_i; all_reserved_m3_i; slot_ID; slot_total; original_reserved_seconds_owner; original_reserved_seconds_all; idle_residual_owner; V_a_direct_all; V_a_direct_target; V_a_common_full | Survey every actual instance and independently sourced BOM/source. Measure actual net floor/shelf/work surfaces for the applicable class and use its exact same geometry through exposure/life records; device classes use their one physical clock. Collect manufacture/installation, actual repair/parts/transport and terminal source stages with fixed complete-lifetime ownership. Record original all-owner reservation intervals, including unused/closed periods; maintain complete cumulative histories and expected-life evidence. Calibrate scales/area/clock instruments and include their actual support resources in proved source stages. Aggregation before final normalization: calc_assets per actual instance, then sum f_a and (V_a_direct_target+f_a*V_a_common_full) separately; normalize each final numerator by Q once. a_device_capacity fixes the quantitative per-class driver now: handling/vessel net usable m3, workstation/scale/cutter one physical slot with original same-task reserved seconds. At each original reservation and interval boundary close all-owner capacity including idle/residual before e/L. First restore actual complete-instance source/provider V_a, with independent native D AND V and one original source assignment; prove direct-all/common stage closure. Already finally target-lifetime-owned V_a_direct_target enters direct without e/L again. Read exact native_resource ledger_ID/record_ID shared source views once. | Item(s); m2*h; device*h; native source unit; s; m3 | Receipt/installation; every interval/reservation/geometry/source change; repair; retirement; period close | Full declared period plus all original prior/late event, source and lifetime histories. | Actual retailer/provider/receiver and every shared beneficiary within the original physical source clock. | per reference flow | Survey/BOM and exclusions, native D AND V, same-dimension lifetime proof, all-history closure and calibration/energy ownership. |
| cp_vessels | recovery | collection_vessel | foreground_record | ledger_ID; record_ID; asset_ID; class; configuration; BOM; source_ID; stage_ID; D_native; B_native; V_native; start_i; end_i; owner_share_i; surface_polygon; shelf_level_ID; net_area_m2; e_a; L_a; actual_total_E_a; repair_ID; terminal_ID; original_pool; history_version; reservation_ID; task_ID; source_scope_owner; usable_capacity_m3; reserved_m3_target_i; all_reserved_m3_i; slot_ID; slot_total; original_reserved_seconds_owner; original_reserved_seconds_all; idle_residual_owner; V_a_direct_all; V_a_direct_target; V_a_common_full | Survey every actual instance and independently sourced BOM/source. Measure actual net floor/shelf/work surfaces for the applicable class and use its exact same geometry through exposure/life records; device classes use their one physical clock. Collect manufacture/installation, actual repair/parts/transport and terminal source stages with fixed complete-lifetime ownership. Record original all-owner reservation intervals, including unused/closed periods; maintain complete cumulative histories and expected-life evidence. Calibrate scales/area/clock instruments and include their actual support resources in proved source stages. Aggregation before final normalization: calc_assets per actual instance, then sum f_a and (V_a_direct_target+f_a*V_a_common_full) separately; normalize each final numerator by Q once. a_device_capacity fixes the quantitative per-class driver now: handling/vessel net usable m3, workstation/scale/cutter one physical slot with original same-task reserved seconds. At each original reservation and interval boundary close all-owner capacity including idle/residual before e/L. First restore actual complete-instance source/provider V_a, with independent native D AND V and one original source assignment; prove direct-all/common stage closure. Already finally target-lifetime-owned V_a_direct_target enters direct without e/L again. Read exact native_resource ledger_ID/record_ID shared source views once. | Item(s); m2*h; device*h; native source unit; s; m3 | Receipt/installation; every interval/reservation/geometry/source change; repair; retirement; period close | Full declared period plus all original prior/late event, source and lifetime histories. | Actual retailer/provider/receiver and every shared beneficiary within the original physical source clock. | per reference flow | Survey/BOM and exclusions, native D AND V, same-dimension lifetime proof, all-history closure and calibration/energy ownership. |
| cp_early_supply | supply | supply_early | foreground_record | ledger_ID; record_ID; original_instruction_ID; provider_contract_ID; agreed_service_unit; configuration; original_pool; source_owner; activated_at; first_actual_consumption_ID; closed_or_migrated_at; stage_ID; stage_state; native_resource_ID; actual_resource_quantity; actual_resource_unit; D_native; B_native; V_native; V_direct_all; V_direct_target; V_common; d_target; d_all; N_early; native_all_instruction_Count; adopted_stage_ID; withdrawn_stage_ID; history_version | Provider and retailer verify an actual agreed Count instruction-service object with the exact row configuration and original identifier. The pre-execution phase starts only on first evidenced actual resource consumption, independently of completed objects/U or dedicated process h. Retain every real lower material/state/native unit and own V/B/D, including supplier wrappers/cores and collection sacks before physical processing. Read SAME native_resource ledger_ID/record_ID as other views; a stage appears in exactly one active pre-execution Count, process-hour or complete-object source. Complete native instruction source requires independently counted all-source activated same-configuration instructions AND full actual source numerator; construct actual per-instruction vectors with calc_native at resource stage. An arbitrary authorization count without real native agreed unit is ineligible; positive resources remain incomplete until their actual bounded source is verified, never zero. Only unconsumed future instructions are absent. Aggregation before final normalization: calc_early retains one current original instruction activity and all its remaining original-pool stage vectors; final /Q once, no second native Count fraction. | Item(s); lower resource native unit; UTC | Actual agreement; first actual consumption; every resource/stage/owner change; cancellation; migration; original-pool close | Full declared period plus all original prior/late event, source and lifetime histories. | Actual retailer/provider/receiver and every shared beneficiary within the original physical source clock. | per reference flow | Actual native contract and Count metrology; independent native D AND V; itemized resource units/identities; closed Count/hour/completion stage partition and signed old-Q migration. |
| cp_early_pack | packing | packing_early | foreground_record | ledger_ID; record_ID; original_instruction_ID; provider_contract_ID; agreed_service_unit; configuration; original_pool; source_owner; activated_at; first_actual_consumption_ID; closed_or_migrated_at; stage_ID; stage_state; native_resource_ID; actual_resource_quantity; actual_resource_unit; D_native; B_native; V_native; V_direct_all; V_direct_target; V_common; d_target; d_all; N_early; native_all_instruction_Count; adopted_stage_ID; withdrawn_stage_ID; history_version | Provider and retailer verify an actual agreed Count instruction-service object with the exact row configuration and original identifier. The pre-execution phase starts only on first evidenced actual resource consumption, independently of completed objects/U or dedicated process h. Retain every real lower material/state/native unit and own V/B/D, including supplier wrappers/cores and collection sacks before physical processing. Read SAME native_resource ledger_ID/record_ID as other views; a stage appears in exactly one active pre-execution Count, process-hour or complete-object source. Complete native instruction source requires independently counted all-source activated same-configuration instructions AND full actual source numerator; construct actual per-instruction vectors with calc_native at resource stage. An arbitrary authorization count without real native agreed unit is ineligible; positive resources remain incomplete until their actual bounded source is verified, never zero. Only unconsumed future instructions are absent. Aggregation before final normalization: calc_early retains one current original instruction activity and all its remaining original-pool stage vectors; final /Q once, no second native Count fraction. | Item(s); lower resource native unit; UTC | Actual agreement; first actual consumption; every resource/stage/owner change; cancellation; migration; original-pool close | Full declared period plus all original prior/late event, source and lifetime histories. | Actual retailer/provider/receiver and every shared beneficiary within the original physical source clock. | per reference flow | Actual native contract and Count metrology; independent native D AND V; itemized resource units/identities; closed Count/hour/completion stage partition and signed old-Q migration. |
| cp_early_treat | recovery | treatment_early | foreground_record | ledger_ID; record_ID; original_instruction_ID; provider_contract_ID; agreed_service_unit; configuration; original_pool; source_owner; activated_at; first_actual_consumption_ID; closed_or_migrated_at; stage_ID; stage_state; native_resource_ID; actual_resource_quantity; actual_resource_unit; D_native; B_native; V_native; V_direct_all; V_direct_target; V_common; d_target; d_all; N_early; native_all_instruction_Count; adopted_stage_ID; withdrawn_stage_ID; history_version; sack_ID; sack_original_source_ID; sack_composition; sack_uncoated_evidence; sack_kg; sack_usable_m3; sack_reserved_m3_owner; sack_reserved_m3_all; sack_first_use_authorization_ID; carrier_membership_ID; sack_terminal_stage_ID | Provider and retailer verify an actual agreed Count instruction-service object with the exact row configuration and original identifier. The pre-execution phase starts only on first evidenced actual resource consumption, independently of completed objects/U or dedicated process h. Retain every real lower material/state/native unit and own V/B/D, including supplier wrappers/cores and collection sacks before physical processing. Read SAME native_resource ledger_ID/record_ID as other views; a stage appears in exactly one active pre-execution Count, process-hour or complete-object source. Complete native instruction source requires independently counted all-source activated same-configuration instructions AND full actual source numerator; construct actual per-instruction vectors with calc_native at resource stage. An arbitrary authorization count without real native agreed unit is ineligible; positive resources remain incomplete until their actual bounded source is verified, never zero. Only unconsumed future instructions are absent. Aggregation before final normalization: calc_early retains one current original instruction activity and all its remaining original-pool stage vectors; final /Q once, no second native Count fraction. Record actual uncoated kraft-paper sack composition/quantity and one closed carrier membership under discarded_tea OR shipping_residual; do not add it to both or hide a separately collected sack. Original bag manufacture/inbound stays in the one early source until explicit adoption into a later source, with old-stage withdrawal. Post-use custody/freight/treatment stays only in physical carrier/local services, with exact excluded-stage IDs in the early source. For a shared sack, freeze each original beneficiary's independently surveyed reserved internal m3 at first use/pre-use loss; occupied and unused members are exclusive, sum sack_reserved_m3_all=sack_usable_m3, with named residual owner. Allocate its whole original source by sack_reserved_m3_owner/sack_reserved_m3_all once, never by later wet mass or an undefined purpose. Physical owner carrier kg remain independently measured. No qualifying source/material/membership proof means incomplete, not a presumed paper sack or a new hidden carrier. | Item(s); lower resource native unit; UTC; kg; m3 | Actual agreement; first actual consumption; every resource/stage/owner change; cancellation; migration; original-pool close | Full declared period plus all original prior/late event, source and lifetime histories. | Actual retailer/provider/receiver and every shared beneficiary within the original physical source clock. | per reference flow | Actual native contract and Count metrology; independent native D AND V; itemized resource units/identities; closed Count/hour/completion stage partition and signed old-Q migration. |
| cp_site | site | local_ac; climate_service; hygiene_service; sanitary_service | foreground_record | ledger_ID; record_ID; meter_ID; segment_ID; indicated_open; indicated_close; signed_correction_kWh; reset_endpoints; included_submeter_ID; source_ID; stage_ID; D_native; B_native; V_native; V_direct_all; V_direct_target; V_common; d_target; d_all; zone_ID; net_area_m2; crew_ID; person_ID; shift_ID; reservation_ID; start_i; end_i; owner_share_i; E_site_kWh; E_zone; H_hygiene; H_sanitary; reserved_floor_m2_h_target; all_reserved_floor_m2_h | Facilities owner reads one immutable native_resource ledger and meter ledger; same source event viewed by another process retains the SAME ledger_ID/record_ID. Meter local AC on actual same-meter no-reset segments; observe reset/replacement endpoints; signed correction is true-minus-indicated once. Subtract only proved included provider-contained submeters once; never subtract independent disjoint meters. Native HVAC source covers actual zone m2*h including empty/standby with geometry; hygiene covers fixed crew h throughout consumed mobilization-to-demobilization; sanitary covers one facility h with individual accessor/reservation records. Fixed common drivers are zone m2*h, assigned crew-member person*h and originally reserved accessor-capacity person*h respectively, with complete same-clock all-beneficiary denominators including reserved empty slots. Staff access matches actual person_ID AND shift_ID; visitors use own recorded access/reservation. Aggregation before final normalization: calc_meter and calc_clocks form raw attributed E_site_kWh/E_zone/H_hygiene/H_sanitary; calc_native restores and partitions resource stages before one final /Q. | kWh; MJ; m2*h; h; person*h; native source unit | Installation; every meter endpoint/reset/replacement; interval/reservation/access/state change; each hygiene job; period close | Full declared period plus all original prior/late event, source and lifetime histories. | Actual retailer/provider/receiver and every shared beneficiary within the original physical source clock. | per reference flow | Actual calibrated meters/clock/geometry and source uncertainty, source-contained utilities/components/fates, full person/shift maps and absence evidence for conditional stages. |
| cp_pack | packing | shipping_carton; packing_open | foreground_record | ledger_ID; record_ID; packing_authorization_ID; original_carton_ID; prepared_object_ID; configuration; measured_BOM; component_original_ID; component_state; original_component_qty; native_unit; source_ID; stage_ID; D_native; B_native; V_native; V_direct_all; V_direct_target; V_common; N_pack; completed_all_Count; reserved_device_h_object; all_reserved_device_h; start_i; end_i; H_pack_open; early_stage_ID; adopted_stage_ID; withdrawal_version; wrapper_core_fate_ID; original_consumable_ID; original_piece_ID; original_piece_state; original_piece_mass_g0_kg; original_usable_mass_m0_kg; first_use_piece_ID; pre_use_loss_piece_ID; original_owner; original_history_version | Packing owner observes each actual complete prepared shipping object and measures its exact BOM/geometry, component original units/state, incoming wrappers/cores and physical scrap/fates. Full prepared-object source uses independent all-completed same-configuration native Count and full V; direct component/source stages plus independently measured remaining common workstation device*h form per-object vector. completed_all_Count is native source restoration only; constructed target object vectors are summed without a second Count share. Before completion, actual early consumed components/stages use own native D AND V and original dedicated authorization/physical clock, independent of completed Count. Completed migration lists identical adopted stage_IDs, withdraws old open contribution with signed old-owner/Q corrections and retains all raw audit records. Never exclude adopted former-open stages from the new full source. Aggregation before final normalization: calc_pack sums unique completed objects and their already constructed vectors; calc_open independently retains incomplete actual stages, including source manufacture/inbound before use; /Q once. Apply the fixed original-piece acquisition/first-use/source/fate method a_component_origins; local capital/operation exclusions follow a_stage_exclusions. | Item(s); component native unit; kg; m3; device*h; h | Each component receipt/consumption/loss; preparation start/stop/change; object completion; migration; period close | Full declared period plus all original prior/late event, source and lifetime histories. | Actual retailer/provider/receiver and every shared beneficiary within the original physical source clock. | per reference flow | Exact full-object BOM/stage closure, supplier-wrapper/core original receipt source and eventual fates, early-to-complete migration and no double source normalization. |
| cp_delivery | delivery | parcel_conveyance | foreground_record | ledger_ID; record_ID; root_instruction_ID; leg_ID; original_request_ID; original_pool; conveyance_ID; mode; configuration; state; start_i; end_i; native_clock_ID; D_h; B_h; V_native; V_direct_all; V_direct_target; V_common; reserved_volume_m3; reservation_polygon; load_unload_repack_ID; actual_load_kg; loaded_t_km; empty_km; idle_h; space_time_target; space_time_all; H_parcel; H_waste_move | Carrier measures actual conveyance state clocks, load/unload/repack geometry and all original reservation/authorization beneficiaries, including unused slots. Use dedicated physical subdivision first, then fixed measured reserved-space-time on remaining common resources. Obtain independent complete same-state native source V_native and D_h, with actual loaded t*km, empty km, idle h and pre-execution records separately constructing/validating native resources; no tariff, advertised shipping weight or DIM proxy. One root source is restored once; legs verify/build that source, never N copies. Record actual signed door handover or each failed/refusal/return gate; retailer-controlled return resource remains included regardless of refund payer. Aggregation before final normalization: calc_transport uses each original physical state clock once, yields actual H_parcel and resource vectors independently; divide by Q once. | h; m3*h; kg; t*km; km | Each original authorization; clock/state boundary; load/unload/repack; attempt/handover/refusal/return; period close | Full declared period plus all original prior/late event, source and lifetime histories. | Actual retailer/provider/receiver and every shared beneficiary within the original physical source clock. | per reference flow | Original reservations/all owners, measured geometry/clock and uncertainty, full native D/V/stage proof, customer door acceptance and return lineage. |
| cp_recovery | recovery | discarded_tea; shipping_residual; waste_conveyance; complete_treatment; partial_treatment | foreground_record | ledger_ID; record_ID; carrier_ID; portion_ID; original_owner; original_pool; current_state; composition; vessel_ID; tare_kg; observed_open_kg; generated_kg; physical_return_kg; retained_state_change_kg; dispatched_kg; confirmed_missing_kg; observed_close_kg; D_tea; D_pack; receiver_ID; intake_R_kg; returned_portion_ID; pre_treatment_U_kg; U_owned; completion_ID; request_ID; dedicated_line_ID; start_i; end_i; H_treat_open; source_ID; stage_ID; D_native; B_native; V_native; V_direct_all; V_direct_target; V_common; d_target; d_all; adopted_stage_ID; withdrawal_version; H_waste_move; native_clock_ID; reserved_volume_m3; sack_ID; sack_original_source_ID; sack_composition; sack_uncoated_evidence; sack_kg; sack_usable_m3; sack_reserved_m3_owner; sack_reserved_m3_all; sack_first_use_authorization_ID; carrier_membership_ID; sack_terminal_stage_ID | Custodian independently tares/weighs each true carrier and observed opening/closing stock; records generation, every dispatch, physical return, split/merge, transfer and independently measured same-retained-portion state change. Receiver independently weighs intake R and each uniquely matched original portion immediately before actual treatment, then proves full completion U with stage/terminal records; do not equate D/R/U. Unknown composition or uncontained free liquid blocks the dry-route carrier. Directly dedicate each partial/pre-intake/pre-execution line/clock interval to immutable original requests; individually meter all contained resources with full coverage, including setup, interruption and waiting. No mass-time interpolation/default cadence. Full-U source contains only completed unique portion stages, adopting previous open stages with signed withdrawal; retain other open stages. Waste transport reads the SAME native_clock_ID/ledger_ID/record_ID as its original conveyance measurement and uses calc_transport, with distinct receiver preparation/final-processing stages. Aggregation before final normalization: calc_custody conserves actual gross movements and independently observed stock; calc_treatment uses independent U and native full/partial source; calc_transport covers physical legs; each numerator /Q once. Record actual uncoated kraft-paper sack composition/quantity and one closed carrier membership under discarded_tea OR shipping_residual; do not add it to both or hide a separately collected sack. Original bag manufacture/inbound stays in the one early source until explicit adoption into a later source, with old-stage withdrawal. Post-use custody/freight/treatment stays only in physical carrier/local services, with exact excluded-stage IDs in the early source. For a shared sack, freeze each original beneficiary's independently surveyed reserved internal m3 at first use/pre-use loss; occupied and unused members are exclusive, sum sack_reserved_m3_all=sack_usable_m3, with named residual owner. Allocate its whole original source by sack_reserved_m3_owner/sack_reserved_m3_all once, never by later wet mass or an undefined purpose. Physical owner carrier kg remain independently measured. No qualifying source/material/membership proof means incomplete, not a presumed paper sack or a new hidden carrier. | kg; h; m3*h; t*km; km; native source unit; kg; m3 | Each receipt/generation/state transition; dispatch/return/intake; physical processing start/stop/completion; period close | Full declared period plus all original prior/late event, source and lifetime histories. | Actual retailer/provider/receiver and every shared beneficiary within the original physical source clock. | per reference flow | Calibrated scales, tare/state/composition evidence, matching original portions, actual receivers/completion records, full stage exclusion/source closure and signed old-owner/Q history. |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| calc_normalize | all inventory rows | q_reference=q_owned/Q. q_owned is the actual collected or calculated numerator in that row's declared unit, before final reference normalization; divide once only. The output retail_service is Q/Q=1 Item(s). If Q=0 retain the complete actual pool and do not publish a normalized dataset. | q_owned; Q; cp_events | q_reference |  |
| calc_native | all inventory rows | V_full=V_native*B_native/D_native; V_target=V_direct_target+V_common*d_target/d_all with independently evidenced V_direct_all+V_common=V_full per actual resource-stage. B_native is source-wide adopted extent BEFORE final target ownership; D_native is independent same-source/configuration/state/period native extent. Skip no owner layer unless the actual source is proved already target-owned and entered as direct. Native source V/D and resource quantities remain distinct from card activity. | V_native; B_native; D_native; V_direct_all; V_direct_target; V_common; d_target; d_all | V_target |  |
| calc_clocks | web_compute; network_link; climate_service; hygiene_service; sanitary_service | duration_i=(end_i-start_i)/3600; E_owned=sum_i duration_i*capacity_i*owner_share_i. Hosting capacity_i=actual reserved physical cores; access quantity capacity_i=1 physical port with owner_share_i=reserved_bandwidth_target/all_reserved_bandwidth; zone capacity_i=actual net m2; hygiene capacity_i=1 fixed crew with owner_share_i=assigned_person_h_target/all_assigned_person_h; sanitary capacity_i=1 facility with owner_share_i=original_reserved_accessor_person_h_target/all_reserved_accessor_person_h. Maps include actual idle/failed/empty reservations; sum actual owned exposures in each card unit, not one arbitrary h for core or area. | start_i; end_i; capacity_i; owner_share_i; cp_order; cp_site | E_owned |  |
| calc_payment | payment_attempt; payment_reserved | N_attempt=count unique actually executed attempt_ID under original owner; sum its already allocated per-attempt stage vectors, without multiplying event Count by the time share used to construct V. H_payment_open=sum actual consumed dedicated original-request duration_i*reserved_capacity_share_i in h; restore same-state native V with independent D_h, subdivide direct first and allocate common by actual reserved physical core*h. On execution adopt identified former-open stages into that actual attempt vector, withdraw old open exchange and retain raw audit history; never exclude the adopted stages from both. | attempt_ID; start_i; end_i; reserved_capacity_share_i; D_h; V_native; adopted_stage_ID; cp_order | N_attempt; H_payment_open |  |
| calc_goods | tea_supplied | For each original, W_original=its actual native W_V*W_B/W_D assigned once; I_original=sum unique current source-version root inbound stage vectors allocated by actual original loading/reservation space-time after native I_V*I_B/I_D restoration. Root child legs construct/verify, not repeat root vectors. V_goods=W_original+I_original; C_owned=count unique current S/F originals; V_goods_owned=sum current S/F V_goods. These are already original-owned vectors: no later S/F share or all-carton native Count division. Transfer Count and V_goods together on T; O retains unnormalizable source-owned suspense. Nominal fill is not actual transport or residual kg. W_B selects the documented exact original carton native extent; W_original is therefore already original-owned and enters direct without another source-owner share. Retain independent W_D, the actual native unit and all-original source-extent closure. I_B is the full adopted inbound native extent BEFORE the measured root/leg/original-owner space-time layer; an explicitly already original-owned I source is proved and enters direct instead. Never apply the same original share to either of those already assigned vectors again. | W_V; W_B; W_D; I_V; I_B; I_D; source_owner; S_F_T_O; cp_supply | C_owned; V_goods_owned |  |
| calc_assets | building_shell; storage_rack; packing_bench; handling_device; workstation; weighing_device; collection_vessel; packing_cutter | For each actual instance first construct its complete source/provider lifecycle V_a_full from independent native V_native_a*B_native_a/D_native_a with one actual source-provider assignment; that source layer is not the final target lifetime fraction. Independently prove V_a_direct_all+V_a_common_full=V_a_full at each lifecycle stage, where direct vectors are already finally assigned to named target-lifetime owners with full all-owner proof. e_a=sum exclusive interval duration_i*same_i_area_or_device*same_i_owner_share, using a_device_capacity per-class original capacity driver; f_a=e_a/L_a; A_row=sum_a f_a; V_row=sum_a(V_a_direct_target+f_a*V_a_common_full). Do not multiply V_a_direct_target by f_a again. Surface e/L both use the identical actual net m2*h geometry; devices use the one physical device*h clock. Maintain all-owner cumulative history, expected L_a>=actual total and sum f_a<=1; at retirement final actual E_a replaces L_a and recomputes all old owner/Q histories. Repair/terminal changes replace the original full source stage, maintain direct/common closure and recompute this same full lifetime history. | e_a; L_a; V_native_a; B_native_a; D_native_a; V_a_direct_all; V_a_direct_target; V_a_common_full; start_i; end_i; same_i_area_or_device; same_i_owner_share; cp_assets; cp_vessels | A_row; V_row |  |
| calc_meter | local_ac | E_segment=indicated_close-indicated_open+signed_correction_kWh within one actual no-reset meter segment. Sum observed reset/replacement segments, never subtract across meters or apply another reset correction. E_site_kWh=sum owned direct segments+remaining common segments*reserved_floor_m2_h_target/all_reserved_floor_m2_h, with surveyed actual served floor polygons and original all-beneficiary reservation maps for common lighting/premises auxiliaries, including standby and closed hours; device-specific consumption is directly metered, and any non-area-caused unidentified common load remains incomplete. Independent source-wide parent/submeter proof excludes contained providers once. MJ=3.6*E_site_kWh. Positive common energy with missing driver denominator is incomplete. | indicated_open; indicated_close; signed_correction_kWh; reserved_floor_m2_h_target; all_reserved_floor_m2_h; cp_site | E_site_kWh; MJ |  |
| calc_pack | shipping_carton; packing_open | N_pack=count unique physically completed prepared_object_ID, including completed failed/returned objects. Native completed source uses independent completed_all_Count; restore once, then construct V_object=V_direct_object+V_common*reserved_device_h_object/all_reserved_device_h for remaining common stages. Sum already constructed object vectors, not V_object*another Count fraction. Each original component manufacture/inbound and wrapper/core is attributed at actual receipt/first-use/pre-use-loss gate; no source omission before finished-object Count. Active early stages remain calc_open until exact stage_ID adoption withdraws them and includes them in the full completed source. | N_pack; completed_all_Count; V_direct_object; V_common; reserved_device_h_object; all_reserved_device_h; early_stage_ID; adopted_stage_ID; cp_pack | N_pack; V_pack_owned |  |
| calc_open | supply_open; packing_open; partial_treatment | H_open=sum unique dedicated original physical interval duration_i*original_reservation_share_i in h. Each actual early resource r has its own native quantity B_r, independent D_r AND V_r, restored V_r*B_r/D_r; direct target stages plus remaining common native stages*original_reserved_clock_target/all_reserved_clock_all form V_open. Each driver covers identical actual source/state/period/configuration including cancelled/no-completion resources. H_open is an activity, never a substitute for collecting component material quantities. Open-to-complete stage_ID migration withdraws old active V_open and H_open only for adopted stages, preserves all raw records, and puts those same actual resources into the new complete source with signed old-Q/history corrections. This h branch requires its actual independently observed dedicated physical clock. Materials/source stages consumed before any such clock use the corresponding verified pre-execution instruction-service row under calc_early with their own native quantities/V/D. Never manufacture a positive h, hide positive material resources behind h=0, or postpone source ownership until object/U completion. | start_i; end_i; original_reservation_share_i; B_r; D_r; V_r; original_reserved_clock_target; all_reserved_clock_all; adopted_stage_ID | H_open; V_open |  |
| calc_transport | parcel_conveyance; waste_conveyance | For each original native_clock_ID and actual state: duration_i=(end_i-start_i)/3600; space_time_owner=sum_i duration_i*reserved_volume_owner_i; H_owner=sum_i duration_i*reserved_volume_owner_i/all_reserved_volume_i. Restore V_full_state=V_native_state*B_h/D_h once for independent all-state-source clock extent; V_owned=V_direct_owned+V_common_state*space_time_owner/space_time_all after resource-level closure. H_owner already includes ownership and is not multiplied again; native environmental vector remains resource-stage allocated independently. Actual conveyance modes and loaded t*km/empty km/idle h are recorded separately; no artificial equivalence. Original request/reservation owns consumed empty/wait/pre-execution states even without parcel load. | start_i; end_i; reserved_volume_owner_i; all_reserved_volume_i; V_native_state; B_h; D_h; V_direct_owned; V_common_state; space_time_owner; space_time_all; cp_delivery; cp_recovery | H_owner; V_owned |  |
| calc_custody | discarded_tea; shipping_residual | For each actual carrier state: predicted_close=observed_open_kg+generated_kg+physical_return_kg+retained_state_change_kg-dispatched_kg-confirmed_missing_kg; residual=observed_close_kg-predicted_close. All stock observations and same-retained-portion state changes are independent actual measurements; positive residual is unexplained extra observed stock, negative residual is unexplained shortfall. Neither creates an emission, transfer, inferred water/species loss or source fraction. D_tea/D_pack=sum actual gross owner-matched outward dispatched kg; returns remain separate gross events with original portions/state, not assumed equal mass or another W/I manufacture. A true shared carrier uses independently weighed same-state owner portions; vessel tare is separate. | observed_open_kg; generated_kg; physical_return_kg; retained_state_change_kg; dispatched_kg; confirmed_missing_kg; observed_close_kg; cp_recovery | D_tea; D_pack; residual |  |
| calc_treatment | complete_treatment; partial_treatment | U_owned=sum independently weighed pre_treatment_U_kg of unique original portions with proven full terminal completion and current original owner; independent D_U=sum all-source completed unique pre-treatment kg of identical source/configuration/state. V_full=V_native*B_U/D_U; V_owned=V_direct_owned+V_common*U_owned/U_all for remaining common completed stages after full direct_all+common closure, with U_all independently covering all same-source completed portions. Receipt R and dispatch D never replace U. Actual source stages consumed without U retain calc_open direct dedicated clocks and own native quantities/V/D. On later completion adopt exact former-open resource/stage IDs, withdraw old active partial exchange and include the adopted actual stages in completed V; do not silently drop or double them. Retain disjoint carrier freight, receiver preparation/wait, final processing and later terminal-stage ownership in one conserving stage registry. | pre_treatment_U_kg; completion_ID; D_U; U_all; B_U; V_native; V_direct_owned; V_direct_all; V_common; adopted_stage_ID; cp_recovery | U_owned; V_treatment_owned |  |
| calc_early | supply_early; packing_early; treatment_early | N_early=count unique actual agreed original_instruction_ID activated by first_actual_consumption_ID with one or more remaining owned pre-execution stages; retain this Count once in its immutable original pool across updates, including cancellation. Future unconsumed bookings contribute no Count. Independent native_all_instruction_Count is D_native only where the actual agreed native instruction source has that unit; lower resources use their own actual native units/V/B/D. V_early=sum already constructed original-instruction stage vectors from direct owned physical quantities plus remaining common resource sources using the corresponding fixed source-class original-reservation drivers in sections 7 and cp_order/cp_site/cp_assets/cp_delivery. Do not multiply constructed vectors by another instruction Count share. An actual h=0 and completed Count/U=0 does not erase these consumed early stages. On processing/completion migrate exact adopted_stage_IDs, withdraw those old active vectors and preserve every raw record; retain N_early=1 while any original early stage remains, otherwise withdraw that old Count too. New physical process clocks adopt only genuinely executed matching stages; a closed cancelled instruction with consumed stages remains one actual bounded service. All corrections replace the original owner/history/Q, not a new cohort. N_early and V_early are LOCAL aliases keyed by row_id, its own cp_early_supply/cp_early_pack/cp_early_treat, actual provider/configuration/source and original_instruction_ID. Compute each independently; never total the three services and copy that total to each card. | original_instruction_ID; first_actual_consumption_ID; native_all_instruction_Count; D_native; B_native; V_native; adopted_stage_ID; withdrawn_stage_ID; cp_early_supply; cp_early_pack; cp_early_treat | N_early; V_early |  |
| calc_aliases | all inventory rows | Derived aliases read actual immutable protocol fields, not invented additional observations: capacity_i is physical_core_count, measured net_area_m2 or one defined endpoint/crew/facility as calc_clocks specifies; same_i_area_or_device is the applicable measured surface or one physical device; owner_share_i comes from original same-interval all-beneficiary reservations. d_target/d_all are the fixed per-source class drivers in section 7 and the corresponding protocol; E_zone is summed owned zone m2*h, H_compute is owned physical core*h, H_link/H_hygiene/H_sanitary are owned native h. reserved_floor_m2_h_target and all_reserved_floor_m2_h derive from surveyed floor polygons and the same interval clock. V_a and V_object are restored/constructed vectors, not independently collected fake raw values. U_all is all actual same-source completed pre-treatment portions, independently recorded apart from U_owned. A_owned/q_owned is each card's actual pre-Q activity numerator. Per-resource B_r/D_r/V_r are the B_native/D_native/V_native fields of the SAME native_resource_ID and immutable record_ID, with B_r source-wide before target ownership unless proved direct-owned. D_h in payment is that same native source's independently measured state-hours D_native; reserved_capacity_share_i and original_reservation_share_i are the recorded owner_share_i of its one physical capacity clock. V_native_state/B_h/D_h in transport map to that state's V_native/B_h/D_h originals; space_time_target is space_time_owner for the named target. V_direct_object is V_direct_target under the named prepared_object_ID, and the raw reserved_device_h_object/all_reserved_device_h are independently aggregated actual device reservations. D_U/B_U are native D_native/B_native in completed pre-treatment kg; B_U is the full adopted all-owner extent before target ownership, U_all is the independently weighed adopted all-owner completed-portion kg in that identical set, and U_owned is its actual target subset. This mapping never makes a vector correction replace the independent D. For assets, V_native_a/B_native_a/D_native_a are the same asset_ID/source_ID original V_native/B_native/D_native records before final target lifetime ownership; V_a_full is the restored complete instance. V_a_direct_all/V_a_direct_target/V_a_common_full are the separately evidenced stage-owned records, not another whole V. same_i_owner_share is reserved_m3_target_i/all_reserved_m3_i for trolley/vessel or original_reserved_seconds_owner/original_reserved_seconds_all for the one workstation/scale/cutter slot, and the surveyed exclusive reserved-area fraction for surface classes. Native/provider original ownership must be verified before those final target fractions. | physical_core_count; net_area_m2; start_i; end_i; owner_share_i; original_owner; source_ID; record_ID | derived_aliases |  |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_identity | all inventory rows | Every actual exchange keeps exact object/state/direction/type/unit/native metrology; unbound UUIDs require official current/historical direct-read role/state/property/unit/medium comparison before binding. Count/Mass/energy support does not bind a specific product or service. Preserve actual source version and hashes. | Per-row identity comparison and source/official-record evidence; no invented UUID. |
| dq_coverage | all inventory rows | Cover every actual request, cancelled/failed/partial/open stage, reserve/idle/closed interval, owner and physical portion; Q=0 and unmatched positive source pools remain retained/incomplete. Closure applies to raw physical resources and native D AND V, not only a spreadsheet balance. No missing-as-zero or denominator renormalization. | All-period owner/event/resource coverage and signed source/stock/clock closure. |
| dq_metrology | all inventory rows | Declare instruments/serials, actual cadence/events/coverage, calibration, signed corrections, synchronization, uncertainty and gaps for every physical quantity/clock/native source. A context logger does not prove unobserved continuous compliance. Acquire applicable real storage/handling criteria from actual lot/label/source; no invented cadence, tolerance or compliance limit. Include calibration/reference/energy/staff/transport resources in proved native stage. | Traceable instrument, source metrology and uncertainty/coverage records. |
| dq_updates | all inventory rows | Correct late return/policy closure, source V/native D, source owner, lifetime, original component or stage migration by replacing every affected original pool/history version with signed old-Q corrections. Source numerator changes do not replace independently measured D; change D only for an actual independent extent correction. Keep immutable originals and withdraw obsolete active contributions. | Reproducible versioned source/event/stage/owner graph and signed recomputation to all prior descendants. |

## 9. Validation Rules

| rule_id | Rule | source_ids |
| --- | --- | --- |
| v_reference | Verify each final reference acceptance against cp_events, SKU/seal/private channel/full payment/actual signed door handover and unresolved cases. Reconcile Q, C_owned, N_pack and all failure/open resources independently; do not set intermediate activity equal to Q. Missing policy-conflict resolution or final fate blocks completeness. |  |
| v_sources | For each actual source verify native D AND V, exact configuration/state/period/resource stages, one B/D restoration, full direct/common closure and fixed complete all-beneficiary drivers. Whole source/object eligibility requires every necessary lower physical resource/metrology and fate, including before completion; a provider name or price is insufficient. |  |
| v_history | Verify one-instance asset vectors, same-dimensional life/exposure and full historical fraction closure; one original physical clock per resource event; completed/open migrations; independent physical D/intake R/completed U; gross physical returns; original S/F/T/O goods responsibility; no source-owned Count/vector divergence or contained-stage duplication. Unexplained residuals stay unresolved. |  |
| v_projection | Compare English/Chinese actual parsed identity, boundary abstraction, reference qualifiers, card names/types/directions/units/basis, every protocol/calculation/quality rule/source and complete supported boundary/allocation/validation rules. All mandatory source duties must project normally; regenerate structured rather than edit it. Mechanical checks do not establish field verification, flow binding, scientific approval or publication. |  |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Foreground-derived merchandise-inclusive retail-service process. |
| downstream_use | secondary_dataset; background_dataset |
| allowed_use | Only the verified SKU/state/one-time private website express customer-door route, with all declared native-source/owner/fate gates complete. |
| excluded_use | Whole-leaf coverage, trade/wholesale, pickup, subscriptions, incompatible packs/products outside the admitted class, incremental-service equivalence, consumer brewing, legal/safety approval or fabricated field/UUID claims. |
| required_metadata | All reference qualifiers; original item/order/source/stage/owner/history versions; exact BOM; actual site/provider/receiver/mode/state; instrument/uncertainty coverage; Q and all open/failed resource pools. |
| required_quality_disclosure | Unbound identities; nominal versus measured values; policy conflict and actual order-specific resolution; source-native D/V evidence; direct/common closure; conditional absence; lifetime/return/open-source uncertainty and Q=0. |
| update_trigger | Any changed SKU/packing/route/policy, late acceptance/refund/return, source vector/native extent/owner, asset life, calibration or actual residual treatment; recalculate original descendants with signed replacement. |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| un-623 | official_guidance | https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/623 | CPC 3.0 group: orders of new goods by mail/catalogue/Internet and customer-door delivery; channel scope only. |
| un-62327 | official_guidance | https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/62327 | Leaf includes goods 2391 coffee/tea and 2392 processed spices/aromatics; does not expand this tea-only subset. |
| twinings-product | handbook | https://twinings.co.uk/products/english-breakfast-80-tea-bags | English Breakfast 80 Tea Bags; SKU EB0324-100; declared 200 g net; 100% black tea; carton/foil-wrap description. These are nominal product facts, not measured mass, actual branch stock, transaction, LCI or default packaging BOM. |
| twinings-terms | handbook | https://twinings.co.uk/pages/terms-and-conditions | Provider identity, actual Order Confirmation/confirmed dispatch, delivery signature/risk, payment/title, cancellation and faulty-return clock origins; retain order-specific actual version and conflict resolution, no claim of legal compliance. |
| twinings-shipping | handbook | https://twinings.co.uk/pages/shipping-policy | UK express delivery signature, actual outward/failed/returned parcel gates and order/despatch-origin contact clocks. Carrier names/prices/advertised days are not actual mode/activity or acceptance data. |
| twinings-refund | handbook | https://twinings.co.uk/policies/refund-policy | Delivery-origin 14-day cancellation, notice-origin return clock, return-evidence/receipt refund gate and purchase-origin faulty-product wording; compare actual order version with FAQ. |
| twinings-faq | handbook | https://twinings.co.uk/pages/faqs | Actual contrary 30-day receipt-origin return statement and unfulfilled/packing/dispatched address-change gates; no universal conflict resolution inferred. |
