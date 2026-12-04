---
schema_version: 1
pcr_id: pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.mail-order-or-internet-retail-trade-services-of-pharmaceutical-products
language: en-US
status: candidate
content_maturity: authored_methodology
translation_status: canonical
sync_with: pcr.zh-CN.md
---

# Mail-order retail of sealed single-ingredient immediate-release paracetamol tablets

## 1. Scope and Applicability

Apply the addressable b_scope through b_treatment rules; no complete result may omit a positive actual responsibility or replace a missing source with zero.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.mail-order-or-internet-retail-trade-services-of-pharmaceutical-products |
| classification_refs | CPC 3.0:62373; proposed narrower single-ingredient tablet mail-order route; accepted mapping is separate. |
| covered_products | Eligible goods are new single-ingredient non-effervescent non-modified-release oral paracetamol tablets in a complete manufacturer-sealed blister-and-carton retail pack. One dataset fixes strength, tablet count, exact formulation, blister/carton/leaflet construction, regional label and source technology; brands and SKUs identify evidence, never the sole category gate. Capsules, liquid, soluble/effervescent, combination, sterile, modified-release, bulk/repacked/loose goods, prescription dispensing, clinical diagnosis/prescribing and a required refrigerated/frozen chain are excluded. Distinct configurations are separate results, not functionally equivalent by tablet count or nominal active dose. Actual supplier and merchant documents must prove eligibility; case pages do not prove a future transaction or compliance. |
| excluded_products | All exclusions under b_scope and non-admitted actual foreground configurations under b_completeness. |
| representative_product | Manufacturer PL43461/0121 is one 500mg-tablet blister/carton specification case; Chemist4U 32-tablet offer is a separate channel case. They are not joined as one verified SKU. |
| production_route | Supplier manufacture → retail receipt → remote order/check/payment → ambient holding → measured packing → actual road delivery → qualified consumer handover; responsible failure/return/treatment included. |
| market_state | Complete new sealed solid oral tablets; actual lot, full formulation, original blister/carton/leaflet, remaining expiry and storage history fixed. |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Mail-order retail of sealed single-ingredient immediate-release paracetamol tablets |
| How much | One finally valid retained complete-pack entitlement h; Q such entitlements in a prospectively fixed same-configuration cohort. |
| How well | Correct complete sealed unexpired configuration and label-compatible history evidenced at physical consumer handover; not clinical efficacy or product compliance approval. |
| How long or cycle | Manufacture/source entry through physical handover plus responsible failures and entitlement evidence horizon; later events amend original cohort. |
| reference_flow_link | retail_service |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Mail-order retail of sealed single-ingredient immediate-release paracetamol tablets |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | Item(s) |
| Required qualifiers | formulation and active strength; actual tablet count; original pack BOM and lot; regional label and expiry; manufacturer/source-native profile; merchant and mail-order channel; custody gates and storage history; actual carrier/route; cohort and Q; evidence horizon and cutoff; goods-inclusive scope; all failures/returns/ownership; source/component denominators and unresolved identities |

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| reference_count | retail_service | Number of items | Item(s) | Reference output is 1 Item(s); all other rows are per reference flow using c_normalize after raw native attribution. Count is not tablet dose, mass, working time or transport. |
| native_units | all inventory rows |  |  | Preserve each card unit, actual state/tare/moisture, original A_rc and X_rc; apply a_native/c_normalize. No unmeasured density, composition, equipment mass or quantity defaults. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Exact original W_j complete-pack manufacturing source from actual raw/API inputs; full receiving-gate inbound history separately identified. |
| starting_condition_role | Goods-inclusive upstream product interface plus retail foreground, not incremental-only service. |
| product_classification_scope | CPC3.0:62373; narrower b_scope route |
| recursive_input_rule | No recursive retail-service input. Complete original manufacture consumed once under c_goods, with retained stock/transferred source ownership explicit; repeated custody is not new manufacture. |
| upstream_dataset_requirement | Accepted complete-pack source W_j has native accepted pack denominator A_j, never final Q. It includes actual API synthesis/purification/recovery, each actual excipient, water/solvent, milling/blending and actual granulation/drying if performed, compression, actual coating if any, blister conversion/sealing, carton/leaflet manufacture/printing, rejects, batch yield, quality sampling, cleaning/changeover, emissions, wastewater, recovery/treatment, operating resources and lifetime capital. A coating, synthesis route, excipient or yield is never inferred from another brand. Require disaggregated original resource vector component X_jc with native unit and matching A_j for each component; exclude retail operations and receiving transport if separately owned. Nominal 500mg active is not tablet or pack mass. API and excipients already in W_j are not added again as retail inputs. An incomplete W_j is an unresolved upstream burden, not zero. |
| disclosure | Full goods-inclusive boundary and source-native evidence, all conditional actual processes, uncertainty and unresolved fields; no complete LCA/clinical/legal claim from a case page or candidate status. |

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| b_scope | all inventory rows | Eligible goods are new single-ingredient non-effervescent non-modified-release oral paracetamol tablets in a complete manufacturer-sealed blister-and-carton retail pack. One dataset fixes strength, tablet count, exact formulation, blister/carton/leaflet construction, regional label and source technology; brands and SKUs identify evidence, never the sole category gate. Capsules, liquid, soluble/effervescent, combination, sterile, modified-release, bulk/repacked/loose goods, prescription dispensing, clinical diagnosis/prescribing and a required refrigerated/frozen chain are excluded. Distinct configurations are separate results, not functionally equivalent by tablet count or nominal active dose. Actual supplier and merchant documents must prove eligibility; case pages do not prove a future transaction or compliance. | emc-paracetamol-spec; c4u-tablets |
| b_gates | all inventory rows | This is GOODS-INCLUSIVE retail, from exact raw-material/API supply through full accepted finished-pack manufacture, supplier-to-retailer receiving, order/check/payment/support, storage, packing, all actual outbound/repeated/return legs, and qualified consumer handover. Physical retail custody ends at evidenced complete correct sealed unexpired handover with label-compatible history; carrier scan, payment, dispatch or safe-place deposit alone is insufficient. A declared contract-specific evidence horizon closes original entitlements, not consumer stock. Normal subsequent opening, consumption, metabolism and disposal of validly delivered goods/packing are excluded. Record all responsible failures, expiry, recall, refusal, loss and treatment through actual gates, and amend original cohorts for late events. Refund alone does not prove physical fate or cancel a valid retained entitlement. | c4u-terms |
| b_storage | all inventory rows | Record labelled conditions and actual temperature/time/humidity where specified, excursions, quarantine, calibrated logger position/interval and disposition for each lot and carrier leg. Ambient is not proof of compliance, a cold-chain proxy, or zero heating/cooling. The source case no-above-25°C/original-pack instruction applies only to that exact specification; no class temperature, shelf-life, clinical or legal threshold is invented. Actual controlled ambient heating/cooling and refrigerant leakage are included in the resource owner. Warehouse and carrier custody are exclusive and paired by dated movement IDs. No claimed zero operation without plant, meter, purchase and maintenance absence evidence. | emc-paracetamol-spec; c4u-terms |
| b_source | goods_pack | Accepted complete-pack source W_j has native accepted pack denominator A_j, never final Q. It includes actual API synthesis/purification/recovery, each actual excipient, water/solvent, milling/blending and actual granulation/drying if performed, compression, actual coating if any, blister conversion/sealing, carton/leaflet manufacture/printing, rejects, batch yield, quality sampling, cleaning/changeover, emissions, wastewater, recovery/treatment, operating resources and lifetime capital. A coating, synthesis route, excipient or yield is never inferred from another brand. Require disaggregated original resource vector component X_jc with native unit and matching A_j for each component; exclude retail operations and receiving transport if separately owned. Nominal 500mg active is not tablet or pack mass. API and excipients already in W_j are not added again as retail inputs. An incomplete W_j is an unresolved upstream burden, not zero. | emc-paracetamol-spec |
| b_completeness | all inventory rows | The listed cards define the admitted foreground configuration: actual paper corrugated mailer with integral lock closure, paper pressure-sensitive label assembly with paper liner, no loose fill or separate tape; merchant premises use measured electricity and mains water with no stationary fuel or refrigerant plant and no consumable cleaning chemicals. Eligibility requires actual BOM, cleaning/QA SOP, plant and procurement evidence, not an assumption that Chemist4U uses this route. Any other real material, fuel, refrigerant, printing method or waste state requires an additional individually named atomic card and fixed measurement protocol before a complete result; retain the observed burden and mark incomplete meanwhile. Manufacture may contain these resources inside W_j. All external computing/storage/network/carriage cards require actual bounded provider resource profiles under a_provider; no Count service or fee proxy may replace missing profiles. Internal work, including pharmacist order checking, routine QA, manual support, cancelled orders and cleaning, is included through measured hours and corresponding resources, not labour wages. Clinical or prescription service occurrence stops route eligibility and is retained for a separately authored scope. Determine actual professional-service occurrence from the order pathway, task/consultation record and prescription or dispensing record, not staff title or the presence of a questionnaire alone. Routine non-prescription supply screening and product/order safety checks remain retail work; a patient-specific clinical assessment/diagnosis, prescribing decision or prescription dispensing makes that entitlement ineligible for this route. Unknown task purpose blocks eligibility; retain all observed resources and do not relabel a clinical task as retail checking. | c4u-tablets; c4u-terms |
| b_treatment | all inventory rows | Quarantine does not equal treatment. The retail reporting owner retains expiry/recall/reject/failed-delivery handling, responsible return preparation/printing/new packing, and actual receiver transport/treatment until evidenced external responsibility handoff. No return is automatically saleable; unopened returns require documented authorised inspection and lawful disposition without this PCR asserting legal permission. Ordinary correctly delivered consumer medicine takeback is outside; responsible defective/incorrect returns are inside. An intact waste original is one measured carrier including contents; partial/opened/damaged members require actual separately identified contents/carriers and a state-specific extension before completeness. Do not invent proportional splitting of its joint manufacturing vector. Supplier return transfers the original vector with paired ownership receipt, never a negative credit or new manufacture. | c4u-terms |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| retail_tablets | Goods-inclusive remote pharmaceutical retail fulfilment | required | b_scope/b_completeness eligible actual route | foreground | retail_service |

