---
pcr_id: pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.mail-order-or-internet-retail-trade-services-of-other-industry-specific-machinery-and-e-7b012375
language: en-US
status: candidate
sync_with: pcr.zh-CN.md
---

# Goods-inclusive Internet retail of semi-dry single-needle lockstitch industrial sewing-head kits

## 1. Scope and Applicability

Apply scope_gate, retail_gate, configuration_work and source_contract together. This is a substantive product class and specified online route; case facts cannot establish another configuration or merchant activity. All duties below apply to actual source instances, not just the final product name.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.mail-order-or-internet-retail-trade-services-of-other-industry-specific-machinery-and-e-7b012375 |
| classification_refs | CPC 3.0 62388; narrower |
| covered_products | New genuine standard-type medium-weight semi-dry single-needle lockstitch industrial apparel sewing-head assemblies with matched direct-drive/control box/panel kit and original accessories/packing, excluding table/stand, Internet final-private-household hobby retail independent of brand. |
| excluded_products | Household or bookbinding machines, other stitch/needle/lubrication/drive construction, unmatched or incomplete kit, table/stand-inclusive supply boundary, business/professional/resale, used/altered, installation/assembly/energizing/sewing/trial/repair, store pickup and rental. |
| representative_product | Manufacturer products are construction/function/version evidence cases only, never brand/model/source eligibility. Each configuration needs its own actual release, contract, BOM and measurement; case values are not defaults. |
| production_route | Complete original manufacture and factory packing -> supplier dispatch -> actual inbound or drop-ship movement -> online order/payment and fulfilment custody -> qualified freight handover -> entitlement observation and responsible returns/corrections. |
| market_state | Initially new, unused, complete original configuration; actual assembly/fluid/packing state recorded under configuration_work. Opened, returned, refused, lost and discarded states remain separately traced. |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Goods-inclusive Internet retail fulfilment of complete new original-packed semi-dry single-needle lockstitch industrial sewing head with matched direct-drive/control kit |
| How much | One final-valid original purchase entitlement, 1 Item(s) |
| How well | Matched declared configuration delivered complete and conforming; a retained conforming replacement fulfils the same entitlement once |
| How long or cycle | One initial retail fulfilment cycle through policy-clock closure and known claim closure under c_clock, with late-event version corrections |
| reference_flow_link | retail_service |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Goods-inclusive Internet retail fulfilment of complete new original-packed semi-dry single-needle lockstitch industrial sewing head with matched direct-drive/control kit |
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
| product_classification_scope | Narrower Internet retail subset of CPC3.0 62388 for the expressly defined goods class, never whole-leaf coverage. Verify final-use purpose and actual online contracting/delivery route. |
| recursive_input_rule | Do not insert the final retail service recursively for internal transfers or returns. Each actual original source retains its manufacture vector and paired movements; no new manufacture on re-entry. |
| upstream_dataset_requirement | Exact actual object/configuration/state and source gate, source hash, native denominator D and full resource boundary under source_contract; complete original and its included parts never coexist as additive inputs. |
| disclosure | Declare goods-inclusive scope, dispatch/receipt/handover gates, all original source histories, actual policies and clocks, resource owners, source boundaries and incomplete identities. This methodology is prospective eligibility, not evidence of merchant compliance or actual transactions. |

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| scope_gate | retail | New genuine standard-type medium-weight semi-dry single-needle lockstitch industrial apparel sewing-head assemblies with matched direct-drive/control box/panel kit and original accessories/packing, excluding table/stand, Internet final-private-household hobby retail independent of brand. Define homogeneous g before collection by manufacturer/site/region, lot/revision, actual composition/manufacturing route, original packing, released storage and acceptance specification. Actual standard/medium-weight duty and semi-dry lubrication, needle/stitch mechanism, motor/control box/panel and regional electrical specification, actual oil-fill state, head versus control-unit interfaces, OEM matched-kit release and accessory/packing BOM; no assumed all-in-one control or subtraction from a table-inclusive average. Retain g and actual source/provider/stage pools separately with their own label, release, matched BOM and contract evidence. Brand is traceability; a case proves no other g. Do not treat unlike g as equivalent. Aggregate actual attributable totals over matching final-valid Q once and disclose the mix. Failed predecessors retain their own source vectors even when unlike the final g. | manufacturer; un-cpc |
| retail_gate | retail | Include actual manufacture of every responsible original, inbound/last-mile/reverse/redelivery freight, storage, picking, packing, online browsing/order/payment authorisation/capture/settlement/failure/cancellation/reversal/refund/dispute, manual support and responsible return preparation. Include supplier drop-shipping under the same owner map. Physical qualified handover ends retail stock custody even while entitlement observation continues. Ordinary downstream use, normal customer packing disposal and manufacturer-only post-use warranty are outside; actual original-order retailer support later corrects the original pool. Financial refund alone proves neither physical fate nor failure of a retained conforming fulfilment. | sewing-refunds |
| configuration_work | retail | Supply original matched kit without retailer table fitting, assembly, oil operation, energizing, test sewing or programming. Actual supplier kit-release and fluid-state evidence determines completeness, not the marketing image. Uncontained leak or actual retailer intervention requires an explicit atomic inventory amendment, never a zero assumption. At receiving and pre-dispatch verify actual original member count, identity, seals and visible state for every original/lot; inspection time belongs to merchant_work. No unrecorded intervention. Whole-period equipment/maintenance/damage/leak logs and site checks establish excluded activity absence; unknown is incomplete. If incompatible activity occurred retain its liability and amount, and explicitly amend cards, protocols and source rules before completing; never silently exclude it. | manufacturer |
| construction_case | retail | JUKI Canada matrix supports only its standard AS-MS medium-weight semi-dry case, distinct from heavy/minute-lubrication and AB variants. The Sewing Machines UK online offer includes a British Stand and cannot prove this table-free head kit; never subtract an arbitrary table burden from its whole-machine BOM, mass or LCI. Require actual OEM-matched head, motor, control box/panel, accessories and packing release plus an explicit table-free order; unknown blocks applicability. | manufacturer; sewing-offer |
| source_contract | retail | Each concrete exchange instance requires actual object, owner/provider, configuration, stage start/end, raw native source B and denominator D, exact source model and hash, direct response and receipt. Complete original source must cover: Actual machined/cast head and needle/feed/hook mechanism, motor/control electronics/box/panel, regional wiring, factory lubrication state, original accessories and packing, factory assembly/testing through dispatch; use a kit-specific source, not an arbitrary fraction of a complete table/stand sewing station. Any profile gap blocks a complete dataset. Separate whole-original/asset profiles from dated true replacement scopes. Each service below is one bounded native-unit activity with a complete independently inspectable resource profile, not a fee proxy. Actual third-party contracts are required only where contracted; owned operations need real owner and equivalent resource evidence. No unidentified omnibus service or Item(s) substitute for h/kg/tkm. One physical-resource/asset-component/interval owner map spans all cards/providers; compute, storage and network profiles exclude already characterized components and manual work excludes workers inside carrier/storage profiles. Source-contained energy/capital/maintenance/printing/transport/treatment must not be added again; remove separately added scopes before using complete profiles. | manufacturer |
| packing_gate | retail | Admitted added packing is corrugated fibreboard box, dry pressure-sensitive paper tape and finished printed paper self-adhesive shipping-label assembly with siliconized paper release liner; original factory packing remains in goods only. Each actual paper/tape/adhesive construction must match its source instance. Other added packing or wet-activated tape requires an explicit inventory amendment first. Label source owns substrate, adhesive, liner, ink and actual printing energy/capital/rejects before signed finished-label acceptance at the fulfilment packing station. Customer new return-label printing follows the same gate and source rule; no second manufacture for reused packing. After that gate, foreground owns unused label rejects, peeled liners and actual removed labels; still-attached labels/tape remain in their physical carrier. Label assembly source mass includes liner; transported parcel mass excludes removed liner. Conditional added packing also admits an actual softwood freight pallet and low-density polyethylene stretch film, individually pallet and stretchfilm; original packing manufacture stays only in goods. Weigh each actual new or removed original packing member separately by complete material/composite construction: listed corrugated board, paper wrapper, paper tape/label/siliconized liner, softwood pallet, LDPE film, EPE foam, EPS foam, PP strap and steel strap are supported. Other original materials/composites or unlike actual composition require exact atomic card/source-protocol amendment first; never use a similar name or zero. Attached labels/tape remain in parent gross mass; only actual removal creates a child, never overlapping mass. |  |
| identity_and_function | retail | The following identity/function/exclusions constrain every card, protocol and source: canonical_pcr_id: pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.mail-order-or-internet-retail-trade-services-of-other-industry-specific-machinery-and-e-7b012375; classification_refs: CPC 3.0 62388; narrower; covered_products: New genuine standard-type medium-weight semi-dry single-needle lockstitch industrial apparel sewing-head assemblies with matched direct-drive/control box/panel kit and original accessories/packing, excluding table/stand, Internet final-private-household hobby retail independent of brand.; excluded_products: Household or bookbinding machines, other stitch/needle/lubrication/drive construction, unmatched or incomplete kit, table/stand-inclusive supply boundary, business/professional/resale, used/altered, installation/assembly/energizing/sewing/trial/repair, store pickup and rental.; representative_product: Manufacturer products are construction/function/version evidence cases only, never brand/model/source eligibility. Each configuration needs its own actual release, contract, BOM and measurement; case values are not defaults.; production_route: Complete original manufacture and factory packing -> supplier dispatch -> actual inbound or drop-ship movement -> online order/payment and fulfilment custody -> qualified freight handover -> entitlement observation and responsible returns/corrections.; market_state: Initially new, unused, complete original configuration; actual assembly/fluid/packing state recorded under configuration_work. Opened, returned, refused, lost and discarded states remain separately traced.; What: Goods-inclusive Internet retail fulfilment of complete new original-packed semi-dry single-needle lockstitch industrial sewing head with matched direct-drive/control kit; How much: One final-valid original purchase entitlement, 1 Item(s); How well: Matched declared configuration delivered complete and conforming; a retained conforming replacement fulfils the same entitlement once; How long or cycle: One initial retail fulfilment cycle through policy-clock closure and known claim closure under c_clock, with late-event version corrections; reference_flow_link: retail_service | un-cpc; manufacturer |
| road_gate | retail | From the supplier-dispatch gate through every responsible inbound, final, attempted, reverse and redelivery segment this bounded route admits road freight only. Instantiate parcel and pallet road activities separately by actual carrier/vehicle/configuration/segment with exact road-specific source and measured gross mass-distance. Air, rail or waterway foreground movements are not silently inside this road card: retain actual liability and add their distinct atomic mode cards, native protocols and reviewed source rules before completing that route. Earlier transport within the complete goods manufacturing source retains its actual mode once. |  |
| packing_state | retail | Each packing card identifies one complete actual construction, not a selector. New pallet input is a newly supplied one-way softwood pallet released with the order, including actual metal fasteners; it is not a leased, pooled or returnable handling asset. Reusable transport/warehouse pallets belong once to their owner service resource profile, with actual maintenance, loss, freight and capacity-equivalent lifetime allocation under a_drivers; their purchase mass is never a second pallet material input. A return or reuse of a previously attributed same-original packing member carries its history without new manufacture. Only listed constructions may use these cards: uncoated dry kraft protective paper wrapper is one paper construction; polymer-coated/laminated paper needs its own exact composite card/source before completion. Still-attached tape/labels are included in the measured parent carrier; detached child mass is subtracted from that parent. A discarded intact original owns only its actually retained constituents/packing; separately removed packaging never remains in waste_goods or treat_goods. Record each real constituent/attachment state separately and match its treatment profile. A missing whole-original constituent, a different carrier construction or uncontained spill is an explicit scope/inventory gap, never an assumed zero. |  |
| manufacturing_drivers | retail | The a_drivers manufacturing hierarchy is process-specific and cannot allocate an entire electronic device, motor, oil-filled machine or kit by dry material mass. Attribute measured constituent and job resources directly first. For shared machining/forming/electronic-assembly/test/packing operations allocate operating residuals to actual jobs by measured machine-active seconds, standing residuals by nonoverlapping reserved capacity-time and capital by actual lifetime capacity exposure, across all beneficiaries. Within a job producing only the same configuration, divide its remaining common burden by independently counted accepted complete originals; rejected output remains in that same job burden. Mixed configurations require measured configuration-specific active processing times before the within-configuration accepted-count division; unknown separation blocks a complete source. Dry accepted mass is used only for physically homogeneous material co-output separation within the same material-conversion job, never for unlike devices or components. Enthalpy drivers apply only to an evidenced actual thermal process, from measured input/output composition, mass, phase and temperature and traceable thermophysical data; absent/unknown data cannot become a default heat capacity or conversion. Supplier source custodian must expose original job IDs, resource meters, all accepted/rejected quantities, active/reserved/lifetime intervals, full beneficiary totals and the exact attribution map in the source model. For actual on-site or upstream combined heat and power (CHP), useful electricity and useful heat are energy co-outputs, not material co-outputs or accepted device counts. First retain measured stream-specific direct resources with their own stream; allocate only the remaining inseparable common native-resource pool by same-delivery-gate measured useful energy: electricity_share=E_MJ/(E_MJ+H_MJ), heat_share=H_MJ/(E_MJ+H_MJ). Obtain E_MJ from measured useful exported/delivered electricity kWh*3.6, and H_MJ=sum(mass_kg*(h_supply_MJ_per_kg-h_return_MJ_per_kg)); mass_kg is only the measured useful delivered heat-carrier mass at that same delivery gate, and both h_supply_MJ_per_kg and h_return_MJ_per_kg are fixed in MJ/kg, converting original kJ/kg by division by1000 first. Match actual medium/composition, temperature, pressure, phase, supply/return enthalpy-source records and meter calibration; do not assume constant heat capacity. Only actual useful delivered electricity/heat enters the energy denominator: rejected/dumped heat is excluded, and recirculating/re-metering an internally recovered carrier never adds a second useful output. Retain source meters, same gate/period and every direct/common stream beneficiary; do not assume efficiency, heat capacity, temperature or dry-mass shares, and do not reallocate an already stream-attributed source. Pair internal recovered energy carriers as internal transfers and count their originating resource pool once; exports receive no avoided-production or substitution credit. A positive common pool with missing or zero useful-energy denominator remains an open liability and blocks a complete source. |  |
| evidence_scope | retail | Public originals support only their own cases or classification. Independently verify actual per-g label/OEM release, complete kit/packing BOM, final household purpose, actual customer/merchant/carrier contract versions and native sources; never import another shop clock, fee, mass, route, stock or LCI. Occurrence and absence require complete-period signed ledgers and calibration/reconciliation evidence. | manufacturer; un-cpc; sewing-refunds |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| retail | Goods-inclusive Internet retail of semi-dry single-needle lockstitch industrial sewing-head kits | required | all actual class-qualified online fulfilment | foreground | retail_service |

