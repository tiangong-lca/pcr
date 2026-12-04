---
pcr_id: pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.mail-order-or-internet-retail-trade-services-of-computers-and-packaged-software
language: en-US
status: candidate
sync_with: pcr.zh-CN.md
---

# Goods-inclusive Internet retail of ARM-SoC mini desktop computers

## 1. Scope and Applicability

Apply scope_gate, retail_gate, configuration_work and source_contract together. This is a substantive product class and specified online route; case facts cannot establish another configuration or merchant activity. All duties below apply to actual source instances, not just the final product name.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.mail-order-or-internet-retail-trade-services-of-computers-and-packaged-software |
| classification_refs | CPC 3.0 62384; narrower |
| covered_products | New factory-standard configured ARM-SoC mini desktop computers with integrated CPU/GPU, unified memory, internal solid-state storage and Ethernet, complete regional cord and original packing, sold by Internet order to final consumers. Brand and model are traceability parameters. |
| excluded_products | Other processor architectures/form factors; custom build-to-order, refurbished, demonstration or used computers; separately sold software/licences, installation/updating, wholesale for resale, store pickup, rental and ordinary downstream use. |
| representative_product | Manufacturer products are construction/function/version evidence cases only, never brand/model/source eligibility. Each configuration needs its own actual release, contract, BOM and measurement; case values are not defaults. |
| production_route | Complete original manufacture and factory packing -> supplier dispatch -> actual inbound or drop-ship movement -> online order/payment and fulfilment custody -> qualified freight handover -> entitlement observation and responsible returns/corrections. |
| market_state | Initially new, unused, complete original configuration; actual assembly/fluid/packing state recorded under configuration_work. Opened, returned, refused, lost and discarded states remain separately traced. |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Goods-inclusive Internet retail fulfilment of complete new ARM-SoC mini desktop computer with original cord and factory packing |
| How much | One final-valid original purchase entitlement, 1 Item(s) |
| How well | Matched declared configuration delivered complete and conforming; a retained conforming replacement fulfils the same entitlement once |
| How long or cycle | One initial retail fulfilment cycle through policy-clock closure and known claim closure under c_clock, with late-event version corrections |
| reference_flow_link | retail_service |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Goods-inclusive Internet retail fulfilment of complete new ARM-SoC mini desktop computer with original cord and factory packing |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | Item(s) |
| Required qualifiers | actual class/configuration/BOM/revision and scope_gate parameters; original and final-entitlement IDs; actual manufacture/packing/source gates; goods-inclusive boundary; customer function/channel; supplier/retailer/carrier/receiver/period; measured mass and volume states; native B/D/A/X and beneficiary ownership; applicable policy clocks and known claims; identity and data gaps |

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
| product_classification_scope | Narrower Internet retail subset of CPC3.0 62384 for the expressly defined goods class, never whole-leaf coverage. Verify final-use purpose and actual online contracting/delivery route. |
| recursive_input_rule | Do not insert the final retail service recursively for internal transfers or returns. Each actual original source retains its manufacture vector and paired movements; no new manufacture on re-entry. |
| upstream_dataset_requirement | Exact actual object/configuration/state and source gate, source hash, native denominator D and full resource boundary under source_contract; complete original and its included parts never coexist as additive inputs. |
| disclosure | Declare goods-inclusive scope, dispatch/receipt/handover gates, all original source histories, actual policies and clocks, resource owners, source boundaries and incomplete identities. This methodology is prospective eligibility, not evidence of merchant compliance or actual transactions. |

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| scope_gate | retail | New factory-standard configured ARM-SoC mini desktop computers with integrated CPU/GPU, unified memory, internal solid-state storage and Ethernet, complete regional cord and original packing, sold by Internet order to final consumers. Brand and model are traceability parameters. Define homogeneous g before collection by manufacturer/site/region, lot/revision, actual composition/manufacturing route, original packing, released storage and acceptance specification. SoC generation and CPU/GPU configuration, memory, SSD, network option, regional power-cord specification, included operating-system entitlement, board/chassis/power supply/cooling BOM, revision, actual source and pack. Do not equate different architectures or capacities. Retain g and actual source/provider/stage pools separately with their own label, release, matched BOM and contract evidence. Brand is traceability; a case proves no other g. Do not treat unlike g as equivalent. Aggregate actual attributable totals over matching final-valid Q once and disclose the mix. Failed predecessors retain their own source vectors even when unlike the final g. | manufacturer; un-cpc |
| retail_gate | retail | Include actual manufacture of every responsible original, inbound/last-mile/reverse/redelivery freight, storage, picking, packing, online browsing/order/payment authorisation/capture/settlement/failure/cancellation/reversal/refund/dispute, manual support and responsible return preparation. Include supplier drop-shipping under the same owner map. Physical qualified handover ends retail stock custody even while entitlement observation continues. Ordinary downstream use, normal customer packing disposal and manufacturer-only post-use warranty are outside; actual original-order retailer support later corrects the original pool. Financial refund alone proves neither physical fate nor failure of a retained conforming fulfilment. |  |
| configuration_work | retail | Admit unopened factory-standard shipment without retailer energizing, software installation/update or hardware modification. Verify complete contents from signed lot release and actual external seals/labels without treating catalogue contents as measured stock. Factory software preparation stays in the complete goods source. At receiving and pre-dispatch verify actual original member count, identity, seals and visible state for every original/lot; inspection time belongs to merchant_work. No unrecorded intervention. Whole-period equipment/maintenance/damage/leak logs and site checks establish excluded activity absence; unknown is incomplete. If incompatible activity occurred retain its liability and amount, and explicitly amend cards, protocols and source rules before completing; never silently exclude it. | manufacturer |
| source_contract | retail | Each concrete exchange instance requires actual object, owner/provider, configuration, stage start/end, raw native source B and denominator D, exact source model and hash, direct response and receipt. Complete original source must cover: Actual semiconductor fabrication/packaging, PCB fabrication and assembly, memory/storage, chassis, power supply, cooling, regional cord, factory software preparation and original packing through dispatch. Each actual stage/configuration needs a complete independently inspectable source, not generic computer mass. Any profile gap blocks a complete dataset. Separate whole-original/asset profiles from dated true replacement scopes. Each service below is one bounded native-unit activity with a complete independently inspectable resource profile, not a fee proxy. Actual third-party contracts are required only where contracted; owned operations need real owner and equivalent resource evidence. No unidentified omnibus service or Item(s) substitute for h/kg/tkm. One physical-resource/asset-component/interval owner map spans all cards/providers; compute, storage and network profiles exclude already characterized components and manual work excludes workers inside carrier/storage profiles. Source-contained energy/capital/maintenance/printing/transport/treatment must not be added again; remove separately added scopes before using complete profiles. | manufacturer |
| packing_gate | retail | Added packaging is limited to separately measured corrugated fibreboard shipping boxes, linerless dry pressure-sensitive paper tape, finished printed paper self-adhesive label assemblies with siliconized paper liner, conditional LDPE stretch film and a newly added non-returnable softwood freight pallet supplied with this entitlement. Factory-original packing manufacture remains solely inside goods. Other added materials, including newly bought EPE/EPS foam or PP/steel strap and wet-activated tape, require an explicit atomic inventory/source/protocol amendment before completion; existing foam/strap waste cards cover only actual removed original members, not permission to omit new inputs. Reused or circulating pallets retain their actual owner and complete manufacture, maintenance and end-of-life resource profile within the responsible transport/storage activity, allocated by actual reserved capacity*time over measured service life under a_drivers; they are not new-pallet mass in pallet. Deduplicate the same pallet resource component across all profiles and the new one-way-pallet card. Measure real fasteners, wood identity/treatment/moisture and packing composition; an actual unlike pallet needs its own exact source/card. Label source owns substrate, adhesive, liner, ink and actual printing/capital/rejects through signed finished-label acceptance; after acceptance track unused rejects, peeled liner and actually removed labels. Original/reused material incurs no second manufacture. Attached label/tape is one part of its actual parent carrier; every carrier-source instance must include that exact composition or use an explicitly amended composite card before completion. A separated label/tape creates a child only after its mass is subtracted from the parent. Uncoated paper protective-wrapper cards admit only evidenced uncoated paper; coated/laminated/wax-lined wrappers need their own exact composite card and source. Product pages establish none of the actual packing amounts or absence conditions. |  |
| contract_and_cohort | retail | Sources in section11 are classification, product-construction or merchant-policy cases only. Before accepting a concrete source instance, collect its actual dated contract or equivalent owner declaration, supplier dispatch/retail receipt/qualified handover states, event IDs and actual responsibility map. A merchant source cannot establish another merchant policy or that this product was actually sold. Foreground collection/calculation/allocation rules here are declared candidate methodology, not manufacturer-issued LCI factors or independently verified law. Keep every actual order/stock cohort and all-source beneficiary set; failed browsing/order/payment and no-sale shared resources are allocated to the eligible class by their measured activity/resource drivers, retained when Q=0, never deleted because no order ID was completed. | online-delivery; online-returns |
| identity_and_function | retail | The following identity/function/exclusions constrain every card, protocol and source: canonical_pcr_id: pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.mail-order-or-internet-retail-trade-services-of-computers-and-packaged-software; classification_refs: CPC 3.0 62384; narrower; covered_products: New factory-standard configured ARM-SoC mini desktop computers with integrated CPU/GPU, unified memory, internal solid-state storage and Ethernet, complete regional cord and original packing, sold by Internet order to final consumers. Brand and model are traceability parameters.; excluded_products: Other processor architectures/form factors; custom build-to-order, refurbished, demonstration or used computers; separately sold software/licences, installation/updating, wholesale for resale, store pickup, rental and ordinary downstream use.; representative_product: Manufacturer products are construction/function/version evidence cases only, never brand/model/source eligibility. Each configuration needs its own actual release, contract, BOM and measurement; case values are not defaults.; production_route: Complete original manufacture and factory packing -> supplier dispatch -> actual inbound or drop-ship movement -> online order/payment and fulfilment custody -> qualified freight handover -> entitlement observation and responsible returns/corrections.; market_state: Initially new, unused, complete original configuration; actual assembly/fluid/packing state recorded under configuration_work. Opened, returned, refused, lost and discarded states remain separately traced.; What: Goods-inclusive Internet retail fulfilment of complete new ARM-SoC mini desktop computer with original cord and factory packing; How much: One final-valid original purchase entitlement, 1 Item(s); How well: Matched declared configuration delivered complete and conforming; a retained conforming replacement fulfils the same entitlement once; How long or cycle: One initial retail fulfilment cycle through policy-clock closure and known claim closure under c_clock, with late-event version corrections; reference_flow_link: retail_service | un-cpc; manufacturer |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| retail | Goods-inclusive Internet retail of ARM-SoC mini desktop computers | required | all actual class-qualified online fulfilment | foreground | retail_service |