### Process: Goods-inclusive tablet retail (`retail_tablets`)

#### Inputs

##### Product flows

###### Complete sealed blister-and-carton pack of single-ingredient immediate-release paracetamol tablets (`goods_pack`)

This is one concrete exchange, with exact source/configuration and identity_completion required. Apply its named collection protocol and the full boundary/allocation rules; a missing identity or source is not a zero quantity.

- Selected flow: Complete sealed blister-and-carton pack of single-ingredient immediate-release paracetamol tablets
- Flow property / unit: Number of items / Item(s)
- Amount rule: T_goods_pack / Q
- Value mode: Calculated foreground (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_goods`
- Sources: `emc-paracetamol-spec`

###### Corrugated paper shipping mailer with integral paper-lock closure (`mailer`)

This is one concrete exchange, with exact source/configuration and identity_completion required. Apply its named collection protocol and the full boundary/allocation rules; a missing identity or source is not a zero quantity.

- Selected flow: Corrugated paper shipping mailer with integral paper-lock closure
- Flow property / unit: Mass / kg
- Amount rule: T_mailer / Q
- Value mode: Calculated foreground (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_pack`
- Sources: 

###### Printed pressure-sensitive paper shipping-label assembly with silicone-coated paper release liner (`label`)

This is one concrete exchange, with exact source/configuration and identity_completion required. Apply its named collection protocol and the full boundary/allocation rules; a missing identity or source is not a zero quantity.

- Selected flow: Printed pressure-sensitive paper shipping-label assembly with silicone-coated paper release liner
- Flow property / unit: Mass / kg
- Amount rule: T_label / Q
- Value mode: Calculated foreground (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_pack`
- Sources: 

###### Electricity at pharmaceutical retail premises meter (`electricity`)

This is one concrete exchange, with exact source/configuration and identity_completion required. Apply its named collection protocol and the full boundary/allocation rules; a missing identity or source is not a zero quantity.

- Selected flow: Electricity at pharmaceutical retail premises meter
- Flow property / unit: Energy / kWh
- Amount rule: T_electricity / Q
- Value mode: Calculated foreground (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_site`
- Sources: 

###### Mains water supplied to pharmaceutical retail premises (`water`)

This is one concrete exchange, with exact source/configuration and identity_completion required. Apply its named collection protocol and the full boundary/allocation rules; a missing identity or source is not a zero quantity.

- Selected flow: Mains water supplied to pharmaceutical retail premises
- Flow property / unit: Mass / kg
- Amount rule: T_water / Q
- Value mode: Calculated foreground (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_site`
- Sources: 

###### Complete pharmaceutical retail fulfilment building capital asset (`building`)

This is one concrete exchange, with exact source/configuration and identity_completion required. Apply its named collection protocol and the full boundary/allocation rules; a missing identity or source is not a zero quantity.

- Selected flow: Complete pharmaceutical retail fulfilment building capital asset
- Flow property / unit: Number of items / Item(s)
- Amount rule: T_building / Q
- Value mode: Calculated foreground (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_site`
- Sources: 

###### Complete manual order-packing workstation capital asset (`workstation`)

This is one concrete exchange, with exact source/configuration and identity_completion required. Apply its named collection protocol and the full boundary/allocation rules; a missing identity or source is not a zero quantity.

- Selected flow: Complete manual order-packing workstation capital asset
- Flow property / unit: Number of items / Item(s)
- Amount rule: T_workstation / Q
- Value mode: Calculated foreground (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_site`
- Sources: 

###### Reserved virtual CPU-core provision service (`cloud_compute`)

This is one concrete exchange, with exact source/configuration and identity_completion required. Apply its named collection protocol and the full boundary/allocation rules; a missing identity or source is not a zero quantity.

- Selected flow: Reserved virtual CPU-core provision service
- Flow property / unit: Reserved compute time / core*h
- Amount rule: T_cloud_compute / Q
- Value mode: Calculated foreground (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_provider`
- Sources: 

###### Reserved digital byte-storage provision service (`cloud_storage`)

This is one concrete exchange, with exact source/configuration and identity_completion required. Apply its named collection protocol and the full boundary/allocation rules; a missing identity or source is not a zero quantity.

- Selected flow: Reserved digital byte-storage provision service
- Flow property / unit: Storage occupancy time / byte*h
- Amount rule: T_cloud_storage / Q
- Value mode: Calculated foreground (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_provider`
- Sources: 

###### Active digital data-transfer provision service (`network_active`)

This is one concrete exchange, with exact source/configuration and identity_completion required. Apply its named collection protocol and the full boundary/allocation rules; a missing identity or source is not a zero quantity.

- Selected flow: Active digital data-transfer provision service
- Flow property / unit: Data transfer / GB
- Amount rule: T_network_active / Q
- Value mode: Calculated foreground (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_provider`
- Sources: 

###### Reserved digital network-bandwidth provision service (`network_reserved`)

This is one concrete exchange, with exact source/configuration and identity_completion required. Apply its named collection protocol and the full boundary/allocation rules; a missing identity or source is not a zero quantity.

- Selected flow: Reserved digital network-bandwidth provision service
- Flow property / unit: Reserved bandwidth time / Mbit/s*h
- Amount rule: T_network_reserved / Q
- Value mode: Calculated foreground (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_provider`
- Sources: 

###### Ambient road parcel-carriage service (`carriage`)

This is one concrete exchange, with exact source/configuration and identity_completion required. Apply its named collection protocol and the full boundary/allocation rules; a missing identity or source is not a zero quantity.

- Selected flow: Ambient road parcel-carriage service
- Flow property / unit: Transport activity / tkm
- Amount rule: T_carriage / Q
- Value mode: Calculated foreground (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_carriage`
- Sources: `c4u-terms`

##### Waste flows

##### Elementary flows

#### Outputs

##### Product flows

###### Mail-order retail of sealed single-ingredient immediate-release paracetamol tablets (`retail_service`)

This is one concrete exchange, with exact source/configuration and identity_completion required. Apply its named collection protocol and the full boundary/allocation rules; a missing identity or source is not a zero quantity.

- Selected flow: Mail-order retail of sealed single-ingredient immediate-release paracetamol tablets
- Flow property / unit: Number of items / Item(s)
- Amount rule: 1 Item(s)
- Value mode: Calculated foreground (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_orders`
- Sources: `c4u-terms`

##### Waste flows

###### Intact rejected sealed paracetamol blister-and-carton pack for treatment (`waste_medicine`)

This is one concrete exchange, with exact source/configuration and identity_completion required. Apply its named collection protocol and the full boundary/allocation rules; a missing identity or source is not a zero quantity.

- Selected flow: Intact rejected sealed paracetamol blister-and-carton pack for treatment
- Flow property / unit: Mass / kg
- Amount rule: T_waste_medicine / Q
- Value mode: Calculated foreground (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_waste`
- Sources: `c4u-terms`

###### Waste corrugated shipping mailer with actually attached paper-label face and adhesive (`waste_carton`)

This is one concrete exchange, with exact source/configuration and identity_completion required. Apply its named collection protocol and the full boundary/allocation rules; a missing identity or source is not a zero quantity.

- Selected flow: Waste corrugated shipping mailer with actually attached paper-label face and adhesive
- Flow property / unit: Mass / kg
- Amount rule: T_waste_carton / Q
- Value mode: Calculated foreground (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_waste`
- Sources: 

###### Peeled silicone-coated paper shipping-label release liner for treatment (`waste_liner`)

This is one concrete exchange, with exact source/configuration and identity_completion required. Apply its named collection protocol and the full boundary/allocation rules; a missing identity or source is not a zero quantity.

- Selected flow: Peeled silicone-coated paper shipping-label release liner for treatment
- Flow property / unit: Mass / kg
- Amount rule: T_waste_liner / Q
- Value mode: Calculated foreground (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_waste`
- Sources: 

###### Unused rejected complete printed paper shipping-label assembly for treatment (`waste_label`)

This is one concrete exchange, with exact source/configuration and identity_completion required. Apply its named collection protocol and the full boundary/allocation rules; a missing identity or source is not a zero quantity.

- Selected flow: Unused rejected complete printed paper shipping-label assembly for treatment
- Flow property / unit: Mass / kg
- Amount rule: T_waste_label / Q
- Value mode: Calculated foreground (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_waste`
- Sources: 

###### Pharmaceutical retail premises cleaning wastewater (`wastewater`)

This is one concrete exchange, with exact source/configuration and identity_completion required. Apply its named collection protocol and the full boundary/allocation rules; a missing identity or source is not a zero quantity.

- Selected flow: Pharmaceutical retail premises cleaning wastewater
- Flow property / unit: Mass / kg
- Amount rule: T_wastewater / Q
- Value mode: Calculated foreground (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_waste`
- Sources: 

##### Elementary flows

## 7. Allocation and Co-product Handling

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| a_native | all inventory rows | At every resource/component/provider layer retain source_original, contract/version, exact scope, native extent A_rc and resource component X_rc in its own unit; f_rc=X_rc/A_rc. Target native quantity q_rc consumes q_rc*f_rc, then only c_normalize divides by Q. Different components may have different A_rc; never silently use pack count, fee, final Q or a previously normalized coefficient instead. A_rc=0 with positive X_rc is open liability, not zero; missing or inconsistent A_rc/X_rc blocks completion. Direct target-attributed amounts are retained without reallocation. T_k always denotes the native exchange quantity q for that card; B_tc denotes the separate resource-component vector consumed through its source profile and is never added to Item(s), kg, hours or tkm. For building/workstation capital the source native amount is one exact complete asset; q is its measured lifetime exposure fraction. The capital profile includes construction/original components and exclusive replacements/maintenance, but excludes operating electricity/water already metered separately and other separately owned assets. |  |
| a_residual | all inventory rows | For each gross_total G_c first subtract ALL beneficiaries disjoint directly metered d_bc to obtain R_c=G_c-sum_b d_bc, then target total T_tc=d_tc+R_c*w_tc/sum_b w_bc. Beneficiaries include every product, customer, merchant, provider tenant, failed/cancelled/reworked job and non-target use sharing that component. A proved residual source is already R_c: do not subtract again. An already_target source is T_tc: do not allocate again. Nonnegative closure, matching time/unit/scope and exclusive IDs are required. Zero event count never deletes positive idle/reserved/standing resources. Zero weight sum with positive residual remains open; unknown beneficiaries/weights remain incomplete, never silently zero or redistributed to known buyers. |  |
| a_drivers | all inventory rows | Subdivide first by direct meters. Remaining warehouse standing electricity uses actual occupied m3*h including quarantine and all goods; active packing/QA/cleaning electricity uses timed equipment demand kW*h and measured task durations; manual customer/order/payment/pharmacist work uses workstation person*h, with all non-target work included. Water uses measured cleaning volume or fixture-use count with calibrated per-use volume and all users. Building capital uses occupied internal volume*time / total usable lifetime volume*time. Complete workstation capital uses assigned workstation h / total service-lifetime available workstation h including idle; original incorporated components are not separate capital. Record actual replacements/maintenance only within an exclusive lifetime source profile. No depreciation price or invented equipment mass. Merchant workplace resources owned here must be excluded from any provider/service profile. |  |
| a_provider | cloud_compute; cloud_storage; network_active; network_reserved; carriage | Only an actual same-contract physically metered service component with exact provider/site/period/technology and independently auditable full source vector may be used. Compute native unit is reserved core*h; storage is reserved byte*h; active network is measured GB with declared byte convention; network standing is reserved Mbit/s*h. Separate active and standing network resource pools before either allocation. Include datacentre electricity/cooling/water, actual fuels/refrigerants/emissions, full equipment/building capital and replacements, human support/payment-workplace resources, and failure/maintenance in the correct component exactly once; no full-provider vector repeated per component. Active computing may use CPU-time logs to subdivide, then reserved core*h for remaining idle; storage byte*h is never a compute or bandwidth driver. Trace order browsing, authorisation, capture, settlement, cancellation, reversal/refund, disputes, failures and merchant manual support separately with every actual event and no assumed one event/sale. Provider payment office resources use actual case-worker person*h; its server/storage/network components use the above native dimensions. Inaccessible provider quantities/allocations are explicit completion blockers. Carriage uses actual carried gross mass tonnes times each leg km, but capacity-standing fleet/depot resources first split by actual reserved vehicle m3*h and depot m3*h across all beneficiaries; only the matched operating residual is tkm-allocated. Full profile includes empty/repositioning legs, failed delivery/redelivery, sorting/depot/driver workplace, energy/emissions, fleet/capital/maintenance and receiver legs, with mode-specific profiles and no default distance/load. Split modes before calculation; non-road modes require a new named card. | c4u-terms |
| a_packaging | mailer; label; waste_carton; waste_liner; waste_label | Each finished accepted mailer/label source has its own accepted kg denominator and full as-supplied upstream vector. The label assembly includes face stock, adhesive, silicone coating and liner as one real manufactured assembly; printing/source conversion rejects before finished acceptance belong to that source. Post-acceptance retail rejects/treatment belong to retail. A printed label source owns all actual substrate/ink/energy/water/printer lifetime resources and all same-source beneficiaries before applying a_residual; printing already in that source is excluded from merchant electricity/workstation totals. For onsite/customer return printing reconstruct the same exact finished-acceptance source from measured print runs, individual ink constituents and actual construction before using label; otherwise incomplete, never a blank-label proxy. A complete printer source already owns its original printhead. Whole unused label rejects, peeled liner, attached face/adhesive on carton and actually removed labels are exclusive member histories; attached label/adhesive is part of carton waste, never an additional label waste. Transport mass excludes peeled liner. Reused packing has no second manufacture; new return packing/printing is included when responsible. For mixed parcels first measure contents plus directly assigned packing mass z_h; common packing share is z_h/sum_all z, then its allocated carried mass joins that entitlement. Do not use a share containing its own common allocation. Require a strictly positive measured sum_all z for a common packing allocation; a zero or unknown denominator with positive common packaging remains incomplete, with its burden retained. The source model must distinguish gross label assembly manufacture from the carried face/adhesive members; a carrier material and its contents are not separate copies of the same burden. |  |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_orders | retail_tablets | retail_service | event_ledger | cohort_id; h; g; configuration; order/channel; event_type; timestamps; dispatch; qualified handover; seal/expiry; replacement; refusal; return; refund; horizon; I_h; Q; professional task purpose; actual consultation/clinical assessment; prescription/dispensing occurrence and pathway evidence | Export full order/payment/support and carrier event logs; inspect exact pack at receiving and pre-dispatch, and handover evidence. Retain authorisation/capture/settlement/reversal/refund/dispute/failure and pharmacist check occurrence. Declare actual contractual horizon without converting it into consumer custody. Aggregation method: c_output then c_normalize; raw counts remain separate from vectors. Classify each actual task under b_completeness and retain evidence for an eligible non-prescription retail check versus an excluded clinical/prescription activity; unknown purpose is not an absence finding. | Item(s) | each event and daily reconciliation | Complete entry cohort through declared cutoff and later revisions | All actual merchant/provider/supplier/receiver owners for this cohort; exclusive source scope. | per reference flow | Calibrated original records, source-model/hash, signed receipts and all-beneficiary balance; unresolved data are not zero. |
| cp_goods | retail_tablets | goods_pack | lot_and_custody | source_original; g; lot; strength; tablet_count; formulation; API/excipient BOM; package BOM; actual kg; A_j; X_jc; yield/reject/QA/cleaning; owner; movement; expiry; logger; fate | Obtain exact supplier batch/native LCI and acceptance records under b_source, weigh intact original using calibrated scale and measure actual logistics histories; reconcile every g and native component. Do not estimate full pack mass from active dose or assume a formulation/route from a separate case. Aggregation method: c_goods; c_native then c_normalize; one original vector once | Item(s); kg; component native units | each received original and each source batch | Full source and all cohort custody stages | All actual merchant/provider/supplier/receiver owners for this cohort; exclusive source scope. | per reference flow | Calibrated original records, source-model/hash, signed receipts and all-beneficiary balance; unresolved data are not zero. |
| cp_pack | retail_tablets | mailer; label | acceptance_and_member_ledger | source_original; accepted kg; A_rc; X_rc; BOM; printing inputs; all beneficiaries; finished acceptance; member_id; tare/moisture; liner; carried; unused; reuse; return printing; owner | Weigh source acceptance and each mutually exclusive member with calibrated scales; obtain exact printed-finished source profile including all printing resources and pre-acceptance rejects. Record new/reused packing per event and mixed-parcel contents/direct packing first. Onsite/customer printing must reconstruct the same source, not disappear. Aggregation method: a_packaging; c_pack; c_native then c_normalize | kg | each accepted source lot and each packing/return event | All cohort packing including rejects/returns | All actual merchant/provider/supplier/receiver owners for this cohort; exclusive source scope. | per reference flow | Calibrated original records, source-model/hash, signed receipts and all-beneficiary balance; unresolved data are not zero. |
| cp_site | retail_tablets | electricity; water; building; workstation | meter_and_asset | source_original; asset_id; component_scope; gross_total/residual/already_target; all d_bc; all w_bc; kWh; kg; task h; kW; occupied m3*h; lifetime volume*h; workstation h; calibration; cleaning SOP; absence evidence | Read interval submeters and calibrated water measurements; task-time and plant-demand measurements subdivide active work. Measure occupied volume/time for all beneficiaries, workstations/person-hours, actual asset life and full capital/replacement profile. Reconcile complete site bills/asset and maintenance register, excluding supplier-owned printing/IT once. Prove admitted no-fuel/no-refrigerant/no-cleaning-consumable conditions by records; additional actual substances block completeness until atomic extension. Aggregation method: a_native; a_residual; a_drivers; c_native then c_normalize | kWh; kg; Item(s); h; m3*h | each meter interval/task and asset lifecycle update | Whole cohort period and matched lifetime capital | All actual merchant/provider/supplier/receiver owners for this cohort; exclusive source scope. | per reference flow | Calibrated original records, source-model/hash, signed receipts and all-beneficiary balance; unresolved data are not zero. |
| cp_provider | retail_tablets | cloud_compute; cloud_storage; network_active; network_reserved | contract_component_profile | provider; contract; site; period; technology; source_original; A_rc; X_rc; all beneficiaries; direct/residual/target state; core*h; byte*h; GB; Mbit/s*h; events; caseworker h; human workplace; all resource stages | Acquire actual contract metering and independent component profiles under a_provider; separately reconcile active/standing, every payment lifecycle event, human support and each resource pool. Trace all electricity/fuels/refrigerants/water/emissions/capital/maintenance/office burdens inside one matching source component. A contract invoice alone is insufficient. Aggregation method: a_provider; a_residual; c_native then c_normalize | core*h; byte*h; GB; Mbit/s*h; resource native units | each provider billing interval and event class | Matched provider/site and full cohort period including zero-event standing | All actual merchant/provider/supplier/receiver owners for this cohort; exclusive source scope. | per reference flow | Calibrated original records, source-model/hash, signed receipts and all-beneficiary balance; unresolved data are not zero. |
| cp_carriage | retail_tablets | carriage | leg_and_provider_profile | movement_pair; provider/contract/mode; original g/h; actual carried kg; dimensions; km; vehicle/depot m3*h; A_rc; X_rc; source bounds; empty/repeated/return legs; logger; all beneficiaries | Obtain route/vehicle/depot logs, calibrated packed-mass weights and exact full provider profiles. Measure vehicle/depot reserved volume-time, all residual beneficiaries and actual operating tkm. Match merchant/carrier/receiver gates and actual temperature history; never substitute distance quotations or freight fees. Aggregation method: a_provider; c_transport; c_native then c_normalize | kg; km; tkm; m3*h | every actual leg and capacity reservation | Receiving through all responsible final/return/treatment legs | All actual merchant/provider/supplier/receiver owners for this cohort; exclusive source scope. | per reference flow | Calibrated original records, source-model/hash, signed receipts and all-beneficiary balance; unresolved data are not zero. |
| cp_waste | retail_tablets | waste_medicine; waste_carton; waste_liner; waste_label; wastewater | carrier_and_receiver_ledger | source_original; carrier/member_id; actual composition/state; generation; opening/closing; transfer_pair; external re-entry; tare; kg; receiver; treatment accepted/partial; native A_rc/X_rc; water balance; duty owner; persistent generation ID; signed external outgoing/linked unprocessed returns; first inbound distinct from re-entry; actual treated stage and native accepted mass | Calibrated weighing/sampling and receiver receipts establish each real carrier without duplicating contained medicine or attached label. Reconcile signed c_waste balance, source/member histories, actual treatment and partial holds; include receiver profile/transport once. Observe wastewater and actual retained/evaporated water rather than setting it equal to water input. Aggregation method: c_waste; c_native then c_normalize. Compute signed net card output under c_waste, reconcile each generation ID and original g across returns, and independently verify actual treatment stages instead of applying a full treatment profile to gross repeated handovers. | kg; component native units | each generation/movement/receiver event and daily balance | All responsible events and later closure | All actual merchant/provider/supplier/receiver owners for this cohort; exclusive source scope. | per reference flow | Calibrated original records, source-model/hash, signed receipts and all-beneficiary balance; unresolved data are not zero. |
| cp_sources | retail_tablets | all inventory rows | source_component_register | source_original; provider; model/hash; native unit; A_rc; X_rc; period; all direct and residual beneficiaries; boundary exclusions; original g; final h; uncertainty; identity_completion | Read each exact upstream model, raw native denominator and full component vector, retain hash-bound provenance and independent supplier reconciliation; verify every stage exclusion and overlap. Register missing source/flow/quantity conditions separately and prevent complete-unit claims until closed. Aggregation method: a_native; a_residual; c_native then c_normalize | native source units | each source/version and cohort reconciliation | Whole matched source period/lifetime and cohort | All actual merchant/provider/supplier/receiver owners for this cohort; exclusive source scope. | per reference flow | Calibrated original records, source-model/hash, signed receipts and all-beneficiary balance; unresolved data are not zero. |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| c_output | retail_service | Q=sum_h I_h, with I_h=1 only for one finally evidenced qualified retained complete-pack entitlement h. Original and all replacements remain linked to h; repeated dispatches are not additional output. A final conforming retained replacement may fulfil h once. Fix cohort entry rule, contract evidence horizon and reporting cutoff prospectively; late contrary events revise the original version. For Q=0 retain all raw burdens and report no unit result; do not divide by zero or discard zero-sale periods. The entry cohort is every order entitlement initiated in the fixed site/configuration reporting period, including cancelled/failed h with I_h=0. All their resources stay in the numerator. Include this class share of standing and unsold-stock retail-period resources even without an order; these period resources are charged once to the same cohort and not carried again with future merchandise. A zero-Q cohort remains an open measured liability and cannot be silently merged into a later successful cohort. | cp_orders | Q Item(s) | c4u-terms |
| c_goods | goods_pack | For every original physical source g retain pack-count state indicators separately from each native-unit vector V_gc=X_jc/A_j. The signed physical balance is opening+new receipts+actual external re-entry = qualified physical handover+external supplier responsibility transfer+treatment handover+proven loss+closing stock; paired internal movements cancel and are not re-entry or new manufacture. Quarantine is closing stock until real handoff. Link each g to one current burden owner and source pool; assign actual h when an order is known, including failed originals and replacements. Pending stock keeps g without a fictitious h. The goods-inclusive numerator contains all source vectors consumed for h, including failed/lost/QA originals, once; unassigned opening/closing/externally transferred original vectors carry forward or transfer with paired responsibility receipts and never disappear. Re-entry retains the original vector, no second manufacture. A split pack retains its unresolved joint vector until a supported state-specific source/member allocation closes it. Sum scalar counts only with counts and each component only in its own unit; a vector sum never becomes Item(s). Actual receiving transport omitted from W_j is added once through carriage. Define T_goods_pack as the source-resolved count of complete originals actually consumed by the entry cohort, including all failed originals and replacements; keep their differing native vectors separately. Pending merchandise manufacture remains on g stock until consumption or external transfer; do not charge stock manufacture now and again at later sale. For every new external re-entry record whether its original vector already belongs to this source history before assigning any new purchase. Never assume all receipts are consumption.  Pre-order expiry, recall and sacrificial QA originals consumed in this reporting period are explicit class-period failure-pool beneficiaries even without an h; include their full original vectors in T_goods_pack before final Q allocation. Retained pending stock is not such consumption.| cp_goods | source-attributed complete-pack count and component vector |  |
| c_native | all inventory rows | Calculate raw target totals using a_native/a_residual/a_drivers/a_provider before c_normalize. For each original source component, B_tc=q_rc*(X_rc/A_rc); record direct/residual/already_target state and all disjoint beneficiaries. Internal input quantity and native source extent are independently measured, never frozen to 1 or Q. All complete source vectors retain upstream rejects and treatment with no second retail treatment for those same pre-acceptance rejects. | cp_sources | native target totals by component |  |
| c_normalize | all inventory rows | For each exchange k, y_k=T_k/Q; T_k is its fully source-attributed raw cohort total from the named protocol and applicable c_goods/c_native/c_pack/c_transport/c_waste rule. Divide by final Q exactly once. Preserve exchange numerator units; 1000 kg=1 tonne and declared GB convention are exact conversions, but no nominal dose-to-pack mass, unmeasured density or fee-to-resource conversion is allowed. The reference output is exactly 1 Item(s); input intermediate amounts are never set equal to the reference output. T_k is the quantity in card k native unit, not a sum of X_rc resource components. Source profiles produce B_tc separately from T_k. The goods_pack quantity is the c_goods complete-original count and capital quantities are a_drivers fractions of complete actual assets; provider service quantities are their exact metered core*h, byte*h, GB, Mbit/s*h or tkm. | cp_orders; cp_sources | exchange per reference flow |  |
| c_pack | mailer; label; waste_carton; waste_liner; waste_label | Apply a_packaging per finished-acceptance source: record original assembly accepted mass, rejects and exclusive members. Let L_in be accepted complete label-assembly mass and L_carried=L_in-L_peeled-L_unused-L_held-L_other_retained on matching actual moisture/tare basis; independently reconcile face/adhesive attached and removed members. Never treat L_in as parcel payload. For each packaging source signed opening+new+external re-entry = carried-out+receiver-handover+other-external-transfer+closing; internal reuse is not new input. Attached labels remain in their actual carton/carrier waste. No assumed composition fractions. | cp_pack | attributed supplied and carried packaging masses |  |
| c_transport | carriage | For each actual road leg l compute tkm_l=(measured carried kg_l/1000)*actual km_l; sum relevant source-attributed legs and use the matched native provider profile under a_provider. Goods count is not a mass proxy. Include receiving, original delivery, failed attempts, depot hold, redelivery and responsible return/treatment legs. Carrier route logs define distance; paired movement IDs prevent merchant/carrier duplication. Parcel common packaging uses a_packaging before carried mass. Retain actual ambient temperature history and exclude removed liner. Unknown lost-parcel fate is not a zero transport or treatment assumption. | cp_carriage | source-attributed road tkm | c4u-terms |
| c_waste | waste_medicine; waste_carton; waste_liner; waste_label; wastewater | For each physical carrier and native mass unit use opening held+new generation+external re-entry+transfer in = treatment accepted+transfer out+closing held. Generation, held stock and transfers are distinct; internal paired transfers cancel. Each receiver ticket binds actual carrier/state/contents, tare, kg, date, process, treated quantity and rejects/partial holds. Source treatment profile uses its own accepted native denominator and full receiver vector, including responsible transport only if not in carriage. Output waste cards carry mass and the matched downstream treatment burden exactly once, not a disposal credit. Unknown loss/fate or unfinished/partial treatment retains the liability; no arbitrary total-generation-as-treated substitution. Water-in/out and evaporation/retained mass reconcile on measured basis; no assumed equality of wastewater and mains water. Use one persistent generation/member ID through every return. External re-entry means a recorded unprocessed return of a previously outgoing carrier and is disjoint from first inbound transfers; no movement appears in both terms. For each waste card, T_k is the sum of signed external handovers of that carrier (outgoing mass minus linked unprocessed-return mass), with stock and internal transfers reported separately; returning and resending the same untreated carrier does not create new generation or a second net waste output. Record actual receiver treatment stages and their native accepted amounts separately from net carrier output: any real treatment before a rejection retains its measured burden, while no unperformed treatment is imputed to returned/held mass. Tie each original pack g to its generation ID; expiry, recall and rejection are disposition reasons, not new copies of g. Negative net mass or unmatched return/receiver responsibility blocks completion. | cp_waste | carrier-specific mass and treatment vector |  |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| q_identity | all inventory rows | Before any completed dataset bind each concrete instance only after an official direct response and receipt/hash identity check establishes object, status, type, state, compartment, property, unit and bilingual names. A candidate name is not a verified UUID. For each unbound row, identity_completion requires the exact card/protocol plus matched native source model/hash and denominator; Count support establishes no concrete product identity. | Direct response and receipt; source profile and card-to-protocol identity matrix |
| q_records | all inventory rows | Retain signed calibrated meters/scale/loggers, timestamps/timezones, raw records and reconciliation versions for every cohort day including no-sale days. Prove occurrence/nonoccurrence from procurement, plant, order/event/custody and waste records, not narrative omission. Confidential providers must supply independently auditable component evidence without publishing personal data. Missing data and uncertainty are quantified/disclosed and block complete claims when responsibility or denominator is unresolved. | Calibration certificates; full raw ledgers; missingness and sensitivity register |
| q_closure | all inventory rows | A complete result requires b_scope/b_gates/b_storage/b_source/b_completeness/b_treatment and every allocation/calculation rule, every applicable atomic input/output, full native provider/asset/printing sources, original-g-to-entitlement-h vectors, actual Q and all stock/treatment balances to close. This is methodological eligibility, not an assertion that a seller meets it. No literature product page is manufacturing LCI or delivery compliance evidence. | Source-level reconciliation; full-scope completeness matrix; original linked event history |

## 9. Validation Rules

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| v_scope | all inventory rows | Reject complete claims unless q_closure and all declared qualifiers/source/native-denominator and identity_completion obligations pass; candidate methodology is not verified field data or external approval. |  |
| v_count | retail_service | Q contains one finally qualified entitlement h at most once, including an eligible final replacement; no dispatch/refund shortcut. Stock counts, vectors and waste balances are separate and must reconcile. |  |
| v_units | all inventory rows | Check exact row/protocol/process links and bilingual object/direction/type/unit/basis; preserve all calculation/quality/source full cells in normal generated guidance. Missing or unresolved responsibility cannot be declared passing. |  |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | secondary_dataset; background_dataset |
| downstream_use | Goods-inclusive eligible tablet mail-order retail supply |
| allowed_use | One fixed actual configuration and declared complete source/route under this PCR |
| excluded_use | Clinical efficacy, dispensing legality, generic all-medicine comparisons, incremental-only service reuse, consumer use or unresolved complete-LCA claims |
| required_metadata | All required qualifiers, source_original/native A_rc/X_rc, g-to-h ownership, gates/cutoff/version, all protocols and scope exclusions |
| required_quality_disclosure | Identity/source/data gaps, failed/zero-output resources, balances, provider and printing coverage, uncertainty, scientific/translation review status |
| update_trigger | Any changed formulation/pack/route/source/contract, late fate, corrected Q or source/native profile; new configuration is a separate result |

## 11. Data Sources

| Source id | Type | Reference | Used for |
| --- | --- | --- | --- |
| un-cpc-62373 | official_guidance | UN Statistics Division, CPC Version 3.0 subclass 62373, https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/62373 | Mail-order/Internet channel and pharmaceutical group352 relation only; no LCI or acceptance proof. |
| emc-paracetamol-spec | standard | Flamingo Pharma UK Ltd, Paracetamol 500mg Tablets BP PL43461/0121, SmPC revision27/02/2025, sections2/3/6.1/6.4/6.5, https://www.medicines.org.uk/emc/product/101607/smpc | One case of active strength, excipients, tablet state and original blister/carton storage; not actual retailer manufacturer identity, batch mass or LCI. |
| c4u-tablets | standard | Chemist4U, Paracetamol500mg32Tablets product offer, dated snapshot2026-11-26, https://www.chemist-4-u.com/paracetamol-tablets-500mg-32-tablets | Actual online tablet offer, pharmacist check and delivery case; no claim it matches PL43461/0121 or proves transactions/materials. |
| c4u-terms | standard | Chemist4U, Our Policies, delivery/returns/cancellations/payment clauses, dated snapshot2026-11-26, https://www.chemist-4-u.com/our-policies | Merchant contract case for failures, repeat delivery, returns and payment; prescription-specific terms are not applied to all goods, and no legal/compliance certification follows. |

