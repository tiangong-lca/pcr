---
pcr_id: pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.mail-order-or-internet-retail-trade-services-of-office-machinery-and-equipment-includin-0b010692
language: en-US
status: candidate
sync_with: pcr.zh-CN.md
---

# Goods-inclusive Internet retail of manual two-hole office paper punches

## 1. Scope and Applicability

Apply scope_gate, retail_gate, configuration_work and source_contract together. This is a substantive product class and specified online route; case facts cannot establish another configuration or merchant activity. All duties below apply to actual source instances, not just the final product name.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.mail-order-or-internet-retail-trade-services-of-office-machinery-and-equipment-includin-0b010692 |
| classification_refs | CPC 3.0 62383; narrower; goods45160 within451 |
| covered_products | New factory-assembled manually lever-operated two-hole desktop office paper punches, with steel cutting mechanism, metal or polymer handle/body, actual guide, base and confetti collector. Online order by the final office user, courier delivery, actual payment and responsible return histories. No brand restriction. |
| excluded_products | Powered/battery punches, industrial perforators, craft single-hole tools, spare cutters sold alone, furniture, used/refurbished goods, wholesale for resale, physical-store order/pickup, rental and post-release ordinary paper punching. No claim of whole62383 coverage. |
| representative_product | Rapesco827 PF827AB1 and Egan Reid HT00038 are construction/channel cases only. Manufacturer steel cutters, pressed handles, rubber base and tray are not a pure-steel BOM. Capacity and dimensions are descriptive case specifications, never default measured lot values. |
| production_route | Complete original manufacture and original packing -> supplier dispatch -> inbound movement -> retailer or supplier fulfilment custody -> online transaction -> courier qualified handover -> original-entitlement observation and responsible returns/corrections. |
| market_state | New unused complete assembled original at initial acceptance, with configuration-specific functional mechanism and all supplied members; returned, lost, opened and discarded states retain their own identities. |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Goods-inclusive Internet retail fulfilment of a complete manual two-hole office paper punch |
| How much | One final-valid original purchase entitlement, 1 Item(s) |
| How well | Matched declared configuration delivered complete and conforming; a retained conforming replacement fulfils the same entitlement once |
| How long or cycle | One initial retail fulfilment cycle through policy-clock closure and known claim closure under c_clock, with late-event version corrections |
| reference_flow_link | retail_service |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Goods-inclusive Internet retail fulfilment of a complete manual two-hole office paper punch |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | Item(s) |
| Required qualifiers | actual class/configuration/BOM/revision and paper-capacity basis; original and final-entitlement IDs; actual manufacture/packing/source gates; goods-inclusive boundary; customer office function/channel; supplier/retailer/carrier/receiver/period; measured mass and volume states; native B/D/A/X and beneficiary ownership; applicable policy clocks and known claims; identity and data gaps |

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| m_reference | retail_service | Number of items | Item(s) | Only c_reference defines final Count Q. Internal native A, stock counts and vectors are independent, never forced to1. |
| m_native | all other rows |  |  | Use each card native unit with c_source; 1000kg=1t, 3600s=1h, 1000000000byte=1GB. Measured parcel/object mass is never replaced by catalogue approximate weight; record actual moisture, tare, temperature and configuration. Unknown conversion remains incomplete. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Complete original manufacture from raw-material acquisition to actual supplier-dispatch gate, including all original parts and original packing; foreground custody starts at actual dispatch, not zero-burden goods receipt. |
| starting_condition_role | Goods-inclusive upstream interface plus physical retail collection boundary |
| product_classification_scope | Narrower online retail service subset62383 for manually operated office perforating machines of45160 within451; actual office function and channel required. |
| recursive_input_rule | Do not insert the final retail service recursively for internal transfers or returns. Each actual original source retains its manufacture vector and paired movements; no new manufacture on re-entry. |
| upstream_dataset_requirement | Exact actual object/configuration/state and source gate, source hash, native denominator D and full resource boundary under source_contract; complete original and its included parts never coexist as additive inputs. |
| disclosure | Declare goods-inclusive scope, dispatch/receipt/handover gates, all original source histories, actual policies and clocks, resource owners, source boundaries and incomplete identities. This methodology is prospective eligibility, not evidence of merchant compliance or actual transactions. |

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| scope_gate | retail | Eligibility requires an actual two-hole desktop lever paper-punch mechanism intended for office filing. Stratify by cutting capacity with its paper grammage, hole diameter/spacing, mechanism, material/BOM, manufacturer revision, original packing, supply location and route. Brands are traceability fields. Do not equate unlike capacities/configurations; retain every source instance independently, including failed predecessors unlike the final object. | rapesco; un-cpc |
| retail_gate | retail | Include actual manufacture of every responsible original, inbound/last-mile/reverse/redelivery freight, storage, picking, packing, online browsing/order/payment authorisation/capture/settlement/failure/cancellation/reversal/refund/dispute, manual support and responsible return preparation. Include supplier drop-shipping under the same owner map. Physical qualified handover ends retail stock custody even while entitlement observation continues. Ordinary downstream use, normal customer packing disposal and manufacturer-only post-use warranty are outside; actual original-order retailer support later corrects the original pool. Financial refund alone proves neither physical fate nor failure of a retained conforming fulfilment. | egan-contract; egan-delivery |
| configuration_work | retail | No assembly, programming or commissioning is required for admitted factory-assembled manual products. Inspect original member count, identity, visible state and mechanism without use at receiving and pre-dispatch. Any actual retailer adjustment, demonstration or paper punching test remains responsible foreground: person-time and workplace in merchant_work, tested original state/history in cp_goods, dry paper mass in test_paper, whole confetti/sheet waste in waste_paper. Do not claim untouched/new state after an unrecorded test. Repair, lubrication, coating or new component replacement requires an explicitly amended inventory before applicability; unknown occurrence is incomplete. | rapesco |
| source_contract | retail |Each concrete exchange instance requires its actual object, owner/provider, configuration, stage start/end, raw native source total B and denominator D, exact source model AND hash, and response AND receipt. A complete original owns steel cutting parts, body, springs, rubber/polymer base, tray, guide, finish, supplied accessories, conversion losses and original packing through dispatch. Its matching upstream profile must cover actual metal forming/hardening/finishing and polymer/rubber forming plus assembly when present; unsupported detailed routes are gaps, not assumed defaults. Any profile gap blocks a complete dataset. Separate complete original/asset profiles from only dated true replacement scopes. Each service below is one bounded native-unit activity with a complete independently inspectable resource profile, never a fee proxy. Actual third-party contracts required only where contracted; owned operations need real owner and equivalent resource evidence. No unidentified omnibus service or Item(s) substitute for h/kg/tkm. Maintain one physical resource/asset-component/interval owner map across ALL cards and providers: compute, storage and network profiles exclude one another’s already characterized components, manual workers exclude carrier/warehouse workers already inside their source, and separate input scopes are removed from complete profiles before use. Source-contained electricity/capital/printing/transport/treatment must not be added again. | rapesco |
| packing_gate | retail | Admitted added packing is corrugated fibreboard box, dry pressure-sensitive paper tape and finished printed paper self-adhesive shipping-label assembly with siliconized paper release liner; original factory packing remains in goods only. Each actual paper/tape/adhesive construction must match its source instance. Other added packing or wet-activated tape requires an explicit inventory amendment first. Label source owns substrate, adhesive, liner, ink and actual printing energy/capital/rejects before signed finished-label acceptance at the fulfilment packing station. Customer new return-label printing follows the same gate and source rule; no second manufacture for reused packing. After that gate, foreground owns unused label rejects, peeled liners and actual removed labels; still-attached labels/tape remain in their physical carrier. Label assembly source mass includes liner; transported parcel mass excludes removed liner. | egan-contract |
| identity_and_function | retail | The following identity, function and exclusions jointly constrain every inventory row, source and protocol: canonical_pcr_id: pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.mail-order-or-internet-retail-trade-services-of-office-machinery-and-equipment-includin-0b010692; classification_refs: CPC 3.0 62383; narrower; goods45160 within451; covered_products: New factory-assembled manually lever-operated two-hole desktop office paper punches, with steel cutting mechanism, metal or polymer handle/body, actual guide, base and confetti collector. Online order by the final office user, courier delivery, actual payment and responsible return histories. No brand restriction.; excluded_products: Powered/battery punches, industrial perforators, craft single-hole tools, spare cutters sold alone, furniture, used/refurbished goods, wholesale for resale, physical-store order/pickup, rental and post-release ordinary paper punching. No claim of whole62383 coverage.; representative_product: Rapesco827 PF827AB1 and Egan Reid HT00038 are construction/channel cases only. Manufacturer steel cutters, pressed handles, rubber base and tray are not a pure-steel BOM. Capacity and dimensions are descriptive case specifications, never default measured lot values.; production_route: Complete original manufacture and original packing -> supplier dispatch -> inbound movement -> retailer or supplier fulfilment custody -> online transaction -> courier qualified handover -> original-entitlement observation and responsible returns/corrections.; market_state: New unused complete assembled original at initial acceptance, with configuration-specific functional mechanism and all supplied members; returned, lost, opened and discarded states retain their own identities.; what: Goods-inclusive Internet retail fulfilment of a complete manual two-hole office paper punch; how_much: One final-valid original purchase entitlement, 1 Item(s); how_well: Matched declared configuration delivered complete and conforming; a retained conforming replacement fulfils the same entitlement once; how_long_or_cycle: One initial retail fulfilment cycle through policy-clock closure and known claim closure under c_clock, with late-event version corrections; reference_flow_link: retail_service | un-cpc; rapesco; egan-product; egan-contract; egan-delivery |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| retail | Goods-inclusive Internet retail of manual two-hole office paper punches | required | all actual class-qualified online fulfilment | foreground | retail_service |

