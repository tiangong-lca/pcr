---
pcr_id: pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.mail-order-or-internet-retail-trade-services-of-solid-liquid-and-gaseous-fuels-and-rela-120a330b
language: en-US
status: candidate
sync_with: pcr.zh-CN.md
---

# Goods-inclusive Internet retail of original sealed bags of untreated hickory smoking wood chips

## 1. Scope and Applicability

Apply scope_gate, retail_gate, configuration_work and source_contract together. This is a substantive product class and specified online route; case facts cannot establish another configuration or merchant activity. All duties below apply to actual source instances, not just the final product name.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.mail-order-or-internet-retail-trade-services-of-solid-liquid-and-gaseous-fuels-and-rela-120a330b |
| classification_refs | CPC 3.0 62391; narrower |
| covered_products | Original sealed bags of untreated unflavoured hickory wood chips for food smoking, actual taxon/composition and preparation/drying state verified by lot, Internet final-household retail independent of brand and nominal fill. |
| excluded_products | Other wood identity/blends/additives or treatment, charcoal/pellets/logs, loose/repacked/soaked or opened sale bags, customer burning/preparation, petroleum/LPG/nuclear fuels, business/resale, store pickup and rental. |
| representative_product | Manufacturer products are construction/function/version evidence cases only, never brand/model/source eligibility. Each configuration needs its own actual release, contract, BOM and measurement; case values are not defaults. |
| production_route | Complete original manufacture and factory packing -> supplier dispatch -> actual inbound or drop-ship movement -> online order/payment and fulfilment custody -> qualified freight handover -> entitlement observation and responsible returns/corrections. |
| market_state | Initially new, unused, complete original configuration; actual assembly/fluid/packing state recorded under configuration_work. Opened, returned, refused, lost and discarded states remain separately traced. |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Goods-inclusive Internet retail fulfilment of complete new original sealed bag of untreated unflavoured hickory wood chips for food smoking |
| How much | One final-valid entitlement for one sealed bag, 1 Item(s); c_sale_group defines grouped sales |
| How well | Matched declared configuration delivered complete and conforming; a retained conforming replacement fulfils the same entitlement once |
| How long or cycle | One initial retail fulfilment cycle through policy-clock closure and known claim closure under c_clock, with late-event version corrections |
| reference_flow_link | retail_service |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Goods-inclusive Internet retail fulfilment of complete new original sealed bag of untreated unflavoured hickory wood chips for food smoking |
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
| product_classification_scope | Narrower Internet retail subset of CPC3.0 62391 for the expressly defined goods class, never whole-leaf coverage. Verify final-use purpose and actual online contracting/delivery route. |
| recursive_input_rule | Do not insert the final retail service recursively for internal transfers or returns. Each actual original source retains its manufacture vector and paired movements; no new manufacture on re-entry. |
| upstream_dataset_requirement | Exact actual object/configuration/state and source gate, source hash, native denominator D and full resource boundary under source_contract; complete original and its included parts never coexist as additive inputs. |
| disclosure | Declare goods-inclusive scope, dispatch/receipt/handover gates, all original source histories, actual policies and clocks, resource owners, source boundaries and incomplete identities. This methodology is prospective eligibility, not evidence of merchant compliance or actual transactions. |

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| scope_gate | retail | Original sealed bags of untreated unflavoured hickory wood chips for food smoking, actual taxon/composition and preparation/drying state verified by lot, Internet final-household retail independent of brand and nominal fill. Define homogeneous g before collection by manufacturer/site/region, lot/revision, actual composition/manufacturing route, original packing, released storage and acceptance specification. Actual wood taxon/composition/purity and no-additive/treatment declaration, chipping/drying route, wet/dry basis and same-state moisture/density, bag barrier/closure and BOM, net fill, supplier lot, storage time/conditions and original label. Trade hickory is not proof of species or purity. Retain g and actual source/provider/stage pools separately with their own label, release, matched BOM and contract evidence. Brand is traceability; a case proves no other g. Do not treat unlike g as equivalent. Aggregate actual attributable totals over matching final-valid Q once and disclose the mix. Failed predecessors retain their own source vectors even when unlike the final g. The Weber case structured webpage labels the12digit077924051517 value as gtin13; reconcile actual bag/supplier barcode records and never claim a verifiedGTIN13 from that field. | manufacturer; un-cpc |
| retail_gate | retail | Include actual manufacture of every responsible original, inbound/last-mile/reverse/redelivery freight, storage, picking, packing, online browsing/order/payment authorisation/capture/settlement/failure/cancellation/reversal/refund/dispute, manual support and responsible return preparation. Include supplier drop-shipping under the same owner map. Physical qualified handover ends retail stock custody even while entitlement observation continues. Ordinary downstream use, normal customer packing disposal and manufacturer-only post-use warranty are outside; actual original-order retailer support later corrects the original pool. Financial refund alone proves neither physical fate nor failure of a retained conforming fulfilment. Record the contracting merchant, marketplace/platform, payment/acquiring provider, fulfiller and customer purpose separately. Include every responsible party's actual processing/network/storage/manual/physical resources through the same nonoverlap owner map; platform and seller fees are not environmental activities. Only private-household final use qualifies; business/professional procurement, resale and physical-store pickup are excluded. Actual per-region label/use restrictions and customer purpose require evidence; a business-to-business merchant page cannot prove household eligibility. Dated merchant case clocks/fees are not defaults; c_clock uses the actual applicable order contract and all original claims. | merchant-contract |
| configuration_work | retail | No opening, soaking, blending or burning. Intact bags do not prove zero gas/moisture exchange: apply bio_balance with matched supplier samples and custody monitoring, including zero evidence or measured biological flux. Unknown gas composition or uncontained losses block completion until actual species/carrier rows and validated measurement method are added. At receiving and pre-dispatch verify actual original member count, identity, seals and visible state for every original/lot; inspection time belongs to merchant_work. No unrecorded intervention. Whole-period equipment/maintenance/damage/leak logs and site checks establish excluded activity absence; unknown is incomplete. If incompatible activity occurred retain its liability and amount, and explicitly amend cards, protocols and source rules before completing; never silently exclude it. | manufacturer |
| source_contract | retail | Each concrete exchange instance requires actual object, owner/provider, configuration, stage start/end, raw native source B and denominator D, exact source model and hash, direct response and receipt. Complete original source must cover: Actual forestry/raw wood acquisition, taxon-specific preparation/chipping/drying, bag manufacture/filling/closure and original packing through dispatch; upstream biogenic carbon/land-use and energy profiles remain source-native. Never credit hypothetical customer combustion or assume a case volume is measured mass. Any profile gap blocks a complete dataset. Separate whole-original/asset profiles from dated true replacement scopes. Each service below is one bounded native-unit activity with a complete independently inspectable resource profile, not a fee proxy. Actual third-party contracts are required only where contracted; owned operations need real owner and equivalent resource evidence. No unidentified omnibus service or Item(s) substitute for h/kg/tkm. One physical-resource/asset-component/interval owner map spans all cards/providers; compute, storage and network profiles exclude already characterized components and manual work excludes workers inside carrier/storage profiles. Source-contained energy/capital/maintenance/printing/transport/treatment must not be added again; remove separately added scopes before using complete profiles. | manufacturer |
| packing_gate | retail | Admitted added packing is corrugated fibreboard box, dry pressure-sensitive paper tape and finished printed paper self-adhesive shipping-label assembly with siliconized paper release liner; original factory packing remains in goods only. Each actual paper/tape/adhesive construction must match its source instance. Other added packing or wet-activated tape requires an explicit inventory amendment first. Label source owns substrate, adhesive, liner, ink and actual printing energy/capital/rejects before signed finished-label acceptance at the fulfilment packing station. Customer new return-label printing follows the same gate and source rule; no second manufacture for reused packing. After that gate, foreground owns unused label rejects, peeled liners and actual removed labels; still-attached labels/tape remain in their physical carrier. Label assembly source mass includes liner; transported parcel mass excludes removed liner. Conditional added packing also admits an actual softwood freight pallet and low-density polyethylene stretch film, individually pallet and stretchfilm; original packing manufacture stays only in goods. Weigh each actual new or removed original packing member separately by complete material/composite construction: listed corrugated board, paper wrapper, paper tape/label/siliconized liner, softwood pallet, LDPE film, EPE foam, EPS foam, PP strap and steel strap are supported. Other original materials/composites or unlike actual composition require exact atomic card/source-protocol amendment first; never use a similar name or zero. Attached labels/tape remain in parent gross mass; only actual removal creates a child, never overlapping mass. Single-use new material is attributed at actual first use or causal discard, not mere receipt. A returnable/pooled pallet or reusable crate remains its owner's capital asset: include its actual manufacture, repair, cleaning and end-of-life through the single freight/warehouse bounded-service component that owns each stage, allocated by the a_drivers lifetime-capacity exposure across all actual cycles/beneficiaries; never charge whole manufacture per trip or set wear/resources to zero because reused. Record pallet/asset ID, one-way/pooled status, all cycle and reservation intervals, measured capacity, complete lifetime/service source and each owner. Original pallet manufacture already in goods is removed from any overlapping service profile. The pallet card is only newly first-used one-way pallet mass; returned empty pallets still incur actual freight. Listed paper-wrapper card supports only uncoated kraft paper; polyethylene-coated or other composite ream wrappers require one exact complete composite carrier card and matched treatment, not pure-paper substitution. No new carton/film/label manufacture is repeated for original packaging or reused members. |  |
| bio_balance | retail | For every lot and original bag retain actual taxon/composition/purity, bag barrier/closure/geometry and actual custody age, temperature, humidity and duration. Supplier matched samples, not opened sale bags, measure as-received and dry wood under the documented calibrated supplier method/endpoint: w=(m_received-m_dry)/m_received and dry=m_received*(1-w); retain uncertainty and no default endpoint, moisture or density. Distinguish water change from dry-matter oxidation. Conduct calibrated whole-unopened-package chamber trials with separately measured exterior headspace volume, actual matched bag count and inlet/outlet gas flow and species-specific concentration. For each interval and species s on the SAME actual mass/volume, temperature, pressure and dry/wet basis, S_s=integral(F_out*C_out,s-F_in*C_in,s)dt+[H_s(end)-H_s(start)]-blank_s, H_s=exterior_headspace_volume*C_s. F is m3/h, C is kg/m3, H and S are kg; record instrument-native quantities and validated same-state conversion/calibration. Where wet/dry corrections are used they apply once to the matching concentration/flow, not twice. Keep unrounded signed results and uncertainty; only validated real outward exchange goes to emission and inward exchange to resource uptake; negative/noisy or below-detection results are not silently truncated or coded zero. Gas retained inside a sealed product bag is product/internal headspace stock, not an ambient emission; measure retained internal gas on matched supplier samples for carbon/whole-mass reconciliation and count only an actual release across the bag/environment interface in the exterior experiment. Do not infer O2 consumption or one gas from weight loss. Measure CO2, CO, CH4 and O2 independently; screen VOCs with sorbent/GC-MS identification and compound-specific calibrated mass response, never PID/isobutylene-equivalent or total-VOC as one chemical mass. Obtain species, formula, molecular mass, actual medium and per-species mass for every detected VOC; before a complete dataset add its exact atomic exchange with the same fixed flux/ownership method and official identity, rather than a plural VOC card. Unidentified peaks or unsupported species remain quantified uncertainty/open liabilities; no zero or generic proxy. The present atomic cards cover O2, water-vapour uptake/emission, biogenic CO2/CO/CH4 and hickory wood dust; they do not assert these are the only gases. Measure uncaptured wood dust by calibrated gravimetric sampling with actual sampled/exhaust flow, blank, capture efficiency, particle-size basis and deposition assessment; dust captured by actual operations belongs to its real waste carrier, not the same elementary air emission. Stratify actual g by pack geometry/seal, age, moisture and custody climate; integrate the measured per-bag time-resolved rate over each matching original bag custody history and sum actual originals, never apply a bulk-spruce/pellet factor or assume linear mass-time scaling between unlike packs. Trial coverage must cover the full actual age/climate/state interval; unsupported extrapolation blocks completion. Attribute flux to the original owner/vector under c_goods, including failed and stock histories, then divide Q only once. Independently close physical wet/dry mass and carbon across original stock, receipts, qualified release, transfer, remaining goods, waste, actual internal gas stocks and measured environmental exchanges. Carbon closure uses measured wood/dust carbon fractions plus CO2 carbon12/44, CO12/28, CH4 12/16 and each identified VOC carbon fraction from its verified formula; do not use balance residual as a measured gas or repeat upstream forestry uptake credit. Unknown gas/medium/liquid loss requires exact species/carrier completion with this measurement method; assay resources and sample waste remain with their actual supplier/foreground owner once. This is a prospective collection method; cited bulk-storage research is counterevidence to assumed zero, not a bag emission factor, storage limit or legal standard. | manufacturer; wood-storage-research |
| identity_and_function | retail | The following identity/function/exclusions constrain every card, protocol and source: canonical_pcr_id: pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.mail-order-or-internet-retail-trade-services-of-solid-liquid-and-gaseous-fuels-and-rela-120a330b; classification_refs: CPC 3.0 62391; narrower; covered_products: Original sealed bags of untreated unflavoured hickory wood chips for food smoking, actual taxon/composition and preparation/drying state verified by lot, Internet final-household retail independent of brand and nominal fill.; excluded_products: Other wood identity/blends/additives or treatment, charcoal/pellets/logs, loose/repacked/soaked or opened sale bags, customer burning/preparation, petroleum/LPG/nuclear fuels, business/resale, store pickup and rental.; representative_product: Manufacturer products are construction/function/version evidence cases only, never brand/model/source eligibility. Each configuration needs its own actual release, contract, BOM and measurement; case values are not defaults.; production_route: Complete original manufacture and factory packing -> supplier dispatch -> actual inbound or drop-ship movement -> online order/payment and fulfilment custody -> qualified freight handover -> entitlement observation and responsible returns/corrections.; market_state: Initially new, unused, complete original configuration; actual assembly/fluid/packing state recorded under configuration_work. Opened, returned, refused, lost and discarded states remain separately traced.; What: Goods-inclusive Internet retail fulfilment of complete new original sealed bag of untreated unflavoured hickory wood chips for food smoking; How much: One final-valid entitlement for one sealed bag, 1 Item(s); c_sale_group defines grouped sales; How well: Matched declared configuration delivered complete and conforming; a retained conforming replacement fulfils the same entitlement once; How long or cycle: One initial retail fulfilment cycle through policy-clock closure and known claim closure under c_clock, with late-event version corrections; reference_flow_link: retail_service | un-cpc; manufacturer |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| retail | Goods-inclusive Internet retail of original sealed bags of untreated hickory smoking wood chips | required | all actual class-qualified online fulfilment | foreground | retail_service |