### Process: Internet retail (`retail`)

#### Inputs

##### Product flows

###### complete new ARM-SoC mini desktop computer with original cord and factory packing (`goods`)

One intact configuration-specific whole original; c_goods owns all original parts, manufacture and packing. Instantiate unlike originals separately.

- Selected flow: complete new ARM-SoC mini desktop computer with original cord and factory packing
- Flow property / unit: Number of items / Item(s)
- Amount rule: A_goods/Q
- Value mode: foreground_record
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: collected_record
- Collection protocol: `cp_goods`
- Sources: `manufacturer`

###### Freight transport service (`freight`)

One actual carrier, transport mode, vehicle/configuration and movement segment, separately instantiated for parcel, pallet or other actual freight legs. Native measured tonne-km is fixed by c_transport; a_drivers assigns the matching mode-specific running, dwell, empty/reserved capacity and capital resources. A scalar paid shipping fee is not this activity.

- Selected flow: Freight transport service
- Flow property / unit: Transport activity / tkm
- Amount rule: A_freight/Q
- Value mode: foreground_record
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: collected_record
- Collection protocol: `cp_transport`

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

###### Treatment service for discarded original arm-soc mini desktop computer carrier (`treat_goods`)

One actual receiver, treatment route and stage service accepting the exact observed discarded-goods carrier and retained composition defined in waste_goods. Use actual stage-accepted kg and partial processing, not complete-new-equipment mass or gross redispatch. Exclude separately owned freight and all removed members already treated elsewhere.