### Process: Internet retail (`retail`)

#### Inputs

##### Product flows

###### Complete new manual two-hole office paper punch in original factory packing (`goods`)

One intact configuration-specific whole original; c_goods owns all original parts, manufacture and packing. Instantiate unlike originals separately.

- Selected flow: Complete new manual two-hole office paper punch in original factory packing
- Flow property / unit: Number of items / Item(s)
- Amount rule: A_goods/Q
- Value mode: foreground_record
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: collected_record
- Collection protocol: `cp_goods`
- Sources: `rapesco`

###### Parcel freight transport service (`freight`)

One actual carrier/mode/configuration/segment service; c_transport fixes native activity and a_drivers its full running/dwell/empty/capital resources.

- Selected flow: Parcel freight transport service
- Flow property / unit: Transport activity / tkm
- Amount rule: A_freight/Q
- Value mode: foreground_record
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: collected_record
- Collection protocol: `cp_transport`
- Sources: `egan-contract`; `egan-delivery`

###### Order-processing compute service (`compute`)

One actual configured computing activity; includes browsing and all actual payment/order event types. Derive A in core*h from actual CPU core-seconds/3600, independently of compute resource shares.

- Selected flow: Order-processing compute service
- Flow property / unit: Compute activity / core*h
- Amount rule: A_compute/Q
- Value mode: foreground_record
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: collected_record
- Collection protocol: `cp_digital`
- Sources: `egan-contract`; `egan-delivery`