### Process: Internet retail (`retail`)

#### Inputs

##### Product flows

###### complete new original sealed bag of untreated unflavoured hickory wood chips for food smoking (`goods`)

One intact configuration-specific whole original; c_goods owns all original parts, manufacture and packing. Instantiate unlike originals separately.

- Selected flow: complete new original sealed bag of untreated unflavoured hickory wood chips for food smoking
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

One actual carrier/mode/configuration/segment native freight activity, with parcel and pallet services and each road/rail/sea/air mode instantiated independently. Include all actual inbound, last-mile, failed, reverse and redelivery legs under c_transport; a_drivers owns the same service's running, dwell, empty and capital resources once. No fee or assumed road-only substitution.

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

###### Treatment service for discarded hickory smoking-wood-chip consignment (`treat_goods`)

One actual receiver/process/stage treatment for the exact waste_goods carrier and observed composition/state, in measured kg actually accepted at this stage. Retain partial processing/rejection and all receiver resource profiles; separately owned freight is excluded from this same source. No complete-new-object identity or full treatment per shipment is assumed.

- Selected flow: Treatment service for discarded hickory smoking-wood-chip consignment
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

Only a newly supplied one-way complete softwood pallet first used for this target outside the original goods source, in measured whole-pallet kg including actual fasteners and moisture. Carry unused stock and inherited original-source vectors under c_amounts. Pooled/returnable reusable pallets are assets under packing_gate, not this new-material exchange.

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