### Process: Internet retail (`retail`)

#### Inputs

##### Product flows

###### complete new original-packed semi-dry single-needle lockstitch industrial sewing head with matched direct-drive/control kit (`goods`)

One intact configuration-specific whole original; c_goods owns all original parts, manufacture and packing. Instantiate unlike originals separately.

- Selected flow: complete new original-packed semi-dry single-needle lockstitch industrial sewing head with matched direct-drive/control kit
- Flow property / unit: Number of items / Item(s)
- Amount rule: A_goods/Q
- Value mode: foreground_record
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: collected_record
- Collection protocol: `cp_goods`
- Sources: `manufacturer`

###### Road freight transport service (`freight`)

One actual carrier/mode/configuration/segment road-freight service, separately instantiated for parcel or pallet service; c_transport fixes native activity and a_drivers its full running/dwell/empty/capital resources.

- Selected flow: Road freight transport service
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

###### Treatment service for discarded complete semi-dry single-needle lockstitch industrial sewing head with matched direct-drive/control kit (`treat_goods`)

One actual receiver/stage treatment of the exact remaining constituent and attachment state in waste_goods, in real stage-accepted kg. Complete treatment profile owns the actual retained fluids/components, excludes removed packing and separately owned freight. A missing constituent or uncontained spill requires explicit atomic inventory amendment first.