- Selected flow: Treatment service for discarded original arm-soc mini desktop computer carrier
- Flow property / unit: Mass / kg
- Amount rule: A_treat_goods/Q
- Value mode: foreground_record
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: collected_record
- Collection protocol: `cp_waste`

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

###### New non-returnable softwood freight pallet supplied with the entitlement (`pallet`)

Actual new complete non-returnable softwood pallet supplied as packaging with the entitlement, outside goods original packing; include actual fasteners and wood treatment/moisture in its source. A reused/circulating asset is covered by its complete lifetime transport/storage profile under packing_gate, not by a missing new-material amount. Reconcile source scope and owner before assigning this mass once.

- Selected flow: New non-returnable softwood freight pallet supplied with the entitlement
- Flow property / unit: Mass / kg
- Amount rule: A_pallet/Q
- Value mode: foreground_record
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: collected_record
- Collection protocol: `cp_packing`

###### New low-density polyethylene stretch packaging film (`stretchfilm`)

Actual new added LDPE film net mass; no repeat manufacture for original wrapping, with new/reused histories separate. Other resins are not this film.

- Selected flow: New low-density polyethylene stretch packaging film
- Flow property / unit: Mass / kg
- Amount rule: A_stretchfilm/Q
- Value mode: foreground_record
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: collected_record
- Collection protocol: `cp_packing`

###### Treatment service for discarded softwood freight pallet (`treat_wood_pallet`)

One actual receiver/treatment route/stage service for this exact carrier, in actual stage-accepted kg; c_stock retains rejection, partial treatment and redispatch. Freight scope separately excludes already included resources.

- Selected flow: Treatment service for discarded softwood freight pallet
- Flow property / unit: Mass / kg
- Amount rule: A_treat_wood_pallet/Q
- Value mode: foreground_record
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: collected_record
- Collection protocol: `cp_waste`

###### Treatment service for discarded low-density polyethylene packaging film (`treat_ldpe`)

One actual receiver/treatment route/stage service for this exact carrier, in actual stage-accepted kg; c_stock retains rejection, partial treatment and redispatch. Freight scope separately excludes already included resources.

- Selected flow: Treatment service for discarded low-density polyethylene packaging film
- Flow property / unit: Mass / kg
- Amount rule: A_treat_ldpe/Q
- Value mode: foreground_record
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: collected_record
- Collection protocol: `cp_waste`

###### Treatment service for discarded expanded polyethylene protective foam (`treat_epe`)

One actual receiver/treatment route/stage service for this exact carrier, in actual stage-accepted kg; c_stock retains rejection, partial treatment and redispatch. Freight scope separately excludes already included resources.

- Selected flow: Treatment service for discarded expanded polyethylene protective foam
- Flow property / unit: Mass / kg
- Amount rule: A_treat_epe/Q
- Value mode: foreground_record
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: collected_record
- Collection protocol: `cp_waste`

###### Treatment service for discarded expanded polystyrene protective foam (`treat_eps`)

One actual receiver/treatment route/stage service for this exact carrier, in actual stage-accepted kg; c_stock retains rejection, partial treatment and redispatch. Freight scope separately excludes already included resources.

- Selected flow: Treatment service for discarded expanded polystyrene protective foam
- Flow property / unit: Mass / kg
- Amount rule: A_treat_eps/Q
- Value mode: foreground_record
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: collected_record
- Collection protocol: `cp_waste`

###### Treatment service for discarded uncoated paper protective wrapper (`treat_paper_wrap`)

One actual receiver/stage treatment service for the exact uncoated paper wrapper; actual stage-accepted kg under c_stock. Coated/laminated/wax-lined wrapper or attached material not inside this exact source requires a separately specified composite card and source before completion.

- Selected flow: Treatment service for discarded uncoated paper protective wrapper
- Flow property / unit: Mass / kg
- Amount rule: A_treat_paper_wrap/Q
- Value mode: foreground_record
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: collected_record
- Collection protocol: `cp_waste`

###### Treatment service for discarded polypropylene packaging strap (`treat_pp_band`)