###### Order-record data storage service (`storage`)

One actual configured storage activity, measured retained bytes over actual half-open hours, including failures/refunds and required retention.

- Selected flow: Order-record data storage service
- Flow property / unit: Storage activity / byte*h
- Amount rule: A_storage/Q
- Value mode: foreground_record
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: collected_record
- Collection protocol: `cp_digital`
- Sources: `egan-contract`; `egan-delivery`

###### Order-data network transmission service (`network`)

One actual network path/configuration, actual transferred bytes/1000000000; retransmission included, reserved standing resource allocation independent under a_drivers.

- Selected flow: Order-data network transmission service
- Flow property / unit: Data quantity / GB
- Amount rule: A_network/Q
- Value mode: foreground_record
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: collected_record
- Collection protocol: `cp_digital`
- Sources: `egan-contract`; `egan-delivery`

###### Retail administration and fulfilment work service (`merchant_work`)

One responsible owner/configuration work-hour, measured person-seconds/3600, including support, picking, packing and responsible customer return preparation. Full workplace and devices are source_contract resources, not wages; transport/storage profiles exclude these same workers.

- Selected flow: Retail administration and fulfilment work service
- Flow property / unit: Time / h
- Amount rule: A_merchant_work/Q
- Value mode: foreground_record
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: collected_record
- Collection protocol: `cp_work`
- Sources: `egan-contract`; `egan-delivery`

###### Packaged-goods storage service (`warehouse`)

One actual storage zone/configuration, actual occupied plus reserved union volume-time, from receipt through dispatch/actual return custody only. Full premises/handling assets under a_drivers; workers in merchant_work once.

- Selected flow: Packaged-goods storage service
- Flow property / unit: Volume time / m3*h
- Amount rule: A_warehouse/Q
- Value mode: foreground_record
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: collected_record
- Collection protocol: `cp_warehouse`
- Sources: `egan-contract`; `egan-delivery`

###### Corrugated fibreboard shipping box (`box`)

Actual new added box at signed finished-box acceptance; full paperboard, glue and conversion source. Actual original packing never repeats here.

- Selected flow: Corrugated fibreboard shipping box
- Flow property / unit: Mass / kg
- Amount rule: A_box/Q
- Value mode: foreground_record
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: collected_record
- Collection protocol: `cp_packing`
- Sources: `egan-contract`; `egan-delivery`

###### Dry pressure-sensitive paper packaging tape (`tape`)

Actual new as-supplied complete paper/adhesive assembly, no activation water. Supplier construction and actual liner presence must be recorded; admitted tape is linerless.

- Selected flow: Dry pressure-sensitive paper packaging tape
- Flow property / unit: Mass / kg
- Amount rule: A_tape/Q
- Value mode: foreground_record
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: collected_record
- Collection protocol: `cp_packing`
- Sources: `egan-contract`; `egan-delivery`

###### Finished printed paper self-adhesive shipping-label assembly with siliconized paper liner (`label`)

Actual new fully printed accepted assembly including liner. Complete printing source owns preacceptance losses; foreground postacceptance member fates use c_stock.

- Selected flow: Finished printed paper self-adhesive shipping-label assembly with siliconized paper liner
- Flow property / unit: Mass / kg
- Amount rule: A_label/Q
- Value mode: foreground_record
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: collected_record
- Collection protocol: `cp_packing`
- Sources: `egan-contract`; `egan-delivery`

###### Uncoated dry office test paper (`test_paper`)

Only actual responsible mechanism-test paper; measure dry-basis mass and actual grammage, with whole confetti and remaining sheet retained together as waste_paper. No default test sheets per unit.

- Selected flow: Uncoated dry office test paper
- Flow property / unit: Mass / kg
- Amount rule: A_test_paper/Q
- Value mode: foreground_record
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: collected_record
- Collection protocol: `cp_packing`
- Sources: `egan-contract`; `egan-delivery`

###### Treatment service for discarded complete manual two-hole office paper punch (`treat_punch`)

One actual receiver/stage treatment of this exact carrier, quantity actually accepted at this stage under c_stock; complete source profile excludes separately owned freight.

- Selected flow: Treatment service for discarded complete manual two-hole office paper punch
- Flow property / unit: Mass / kg
- Amount rule: A_treat_punch/Q
- Value mode: foreground_record
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: collected_record
- Collection protocol: `cp_waste`
- Sources: `egan-contract`; `egan-delivery`