###### Treatment service for discarded uncoated kraft-paper packaging wrapper (`treat_paper_wrap`)

One actual receiver/stage treatment of the exact detached uncoated kraft-paper wrapper carrier, measured stage-accepted kg with moisture/attached-state reconciliation; no other wrapper construction is substituted. Treat only actually processed stages, excluding independently owned freight.

- Selected flow: Treatment service for discarded uncoated kraft-paper packaging wrapper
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

##### Elementary flows

###### Oxygen uptake from ambient air (`oxygen_uptake`)

Actual foreground goods flux only, separately measured under bio_balance/cp_bio; retain environmental resource input versus air emission direction, state and compartment. Exclude source-contained fluxes. Unknown is never zero.

- Selected flow: Oxygen uptake from ambient air
- Flow property / unit: Mass / kg
- Amount rule: A_oxygen_uptake/Q
- Value mode: foreground_record
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: collected_record
- Collection protocol: `cp_bio`

###### Water vapour uptake from ambient air (`vapour_uptake`)

Actual foreground goods flux only, separately measured under bio_balance/cp_bio; retain environmental resource input versus air emission direction, state and compartment. Exclude source-contained fluxes. Unknown is never zero.

- Selected flow: Water vapour uptake from ambient air
- Flow property / unit: Mass / kg
- Amount rule: A_vapour_uptake/Q
- Value mode: foreground_record
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: collected_record
- Collection protocol: `cp_bio`