One actual receiver/treatment route/stage service for this exact carrier, in actual stage-accepted kg; c_stock retains rejection, partial treatment and redispatch. Freight scope separately excludes already included resources.

- Selected flow: Treatment service for discarded polypropylene packaging strap
- Flow property / unit: Mass / kg
- Amount rule: A_treat_pp_band/Q
- Value mode: foreground_record
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: collected_record
- Collection protocol: `cp_waste`

###### Treatment service for discarded steel packaging strap (`treat_steel_band`)

One actual receiver/treatment route/stage service for this exact carrier, in actual stage-accepted kg; c_stock retains rejection, partial treatment and redispatch. Freight scope separately excludes already included resources.

- Selected flow: Treatment service for discarded steel packaging strap
- Flow property / unit: Mass / kg
- Amount rule: A_treat_steel_band/Q
- Value mode: foreground_record
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: collected_record
- Collection protocol: `cp_waste`

#### Outputs

##### Product flows

###### Goods-inclusive Internet retail fulfilment of complete new ARM-SoC mini desktop computer with original cord and factory packing (`retail_service`)

One final-valid fulfilment under c_reference; all original failures remain in numerator.

- Selected flow: Goods-inclusive Internet retail fulfilment of complete new ARM-SoC mini desktop computer with original cord and factory packing
- Flow property / unit: Number of items / Item(s)
- Amount rule: 1 Item(s)
- Value mode: calculated_value
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: collected_record
- Collection protocol: `cp_goods`

##### Waste flows

###### Discarded original ARM-SoC mini desktop computer carrier (`waste_goods`)

Only the actual discarded original carrier in its observed state, not an assertion of new, unopened or complete retail-sale condition. Weigh retained members and attached original packing; exclude every separately removed member/packing mass and reconcile the actual BOM under c_stock. Net new origin G is custody QA without an additional treatment background; treat_goods owns only the matching actual stage treatment. An uncovered dismantled part or leakage needs explicit atomic amendment before completion.

- Selected flow: Discarded original ARM-SoC mini desktop computer carrier
- Flow property / unit: Mass / kg
- Amount rule: G_waste_goods/Q
- Value mode: foreground_record
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: collected_record
- Collection protocol: `cp_waste`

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

###### discarded softwood freight pallet (`waste_wood_pallet`)

Only actual generation of this carrier; c_stock records net new mass and exact attached state. Custody QA exchange has no second background treatment; treat_wood_pallet owns treatment. Full-period material/damage/stock ledger proves absence; identity/composition mismatch requires amendment first.

- Selected flow: discarded softwood freight pallet
- Flow property / unit: Mass / kg
- Amount rule: G_waste_wood_pallet/Q
- Value mode: foreground_record
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: collected_record
- Collection protocol: `cp_waste`

###### discarded low-density polyethylene packaging film (`waste_ldpe`)

Only actual generation of this carrier; c_stock records net new mass and exact attached state. Custody QA exchange has no second background treatment; treat_ldpe owns treatment. Full-period material/damage/stock ledger proves absence; identity/composition mismatch requires amendment first.

- Selected flow: discarded low-density polyethylene packaging film
- Flow property / unit: Mass / kg
- Amount rule: G_waste_ldpe/Q
- Value mode: foreground_record
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: collected_record
- Collection protocol: `cp_waste`

###### discarded expanded polyethylene protective foam (`waste_epe`)

Only actual generation of this carrier; c_stock records net new mass and exact attached state. Custody QA exchange has no second background treatment; treat_epe owns treatment. Full-period material/damage/stock ledger proves absence; identity/composition mismatch requires amendment first.

- Selected flow: discarded expanded polyethylene protective foam
- Flow property / unit: Mass / kg
- Amount rule: G_waste_epe/Q
- Value mode: foreground_record
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: collected_record
- Collection protocol: `cp_waste`

###### discarded expanded polystyrene protective foam (`waste_eps`)

Only actual generation of this carrier; c_stock records net new mass and exact attached state. Custody QA exchange has no second background treatment; treat_eps owns treatment. Full-period material/damage/stock ledger proves absence; identity/composition mismatch requires amendment first.

- Selected flow: discarded expanded polystyrene protective foam
- Flow property / unit: Mass / kg
- Amount rule: G_waste_eps/Q
- Value mode: foreground_record
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: collected_record
- Collection protocol: `cp_waste`

###### Discarded uncoated paper protective wrapper (`waste_paper_wrap`)

Only an actually removed original uncoated paper protective wrapper of evidenced construction and moisture state; no ream-wrapper selector, coated/laminated alternative or assumed default. Record net new origin kg under c_stock; preserve actual attached members only with an exact matching composite source/card. Treatment belongs once to treat_paper_wrap.

- Selected flow: Discarded uncoated paper protective wrapper
- Flow property / unit: Mass / kg
- Amount rule: G_waste_paper_wrap/Q
- Value mode: foreground_record
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: collected_record
- Collection protocol: `cp_waste`

###### discarded polypropylene packaging strap (`waste_pp_band`)

Only actual generation of this carrier; c_stock records net new mass and exact attached state. Custody QA exchange has no second background treatment; treat_pp_band owns treatment. Full-period material/damage/stock ledger proves absence; identity/composition mismatch requires amendment first.

- Selected flow: discarded polypropylene packaging strap
- Flow property / unit: Mass / kg
- Amount rule: G_waste_pp_band/Q
- Value mode: foreground_record
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: collected_record
- Collection protocol: `cp_waste`

###### discarded steel packaging strap (`waste_steel_band`)