- Selected flow: Treatment service for discarded complete semi-dry single-needle lockstitch industrial sewing head with matched direct-drive/control kit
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

###### New one-way softwood freight pallet (`pallet`)

Actual first consumption or causally attributable discard of a new one-way complete softwood pallet including fasteners, outside the original goods source. Track carried opening stock and release with the order; pooled/returnable assets belong to their service resource profile under packing_state/a_drivers, not another purchase-kg input. Absence requires cp_packing evidence.

- Selected flow: New one-way softwood freight pallet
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

###### Treatment service for discarded uncoated dry kraft protective paper wrapper (`treat_paper_wrap`)

One actual receiver/treatment route/stage service for this exact carrier, in actual stage-accepted kg; c_stock retains rejection, partial treatment and redispatch. Freight scope separately excludes already included resources.

- Selected flow: Treatment service for discarded uncoated dry kraft protective paper wrapper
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

###### Goods-inclusive Internet retail fulfilment of complete new original-packed semi-dry single-needle lockstitch industrial sewing head with matched direct-drive/control kit (`retail_service`)

One final-valid fulfilment under c_reference; all original failures remain in numerator.

- Selected flow: Goods-inclusive Internet retail fulfilment of complete new original-packed semi-dry single-needle lockstitch industrial sewing head with matched direct-drive/control kit
- Flow property / unit: Number of items / Item(s)
- Amount rule: 1 Item(s)
- Value mode: calculated_value
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: collected_record
- Collection protocol: `cp_goods`