#### Outputs

##### Product flows

###### Goods-inclusive Internet retail fulfilment of complete new original sealed bag of untreated unflavoured hickory wood chips for food smoking (`retail_service`)

One final-valid fulfilment under c_reference; all original failures remain in numerator.

- Selected flow: Goods-inclusive Internet retail fulfilment of complete new original sealed bag of untreated unflavoured hickory wood chips for food smoking
- Flow property / unit: Number of items / Item(s)
- Amount rule: 1 Item(s)
- Value mode: calculated_value
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: collected_record
- Collection protocol: `cp_goods`

##### Waste flows

###### Discarded hickory smoking-wood-chip consignment (`waste_goods`)

One actual physical discarded original carrier at its recorded remaining-material, opened/closed and attached-packing state, matched to its original/member IDs and receiver acceptance. It is not automatically complete, factory-new or still fully packed. Weigh the exact carrier kg; subtract detached packing/children before their separate cards. Do not combine unlike carriers, states or receiver routes into one unspecified composition. c_stock owns new generation once; treat_goods owns actual stage treatment once. Separate any actual distinct material carrier with its own exact card before completion.

- Selected flow: Discarded hickory smoking-wood-chip consignment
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

###### Discarded uncoated kraft-paper packaging wrapper (`waste_paper_wrap`)

Only actual detached uncoated kraft-paper wrapper at its evidenced moisture and composition state; no whole ream, plastic coating or unlike protective paper is included. Exact identity mismatch requires a separate correct carrier card before completion. Account once under c_stock; treat_paper_wrap owns actual treatment.

- Selected flow: Discarded uncoated kraft-paper packaging wrapper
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

##### Elementary flows

###### Biogenic carbon dioxide emitted to ambient air (`biogenic_co2`)

Actual foreground goods flux only, separately measured under bio_balance/cp_bio; retain environmental resource input versus air emission direction, state and compartment. Exclude source-contained fluxes. Unknown is never zero.

- Selected flow: Biogenic carbon dioxide emitted to ambient air
- Flow property / unit: Mass / kg
- Amount rule: A_biogenic_co2/Q
- Value mode: foreground_record
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: collected_record
- Collection protocol: `cp_bio`

###### Biogenic methane emitted to ambient air (`biogenic_ch4`)

Actual foreground goods flux only, separately measured under bio_balance/cp_bio; retain environmental resource input versus air emission direction, state and compartment. Exclude source-contained fluxes. Unknown is never zero.

- Selected flow: Biogenic methane emitted to ambient air
- Flow property / unit: Mass / kg
- Amount rule: A_biogenic_ch4/Q
- Value mode: foreground_record
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: collected_record
- Collection protocol: `cp_bio`

###### Water vapour emitted to ambient air (`vapour_emission`)

Actual foreground goods flux only, separately measured under bio_balance/cp_bio; retain environmental resource input versus air emission direction, state and compartment. Exclude source-contained fluxes. Unknown is never zero.

- Selected flow: Water vapour emitted to ambient air
- Flow property / unit: Mass / kg
- Amount rule: A_vapour_emission/Q
- Value mode: foreground_record
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: collected_record
- Collection protocol: `cp_bio`

###### Hickory wood dust emitted to ambient air (`wood_dust`)

Actual foreground goods flux only, separately measured under bio_balance/cp_bio; retain environmental resource input versus air emission direction, state and compartment. Exclude source-contained fluxes. Unknown is never zero.

- Selected flow: Hickory wood dust emitted to ambient air
- Flow property / unit: Mass / kg
- Amount rule: A_wood_dust/Q
- Value mode: foreground_record
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: collected_record
- Collection protocol: `cp_bio`

###### Biogenic carbon monoxide emitted to ambient air (`biogenic_co`)

Only actual wood-origin CO crossing the foreground package/environment boundary, independently measured with specific calibration, blank and exterior headspace storage under bio_balance/cp_bio. Receiving medium is actual ambient air; supplier-pre-dispatch or combustion/service-contained CO is excluded here. No spruce-trial or dry-package zero default.

- Selected flow: Biogenic carbon monoxide emitted to ambient air
- Flow property / unit: Mass / kg
- Amount rule: A_biogenic_co/Q
- Value mode: foreground_record
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: collected_record
- Collection protocol: `cp_bio`
- Sources: `wood-storage-research`