###### Treatment service for discarded corrugated fibreboard box with actually attached shipping label and tape (`treat_board`)

One actual receiver/stage treatment of this exact carrier, quantity actually accepted at this stage under c_stock; complete source profile excludes separately owned freight.

- Selected flow: Treatment service for discarded corrugated fibreboard box with actually attached shipping label and tape
- Flow property / unit: Mass / kg
- Amount rule: A_treat_board/Q
- Value mode: foreground_record
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: collected_record
- Collection protocol: `cp_waste`
- Sources: `egan-contract`; `egan-delivery`

###### Treatment service for separated siliconized paper label release liner (`treat_liner`)

One actual receiver/stage treatment of this exact carrier, quantity actually accepted at this stage under c_stock; complete source profile excludes separately owned freight.

- Selected flow: Treatment service for separated siliconized paper label release liner
- Flow property / unit: Mass / kg
- Amount rule: A_treat_liner/Q
- Value mode: foreground_record
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: collected_record
- Collection protocol: `cp_waste`
- Sources: `egan-contract`; `egan-delivery`

###### Treatment service for discarded unattached printed self-adhesive paper shipping label (`treat_label`)

One actual receiver/stage treatment of this exact carrier, quantity actually accepted at this stage under c_stock; complete source profile excludes separately owned freight.

- Selected flow: Treatment service for discarded unattached printed self-adhesive paper shipping label
- Flow property / unit: Mass / kg
- Amount rule: A_treat_label/Q
- Value mode: foreground_record
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: collected_record
- Collection protocol: `cp_waste`
- Sources: `egan-contract`; `egan-delivery`

###### Treatment service for separated dry pressure-sensitive paper packaging tape (`treat_tape`)

One actual receiver/stage treatment of this exact carrier, quantity actually accepted at this stage under c_stock; complete source profile excludes separately owned freight.

- Selected flow: Treatment service for separated dry pressure-sensitive paper packaging tape
- Flow property / unit: Mass / kg
- Amount rule: A_treat_tape/Q
- Value mode: foreground_record
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: collected_record
- Collection protocol: `cp_waste`
- Sources: `egan-contract`; `egan-delivery`

###### Treatment service for discarded uncoated office test paper including punch confetti (`treat_paper`)

One actual receiver/stage treatment of this exact carrier, quantity actually accepted at this stage under c_stock; complete source profile excludes separately owned freight.

- Selected flow: Treatment service for discarded uncoated office test paper including punch confetti
- Flow property / unit: Mass / kg
- Amount rule: A_treat_paper/Q
- Value mode: foreground_record
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: collected_record
- Collection protocol: `cp_waste`
- Sources: `egan-contract`; `egan-delivery`

#### Outputs

##### Product flows

###### Goods-inclusive Internet retail fulfilment of a complete manual two-hole office paper punch (`retail_service`)

One final-valid fulfilment under c_reference; all original failures remain in numerator.

- Selected flow: Goods-inclusive Internet retail fulfilment of a complete manual two-hole office paper punch
- Flow property / unit: Number of items / Item(s)
- Amount rule: 1 Item(s)
- Value mode: calculated_value
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: collected_record
- Collection protocol: `cp_goods`
- Sources: `egan-contract`; `egan-delivery`

##### Waste flows

###### Discarded complete manual two-hole office paper punch (`waste_punch`)

Physical net newly generated carrier G under c_stock, not gross redispatch. Custody QA exchange only, no second treatment background; actual treatment is treat_punch. Instantiate real attached/separated states separately.

- Selected flow: Discarded complete manual two-hole office paper punch
- Flow property / unit: Mass / kg
- Amount rule: G_waste_punch/Q
- Value mode: foreground_record
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: collected_record
- Collection protocol: `cp_waste`
- Sources: `egan-contract`; `egan-delivery`

###### Discarded corrugated fibreboard box with actually attached shipping label and tape (`waste_board`)

Physical net newly generated carrier G under c_stock, not gross redispatch. Custody QA exchange only, no second treatment background; actual treatment is treat_board. Instantiate real attached/separated states separately.

- Selected flow: Discarded corrugated fibreboard box with actually attached shipping label and tape
- Flow property / unit: Mass / kg
- Amount rule: G_waste_board/Q
- Value mode: foreground_record
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: collected_record
- Collection protocol: `cp_waste`
- Sources: `egan-contract`; `egan-delivery`

###### Separated siliconized paper label release liner (`waste_liner`)

Physical net newly generated carrier G under c_stock, not gross redispatch. Custody QA exchange only, no second treatment background; actual treatment is treat_liner. Instantiate real attached/separated states separately.

- Selected flow: Separated siliconized paper label release liner
- Flow property / unit: Mass / kg
- Amount rule: G_waste_liner/Q
- Value mode: foreground_record
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: collected_record
- Collection protocol: `cp_waste`
- Sources: `egan-contract`; `egan-delivery`

###### Discarded unattached printed self-adhesive paper shipping label (`waste_label`)

Physical net newly generated carrier G under c_stock, not gross redispatch. Custody QA exchange only, no second treatment background; actual treatment is treat_label. Instantiate real attached/separated states separately.