Only actual generation of this carrier; c_stock records net new mass and exact attached state. Custody QA exchange has no second background treatment; treat_steel_band owns treatment. Full-period material/damage/stock ledger proves absence; identity/composition mismatch requires amendment first.

- Selected flow: discarded steel packaging strap
- Flow property / unit: Mass / kg
- Amount rule: G_waste_steel_band/Q
- Value mode: foreground_record
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: collected_record
- Collection protocol: `cp_waste`

## 7. Allocation and Co-product Handling

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| a_layers | retail | For every source stage/component use exactly one path. Preserve directly target-attributed amount T. If B is a gross source pool, subtract ALL beneficiaries disjoint measured direct parts before allocating its residual: R=B-sum_j direct_j; X_target=T+R*w_target/sum_j w_j. If B is evidenced residual use R=B without another subtraction. Same-layer native units, full beneficiary set and nonnegative reconciliation required. Missing/zero driver with positive R is open liability, never zero. Already target-attributed amounts receive no second share. No revenue/fee allocation or co-product credit; real recovered products retain recorded amounts and treatment with zero avoided-production credit. |  |
| a_drivers | retail | Fix component drivers before data collection: manual work active person-seconds; workstation operating electricity measured device watt-seconds and residual occupied area*time; premises operating heat/cooling/water/cleaning/waste by served area*time; warehouse conditioned storage by occupied plus reserved nonoverlapping m3*h; digital compute by measured CPU core-seconds, storage byte*h, network bytes for operation and reserved bandwidth*time for standing. Payment operations retain actual operation types and timings. Freight running by measured parcel tonne-km; dwell/handling by occupied volume*time; empty-return resources by previous loaded-tour beneficiaries mass-distance; reserved unused tour capacity by booked mass-capacity*time. Capital by actual capacity-equivalent reserved lifetime exposure/(actual available capacity*actual lifetime); union overlapping occupied/reserved/idle intervals, add only genuinely unreserved occupancy. Include all beneficiaries and unused capacity once. Service-native A never receives these capital fractions; resource X alone does. Manufacturing material components use actual dry constituent mass; conversion operating residuals use metered machine active seconds and standing uses reserved machine-capacity*time. Thermal batch residuals use measured charge enthalpy from actual mass/composition/temperature/phase, never an assumed temperature or specific heat. Printing substrate/adhesive/ink use direct measured mass first; printing-operation residuals use actual machine active seconds across all same-source jobs. Printing capital uses actual capacity-equivalent lifetime exposure. Keep conversion rejects/co-products as measured disjoint original members. Apply the manufacturing hierarchy once: first attribute measured direct components; next assign each residual operating/standing/thermal pool to its actual batch/job using the machine-seconds/reserved-capacity/enthalpy drivers above; only then split an unavoidable within-job common residual among jointly produced accepted co-outputs by their dry accepted masses. The mass split does not replace the preceding batch/job driver or reallocate a direct component. Reject burdens stay in the original job pool; zero-yield positive resources remain open. These fixed upstream drivers and all beneficiaries must be inspectable in goods/packing profiles. This dry-mass within-job split applies only to material co-outputs, never energy carriers. For actual upstream or onsite combined heat and power, first attribute separately measured direct-resource streams to their actual electricity or useful-heat output; split only the inseparable common native-resource residual by same-delivery-gate measured useful energy: electricity_share=useful_electricity_MJ/(useful_electricity_MJ+useful_heat_MJ) and heat_share=useful_heat_MJ/(useful_electricity_MJ+useful_heat_MJ). useful_electricity_MJ=actual delivered electricity_kWh*3.6; useful_heat_MJ=actual delivered carrier_mass_kg*(supply_enthalpy_MJ_per_kg-return_enthalpy_MJ_per_kg), using measured matching composition, temperature/pressure/phase, supply-return states, actual flow and meter evidence. Do not assume conversion efficiency, temperature or heat capacity, do not apply dry mass to energy outputs, and do not award avoided-production credits for export. Internal recovered-energy carriers are paired transfers preserving the same source-resource ownership once; do not add their inherited resource vector again. A positive common pool with missing or zero useful-energy denominator remains unresolved and blocks a complete dataset. Both supply_enthalpy_MJ_per_kg and return_enthalpy_MJ_per_kg are measured matching-gate enthalpies in MJ/kg; convert raw kJ/kg to MJ/kg by dividing by1000 before calculating heat. Only actual useful delivered heat belongs in useful_heat_MJ; rejected/dumped heat is excluded from the denominator. Record the actual carrier identity/composition, matched supply/return temperature, pressure and phase, the enthalpy source/method and calibrated mass/energy meters; no constant heat capacity, assumed temperature or assumed efficiency. |  |
| a_electronics | goods; compute; storage; network | For semiconductor/electronic manufacturing, this rule overrides a_drivers common dry-mass allocation. Preserve directly metered material/recipe components first. Allocate a remaining semiconductor chemical-consumable pool among actual jobs by processed wafer area*documented process-pass count; allocate operating equipment energy first to actual jobs by measured active equipment-seconds. Within an unavoidable common batch/job, allocate the latter common residual among jointly processed accepted semiconductor outputs by accepted functional die area, retaining actual yield and rejected-die burden in the job source. Standing and capital pools use actual reserved equipment-capacity*time over available lifetime capacity; they are distinct pools, not extra multipliers on native wafer activity. For PCB processing, residual process-consumable pools use actual processed panel area*documented pass count; operational energy uses measured active machine-seconds; unavoidable within-job common panel residual uses accepted panel area. Electronic assembly/test operational residuals use actual active equipment-seconds per job, with standing/capital by reserved capacity*time. Apply one named driver at each pool/ownership layer, never multiply area and time shares twice to the same residual. Keep technologies, recipes, nodes, substrates, constructions, locations and source versions separate. Record raw B/D, all beneficiaries, yields, each measured area/pass/time/capacity driver and direct/residual classification in the source profile before accepting it; missing driver evidence is incomplete, never a generic computer kg coefficient. |  |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_goods | retail | goods; retail_service | original and entitlement history | original_id; final_entitlement_id; g; actual configuration/BOM/revision; original members/packing; actual final-use function; actual constituent identities/BOM; actual assembly/fluid state; state at supplier dispatch/retail receipt/customer handover; source B/D/model/hash; movement/custody; acceptance/refusal/replacement; actual contract/policy version; trigger/duration/calendar/holiday/timezone; final physical and financial fate; loss/opening/closing stock; inherited vector and paired ownership corrections | At each actual supplier-dispatch, retailer-receipt, pre-dispatch and handover gate scan original/lot and entitlement IDs; verify signed factory-release contents, external seals/labels, actual assembly/fluid state and matched BOM without prohibited opening or test. Record actual contracts and clocks at order creation and every subsequent physical/financial event; reconcile separate count, mass and inherited-source-vector ownership with supplier/merchant/carrier/customer/receiver signed evidence. Apply c_reference, c_clock, c_goods, c_stock and divide Q once per reference flow. | Item(s) | Each original, event and correction | Complete declared pool period plus linked original corrections; lifetime coverage where capital | Every actual owner/site/provider/customer-responsible stage | per reference flow | Signed raw logs AND original receipts AND calibration AND source hashes; q_complete absence evidence; no missing=zero |
| cp_transport | retail | freight | segment and tour record | movement_id; paired IDs; carrier/mode/vehicle; weighed gross/tare/contents/direct/common packing; GPS km; loaded/empty/dwell; all beneficiaries; capacity/lifetime; native B/D/A/X; mass_state_temperature/moisture; attached_packing_state; mass_instrument/calibration; distance_evidence; measurement_uncertainty | Calibrated scale at each changed parcel state; carrier signed scans and GPS/route logs per segment; verify actual carrier contract and complete profile, not charged shipping fee. per reference flow; apply listed rules then divide Q once  c_transport; a_layers; a_drivers; c_source | kg; km; tkm | Each segment and empty tour | Complete declared pool period plus linked original corrections; lifetime coverage where capital | Every actual owner/site/provider/customer-responsible stage | per reference flow | Signed raw logs AND original receipts AND calibration AND source hashes; q_complete absence evidence; no missing=zero |
| cp_digital | retail | compute; storage; network | native digital metering | event/request_id; order/beneficiary; operation type; provider/configuration; CPU core-seconds; bytes stored/retention intervals; transmitted bytes; reservations; technical core mappings; component B/D/A/X; source models/hashes |Export actual provider counters and configuration logs for browsing, order, payment authorisation/capture/settlement/cancellation/reversal/refund/failure/dispute; reconcile merchant and payment-provider event IDs. Map vCPU to physical capacity only using measured provider equivalence, not assumed 1:1. per reference flow; apply listed rules then divide Q once  a_layers; a_drivers; c_source | core*h; byte*h; GB | Each event and metered interval | Complete declared pool period plus linked original corrections; lifetime coverage where capital | Every actual owner/site/provider/customer-responsible stage | per reference flow | Signed raw logs AND original receipts AND calibration AND source hashes; q_complete absence evidence; no missing=zero |
| cp_work | retail | merchant_work | responsible manual work | person/task_id; start/end; active seconds; owner/site; all beneficiary tasks; equipment/space intervals; operating B/D; capital full lifetime/capacity; source profile and hash; customer preparation |Dated task time logs, observer cross-check and calibrated workplace submeters; survey actual equipment, floor area and shared/landlord systems. Separate simultaneous persons from mapped asset intervals. Retain real customer responsible return printing/packing work and resources once. per reference flow; apply listed rules then divide Q once  a_layers; a_drivers; c_source | h | Each person-task and meter interval | Complete declared pool period plus linked original corrections; lifetime coverage where capital | Every actual owner/site/provider/customer-responsible stage | per reference flow | Signed raw logs AND original receipts AND calibration AND source hashes; q_complete absence evidence; no missing=zero |
| cp_warehouse | retail | warehouse | physical storage cells | zone_id; original/member; dimensions measured m; volume m3; occupied/reserved half-open h; all beneficiaries; temperature; actual facility B/D/X; capacity/lifetime |Measure packaged object occupied bounding dimensions and assigned storage-cell capacity with calibrated ruler/zone plan; timestamp actual custody scans and reservation records. No customer post-release storage. Supplier drop-shipping retains actual source warehouse evidence. per reference flow; apply listed rules then divide Q once  a_layers; a_drivers; c_source; c_stock | m3*h | Each custody/reservation interval | Complete declared pool period plus linked original corrections; lifetime coverage where capital | Every actual owner/site/provider/customer-responsible stage | per reference flow | Signed raw logs AND original receipts AND calibration AND source hashes; q_complete absence evidence; no missing=zero |
| cp_packing | retail | box; tape; label; pallet; stretchfilm | new material member ledger | member/lot_id; actual complete material/adhesive/liner/grammage/BOM; new or original or reused or circulating status; pallet owner/returnability/lifetime/capacity; actual fasteners/wood treatment/moisture; dry and as-received mass; measured moisture method/calibration; owner/printing gate; source B/D/model/hash; accepted/issued/unused/reused/rejected mass; parent-child attached/peeled/removed state; full-period occurrence/absence evidence; opening_unused; new_receipts; transfers_in; first_use; causal_unused_discard; transfers_out; closing_unused; original_member/source/owner; source_state_change; target_entitlement | At each actual new-material acceptance/issue, return packing and original-member removal use a calibrated scale and real per-member tare; obtain lot-matched full composition and moisture method. When dry/as-received conversion is required, weigh matched representative supplier samples before and after the documented validated drying endpoint: wet-basis w=(m_received-m_dry)/m_received and m_dry=m_received*(1-w); method, lot/state and uncertainty must match, no numerical drying endpoint or density is assumed. Weigh whole label assembly then separated liner and actual attached parent/children, sign finished-label acceptance and reconcile material stock under c_stock. Survey full-period packaging and all new/reused/circulating pallet histories, with actual lifetime/resource profile for circulating pallets; never infer absence from missing purchases. Identify every actual print owner and same-source beneficiary before a_layers/c_source; divide Q once per reference flow. Record opening unused, new receipts, paired transfers in/out, first use, causal unused discard and closing unused by original member/source and owner. Reconcile opening_unused+new_receipts+transfers_in=first_use+causal_unused_discard+transfers_out+closing_unused in the same original supply-equivalent kg; independently measured state changes reconcile separately, not as consumption. Link each first-use/discard entry to its target entitlement, carry unused vectors to the next owner/period, and exclude previously charged reuse. These fields and this aggregation are mandatory under c_amounts. | kg | Each new/original/reused member event and actual packing operation | Complete declared pool period plus linked original corrections; lifetime coverage where capital | Every actual owner/site/provider/customer-responsible stage | per reference flow | Signed raw logs AND original receipts AND calibration AND source hashes; q_complete absence evidence; no missing=zero |
| cp_waste | retail | all waste and treatment rows | carrier generation and treatment stages | origin/member_id; parent-child; actual composition/state; receiver/permit/process; opening/new/reentry/transfers/closing/loss; stage accepted/rejected kg; partial fate; treatment B/D/A/X; freight owner |Calibrated tare/gross weighs at generation and each custody/receiver gate; signed receiver weighbridge and stage logs including rejection/partial treatment. Trace original factory packing by its real construction: instantiate separate exact carrier if unlike listed carriers; no invented homogeneous material for a composite. Physical movement output is custody QA only; treatment inputs own actual treatment once. per reference flow; apply listed rules then divide Q once  c_stock; a_layers; a_drivers; c_source | kg | Each origin, movement and treatment stage | Complete declared pool period plus linked original corrections; lifetime coverage where capital | Every actual owner/site/provider/customer-responsible stage | per reference flow | Signed raw logs AND original receipts AND calibration AND source hashes; q_complete absence evidence; no missing=zero |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| c_reference | retail_service | Q=sum_e v_e after every entitlement outcome and applicable claim clock is resolved. v_e=1 only for finally retained conforming complete fulfilment; v_e=0 for evidenced final cancellation or refusal without retained fulfilment. An unresolved outcome is unknown, not zero: retain its entitlement, full resources and open liability and do not declare a complete Q or per-reference result. Replacements fulfil the same entitlement once. Preserve zero-Q positive-resource strata. Portfolio result=sum all attributable numerators/sum final Q, never a mean omitting zero-Q strata. | v_e; entitlement_id | Q |  |
| c_clock | retail_service | At order creation retain every actual dated retailer/country/channel policy, customer type, agreed exception and responsibility evidence; no case policy is a verified universal legal rule. For every applicable return, cancellation, shortage, damage and seasonal/special clock record trigger timestamp, duration, calendar/working-day unit, holidays, timezone and source version. Calculate all applicable cutoffs, use the latest, and close only after known original claims and responsible physical movements reconcile. Distinguish contractual title, physical custody/risk, financial refund and qualified fulfilment; none alone substitutes for another. Unknown or conflicting applicable clocks remain incomplete. No case return/guarantee duration, fee or percentage is a class default. Later responsible original events reopen versioned liabilities; ordinary downstream warranty is outside stock custody. | policy; trigger; duration; calendar; timezone; claims | Closed entitlement observation | online-delivery; online-returns |
| c_goods | goods | Count each factory-new original by immutable original/configuration/lot and keep independently measured source accepted-original denominator D_o. Component-native inherited manufacture vector W_ok=B_ok/D_o covers the exact whole original through supplier dispatch. Across all target entitlements and stock owners assign each original vector once: a finally retained sale owns it; an irrecoverably consumed/destroyed or evidenced lost original is assigned to the causally responsible entitlement; an intact refusal/return followed by stock or resale carries its vector to the actual stock owner and final sale rather than charging whole manufacture to each failed attempt. Failed-attempt handling and movement resources remain with the responsible attempt. Reopening after resale/recovery reverses any prior manufacturing assignment through a versioned paired ownership correction, with total vector ownership reconciled to one original and no duplicate goods input. Manufacturing rejects/yield already inside B and D are not added again. Unknown final fate, ownership or unresolved indivisible source blocks completion; no assumed partial vector. | B_ok; D_o; original_id; ownership | Original-count ledger AND component-native goods vector |  |
| c_source | all service and material inputs | Derive native service activity A_target from raw activity using a_layers independently of resource attribution. For each k derive X_target,k with a_layers/a_drivers from original native B,D. Then f_k=X_target,k/A_target and n=A_target/Q; n*f_k=X_target,k/Q exactly once. For a material source use f_k=B_k/D_native on the original accepted supply-state kg or Item(s) basis, retaining preacceptance rejects in B. The target amount is the first-use or causal-discard quantity defined by c_amounts, including attributable unused opening stock and excluding unconsumed closing/transferred stock; source accepted output D_native is not the target consumption numerator. Never mix provider configurations or apply resource/lifetime fractions to A. Positive X with A=0 or Q=0 is retained open numerator; no complete per-FU result until valid denominator. For the goods input specifically, c_goods already defines the component-native per-original coefficient W_ok=B_ok/D_o. Set f_goods,o,k=W_ok and n_goods,o=N_attributed,o/Q; the attributed goods contribution is sum_o(N_attributed,o*W_ok)/Q once. N_attributed,o is the independently reconciled original count assigned under c_goods; never set it to the final reference quantity by default. Do not divide W_ok by D_o or Q again before this multiplication, do not apply a second manufacture/resource share to the same inherited coefficient, and do not add a parallel complete-goods source or its already included parts. This goods-specific path overrides the generic material-source B/D instruction for goods; it leaves the original ownership/reversal method in c_goods unchanged. | B; D; A; X; Q | Native source coefficients AND final amounts |  |
| c_transport | freight | Per actual movement segment A=sum(parcel gross measured kg/1000*GPS/dispatch-log km); kg includes actually carried goods and attached packing only. Record temperature/moisture/tare; manufacturer approximate weight is not measurement. Allocate within mixed parcel: b_i=measured contents_i+direct packing_i; common packing_i=common packing_total*b_i/sum b_j, then parcel share=(b_i+common packing_i)/actual total gross. Positive common mass with zero b is incomplete. Add all attempted, reverse and empty tour resource components through a_drivers; do not multiply another empty-leg factor if source already owns it. | gross_kg; tare; distance; b_i; source_scope | Measured tonne-km AND attributed transport resources |  |
| c_stock | goods and waste | Use separate same-unit balances for original counts N, each actual packing/material carrier mass kg and every component-native resource vector. For an original count ledger: N_open+N_new+N_external_reentry+N_internal_in=N_qualified_release+N_supplier_transfer+N_internal_out+N_to_waste+N_close+N_documented_loss. N_to_waste is an original count independently linked to its weighed children; never subtract waste kg from Item(s). For each material carrier: opening_kg+new_generation_kg+external_reentry_kg+transfer_in_kg=actual_treatment_accepted_kg+transfer_out_kg+closing_kg+documented_loss_kg. Pair transfers and preserve original inherited vectors under c_goods; customer qualified release stops retail custody, not entitlement observation. Waste origin generation G occurs once. Receiver rejection/redispatch is a transfer, not fresh generation. Treatment resources use the actual stage accepted quantity and actual partial processing once. Whole discarded-goods carrier mass contains only actual retained members and original packing; separately removed packing is excluded from that carrier and traced in its own exact waste row. A missing/disassembled constituent or escaped substance not represented by these carrier cards requires explicit atomic card/source/protocol amendment, never a complete-new-object waste identity or missing=zero. | member_id; movement_id; custody; generation; accepted_stage; vector | Signed count/mass balances AND resource ownership |  |
| c_amounts | retail | For each card r, A_goods is the count of complete factory-new originals whose inherited manufacture vectors c_goods attributes to this target, including originals released from opening inventory and causally failed/lost originals; a previously booked manufacture vector is carried forward and assigned once, never manufactured again on sale or re-entry, A_box/A_tape/A_label/A_pallet/A_stretchfilm are the actual native kg first consumed for this target or irreversibly discarded because of this target, including attributable first consumption of unused opening stock with its carried source vector. Newly accepted but unused closing stock and material transferred to another owner retain their unspent vectors and do not enter this target numerator. Keep original factory packing and already charged reused members out of new manufacture; retain their actual handling and transport. Source acceptance fixes the matched source coefficient and native D, not the target consumption amount, A_freight is measured tkm under c_transport, A_compute/A_storage/A_network/A_merchant_work/A_warehouse are independently metered native activities under their cards and a_layers, and A_treat_carrier is actual stage-accepted kg under c_stock. G_waste_carrier is net new physical-origin generation under c_stock, exclusive of transfers/reentry. Card amount is its native numerator/Q once; source resource coefficients use c_source. Never equate scalar count with resource vectors. | native_card_numerators; Q | Native card amounts per reference flow |  |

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
| un-cpc | official_guidance | UNSD CPC Version 3.0 62384; https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/62384 | Classification scope interpretation only, not actual product/channel/measurement or whole-leaf equivalence. |
| manufacturer | handbook | Apple, Mac mini (2024) - Tech Specs. https://support.apple.com/en-us/121555 | Manufacturer construction/function/regional-version cases and counterevidence only; no proof of actual stock, channel contract, quantity, BOM, LCI or legal/safety compliance. Verify actual label/use restrictions and release per g. |
| online-delivery | standard | Apple US Shipping and Pickup; https://www.apple.com/shop/help/shipping_delivery | Actual order/shipment tracking, carrier attempts and return-label process case; no actual contract, shipping fee/activity or universal route default. |
| online-returns | standard | Apple US Returns and Refunds; https://www.apple.com/shop/help/returns_refund | Dated seasonal and standard policy case, physical versus financial and title/risk distinction; no universal 14-day rule or verified law. |