## 7. Allocation and Co-product Handling

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| a_layers | retail | For every source stage/component use exactly one path. Preserve directly target-attributed amount T. If B is a gross source pool, subtract ALL beneficiaries disjoint measured direct parts before allocating its residual: R=B-sum_j direct_j; X_target=T+R*w_target/sum_j w_j. If B is evidenced residual use R=B without another subtraction. Same-layer native units, full beneficiary set and nonnegative reconciliation required. Missing/zero driver with positive R is open liability, never zero. Already target-attributed amounts receive no second share. No revenue/fee allocation or co-product credit; real recovered products retain recorded amounts and treatment with zero avoided-production credit. |  |
| a_drivers | retail | Fix component drivers before data collection: manual work active person-seconds; workstation operating electricity measured device watt-seconds and residual occupied area*time; premises operating heat/cooling/water/cleaning/waste by served area*time; warehouse conditioned storage by occupied plus reserved nonoverlapping m3*h; digital compute by measured CPU core-seconds, storage byte*h, network bytes for operation and reserved bandwidth*time for standing. Payment operations retain actual operation types and timings. Freight running by measured parcel tonne-km; dwell/handling by occupied volume*time; empty-return resources by previous loaded-tour beneficiaries mass-distance; reserved unused tour capacity by booked mass-capacity*time. Capital by actual capacity-equivalent reserved lifetime exposure/(actual available capacity*actual lifetime); union overlapping occupied/reserved/idle intervals, add only genuinely unreserved occupancy. Include all beneficiaries and unused capacity once. Service-native A never receives these capital fractions; resource X alone does. Manufacturing material components use actual dry constituent mass; conversion operating residuals use metered machine active seconds and standing uses reserved machine-capacity*time. Thermal batch residuals use measured charge enthalpy from actual mass/composition/temperature/phase, never an assumed temperature or specific heat. Printing substrate/adhesive/ink use direct measured mass first; printing-operation residuals use actual machine active seconds across all same-source jobs. Printing capital uses actual capacity-equivalent lifetime exposure. Keep conversion rejects/co-products as measured disjoint original members. Apply the manufacturing hierarchy once: first attribute measured direct components; next assign each residual operating/standing/thermal pool to its actual batch/job using the machine-seconds/reserved-capacity/enthalpy drivers above; only then split an unavoidable within-job common residual among jointly produced accepted co-outputs by their dry accepted masses. The mass split does not replace the preceding batch/job driver or reallocate a direct component. Reject burdens stay in the original job pool; zero-yield positive resources remain open. These fixed upstream drivers and all beneficiaries must be inspectable in goods/packing profiles. The within-job dry-mass split above applies only to material co-outputs. If actual upstream CHP jointly delivers electricity and useful heat, first retain directly attributable streams; allocate only the inseparable common CHP native resource pool by measured useful delivered energy: electricity_MJ/(electricity_MJ+heat_MJ) and heat_MJ/(electricity_MJ+heat_MJ). Electricity uses actual metered kWh*3.6; useful heat is actual metered mass*measured supply-return enthalpy difference on the same delivered gate. No dry-mass denominator for electricity/heat, assumed efficiency/temperature or credit for exported energy. Internal recovered fuel/steam/electricity remains a paired internal transfer, not extra external production; include its source resources once. A positive common pool with missing/zero useful-energy denominator remains incomplete. Define heat_MJ=mass_kg*(h_supply_MJ_per_kg-h_return_MJ_per_kg). Convert an original enthalpy in kJ/kg to MJ/kg by division by1000 before this multiplication. Include only actually useful delivered heat, never rejected/dumped heat in the allocation denominator. Match the actual heat-transfer medium, composition, measured temperature/pressure/phase at both gates and a traceable enthalpy source/model and calibration; do not assume constant heat capacity, temperature or efficiency. |  |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_goods | retail | goods; retail_service | original and entitlement history | original_id; final_entitlement_id; group_id; group_member_id; ordered_group_count; actual_member_count; sampled_member_mass_kg; shared_original_packing_kg; g; actual configuration/BOM/revision; original members/packing; actual final-use function; actual constituent identities/BOM; actual assembly/material/fluid state; state at receipt/dispatch/handover; source B/D/model/hash; movement/custody; acceptance/refusal/replacement; dated actual policy/clock; loss/stock; vector_owner; recovery_status; actual_CHP_direct_common_resources; electricity_kWh; useful_heat_mass_enthalpy; internal_energy_transfer_ids; heat_mass_kg; h_supply_native; h_return_native; enthalpy_unit; medium_composition; supply_return_temperature_pressure_phase; enthalpy_source_calibration; useful_heat_or_rejected | At supplier dispatch, receiving, each actual handover/return and final cohort closure scan actual group/member IDs, count original items and retain g-specific composition/BOM/revision and material/packing state evidence. Verify individual member counts by counted supplier release and actual receipt/handover records; never assume a named sales pack contains its nominal number. Photograph retained original seals without opening a sale original; use traceable same-lot supplier samples for destructive member mass/composition/moisture. Record each actual policy version, trigger and closure, responsible-vector owner and recoverability. Reconcile all supplier/retailer/carrier/customer/receiver signed histories under c_reference/c_sale_group/c_clock/c_goods/c_stock. per reference flow; divide the attributable native numerator by Q once. | Item(s) | Each original, event and correction | Complete declared pool period plus linked original corrections; lifetime coverage where capital | Every actual owner/site/provider/customer-responsible stage | per reference flow | Signed raw logs AND original receipts AND calibration AND source hashes; q_complete absence evidence; no missing=zero |
| cp_transport | retail | freight | segment and tour record | movement_id; paired IDs; carrier/mode/vehicle; weighed gross/tare/contents/direct/common packing; GPS km; loaded/empty/dwell; all beneficiaries; capacity/lifetime; native B/D/A/X |Calibrated scale at each changed parcel state; carrier signed scans and GPS/route logs per segment; verify actual carrier contract and complete profile, not charged shipping fee. per reference flow; apply listed rules then divide Q once  c_transport; a_layers; a_drivers; c_source | kg; km; tkm | Each segment and empty tour | Complete declared pool period plus linked original corrections; lifetime coverage where capital | Every actual owner/site/provider/customer-responsible stage | per reference flow | Signed raw logs AND original receipts AND calibration AND source hashes; q_complete absence evidence; no missing=zero |
| cp_digital | retail | compute; storage; network | native digital metering | event/request_id; order/beneficiary; operation type; provider/configuration; CPU core-seconds; bytes stored/retention intervals; transmitted bytes; reservations; technical core mappings; component B/D/A/X; source models/hashes |Export actual provider counters and configuration logs for browsing, order, payment authorisation/capture/settlement/cancellation/reversal/refund/failure/dispute; reconcile merchant and payment-provider event IDs. Map vCPU to physical capacity only using measured provider equivalence, not assumed 1:1. per reference flow; apply listed rules then divide Q once  a_layers; a_drivers; c_source | core*h; byte*h; GB | Each event and metered interval | Complete declared pool period plus linked original corrections; lifetime coverage where capital | Every actual owner/site/provider/customer-responsible stage | per reference flow | Signed raw logs AND original receipts AND calibration AND source hashes; q_complete absence evidence; no missing=zero |
| cp_work | retail | merchant_work | responsible manual work | person/task_id; start/end; active seconds; owner/site; all beneficiary tasks; equipment/space intervals; operating B/D; capital full lifetime/capacity; source profile and hash; customer preparation |Dated task time logs, observer cross-check and calibrated workplace submeters; survey actual equipment, floor area and shared/landlord systems. Separate simultaneous persons from mapped asset intervals. Retain real customer responsible return printing/packing work and resources once. per reference flow; apply listed rules then divide Q once  a_layers; a_drivers; c_source | h | Each person-task and meter interval | Complete declared pool period plus linked original corrections; lifetime coverage where capital | Every actual owner/site/provider/customer-responsible stage | per reference flow | Signed raw logs AND original receipts AND calibration AND source hashes; q_complete absence evidence; no missing=zero |
| cp_warehouse | retail | warehouse | physical storage cells | zone_id; original/member; dimensions measured m; volume m3; occupied/reserved half-open h; all beneficiaries; temperature; actual facility B/D/X; capacity/lifetime |Measure packaged object occupied bounding dimensions and assigned storage-cell capacity with calibrated ruler/zone plan; timestamp actual custody scans and reservation records. No customer post-release storage. Supplier drop-shipping retains actual source warehouse evidence. per reference flow; apply listed rules then divide Q once  a_layers; a_drivers; c_source; c_stock | m3*h | Each custody/reservation interval | Complete declared pool period plus linked original corrections; lifetime coverage where capital | Every actual owner/site/provider/customer-responsible stage | per reference flow | Signed raw logs AND original receipts AND calibration AND source hashes; q_complete absence evidence; no missing=zero |
| cp_packing | retail | box; tape; label; pallet; stretchfilm | new material member ledger | member/lot_id; actual material/adhesive/liner/grammage; owner/printing gate; supplier source B/D/model/hash; accepted/new/reused/rejected masses; moisture/tare; label peeled/attached/removed; absence/occurrence evidence; first_use_event; causal_discard; opening_unused_kg; closing_unused_kg; vector_owner; pallet_id; pallet_oneway_or_pooled; cycle_intervals; lifetime_capacity; occurrence_or_absence_evidence | Calibrated batch scale with counted per-member tare; measure actual moisture/dry basis for paper, retained supplier actual composition. Weigh assembly before peeling and liner after; sign finished-print acceptance at packing station. Identify onsite/outsourced/customer print owner and all same-source print beneficiaries before any residual allocation. per reference flow; apply listed rules then divide Q once  packing_gate; c_source; c_stock; a_layers Reconcile opening, receipt, first use, reuse, causal discard and closing by member and source-vector owner. Distinguish original/added packing and one-way/pooled assets under packing_gate; gather full-period occurrence/absence evidence, not a stale test-sheet record. | kg | Each member lot, first-use/reuse/discard event and asset cycle | Complete declared pool period plus linked original corrections; lifetime coverage where capital | Every actual owner/site/provider/customer-responsible stage | per reference flow | Signed raw logs AND original receipts AND calibration AND source hashes; q_complete absence evidence; no missing=zero |
| cp_waste | retail | all waste and treatment rows | carrier generation and treatment stages | origin/member_id; parent-child; actual composition/state; receiver/permit/process; opening/new/reentry/transfers/closing/loss; stage accepted/rejected kg; partial fate; treatment B/D/A/X; freight owner |Calibrated tare/gross weighs at generation and each custody/receiver gate; signed receiver weighbridge and stage logs including rejection/partial treatment. Trace original factory packing by its real construction: instantiate separate exact carrier if unlike listed carriers; no invented homogeneous material for a composite. Physical movement output is custody QA only; treatment inputs own actual treatment once. per reference flow; apply listed rules then divide Q once  c_stock; a_layers; a_drivers; c_source | kg | Each origin, movement and treatment stage | Complete declared pool period plus linked original corrections; lifetime coverage where capital | Every actual owner/site/provider/customer-responsible stage | per reference flow | Signed raw logs AND original receipts AND calibration AND source hashes; q_complete absence evidence; no missing=zero |
| cp_bio | retail | oxygen_uptake; vapour_uptake; biogenic_co2; biogenic_co; biogenic_ch4; vapour_emission; wood_dust; individually identified VOC completion | lot sample and custody flux | lot_id; original_id; g; actual_taxon; composition_purity; bag_barrier_closure_geometry; bag_count; manufacture_age; custody_interval; temperature_humidity; sample_received_kg; sample_dry_kg; supplier_method_endpoint; calibration; species_formula_molar_mass; concentration_native_unit; dry_wet_mass_molar_basis; inlet_outlet_flow; exterior_headspace_volume; headspace_initial_final; internal_bag_gas_stock; background_blank; timestamps; GCMS_peaks_response; dust_capture_efficiency_deposition; wood_dust_carbon_fraction; detection_limit; uncertainty; vector_owner | Supplier assay custodian measures matched same-lot moisture/carbon and internal package gas without opening sale originals. Custody owner samples complete matching unopened bags in calibrated exterior-flow chambers, continuously logging actual inlet/outlet flow and individual gases, actual headspace start/end and climate/age history; retain complete raw time series, blanks and uncertainty. Collect sorbent samples for GC-MS species identification and individual calibrated response; do not call a total-VOC reading one emitted compound. Apply bio_balance exactly, including exterior headspace storage and separate product-contained gas, and match each actual original age/climate/geometry interval before integration. Record each counted owner sample, its real resources and waste once. Unknown coverage/species/occurrence/calibration blocks completion. | kg; h; K; Pa; instrument-native concentration | Every lot and changed seal/climate/age stratum; continuous trial gas/flow logs plus all start/end storage records | Complete pool period and all linked original custody | All actual foreground custody/transport owners and matched supplier samples | per reference flow | Calibration/blanks/detection limits/raw experiment records and full-period reconciliation |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| c_sale_group | goods; retail_service | One reference entitlement e covers one sealed bag, even where a single order line sells n identical members as one unopened group. Retain one real order/contract/group ID plus n uniquely numbered member IDs; these are accounting members, not invented independent purchase contracts. Verify actual n from release and handover records and match partial retention/return member histories. Q counts final-valid members, not groups or packages. A five-ream or ten-roll offer is only a case; n is measured and never inherited. Keep g-specific count/size/fill and group geometry disclosed; no claim that different group sizes or member specifications are equivalent. For a complete homogeneous original-group source B, D is its actual accepted member count; directly assign actual member manufacturing, then distribute only its common original wrapping by measured bare-member mass shares (equal shares only where evidenced identical member masses). Sum of member vectors equals the one whole-group source; do not add the shared outer package again. Whole-group freight, storage and digital/manual activities are separately allocated under fixed a_layers/a_drivers and divided by the same Q once. Unknown actual member count or indivisible group outcome blocks completion. | group_id; group_member_id; actual_member_count; sampled_member_mass_kg; shared_original_packing_kg; Q | Original-member entitlement and complete group reconciliation | merchant-contract |
| c_reference | retail_service | Q=sum_e v_e only after closure of the declared original cohort. One e is one complete class-qualified original item entitlement under c_sale_group, never an order, parcel, payment or dispatch count. A finally retained conforming entitlement has v_e=1; a closed cancellation/refusal with no retained conforming fulfilment has v_e=0. An unresolved outcome has v_e=unknown, so complete Q and a complete unit result are unavailable; do not silently code it zero. A retained replacement fulfils the same e once. Keep each final configuration g distinct from every predecessor original o. Retain positive-resource zero-Q strata and all failed order activities; portfolio numerator=sum of attributable native numerators and denominator=sum of closed Q, with mix disclosed, never an average that drops failures or asserts unlike g are equivalent. | v_e; entitlement_id; group_id; original_id; closure_status | Q |  |
| c_clock | retail_service | At order creation retain each applicable actual dated retailer policy, customer type, lawful agreed exception and responsibility. For every return/cancellation/shortage/damage notice clock record trigger timestamp, duration, calendar/working-day unit, holidays and timezone; compute all cutoffs and use their latest, then close only after every known original claim and physical responsible movement is reconciled. Conflicting/unknown clocks remain incomplete; no case return or guarantee duration default. Ordinary downstream warranty is not a retail stock clock; later responsible events reopen versioned original liabilities. | policy; trigger; duration; calendar; timezone; claims | Closed entitlement observation |  |
| c_goods | goods | Track actual original o, homogeneous configuration g, group-parent/member IDs and one manufacture-vector owner. Derive each original component W_ok from its exact complete dispatch source B_ok/D_o, with actual accepted native originals D_o and the c_sale_group treatment of common original packing. Assign the vector once to a finally retained qualified fulfilment or to the causally responsible irreversible original loss/discard. A recoverable intact return, refusal or unsold original carries its unspent inherited vector with inventory/to its actual successor owner; do not charge its complete manufacture to the failed attempt and again to resale. Original attempted-order transport/support remains with the causal failed attempt. No manufacture is repeated on internal movement, replacement tracking or reentry. Carry opening/closing and external transfer vectors with actual owner evidence; incomplete ownership blocks completion. Source manufacturing rejects/yield already belong to B,D and are not added twice. | B_ok; D_o; original_id; group_id; ownership | Original native count and once-owned component vectors |  |
| c_source | all service and material inputs | Derive native service activity A_target from raw activity using a_layers independently of resource attribution. For each k derive X_target,k with a_layers/a_drivers from original native B,D. Then f_k=X_target,k/A_target and n=A_target/Q; n*f_k=X_target,k/Q exactly once. For a material source use f_k=B_k/D_native and measured target accepted kg or Item(s), with preacceptance rejects retained in B. Never mix provider configurations or apply resource/lifetime fractions to A. Positive X with A=0 or Q=0 is retained open numerator; no complete per-FU result until valid denominator. For goods, the per-original coefficient f_k is exactly W_ok already derived by c_goods; multiply the attributable native original count/Q by that coefficient once. Do not divide W_ok again by D_o or Q, and do not add a second complete-goods source alongside its inherited vector. | B; D; A; X; Q | Native source coefficients AND final amounts |  |
| c_transport | freight | Per actual movement segment A=sum(parcel gross measured kg/1000*GPS/dispatch-log km); kg includes actually carried goods and attached packing only. Record temperature/moisture/tare; manufacturer approximate weight is not measurement. Allocate within mixed parcel: b_i=measured contents_i+direct packing_i; common packing_i=common packing_total*b_i/sum b_j, then parcel share=(b_i+common packing_i)/actual total gross. Positive common mass with zero b is incomplete. Add all attempted, reverse and empty tour resource components through a_drivers; do not multiply another empty-leg factor if source already owns it. | gross_kg; tare; distance; b_i; source_scope | Measured tonne-km AND attributed transport resources |  |
| c_stock | goods and waste | Use distinct ledgers with explicit equal units: original item counts balance only in Item(s), while every actual packing/goods/waste member material-state balances only in measured kg; environmental/resource vectors are neither count nor carrier mass. Within each mutually exclusive custody scope, opening+new receipts+external reentry+internal in=qualified releases+supplier/external transfers+internal out+new irreversible discard+closing+documented loss in that ledger unit. Pair transfers and retain original ownership; qualified handover ends retailer stock, responsible returns reopen only their real custody. Unused packing and recoverable returned goods carry unspent source vectors to closing/next owner; reused members receive no new manufacture. Waste carrier kg: opening held+new generation+external reentry+transfers in=actual stage-accepted treatment+transfers out+closing held+documented loss. Generation is counted once per physical origin; rejection/redelivery is transfer, not new waste. At separation subtract the actual removed child mass from the parent; no simultaneous parent/contents duplication. No physical destruction loss is silently balanced as an extra item count. Known unexplained residual remains incomplete. No second background treatment is attached to custody-only waste outputs when treatment-input cards own that burden. | member_id; ledger_unit; movement_id; custody; generation; accepted_stage; vector | Separate equal-unit balances and vector ownership |  |
| c_amounts | retail | A_goods is the original native count whose single inherited manufacture vector c_goods assigns to this target, including qualifying opening-stock release and irreversible causally assigned failures, never every purchase by default. A_box/A_tape/A_label/A_stretchfilm and the one-way pallet mass A_pallet are actual first-use material kg assigned to the target, including causal unused rejects discarded for it. Carry original source vectors from opening stock; period receipts still unused at closing or transferred away remain stock/true-owner vectors, not target consumption. Reuse adds zero new manufacture but retains actual movement/handling/cleaning/repair resources under the appropriate responsible bounded service; it does not erase those activities. A_pallet excludes pooled returnable assets under packing_gate. A_freight is actual tkm under c_transport; digital, work and storage A are independently metered native activities; A_treat_carrier is actual stage-accepted kg under c_stock. G_waste_carrier is new physical-origin generation, excluding movements/reentry. Card amount=native attributable numerator/Q once; c_source converts the same source resource vector once. Positive numerator with unresolved/zero denominator is retained incomplete. | native_card_numerators; first_use; source_owner; Q | Native card amounts per reference flow |  |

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

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| un-cpc | official_guidance | UNSD, CPC Version3.0 subclass62391; https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/62391 | Official Internet-retail classification includes group312 wood in chips/particles. Classification only, not actual product/lot, channel or LCI. |
| manufacturer | handbook | Weber, Hickory Wood Chips17143; https://amer.weber.com/en-us/products/hickory-wood-chips-17143 | Historical manufacturer bag/wood-chip trade-description case and wood-dust/combustion warning only. Nominal192cu.in./0.003m3 and barcode are not measured mass, verified taxon/purity/treatment or inventory factors. |
| merchant-contract | standard | Weber, Ordering Shipping and Returns Information; https://amer.weber.com/en-us/pages/ordering-shipping-returns | Actual online channel case: payment preauthorisation, split shipment/final charges, tracking, missing/damaged claims, cancellation and original-pack returns. Case dates/clocks, carrier names, fees and customer geography are not class defaults or actual foreground evidence. |
| wood-storage-research | literature | Simpson AT, Hemingway MA, Seymour C (2016), Dangerous (toxic) atmospheres in UK wood pellet and wood chip fuel storage. DOI10.1080/15459624.2016.1167279; https://pmc.ncbi.nlm.nih.gov/articles/PMC5020344/ | Primary-study methods and Table2/footnotes counter unsupported zero gas assumptions: analytes CO/CO2/O2/CH4/VOC and species-specific sampling. Study pine/spruce and bulk-storage/lab conditions do not quantify packaged hickory, universal storage limits or legal compliance. PCR flux/ownership equations are declared collection methods; no study factor or numerical test climate is adopted. |