- Selected flow: Discarded unattached printed self-adhesive paper shipping label
- Flow property / unit: Mass / kg
- Amount rule: G_waste_label/Q
- Value mode: foreground_record
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: collected_record
- Collection protocol: `cp_waste`
- Sources: `egan-contract`; `egan-delivery`

###### Separated dry pressure-sensitive paper packaging tape (`waste_tape`)

Physical net newly generated carrier G under c_stock, not gross redispatch. Custody QA exchange only, no second treatment background; actual treatment is treat_tape. Instantiate real attached/separated states separately.

- Selected flow: Separated dry pressure-sensitive paper packaging tape
- Flow property / unit: Mass / kg
- Amount rule: G_waste_tape/Q
- Value mode: foreground_record
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: collected_record
- Collection protocol: `cp_waste`
- Sources: `egan-contract`; `egan-delivery`

###### Discarded uncoated office test paper including punch confetti (`waste_paper`)

Physical net newly generated carrier G under c_stock, not gross redispatch. Custody QA exchange only, no second treatment background; actual treatment is treat_paper. Instantiate real attached/separated states separately.

- Selected flow: Discarded uncoated office test paper including punch confetti
- Flow property / unit: Mass / kg
- Amount rule: G_waste_paper/Q
- Value mode: foreground_record
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: collected_record
- Collection protocol: `cp_waste`
- Sources: `egan-contract`; `egan-delivery`