##### Waste flows

###### Discarded complete semi-dry single-needle lockstitch industrial sewing head with matched direct-drive/control kit (`waste_goods`)

Record the actual discarded original remaining complete constituent/attachment state; opened, damaged or failed state is not a claim of new factory packing. Removed packing is weighed out of the parent into the exact child, never overlapping whole-original kg. c_stock records net newly generated kg, not redispatch. Custody QA only with no second treatment background; actual treatment belongs to treat_goods.

- Selected flow: Discarded complete semi-dry single-needle lockstitch industrial sewing head with matched direct-drive/control kit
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

###### discarded uncoated dry kraft protective paper wrapper (`waste_paper_wrap`)

Only actual generation of this carrier; c_stock records net new mass and exact attached state. Custody QA exchange has no second background treatment; treat_paper_wrap owns treatment. Full-period material/damage/stock ledger proves absence; identity/composition mismatch requires amendment first.

- Selected flow: discarded uncoated dry kraft protective paper wrapper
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
| a_drivers | retail | Fix operating/standing/capital and all-beneficiary drivers by the following service rules and manufacturing_drivers; no later free method choice. Fix component drivers before data collection: manual work active person-seconds; workstation operating electricity measured device watt-seconds and residual occupied area*time; premises operating heat/cooling/water/cleaning/waste by served area*time; warehouse conditioned storage by occupied plus reserved nonoverlapping m3*h; digital compute by measured CPU core-seconds, storage byte*h, network bytes for operation and reserved bandwidth*time for standing. Payment operations retain actual operation types and timings. Road freight running by measured shipment-unit tonne-km; dwell/handling by occupied volume*time; empty-return resources by previous loaded-tour beneficiaries mass-distance; reserved unused tour capacity by booked mass-capacity*time. Capital by actual capacity-equivalent reserved lifetime exposure/(actual available capacity*actual lifetime); union overlapping occupied/reserved/idle intervals, add only genuinely unreserved occupancy. Include all beneficiaries and unused capacity once. Service-native A never receives these capital fractions; resource X alone does. |  |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_goods | retail | goods; retail_service | original and entitlement history |original_id; final_entitlement_id; actual configuration/BOM/revision; original members/packing; actual final-use function; state at receipt/dispatch/handover; source B/D/model/hash; g; actual constituent identities/BOM; actual assembly/fluid state; movement/custody; acceptance/refusal/replacement; policy/clock; loss/stock; source component property/native_unit; supplier job ID; resource meters; configuration accepted/rejected counts; active/reserved/lifetime intervals; thermal measured composition/phase/temperature and traceable thermophysical data | Scan individual/lot IDs and count complete configurations at each actual gate; inspect and photograph the original member list and actual factory assembly/fluid state without unrecorded intervention. Reconcile supplier/retailer/customer/receiver signed records and actual contract versions. Supplier source custodian retains the job IDs, raw resource meters, all accepted/rejected quantities, machine-active/reserved/lifetime intervals and attribution map required by manufacturing_drivers. per reference flow; apply c_reference, c_clock, c_goods and c_stock then divide Q once. | Item(s) | Each original, event and correction | Complete declared pool period plus linked original corrections; lifetime coverage where capital | Every actual owner/site/provider/customer-responsible stage | per reference flow | Signed raw logs AND original receipts AND calibration AND source hashes; q_complete absence evidence; no missing=zero |
| cp_transport | retail | freight | segment and tour record | movement_id; paired IDs; carrier/mode/vehicle; weighed gross/tare/contents/direct/common packing; GPS km; loaded/empty/dwell; all beneficiaries; capacity/lifetime; native B/D/A/X |Calibrated scale at each changed road shipment-unit state (parcel/pallet); carrier signed scans and GPS/route logs per segment; verify actual carrier contract and complete profile, not charged shipping fee. per reference flow; apply listed rules then divide Q once  c_transport; a_layers; a_drivers; c_source | kg; km; tkm | Each segment and empty tour | Complete declared pool period plus linked original corrections; lifetime coverage where capital | Every actual owner/site/provider/customer-responsible stage | per reference flow | Signed raw logs AND original receipts AND calibration AND source hashes; q_complete absence evidence; no missing=zero |
| cp_digital | retail | compute; storage; network | native digital metering | event/request_id; order/beneficiary; operation type; provider/configuration; CPU core-seconds; bytes stored/retention intervals; transmitted bytes; reservations; technical core mappings; component B/D/A/X; source models/hashes |Export actual provider counters and configuration logs for browsing, order, payment authorisation/capture/settlement/cancellation/reversal/refund/failure/dispute; reconcile merchant and payment-provider event IDs. Map vCPU to physical capacity only using measured provider equivalence, not assumed 1:1. per reference flow; apply listed rules then divide Q once  a_layers; a_drivers; c_source | core*h; byte*h; GB | Each event and metered interval | Complete declared pool period plus linked original corrections; lifetime coverage where capital | Every actual owner/site/provider/customer-responsible stage | per reference flow | Signed raw logs AND original receipts AND calibration AND source hashes; q_complete absence evidence; no missing=zero |
| cp_work | retail | merchant_work | responsible manual work | person/task_id; start/end; active seconds; owner/site; all beneficiary tasks; equipment/space intervals; operating B/D; capital full lifetime/capacity; source profile and hash; customer preparation |Dated task time logs, observer cross-check and calibrated workplace submeters; survey actual equipment, floor area and shared/landlord systems. Separate simultaneous persons from mapped asset intervals. Retain real customer responsible return printing/packing work and resources once. per reference flow; apply listed rules then divide Q once  a_layers; a_drivers; c_source | h | Each person-task and meter interval | Complete declared pool period plus linked original corrections; lifetime coverage where capital | Every actual owner/site/provider/customer-responsible stage | per reference flow | Signed raw logs AND original receipts AND calibration AND source hashes; q_complete absence evidence; no missing=zero |
| cp_warehouse | retail | warehouse | physical storage cells | zone_id; original/member; dimensions measured m; volume m3; occupied/reserved half-open h; all beneficiaries; temperature; actual facility B/D/X; capacity/lifetime |Measure packaged object occupied bounding dimensions and assigned storage-cell capacity with calibrated ruler/zone plan; timestamp actual custody scans and reservation records. No customer post-release storage. Supplier drop-shipping retains actual source warehouse evidence. per reference flow; apply listed rules then divide Q once  a_layers; a_drivers; c_source; c_stock | m3*h | Each custody/reservation interval | Complete declared pool period plus linked original corrections; lifetime coverage where capital | Every actual owner/site/provider/customer-responsible stage | per reference flow | Signed raw logs AND original receipts AND calibration AND source hashes; q_complete absence evidence; no missing=zero |
| cp_packing | retail | box; tape; label; pallet; stretchfilm | new material member ledger | member/lot_id; actual material/adhesive/liner/grammage; owner/printing gate; supplier source B/D/model/hash; opening/new receipt/transfers in/first consumption/new disposal/transfers out/closing kg; causal order/original ID; new/reused/one-way or returnable-asset state; wood/fastener/resin/foam/strap composition; moisture basis/method/tare; label peeled/attached/removed; occurrence/absence evidence | Use calibrated scales for each member/lot gross and tare; measure actual wood/paper moisture with wet/dry basis and traceable supplier method, never fixed moisture or nominal density. Verify complete pallet fasteners, LDPE resin and actually removed original foam/strap/wrapper composition; no composite-as-pure-material substitution. Weigh label assembly before peeling and liner after; sign finished-print acceptance and identify print owner/all same-source jobs. Reconcile first consumption, causal discard and opening/closing stock under packing_state, c_stock and c_amounts; per reference flow divide Q once. | kg | Each new/reused/rejected lot, stock movement and actual packing event | Complete declared pool period plus linked original corrections; lifetime coverage where capital | Every actual owner/site/provider/customer-responsible stage | per reference flow | Signed raw logs AND original receipts AND calibration AND source hashes; q_complete absence evidence; no missing=zero |
| cp_waste | retail | all waste and treatment rows | carrier generation and treatment stages | origin/member_id; parent-child; actual composition/state; receiver/permit/process; opening/new/reentry/transfers/closing/loss; stage accepted/rejected kg; partial fate; treatment B/D/A/X; freight owner |Calibrated tare/gross weighs at generation and each custody/receiver gate; signed receiver weighbridge and stage logs including rejection/partial treatment. Trace original factory packing by its real construction: instantiate separate exact carrier if unlike listed carriers; no invented homogeneous material for a composite. Physical movement output is custody QA only; treatment inputs own actual treatment once. per reference flow; apply listed rules then divide Q once  c_stock; a_layers; a_drivers; c_source | kg | Each origin, movement and treatment stage | Complete declared pool period plus linked original corrections; lifetime coverage where capital | Every actual owner/site/provider/customer-responsible stage | per reference flow | Signed raw logs AND original receipts AND calibration AND source hashes; q_complete absence evidence; no missing=zero |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| c_reference | retail_service | Q=sum_e v_e over the closed declared pool: v_e=1 only for a finally retained conforming complete entitlement and v_e=0 only for an evidenced finally cancelled or refused entitlement. An unresolved outcome has no assigned v_e and makes final Q and complete per-reference results unavailable; report its count and positive resources as open liabilities instead of substituting zero. Replacement dispatches fulfil the same entitlement and never add Q. Keep final configuration axis e distinct from every original o. Preserve closed zero-Q positive-resource strata in the portfolio numerator; divide the sum of all attributable original numerators by the sum of complete matching Q once, never discard failed strata or average ratios. | v_e; entitlement_id | Q |  |
| c_clock | retail_service | At order creation retain each applicable actual dated retailer policy, customer type, lawful agreed exception and responsibility. For every return/cancellation/shortage/damage notice clock record trigger timestamp, duration, calendar/working-day unit, holidays and timezone; compute all cutoffs and use their latest, then close only after every known original claim and physical responsible movement is reconciled. Conflicting/unknown clocks remain incomplete; no case return or guarantee duration default. Ordinary downstream warranty is not a retail stock clock; later responsible events reopen versioned original liabilities. | policy; trigger; duration; calendar; timezone; claims | Closed entitlement observation | sewing-refunds |
| c_goods | goods | Count new originals N by immutable original/configuration/lot. For every native resource component k, original vector W_ok=B_ok/D_o from its exact complete source at supplier dispatch; D_o independently measured accepted originals. Assign the whole vector once to the final entitled original or causally failed/lost original, retaining inherited vectors through internal transfer/return. Opening/closing unsold and externally transferred originals carry their full vector to their true owner, never a target sale by assumption. A jointly sourced undivided vector with unresolved responsibility blocks completion; no arbitrary partial manufacture fractions. Manufacturing rejects and yield are inside B,D, never added again. | B_ok; D_o; original_id; ownership | Original-count ledger AND component-native goods vector |  |
| c_source | all service and material inputs | Derive native service activity A_target from raw activity using a_layers independently of resource attribution. For each k derive X_target,k with a_layers/a_drivers from original native B,D. Then f_k=X_target,k/A_target and n=A_target/Q; n*f_k=X_target,k/Q exactly once. For a material source use f_k=B_k/D_native and measured target accepted kg or Item(s), with preacceptance rejects retained in B. Never mix provider configurations or apply resource/lifetime fractions to A. Positive X with A=0 or Q=0 is retained open numerator; no complete per-FU result until valid denominator. For goods only, the unique whole-original coefficient is f_goods,o,k=W_ok=B_ok/D_o already obtained by c_goods, in resource k per accepted original. For each exact original/source/configuration instance o, N_o is the c_amounts attributable original count in A_goods, including its carried or failed-original ownership; its final goods contribution is N_o*W_ok/Q, summed over the disjoint actual o instances. The generic material-source B_k/D_native rule above does not divide W_ok again: never divide by D_o or Q twice, recompute a second whole-original background source, or add constituent vectors already owned by that complete original. | B; D; A; X; Q; N_o; W_ok | Native source coefficients AND final amounts |  |
| c_transport | freight | Per actual movement segment A=sum(shipment-unit (parcel/pallet) gross measured kg/1000*GPS/dispatch-log km); kg includes actually carried goods and attached packing only. Record temperature/moisture/tare; manufacturer approximate weight is not measurement. Allocate within a mixed road shipment unit: b_i=measured contents_i+direct packing_i; common packing_i=common packing_total*b_i/sum b_j, then shipment-unit share=(b_i+common packing_i)/actual total gross. Positive common mass with zero b is incomplete. Add all attempted, reverse and empty tour resource components through a_drivers; do not multiply another empty-leg factor if source already owns it. | gross_kg; tare; distance; b_i; source_scope | Measured tonne-km AND attributed transport resources |  |
| c_stock | goods and waste | Maintain whole-original counts, each member/carrier native kg, and native resource vectors in separate ledgers; every balance term has the same property/unit as its ledger. Original-count disposal records count of disposed complete originals, never kilograms. For each mutually exclusive custody/member ledger: opening+new receipt+external reentry+internal in=qualified release+supplier transfer+internal out+new disposal+closing+documented loss. Link count and mass only by measured original/member IDs and same-state weights, not a catalogue default. Pair internal movements; qualified handover ends retail stock custody. For each waste carrier kg: opening held+new generation+external reentry+transfers in=accepted treatment+transfers out+closing held+documented loss. New generation is counted once per physical origin; receiver rejection/redispatch is not new waste. Actual removal of a label, strap, foam, wrapper or pallet transfers its measured mass out of the remaining parent and into the exact real child, without a second manufacture or overlapping carrier. Stage treatment uses accepted kg and real partial processes once; no complete-treatment factor per repeated shipment. Unsold goods and unused new packing carry their original manufacturing vectors to their true next owner, including opening inventory released later. | member_id; movement_id; custody; generation; accepted_stage; vector | Signed count/mass balances AND resource ownership |  |
| c_amounts | retail | A_goods counts complete factory-new originals whose inherited c_goods manufacture vectors are attributable to this target, including opening inventory released and causally failed/lost predecessors. A_box, A_tape, A_label, A_pallet and A_stretchfilm are actual native kg of new material first consumed for the target originals or causally discarded for that target, including attributable consumption of opening new-material stock with its carried source vector. Purchased/accepted but unused closing stock and transfers to other owners are excluded from target consumption; original factory packing and reused members add no new manufacture here. Reconcile opening+new receipt+transfers in=first consumption+new disposal+transfers out+closing in cp_packing, with distinct causal ownership. A_freight is actual road tkm; compute/storage/network/work/warehouse activities are independently metered in their native units under a_layers; A_treat_carrier is stage-accepted kg. G_waste_carrier is net newly generated physical-origin kg under c_stock, excluding reentry/transfers. Each native numerator is divided by final complete Q once, with c_source coefficients applied once; positive resources with unknown or zero denominators remain open. | native_card_numerators; Q | Native card amounts per reference flow |  |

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
| un-cpc | official_guidance | UNSD CPC Version 3.0 62388; https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/62388 | Classification scope interpretation only, not actual product/channel/measurement or whole-leaf equivalence. |
| manufacturer | handbook | JUKI Canada, DDL-8000A Series, manufacturer product/model table. https://juki.ca/ddl-8000a-series | Manufacturer construction/function/regional-version cases and counterevidence only; no proof of actual stock, channel contract, quantity, BOM, LCI or legal/safety compliance. Verify actual label/use restrictions and release per g. |
| sewing-refunds | standard | https://sewingmachinesuk.co.uk/policies/refund-policy | Sewing Machines UK refund policy; actual return authorisation/physical inspection and buyer-paid return example only; exact head-kit/customer contract and all clocks must be collected, no duration or fee default. |
| sewing-offer | handbook | https://sewingmachinesuk.co.uk/products/juki-simply-smart-ddl-8000a-series | Actual online offer includes British Stand: counterevidence for a different supply boundary, not proof of table-free kit stock, actual transaction or complete source. |