## 7. Allocation and Co-product Handling

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| a_layers | retail | For every source stage/component use exactly one path. Preserve directly target-attributed amount T. If B is a gross source pool, subtract ALL beneficiaries disjoint measured direct parts before allocating its residual: R=B-sum_j direct_j; X_target=T+R*w_target/sum_j w_j. If B is evidenced residual use R=B without another subtraction. Same-layer native units, full beneficiary set and nonnegative reconciliation required. Missing/zero driver with positive R is open liability, never zero. Already target-attributed amounts receive no second share. No revenue/fee allocation or co-product credit; real recovered products retain recorded amounts and treatment with zero avoided-production credit. |  |
| a_drivers | retail |Fix component drivers before data collection: manual work active person-seconds; workstation operating electricity measured device watt-seconds and residual occupied area*time; premises operating heat/cooling/water/cleaning/waste by served area*time; warehouse conditioned storage by occupied plus reserved nonoverlapping m3*h; digital compute by measured CPU core-seconds, storage byte*h, network bytes for operation and reserved bandwidth*time for standing. Payment operations retain actual operation types and timings. Freight running by measured parcel tonne-km; dwell/handling by occupied volume*time; empty-return resources by previous loaded-tour beneficiaries mass-distance; reserved unused tour capacity by booked mass-capacity*time. Capital by actual capacity-equivalent reserved lifetime exposure/(actual available capacity*actual lifetime); union overlapping occupied/reserved/idle intervals, add only genuinely unreserved occupancy. Include all beneficiaries and unused capacity once. Service-native A never receives these capital fractions; resource X alone does. Manufacturing material components use actual dry constituent mass; conversion operating residuals use metered machine active seconds and standing uses reserved machine-capacity*time. Thermal batch residuals use measured charge enthalpy from actual mass/composition/temperature/phase, never an assumed temperature or specific heat. Printing substrate/adhesive/ink use direct measured mass first; printing-operation residuals use actual machine active seconds across all same-source jobs. Printing capital uses actual capacity-equivalent lifetime exposure. Keep conversion rejects/co-products as measured disjoint original members. Apply the manufacturing hierarchy once: first attribute measured direct components; next assign each residual operating/standing/thermal pool to its actual batch/job using the machine-seconds/reserved-capacity/enthalpy drivers above; only then split an unavoidable within-job common residual among jointly produced accepted co-outputs by their dry accepted masses. The mass split does not replace the preceding batch/job driver or reallocate a direct component. Reject burdens stay in the original job pool; zero-yield positive resources remain open. These fixed upstream drivers and all beneficiaries must be inspectable in goods/packing profiles. |  |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_goods | retail | goods; retail_service | original and entitlement history | original_id; final_entitlement_id; actual configuration/BOM/revision; original members/packing; office function; state at receipt/dispatch/handover; source B/D/model/hash; movement/custody; acceptance/refusal/replacement; policy/clock; loss/stock |Scan individual/lot IDs and count complete configurations at each actual gate; inspect and photograph member list without unrecorded test. Reconcile supplier/retailer/customer/receiver signed records and actual contract versions. per reference flow; apply listed rules then divide Q once  c_reference; c_clock; c_goods; c_stock | Item(s) | Each original, event and correction | Complete declared pool period plus linked original corrections; lifetime coverage where capital | Every actual owner/site/provider/customer-responsible stage | per reference flow | Signed raw logs AND original receipts AND calibration AND source hashes; q_complete absence evidence; no missing=zero |
| cp_transport | retail | freight | segment and tour record | movement_id; paired IDs; carrier/mode/vehicle; weighed gross/tare/contents/direct/common packing; GPS km; loaded/empty/dwell; all beneficiaries; capacity/lifetime; native B/D/A/X |Calibrated scale at each changed parcel state; carrier signed scans and GPS/route logs per segment; verify actual carrier contract and complete profile, not charged shipping fee. per reference flow; apply listed rules then divide Q once  c_transport; a_layers; a_drivers; c_source | kg; km; tkm | Each segment and empty tour | Complete declared pool period plus linked original corrections; lifetime coverage where capital | Every actual owner/site/provider/customer-responsible stage | per reference flow | Signed raw logs AND original receipts AND calibration AND source hashes; q_complete absence evidence; no missing=zero |
| cp_digital | retail | compute; storage; network | native digital metering | event/request_id; order/beneficiary; operation type; provider/configuration; CPU core-seconds; bytes stored/retention intervals; transmitted bytes; reservations; technical core mappings; component B/D/A/X; source models/hashes |Export actual provider counters and configuration logs for browsing, order, payment authorisation/capture/settlement/cancellation/reversal/refund/failure/dispute; reconcile merchant and payment-provider event IDs. Map vCPU to physical capacity only using measured provider equivalence, not assumed 1:1. per reference flow; apply listed rules then divide Q once  a_layers; a_drivers; c_source | core*h; byte*h; GB | Each event and metered interval | Complete declared pool period plus linked original corrections; lifetime coverage where capital | Every actual owner/site/provider/customer-responsible stage | per reference flow | Signed raw logs AND original receipts AND calibration AND source hashes; q_complete absence evidence; no missing=zero |
| cp_work | retail | merchant_work | responsible manual work | person/task_id; start/end; active seconds; owner/site; all beneficiary tasks; equipment/space intervals; operating B/D; capital full lifetime/capacity; source profile and hash; customer preparation |Dated task time logs, observer cross-check and calibrated workplace submeters; survey actual equipment, floor area and shared/landlord systems. Separate simultaneous persons from mapped asset intervals. Retain real customer responsible return printing/packing work and resources once. per reference flow; apply listed rules then divide Q once  a_layers; a_drivers; c_source | h | Each person-task and meter interval | Complete declared pool period plus linked original corrections; lifetime coverage where capital | Every actual owner/site/provider/customer-responsible stage | per reference flow | Signed raw logs AND original receipts AND calibration AND source hashes; q_complete absence evidence; no missing=zero |
| cp_warehouse | retail | warehouse | physical storage cells | zone_id; original/member; dimensions measured m; volume m3; occupied/reserved half-open h; all beneficiaries; temperature; actual facility B/D/X; capacity/lifetime |Measure packaged object occupied bounding dimensions and assigned storage-cell capacity with calibrated ruler/zone plan; timestamp actual custody scans and reservation records. No customer post-release storage. Supplier drop-shipping retains actual source warehouse evidence. per reference flow; apply listed rules then divide Q once  a_layers; a_drivers; c_source; c_stock | m3*h | Each custody/reservation interval | Complete declared pool period plus linked original corrections; lifetime coverage where capital | Every actual owner/site/provider/customer-responsible stage | per reference flow | Signed raw logs AND original receipts AND calibration AND source hashes; q_complete absence evidence; no missing=zero |
| cp_packing | retail | box; tape; label; test_paper | new material member ledger | member/lot_id; actual material/adhesive/liner/grammage; owner/printing gate; supplier source B/D/model/hash; accepted/new/reused/rejected masses; moisture/tare; label peeled/attached/removed; test event; opening_unused; new_receipts; transfers_in; first_use; causal_unused_discard; transfers_out; closing_unused; original_member/source/owner; source_state_change; target_entitlement |Calibrated batch scale with counted per-member tare; measure actual moisture/dry basis for paper, retained supplier actual composition. Weigh assembly before peeling and liner after; sign finished-print acceptance at packing station. Identify onsite/outsourced/customer print owner and all same-source print beneficiaries before any residual allocation. per reference flow; apply listed rules then divide Q once  packing_gate; c_source; c_stock; a_layers Record opening unused, new receipts, paired transfers in/out, first use, causal unused discard and closing unused by original member/source and owner. Reconcile opening_unused+new_receipts+transfers_in=first_use+causal_unused_discard+transfers_out+closing_unused in the same original supply-equivalent kg; independently measured state changes reconcile separately, not as consumption. Link each first-use/discard entry to its target entitlement, carry unused vectors to the next owner/period, and exclude previously charged reuse. These fields and this aggregation are mandatory under c_amounts. | kg | Each new/reused/rejected lot and test | Complete declared pool period plus linked original corrections; lifetime coverage where capital | Every actual owner/site/provider/customer-responsible stage | per reference flow | Signed raw logs AND original receipts AND calibration AND source hashes; q_complete absence evidence; no missing=zero |
| cp_waste | retail | all waste and treatment rows | carrier generation and treatment stages | origin/member_id; parent-child; actual composition/state; receiver/permit/process; opening/new/reentry/transfers/closing/loss; stage accepted/rejected kg; partial fate; treatment B/D/A/X; freight owner |Calibrated tare/gross weighs at generation and each custody/receiver gate; signed receiver weighbridge and stage logs including rejection/partial treatment. Trace original factory packing by its real construction: instantiate separate exact carrier if unlike listed carriers; no invented homogeneous material for a composite. Physical movement output is custody QA only; treatment inputs own actual treatment once. per reference flow; apply listed rules then divide Q once  c_stock; a_layers; a_drivers; c_source | kg | Each origin, movement and treatment stage | Complete declared pool period plus linked original corrections; lifetime coverage where capital | Every actual owner/site/provider/customer-responsible stage | per reference flow | Signed raw logs AND original receipts AND calibration AND source hashes; q_complete absence evidence; no missing=zero |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| c_reference | retail_service | Q=sum_e v_e only after every entitlement outcome and applicable claim clock is resolved. v_e=1 only for finally retained conforming complete fulfilment; v_e=0 only for evidenced final cancellation or refusal without retained fulfilment. An unresolved outcome has v_e=unknown, not zero: retain its entitlement, full resources and open liability, and do not declare a complete Q or final per-reference result. Replacement dispatches never add Q. Fixed final configuration axis e is distinct from every original object o and approved amendments. Preserve zero-Q positive-resource strata; portfolio=sum all attributable original numerators/sum Q, not a mean discarding zero-Q strata. | v_e; entitlement_id | Q |  |
| c_clock | retail_service | At order creation retain each applicable actual dated retailer policy, customer type, lawful agreed exception and responsibility. For every return/cancellation/shortage/damage notice clock record trigger timestamp, duration, calendar/working-day unit, holidays and timezone; compute all cutoffs and use their latest, then close only after every known original claim and physical responsible movement is reconciled. Conflicting/unknown clocks remain incomplete; no case seven-day/15-year guarantee default. Ordinary downstream warranty is not a retail stock clock; later responsible events reopen versioned original liabilities. | policy; trigger; duration; calendar; timezone; claims | Closed entitlement observation |  |
| c_goods | goods | Count new originals N by immutable original/configuration/lot. For every native resource component k, original vector W_ok=B_ok/D_o from its exact complete source at supplier dispatch; D_o independently measured accepted originals. Assign the whole vector once to the final entitled original or causally failed/lost original, retaining inherited vectors through internal transfer/return. Opening/closing unsold and externally transferred originals carry their full vector to their true owner, never a target sale by assumption. A jointly sourced undivided vector with unresolved responsibility blocks completion; no arbitrary partial manufacture fractions. Manufacturing rejects and yield are inside B,D, never added again. | B_ok; D_o; original_id; ownership | Original-count ledger AND component-native goods vector |  |
| c_source | all service and material inputs | Derive native service activity A_target from raw activity using a_layers independently of resource attribution. For each k derive X_target,k with a_layers/a_drivers from original native B,D. Then f_k=X_target,k/A_target and n=A_target/Q; n*f_k=X_target,k/Q exactly once. For a material source use f_k=B_k/D_native on the original accepted supply-state kg or Item(s) basis, retaining preacceptance rejects in B. The target amount is the first-use or causal-discard quantity defined by c_amounts, including attributable unused opening stock and excluding unconsumed closing/transferred stock; source accepted output D_native is not the target consumption numerator. Never mix provider configurations or apply resource/lifetime fractions to A. Positive X with A=0 or Q=0 is retained open numerator; no complete per-FU result until valid denominator. | B; D; A; X; Q | Native source coefficients AND final amounts |  |
| c_transport | freight | Per actual movement segment A=sum(parcel gross measured kg/1000*GPS/dispatch-log km); kg includes actually carried goods and attached packing only. Record temperature/moisture/tare; manufacturer approximate weight is not measurement. Allocate within mixed parcel: b_i=measured contents_i+direct packing_i; common packing_i=common packing_total*b_i/sum b_j, then parcel share=(b_i+common packing_i)/actual total gross. Positive common mass with zero b is incomplete. Add all attempted, reverse and empty tour resource components through a_drivers; do not multiply another empty-leg factor if source already owns it. | gross_kg; tare; distance; b_i; source_scope | Measured tonne-km AND attributed transport resources |  |
| c_stock | goods and waste | Maintain separate scalar count and native resource-vector balances, not vector=Item(s). For each mutually exclusive retailer/carrier/return custody and original member: opening+new receipt+external reentry+internal in=qualified release+supplier transfer+internal out+new waste generation+closing+documented loss. Pair internal movements; qualified release stops customer stock. For each actual waste carrier: opening held+new generation+external reentry+transfers in=accepted treatment+transfers out+closing held+documented loss. Count new generation once per physical origin; receiver rejection/redispatch is not new waste. Removed label/tape decreases parent carrier and creates only real child; attached contents are never standalone duplicates. Treatment resources use actual stage accepted quantities and partial treatment, not complete-treatment factors per shipment. | member_id; movement_id; custody; generation; accepted_stage; vector | Signed count/mass balances AND resource ownership |  |
| c_amounts | retail | For each card r, A_goods is the count of complete factory-new originals whose inherited manufacture vectors c_goods attributes to this target, including originals released from opening inventory and causally failed/lost originals; a previously booked manufacture vector is carried forward and assigned once, never manufactured again on sale or re-entry, A_box/A_tape/A_label/A_test_paper are the actual native kg first consumed for this target or irreversibly discarded because of this target, including attributable first consumption of unused opening stock with its carried source vector. Newly accepted but unused closing stock and material transferred to another owner retain their unspent vectors and do not enter this target numerator. Keep original factory packing and already charged reused members out of new manufacture; retain their actual handling and transport. Source acceptance fixes the matched source coefficient and native D, not the target consumption amount, A_freight is measured tkm under c_transport, A_compute/A_storage/A_network/A_merchant_work/A_warehouse are independently metered native activities under their cards and a_layers, and A_treat_carrier is actual stage-accepted kg under c_stock. G_waste_carrier is net new physical-origin generation under c_stock, exclusive of transfers/reentry. Card amount is its native numerator/Q once; source resource coefficients use c_source. Never equate scalar count with resource vectors. | native_card_numerators; Q | Native card amounts per reference flow |  |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| q_identity | retail | Every actual flow instance, including final reference, needs exact direct official flow identity with EN/ZH name, state/status, direction/type/property/unit and compartment when elementary, response and receipt hashes. Current concrete flow identities are unbound; complete each manifest condition before calling any dataset complete. Count support binds only property and unit group. | Exact raw response AND receipt AND source hash per unique instance |
| q_complete | retail | For each whole-object/service profile enumerate and reconcile actual electricity, heat, fuel, water, cleaning, sanitary, refrigerants/emissions, consumables, capital, maintenance, losses, waste and provider subcontracts through all stages. Determine occurrence/absence from full-period signed owner ledger, invoices, meter intervals and facility/equipment survey including landlord/shared/standby systems. Absence requires evidence; missing quantities, D, policy, route, identity or provider profile are unknown, never zero. Candidate foreground quantities may remain uncollected; methods and drivers may not remain optional. | Coverage matrix; calibrated meter certificates; component ledgers; source models AND hashes |
| q_time | retail | Declare actual full pool period before collection, all sites/providers/timezones and half-open intervals; union overlaps by event/asset/person/capacity-cell ID. Reconcile raw totals to ledgers and opening/closing positions. Keep uncertainty bounds from instrument precision, missingness, source representativeness and alternate actual configurations separately; no fabricated defaults or fee proxies. | Period declaration; interval reconciliation; uncertainty register |

## 9. Validation Rules

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| v_qualifiers | retail | Record every Required qualifier in dataset metadata/process notes/reference comment or equivalent fields. Check row/protocol/source IDs resolve, actual instance identity matches names/types/states/units, bilingual obligations preserved, single normalization, complete source ownership and all balances. Any unresolved identity/data/clock/source or positive-resource zero denominator makes dataset incomplete; candidate methodology is not compliance approval. |  |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | unit_process |
| downstream_use | secondary_dataset; background_dataset |
| allowed_use | Declared class/configuration-specific goods-inclusive retail comparison with matched function, gates and source boundaries |
| excluded_use | Whole-leaf coverage; product use-life claims; retailer/legal/scientific certification; equivalence of unlike configurations; complete results with unbound identities |
| required_metadata | All Required qualifiers; actual original and final configuration axes; raw B/D/A/X/Q and source hashes |
| required_quality_disclosure | Coverage/absence evidence, open liabilities, identity gaps, clocks, measurement uncertainty and source representativeness |
| update_trigger | Actual product/material/route/provider/policy/source change or late original event |

## 11. Data Sources

| Source id | Type | Reference | Used for |
| --- | --- | --- | --- |
| un-cpc | official_guidance |UN CPC3.0 62383 and45160; https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/62383 ; https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/45160; 62383 snapshot 2026-11-25T03:29:27.158Z SHA256 bd8ff30802c3b74672b4e9057da95bade03c7150aa3a7050ba72e6a0d6031986; 45160 snapshot 2026-11-26T07:28:28.984945+00:00 SHA256 ab2e128c9a92363450074213f9bc2da0ffc674897e9c89438ced36b8a14e42cb | Official leaf related-goods451 and perforating-machine scope; supports classification interpretation, not LCI quantities |
| rapesco | standard |Rapesco827 PF827AB1 manufacturer specification; https://rapesco.com/product/827-2-hole-metal-punch-black/; snapshot 2026-11-26T07:25:40.736937+00:00; SHA256 c0b4da1e767ec2574040d44f7cde574e0f69d99759672874920e7d0f31daf61b | Manufacturer case construction/function only; no pure-metal BOM or measured lot mass |
| egan-product | standard |Egan Reid HT00038 product specification; https://www.eganreid.co.uk/rapesco-827-2-hole-metal-punch-black-pf827ab1--5; snapshot 2026-11-26T07:27:49.218476+00:00; SHA256 918a2947239f5acc97775fef192c0efcb0387017c338fbb507278599f642e63d | Same original office-product retail case; merchant size/weight listings are not calibration records |
| egan-contract | standard |Egan Reid Conditions of Sale clauses3-7,9; https://www.eganreid.co.uk/terms-conditions; snapshot 2026-11-26T07:29:01.760210+00:00; SHA256 5af4a921a5073b823178aee5e412c0c59adb7ae418649944fb99377fee8c5e71 | Case transaction/payment/title/delivery/returns responsibility; dated merchant conditions, not legal advice or class default; seven calendar/working-day wording requires actual contract clock reconciliation |
| egan-delivery | standard |Egan Reid Delivery & Returns; https://www.eganreid.co.uk/delivery-and-returns; snapshot 2026-11-26T07:29:20.273281+00:00; SHA256 d043cc607f47ec0198ef90352196888f9ce92d1dbbccee90cf0771d2af890716 | Case delivery, supplier-direct and return notification; no actual order/carrier/quantity proof |

