---
pcr_id: pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.specialized-store-retail-trade-services-of-agricultural-raw-materials-n-e-c
language: en-US
status: candidate
content_maturity: authored_methodology
translation_status: canonical
sync_with: pcr.zh-CN.md
---

# Specialist retail service for original boxed unrefined beeswax blocks

## 1. Scope and Applicability

This method is for incremental specialist-store counter retail of one fixed original boxed natural beeswax raw-material block. It is deliberately narrower than the official agricultural raw-material retail subclass. Apply the supported scope/route/plant/source/state gates below; the complete retail result requires all actual support stages and resolved evidence. This PCR supplies no measured field values or default loss factors.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.specialized-store-retail-trade-services-of-agricultural-raw-materials-n-e-c |
| classification_refs | CPC 3.0 62219; natural insect wax class 0296; narrower methodology subset, mapping decisions remain external |
| covered_products | Natural unrefined beeswax blocks in original cardboard boxes, with actual supplier grade and declared pack mass, one verified supplier model/lot/BOM per pool; grade is a source label requiring actual evidence |
| excluded_products | refined/bleached/coloured wax, candles, polishes, wax/oil blends, loose refill, on-site transformed wax, wholesale and remote fulfilment |
| representative_product | Bax Bees food-grade blossom beeswax grade #1, 1000g variant in original cardboard box, subject to actual lot and specialist-counter evidence, not nominal catalogue mass as data |
| production_route | Supplier actual rendering/filtering/moulding and original packing captured in W; receiving, closed original-box ambient holding and specialist counter handover; no on-site transformation |
| market_state | Solid unrefined natural mixture in actual complete closed original package; actual current kg and original reference m0 recorded independently |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Specialist counter retail service for the fixed original boxed beeswax raw material |
| How much | One final-valid original package service, 1 Item(s) |
| How well | Actual scope-qualified original grade/variant/lot and complete closed box accepted by the final customer; no chemical/compliance approval inferred |
| How long or cycle | One recorded counter acceptance cycle with complete late-return/status history to disclosed cutoff |
| reference_flow_link | retail_service |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Specialist counter retail service for one original boxed unrefined beeswax block |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | Item(s) |
| Required qualifiers | wax origin and bee species; supplier model and declared grade; declared pack mass and actual net mass; full original package BOM and state; source lot and unique original IDs; supplier route and W/I stage boundaries; specialist physical outlet and counter receipts; acceptance and current S/F/T/O history; prospective homogeneous pool and cutoff; actual plant-absence and all-period device scope; actual provider and all-beneficiary maps; unresolved identities and scientific/field completion scope; configuration_ID; bee/wax origin, actual supplier grade, declared and independently measured net block mass, complete cardboard-box BOM; configuration_source_ID; configuration_BOM_revision |

Declare every qualifier in the dataset metadata or equivalent reference-flow evidence; missing information is incomplete, never a default.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| service_count | retail_service | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` | Item(s) | One service count has the exact same Q basis as all normalized cards; independent package count/net kg checks do not convert the service reference to kg. |
| failed_count | failed_original | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` | Item(s) | Source-equivalent full original count is N_F/Q; m0 or wax-net kg cannot replace whole-package provider count. |
| electricity_unit | ac | Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` | MJ | Use actual attributed kWh*3.6 to MJ, then one /Q. This NCV-labelled energy property is not an instruction to burn wax. |
| carrier_mass | boxed_wax_waste; wax_sample_waste; cardboard_waste | Mass `93a60a56-a3c8-11da-a746-0800200b9a66` | kg | Use actual current whole carrier kg in its evidenced state, not nominal source mass or dry matter; stock QA and final treatment U are separate. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Actual supplier-dispatch original W and separate I, declared grade/model/lot/complete original box, received into the declared specialist counter route |
| starting_condition_role | Explicit incremental RETAIL responsibility boundary with failed original backgrounds and all actual retail support |
| product_classification_scope | 0296 insect wax raw material subset within CPC3.0 62219 specialist retail, intentionally narrower |
| recursive_input_rule | Never recurse from retail_service into another retail_service; failed_original links W once and independent I once, successful S remains separate GOODS |
| upstream_dataset_requirement | Exact actual supplier W vector with full pack and actual upstream route; separate I; all actual complete provider vectors with original D/unit/stages and matching identities |
| disclosure | Actual gates, pool/Q and revisions, S/F/T/O, source/provider scopes and identities, residuals and partial/unknown scientific or field coverage |

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| scope_parameters | all inventory rows | The category admits separately evidenced configurations of bee/wax origin, actual supplier grade, declared and independently measured net block mass, complete cardboard-box BOM. Brand, catalogue model, cultivar name, numerical size and pack count are traceability parameters, not exclusive eligibility gates. Keep the stated product class, retail channel, care/handling, facility and containment route constraints. Freeze configuration_ID=g and its actual complete BOM, original source/denominator and acceptance specification before collection; a changed configuration requires its own identity, source and quantity records. One reference service remains one final-valid complete original handover; internal parts, pills, sheets or pillowcases do not multiply service Q. Bind every concrete product/waste row to one actual g, physical state, flow identity and property/unit; do not bind a multi-configuration mixture to one exemplar UUID or reuse exemplar mass, composition, source vector, performance or emission factor. Additional real materials, carriers or resource routes require their own atomic cards and fixed methods before completeness; unknown is not zero. Reconcile stock, failures, returns and S/F/T/O separately per original and g. Within each homogeneous g use its attributed raw numerator and its own reconciled Q_g; any disclosed mixed-class summary combines only compatible raw exchange identities/properties/units after source ownership, then divides once by the total final-valid services, preserving each g and the mix. It does not establish equal product performance. Q_g=0 has no unit result; its actual attributable failed/idle burden must remain in the original responsibility pool and any applicable mixed total, not be dropped. The classification relation remains narrower; this candidate scope change does not establish accepted mapping, independent scientific approval or resolved flow identity. |  |
| scope_gate | all inventory rows | Admit only one documented supplier grade/model/lot family of unrefined, unbleached, uncoloured natural beeswax blocks, of the declared mass in the actual complete original plastic-free cardboard box, sold to an end user through shelf/counter selection, payment and handover in a specialist bee-product shop. Freeze actual wax origin/species evidence and packaging BOM (body, closure, labels, adhesive and any actual inner layer). The Bax catalogue proves a candidate product and the shop page a specialist outlet, not batch composition, actual SKU shelf availability, a counter transaction or purity. Verify these by dated site observation, lot labels, supplier process/BOM records and linked receipts. Conflicting catalogue weights cannot establish actual net mass or packaging compatibility. Unknown gate evidence makes applicability incomplete. | un-cpc62219; bax-wax; bax-shop |
| route_gate | all inventory rows | Retail begins at actual original supplier dispatch/receiving responsibility records and includes closed-box receipt, ambient holding, counter acceptance, failures and corrective handling. No on-site melting, filtering, bleaching, cutting, blending, repacking, candle making, food service or bulk refill is admitted. Upstream rendering, actual filtration, moulding, storage and original packing remain in W, regardless of the marketing word unprocessed. Exclude candles, cosmetics, polishes, wax/oil mixtures, wholesale and online/mail/pickup fulfilment. Independent sacrificed QC originals may be opened for measurement and follow F and sample fates, never a valid sale. | bax-wax; bax-products; fao-wax |
| plant_gate | retail; support | This ambient no-serving-plant route requires full-period evidence of absence of heating/cooling (including purchased heat and nonrefrigerant heating), stationary combustion and refrigerant equipment in every directly served, shared, landlord, leased, temporary and standby area during open, closed, idle and maintenance intervals. The gate does not exclude necessary lighting, checkout, network or security equipment; these remain ac/asset/digital. Unknown plant is not zero; an actual plant route needs a reviewed species/state-specific extension before this PCR can complete that dataset. Do not insert unused generic gas models. Store cool, dry and segregated from pesticides; record actual condition and anomalies, no default temperature, water content, purity or emission factor. | fao-wax |
| source_boundary | failed_original; loaded; empty; idle; retail_service; counter_handover; supplier_return | For each original_ID retain a complete W vector at supplier dispatch covering actual wax production/rendering/moulding and original package manufacturing, and separate inbound I to the receiving gate. Supplier declarations are specifications, not LCI vectors. Current one-hot S/F/T/O means successful merchandise responsibility / failed retail responsibility / named transferred continuing responsibility / open unresolved inventory. Sum the indicators to one per original, with no mass split of its environmental vector. RETAIL includes W_F through failed_original and independent I_F through freight; excludes S merchandise W_S and I_S. A separately named GOODS system may add S once. Supplier returns keep an explicit recipient and continuing T/O/W/I ownership; physical return does not erase responsibility or create a new manufacture. Bundled W+I needs evidenced stage separation or incompleteness. Only counter_handover and supplier_return are explicitly non-characterized physical custody satellite outputs, excluded from co-product allocation and never linking W/I again. An actual externally retained unaccepted original requires the real recipient, current state and downstream treatment/use responsibility; unknown fate remains incomplete, never automatically retailer waste. Current outside custody stock is independent of gross handover events and Q. |  |
| completion | all inventory rows | All listed support, digital, transport, QA and waste stages are mandatory when present. A verified complete contracted service or actual complete model package may retain one original exchange only with its original unit/denominator, constituents/BOM, time/event scope and signed provider vector. Unknown coverage blocks completeness. Actual additional materials, secondary packaging, staff travel, outsourced stages, other equipment, changed waste states or outside transfers require named atomic cards, one-process protocols and aligned normal projection before completion; no silent cut-off. Partial ledgers must be labelled partial RETAIL. Completion restores every normalized external vector z by its evidenced original D, adds only compatible same-identity/property/unit raw numerators to raw core numerators with exact source/stage/event deduplication, then divides once by Q. Never add kg to MJ or lose ac or W_F or add F again. |  |
| wax_state | all inventory rows | Beeswax is a natural mixture, not pure principal chemical mass. Supplier 100% pure is a product claim and gives no batch composition, zero water, zero volatiles or default factor. FAO describes volatile/aroma constituents as well as rendering; absence of store melting and the word inert do not prove zero outside chemical transfer. Track independent same-portion current weights/condition and all actual openings, spills, deposits, outside pathways and stock changes. A mass residual is only QA. Unknown source composition, measurable state change or outside constituent transfer makes the relevant scope incomplete; before completion, establish source-specific species identities and validated quantity/path methods and add each actual atomic species/medium card with raw protocols in both languages. Never create a VOC collection flow, infer outdoor flux from room concentration, invent a zero rate or treat contained discarded wax as emitted again. This is an explicit scientific completion gate, not an unmeasured zero-emission claim. | fao-wax |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| retail | Receiving, closed-box holding and counter acceptance | required | Every actual stage; each conditional row needs occurrence/absence evidence, unknown incomplete | Incremental retail foreground and linked complete provider activity | One common final-valid service Q |
| support | Contracted support and lifetime assets | required | Every actual stage; each conditional row needs occurrence/absence evidence, unknown incomplete | Incremental retail foreground and linked complete provider activity | One common final-valid service Q |
| digital | Retail digital support | required | Every actual stage; each conditional row needs occurrence/absence evidence, unknown incomplete | Incremental retail foreground and linked complete provider activity | One common final-valid service Q |
| freight | Disjoint transport activity | required | Every actual stage; each conditional row needs occurrence/absence evidence, unknown incomplete | Incremental retail foreground and linked complete provider activity | One common final-valid service Q |
| residual | Waste carriers and actual treatment | required | Every actual stage; each conditional row needs occurrence/absence evidence, unknown incomplete | Incremental retail foreground and linked complete provider activity | One common final-valid service Q |

### Process: Receiving, closed-box holding and counter acceptance (`retail`)

#### Inputs

##### Product flows

###### Alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca` (`ac`)

Metered point-of-use AC for the admitted store operation, including lighting and the local terminal, network and security devices. ac_calc excludes only a circuit proved inside its parent and counted in another complete provider.

- Selected flow: Alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` / MJ
- Amount rule: E_MJ / Q
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_retail`
- Sources:

###### Original boxed unrefined beeswax block assigned to failed retail responsibility (`failed_original`)

A source-equivalent whole original block and its complete original box at supplier dispatch. Only current F originals are included; this is the W_F manufacturing/original-packing input, not a second physical receipt or a pure-wax kg input. Independent inbound I_F remains freight.

- Selected flow: Original boxed unrefined beeswax block assigned to failed retail responsibility
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: N_F / Q
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_retail`
- Sources: `bax-wax`

#### Outputs

##### Product flows

###### Specialist counter retail service for one original boxed unrefined beeswax block (`retail_service`)

A final-valid counter retail service on one complete closed original package of the declared grade and mass configuration. Count the original_ID only once after all acceptance revisions. service_calc establishes the displayed 1 Item(s) as Q/Q from the actual final-valid set.

- Selected flow: Specialist counter retail service for one original boxed unrefined beeswax block
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: 1 Item(s)
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_retail`
- Sources:


###### Original closed-box unrefined beeswax block handed over at counter (`counter_handover`)

A real complete closed-original movement counted by unique(original_ID,event_ID) pairs, each actual repeat movement once; status revisions create no move. This explicitly non-characterized physical custody satellite output is not another allocatable co-product, service Q or new manufacture; the same W/I follows current S/F/T/O. Opened, damaged or changed states need actual state-specific cards first.

- Selected flow: Original closed-box unrefined beeswax block handed over at counter
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: gross_handover_count / Q
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_retail`
- Sources:

###### Original closed-box unrefined beeswax block returned to supplier (`supplier_return`)

A real complete closed-original movement counted by unique(original_ID,event_ID) pairs, each actual repeat movement once; status revisions create no move. This explicitly non-characterized physical custody satellite output is not another allocatable co-product, service Q or new manufacture; the same W/I follows current S/F/T/O. Opened, damaged or changed states need actual state-specific cards first.

- Selected flow: Original closed-box unrefined beeswax block returned to supplier
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: supplier_return_count / Q
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_retail`
- Sources:

### Process: Contracted support and lifetime assets (`support`)

#### Inputs

##### Product flows

###### Contracted complete store surface-cleaning pass (`cleaning`)

One actual measured m2-pass of the documented cleaning contract: its own water, named formulations, reusable tools, wet/solid carriers, treatment and crew travel must all be in its verified vector. Store AC is excluded. A contract missing a stage is incomplete and must be expanded into actual atomic cards.

- Selected flow: Contracted complete store surface-cleaning pass
- Flow property / unit: Cleaned surface area / m2
- Amount rule: C_m2 / Q
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_support`
- Sources:

###### Contracted beeswax lot quality-control test panel (`qa_service`)

One performed panel under one frozen laboratory order and method revision, with actual samples, repeats, failed runs and resources in the provider vector; no food-grade, purity or safety approval follows from this count. Original wax W is excluded from the analytical service vector. Returned unused wax specimen/original-box treatment and separately measured sample travel stay in residual/freight; a provider actually including those stages must separate them or suppress the exact overlapping outside stage with evidence, never count both.

- Selected flow: Contracted beeswax lot quality-control test panel
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: N_QA / Q
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_support`
- Sources:

###### Complete store building lifecycle package per recorded floor area (`building`)

One actual identified building and disjoint measured floor-area basis, with structure, fixed fixtures and installation, repairs and terminal treatment in the package; excludes shelves, lamps and retail devices. V_A is the whole-building total over actual D_A m2, supplied per m2 as V_A/D_A. This row uses K_B_A=D_A*f_A_h, expanding exactly to f_A_h*V_A once. Operation is outside.

- Selected flow: Complete store building lifecycle package per recorded floor area
- Flow property / unit: Area / m2
- Amount rule: K_B / Q
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_support`
- Sources:

###### Complete beeswax display shelf bay of the recorded model (`shelf`)

A complete actual shelf bay with documented model/BOM and lifecycle package, not principal metal mass. For each unique shelf instance D_A=1 Item(s) and V_A is that whole-instance vector; its fraction-count expands against V_A/D_A once. Manufacture, installation, independent asset freight, repair and terminal treatment enter V_A once.

- Selected flow: Complete beeswax display shelf bay of the recorded model
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: K_S / Q
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_support`
- Sources:

###### Complete store lighting fixture of the recorded model (`lamp`)

The full fixture with actual driver, housing and lamp components in one verified model package. For each unique fixture D_A=1 Item(s) and V_A is the whole-instance vector, used as V_A/D_A once with its fraction-count. Its operational electricity is ac; evidenced replacements are in V_A, never repeated whole manufacture.

- Selected flow: Complete store lighting fixture of the recorded model
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: K_L / Q
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_support`
- Sources:

###### Complete local retail terminal system of the recorded model (`terminal`)

One actual commercially bounded system with signed full BOM of checkout, scanner, network and security endpoints. A heterogeneous loose assortment is not this product and requires separate atomic model cards. For each unique bounded system D_A=1 Item(s); its whole-instance V_A/D_A expands once with its fraction-count. Its local operation is ac and its remote services are digital.

- Selected flow: Complete local retail terminal system of the recorded model
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: K_T / Q
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_support`
- Sources:

#### Outputs


### Process: Retail digital support (`digital`)

#### Inputs

##### Product flows

###### Retail endpoint network-connection service (`network`)

Actual connection-hours of one exact contract and interval, with its provider scope/denominator. It does not include payment, administration, capture or storage merely because they use the connection.

- Selected flow: Retail endpoint network-connection service
- Flow property / unit: Duration / h
- Amount rule: H_N / Q
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_digital`
- Sources:

###### Retail basket payment-authorization service (`payment`)

Actual unique authorization attempt under one provider contract. Include failed and reversed attempts and apply measured line processing shares once for a multi-product basket.

- Selected flow: Retail basket payment-authorization service
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: N_P / Q
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_digital`
- Sources:

###### Retail administrative batch-processing service (`administration`)

A uniquely identified receiving, inventory or return batch processed under one actual provider scope; measured within-batch line processing time assigns all beneficiaries. Local equipment operation is excluded from remote scope.

- Selected flow: Retail administrative batch-processing service
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: N_A / Q
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_digital`
- Sources:

###### Retail security image-capture production service (`capture`)

Actual original capture activities n_capture in the documented provider unit (one captured frame for this card) and its original D_capture. The frozen disjoint original field-of-view area-time map assigns production; retention cannot reassign it. A non-frame provider needs a separate matching atomic card.

- Selected flow: Retail security image-capture production service
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: N_C / Q
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_digital`
- Sources:

###### Retail security data-storage service (`storage`)

Measured byte-hours retained by one storage contract, distinct from original capture production and network. Use the original capture-owner map, with actual copies, deletion times and provider stage evidence.

- Selected flow: Retail security data-storage service
- Flow property / unit: Data storage exposure / GiB*h
- Amount rule: B_H / Q
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_digital`
- Sources:

#### Outputs


### Process: Disjoint transport activity (`freight`)

#### Inputs

##### Product flows

###### Loaded road freight transport service (`loaded`)

Actual source-level payload mass times segment distance; includes initial goods I_F inbound only at current F, and actual retail failure/return, QA and waste legs at their frozen originating event-pool responsibility without later S/T/O erasure. Mass allocation requires the actual mass-binding/no-volume-constraint qualification. Loaded does not mean fully loaded. Asset freight first enters its lifetime vector.

- Selected flow: Loaded road freight transport service
- Flow property / unit: Transport activity / t*km
- Amount rule: T_K / Q
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_freight`
- Sources:

###### Empty road-vehicle travel service (`empty`)

Actual empty vehicle distance with its own frozen causal-trip cargo-reservation map, including failed and unused reservations. This is nonzero activity even when payload t*km is zero.

- Selected flow: Empty road-vehicle travel service
- Flow property / unit: Vehicle distance / vehicle*km
- Amount rule: V_K / Q
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_freight`
- Sources:

###### Powered stationary road-vehicle service (`idle`)

Actual engine/power-on stationary duration, attributed by reserved capacity-time in its documented binding capacity unit. Distance zero does not remove fuel or electricity used in this mode.

- Selected flow: Powered stationary road-vehicle service
- Flow property / unit: Vehicle duration / vehicle*h
- Amount rule: V_H / Q
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_freight`
- Sources:

#### Outputs


### Process: Waste carriers and actual treatment (`residual`)

#### Inputs

#### Outputs

##### Waste flows

###### Discarded whole boxed unrefined beeswax block (`boxed_wax_waste`)

Actual intact whole discarded original including wax and its full original cardboard carrier, net of an outside reusable collection container only. Requires signed receiver acceptance of this exact mixed state and complete treatment; no constituent is emitted or treated again.

- Selected flow: Discarded whole boxed unrefined beeswax block
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- Amount rule: D_box / Q
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_residual`
- Sources:

###### Discarded unrefined beeswax quality-control specimen (`wax_sample_waste`)

Actual sampled wax carrier remaining after the recorded test, only when its state still matches this wax specimen. Solvent-containing or otherwise changed laboratory waste requires its own accepted state-specific card/provider and cannot use this row.

- Selected flow: Discarded unrefined beeswax quality-control specimen
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- Amount rule: D_sample / Q
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_residual`
- Sources:

###### Discarded original beeswax cardboard box (`cardboard_waste`)

A separately dispatched actual original box removed only from a sacrificed or otherwise opened failed original; weighed in its actual accepted condition. Boxes still in boxed_wax_waste are excluded. Additional secondary cartons require their own source/model card.

- Selected flow: Discarded original beeswax cardboard box
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- Amount rule: D_card / Q
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_residual`
- Sources:

## 7. Allocation and Co-product Handling

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| pool_allocation | all inventory rows | Declare one prospective homogeneous grade/variant/pack/BOM and site-route time pool h before observing sales. Retain open, idle, closed, failed and zero-sale intervals and all actual beneficiaries. Use independently measured subdivision first: q_k_h=q_direct_k_h+q_shared_k*a_k_h with sum_h a_k_h=1 over the complete shared pool. Do not reallocate q_direct or already attributed q_k_h. Unknown beneficiaries or zero/unknown driver sum make the whole shared source incomplete; never renormalize known portions or drop failed pools. Q=0 is explicitly unnormalizable, retains every numerator and can join only the prospectively declared same-configuration pool. Late acceptance/fate/provider revisions replace all original pool numerator/denominator and ownership versions. |  |
| asset_allocation | building; shelf; lamp; terminal | Keep a persistent ledger for each physical asset instance A and its complete disjoint whole-instance vector V_A, never an already per-m2 or per-item vector. V_A includes construction/manufacture, installation, repair, independent asset freight and end of life once, excluding local operation and remote services. Its provider quantity D_A and unit D_unit_A must match this same instance: for a building D_A=actual_building_area_A in m2 over the exact area served by the whole-building V_A; for one shelf, lamp or terminal instance D_A=1 Item(s), with the unique actual asset_ID and complete model/BOM. A multi-unit provider source must be restored and independently resolved to each actual instance with source conservation before use; unknown disaggregation is incomplete, not an arbitrary count multiplier. The supplied unit vector is v_A=V_A/D_A. Measured e_A_h is served floor-area*time for building/shelf (m2*h), and reserved powered-device time for lamp/terminal (h), including failed/unused reservations. With evidenced expected lifetime exposure L_A, f_A_h=e_A_h/L_A and historical sum f<=1. Row quantity D_A*f_A_h expands once as (D_A*f_A_h)*v_A=f_A_h*V_A. Every lifetime/vector/area-basis revision replaces EVERY old beneficiary by delta_A_h=f_new_A_h*V_new_A-f_old_A_h*V_old_A using whole-instance totals on both sides; retain D_old_A/D_new_A and their unit-vector versions, never multiply delta by area or installed count again. At retirement E_A=sum all historical actual exposures and f_final_A_h=e_actual_A_h/E_A replace all histories. No residual is assigned to the retirement period. Already exact final-owner-attributed vectors skip only that evidenced allocation. |  |
| carrier_ownership | boxed_wax_waste; wax_sample_waste; cardboard_waste | Whole boxed waste, separated wax specimen and removed original box are mutually exclusive physical carriers/portions, not three copies of an original. A whole sacrificed original becomes F once; sampling does not remove it from goods again. Its retained specimen and carton carry that same original source-ID history; destruction or provider handling never creates another W. Preserve all gross carrier dispatch/return attempts, current held stocks, confirmed missing and independently measured state changes. No recycling credit or avoided-production substitution is assumed. |  |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_class_configuration | retail | all inventory rows | Supplier identity, original configuration and receipt evidence | configuration_ID; configuration_source_ID; configuration_BOM_revision; actual_label; original_ID; configuration_parameters; actual_component_count; measured_mass_state; source_native_D; source_stage_ID; original_owner; pool_ID; Q_version | Before admission record the actual label, complete supplier BOM and source scope for each configuration; verify original receipt, component count and packaging state. Record every parameter required by scope_parameters and the reference qualifiers; verify rather than copy a catalogue example. | Actual declared dimensions/counts; independently measured same-state kg where applicable; each source native unit retained | Every original receipt and configuration/source/BOM revision | Full original cohort, including failed/returned/held originals and corrections | Actual admitted specialist-store route and its source suppliers | Stratify by configuration_ID and original source; reconcile each original once and preserve failed/zero-output strata. No nominal-to-actual mass substitution or averaging across incompatible source identities. | Matched lot/label/BOM, independent measurements, source boundaries, original IDs and recorded unresolved gaps |
| cp_retail | retail | ac; failed_original; retail_service; counter_handover; supplier_return | Original custody, acceptance, source ownership and power records | original_ID; pool_h; final_valid_acceptance; cutoff; movement_date; revision_date; scope_evidence; s_i; f_i; t_i; o_i; W_i; I_i; m0_i; original_BOM; original_version; event_ID; transfer_ID; opening_count; received_count; internal_in_count; gross_handover_count; internal_out_count; supplier_return_count; condemned_count; confirmed_missing_count; observed_close_count; opening_kg; received_kg; internal_in_kg; gross_handover_kg; internal_out_kg; supplier_return_kg; condemned_kg; confirmed_missing_kg; state_delta_kg; observed_close_kg; endpoint_weights; meter_ID; source_k; meter_start_kWh; meter_end_kWh; mean_W_k_interval; delta_seconds_k_interval; measurement_mode; excluded_submeter_k; containment_evidence; q_direct_k_h; q_shared_k; reserved_device_seconds_k_h; all_reserved_device_seconds_k; served_area_time_k_h; all_served_area_time_k; lot_ID; grade; variant; wax_origin_species; actual_wax_net_kg; actual_original_box_kg; closure_state; counter_receipt_ID; recipient_ID; plant_absence_evidence; state_observations; calibration_evidence; source_ID; asset_ID; stage; included_constituents; exchange_identity; property; unit; n_core_e; n_ext_e; z_e; D; attribution_level; owner_pool_version; W_S_e; I_S_e; external_custody_original_ID; external_state; final_recipient; external_retained_count; released_to_goods_count; goods_supplier_return_count; goods_to_q_count; released_to_goods_kg; goods_supplier_return_kg; goods_to_q_kg; opening_q_count; returned_to_q_count; internal_in_q_count; q_supplier_return_count; q_external_transfer_count; q_condemned_count; q_confirmed_missing_count; internal_out_q_count; observed_close_q_count; opening_q_kg; returned_to_q_kg; internal_in_q_kg; q_supplier_return_kg; q_external_transfer_kg; q_condemned_kg; q_confirmed_missing_kg; internal_out_q_kg; q_state_delta_kg; observed_close_q_kg; quarantine_disposition; quarantine_state; quarantine_recipient_ID | At supplier dispatch and store receiving scan actual lot/grade/declared-mass configuration and unique original_ID, count packages and weigh original whole packages with calibrated scales and actual supplier matched wax-net/complete-box measurements. A nominal label is not net weight; independent sacrificed matching lot originals supply destructive net/BOM checks with uncertainty and F fates. At each real handover/return/transfer/condemnation record date, counter receipt, recipient, current closure/state and actual counts/kg. Every customer return first enters independent quarantine with measured count/current whole kg; record isolation, disposition, goods-release, supplier-return, external-transfer and actual condemnation as linked disjoint events. Independently count/weigh both goods and quarantine opening/close and event-free state changes; no automatic waste or double condemnation. Observe the exact SKU at shelf/counter with site/channel evidence. Count close independently; separately weigh event-free same retained portions before/after for state_delta. Retain interval power logs or start/end meters, circuit topology, active/idle/fixed subdivision and all-beneficiary reservations. Review full-period plant absence including shared/landlord supply. | count in disjoint goods/quarantine; kg current whole original in each ledger; kg source reference; kWh; W; s; m2*h; dimensionless shares | Every original/event/revision and power interval; independent opening/closing inventory | Full prospective pool and all late-return/provider restatement history | Supplier gate and all actual specialist-store served areas | per reference flow | Scale zero/tare and traceable standards before/after sessions; meter serial/calibration, clock sync and outages; original supplier specifications/BOM/vector stage evidence, signed source ownership, actual counter receipts and scope observations; investigate residuals and unknowns without zero fill |
| cp_support | support | cleaning; qa_service; building; shelf; lamp; terminal | Cleaning pass, laboratory order and lifetime asset records | pass_ID; direct_m2_c_h; shared_m2_c; cleaned_m2_c_h; all_cleaned_m2_c; contract_ID; provider_vector; provider_D; provider_stages; panel_attempt_ID; sample_original_ID; sample_preparation_seconds_h; all_sample_preparation_seconds; test_method_revision; test_controls; sample_fates; asset_ID; asset_model; asset_BOM; V_A; vector_version; actual_building_area_A; count_shelf_A; count_lamp_A; count_terminal_A; e_A_h; L_A; historical_exposure; e_actual_A_h; E_A; f_old_A_h; f_new_A_h; V_old_A; V_new_A; installed_stock; retired_stock; removed_component_fates; measurement_uncertainty; scope_evidence; asset_acquisitions; retirement_event_ID; terminal_net_kg; provider_constituents; sample_carrier_ID; source_ID; event_ID; stage; included_constituents; exchange_identity; property; unit; n_core_e; n_ext_e; z_e; D; attribution_level; owner_pool_version; D_A; D_unit_A; provider_unit; D_old_A; D_new_A; unit_vector_version | Measure every cleaned area/pass and disjoint direct/shared parts, including failed/repeated cleaning. Obtain exact cleaning contract source vector, raw original denominator and all stages rather than invoice cost. For each lot QA order record actual method/revision, controls, specimens, failed runs, preparation time and final specimen/box/waste fates; independent samples cannot later be sold as closed originals. Obtain each actual unique asset instance model/BOM, whole-instance V_A, matching D_A/D_unit_A and original provider_D/provider_unit, old/new D and vector versions, measured installed count/building area, all historical served area-time for building/shelf and reserved device time for lamp/terminal, prospective L and every revision. No invented lifespan or complete-package claim. | m2 per cleaning pass and actual building instance; Item(s) per panel/physical asset instance; m2*h; h; s; native provider_D/provider_unit and D_A/D_unit_A; dimensionless lifetime share | Every actual pass/panel/asset event and exposure interval; every lifetime revision | Whole pool plus all asset history and terminal replacement corrections | Actual store, laboratory, contractor and each asset beneficiary | per reference flow | Traceable tape/area plans, clocks and equipment logs; signed model and stage boundaries, original provider denominators, full-beneficiary reconciliation, QA raw report and chain of custody, all-history version deltas |
| cp_digital | digital | network; payment; administration; capture; storage | Connection intervals, unique basket/batch attempts and capture/storage records | source_ID; source_interval; source_connection_h; endpoint_seconds_h; all_endpoint_seconds; authorization_attempt_count; line_processing_seconds_h; all_line_processing_seconds; batch_count; batch_line_seconds_h; all_batch_line_seconds; n_capture_c; D_capture; capture_quantities; capture_units; FOV_area_time_c_h; all_FOV_area_time_c; capture_owner_pool_version; bytes_copy; retained_hours; storage_mode; storage_source_byte_hours; packet_byte_hours; all_packet_byte_hours; provider_D; provider_vector; provider_stages; attribution_level; source_stage; storage_source_ID; capture_source_ID; copy_ID; delete_time; absence_evidence; event_ID; asset_ID; stage; included_constituents; exchange_identity; property; unit; n_core_e; n_ext_e; z_e; D; owner_pool_version | Export actual provider activity counters with original timestamps/unit/D/vector and stage boundaries. Record measured endpoint reserved seconds for all beneficiaries, per-basket line processing and per-batch line seconds including failures. Survey time-stamped complete camera FOV footprints and all empty/failed reservations; freeze the disjoint original map with each frame/source owner/pool/version. Record actual capture frame count and original per-frame source quantities; retain storage copy bytes and actual retention/deletion times, including replicas. Distinguish direct/aggregate storage and verify all packet totals. Prove absence by full-period device/configuration/log inventory if an optional actual service is absent. | h; s; authorization/batch/frame count; m2*h; bytes; byte*h; GiB*h; provider native source units | Each unique interval/attempt/frame packet and storage retention interval | Full pool including idle and retention tails linked to original capture | Actual store endpoint and actual remote provider infrastructure scope | per reference flow | Clock sync, counter resolution/gaps and uncertainty; provider original quantities/units and D, unique event hashes, complete within-event shares, FOV survey and frozen ownership map, copy/deletion logs, stage deduplication evidence |
| cp_freight | freight | loaded; empty; idle | Actual trip mode, consignment, reservation and source-owner records | trip_ID; consignment_ID; mode_m; distance_km_j_segment; payload_tkm_j_c; all_payload_tkm_j; empty_vehicle_km_j; all_reserved_capacity_empty_km_j; powered_stationary_vehicle_h_j; all_reserved_capacity_idle_h_j; binding_capacity_unit; reservation_evidence; original_ID; source_ID; owner_pool_version; attribution_level; provider_D; provider_vector; provider_stages; calibration_evidence; supplier_dispatch_date; receiving_date; recipient_ID; asset_ID; event_ID; stage; included_constituents; exchange_identity; property; unit; n_core_e; n_ext_e; z_e; D; trip_purpose; mass_binding_evidence; payload_kg_j_c_i_segment; payload_tkm_j_c_i; all_payload_tkm_j_c; reserved_capacity_j_c_i; empty_km_j_c_i; reserved_capacity_empty_km_j_c; all_reserved_capacity_empty_km_j_c; idle_h_j_c_i; reserved_capacity_idle_h_j_c; all_reserved_capacity_idle_h_j_c; original_receiving_pool_i; f_i; frozen_event_pool_i; event_date; event_pool_version; provider_unit; provider_consignment_activity_j_m_c | For every actual loaded/empty/powered stationary interval obtain vehicle telematics, original-source actual kg by segment, distance/duration, complete two-level consignment/original mode denominators and predeparture source reservations. Prove mass-binding and absence of volume/other constraint for loaded mass allocation; collect the verified kg/m3 reservation basis separately for empty/idle. Freeze each real non-initial-inbound event purpose and originating retail pool with original version; later merchandise S/T/O cannot erase that event. Retain all consignments/original portions, failed/unused reservations, supplier dispatch and receiving dates, and actual recipient/status. Obtain matching provider raw source extent/unit/D/vector and explicit mode/fuel/energy/treatment exclusions; if a complete trip package is used, reconcile the three actual modes as QA and prove no overlap. Asset freight goes to the original asset ledger before lifetime allocation. | actual payload kg and t; kg or m3 binding reserved capacity; km; h; t*km; vehicle*km; vehicle*h; provider native quantity/unit; dimensionless two-level shares | Every trip/segment/mode, reservation and ownership revision | All actual inbound F, corrective, return, QA and waste movements, including failed legs | Actual supplier/store/lab/receiver and asset routes | per reference flow | Payload scale and GPS/clock calibration, route/mode and reservation reconciliation; positive known all-beneficiary denominators; exact provider source extent, unit, stage and attribution level; no duplicate empty/idle package |
| cp_residual | residual | boxed_wax_waste; wax_sample_waste; cardboard_waste | Typed waste carrier, dispatch/return, held stock and treatment records | carrier_ID; attempt_ID; original_ID; source_portion_map; owner_pool_version; gross_kg; outside_tare_kg; dispatch_kg; returned_kg; recipient_ID; treatment_status; provider_stages; opening_waste_kg; generation_waste_kg; physical_waste_return_kg; gross_waste_dispatch_kg; sample_exit_kg; confirmed_missing_waste_kg; independent_waste_state_delta_kg; observed_close_waste_kg; endpoint_weights; condemnation_count; calibration_evidence; receiver_acceptance; held_waste_kg; sample_state; source_ID; event_ID; asset_ID; stage; included_constituents; exchange_identity; property; unit; n_core_e; n_ext_e; z_e; D; attribution_level; treatment_input_wet_kg_c; receiver_intake_gross_kg_c; receiver_outside_tare_kg_c; receiver_intake_time; receiver_state_ID; receiver_provider_ID; direct_carrier_wet_kg_c_i; shared_carrier_wet_kg_c; shared_source_portion_wet_kg_c_i; all_shared_source_portion_wet_kg_c; event_owner_c_i_h; frozen_waste_event_pool_i; event_pool_version | At each actual generation, sample transfer, dispatch and physical waste return weigh the actual same-state carrier with calibrated scale, real outside container tare and linked original/portion/carrier/attempt IDs. For shared carriers measure every current same-state full-carrier source portion before mixing, including the complete denominator, and preserve direct subdivision first and the frozen originating retail event-pool owner. At the provider record calibrated pre-treatment received wet net kg, intake state/time and actual complete treatment separately; never use post-treatment residue. Independently weigh held-waste opening/close and event-free same portions for state change. Obtain signed receiver acceptance of exact composition/state and records of actual complete treatment, rejected/partial/returned states and all handling/transport. No-movement status changes replace records only. Changed states need actual new atomic carrier cards before complete coverage. | kg whole current carrier and pre-treatment received wet net carrier; count original/attempt as QA only; kg current wet source portions; kg signed residual; dimensionless shares | Every carrier/attempt/state event and independent opening/close | Full source history and all return/treatment tails | Actual store, laboratory and receiver/treatment locations | per reference flow | Scale/tares, custody chain and exact accepted constituents/state; treatment proof not receipt only; source-carrier-owner conservation and signed residual review; held/missing not fictional dispatch |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| service_calc | retail_service | Q=count distinct original_ID with current final_valid_acceptance=true and valid scope_gate at cutoff in pool h. A revocation removes that current state even without a physical return; do not subtract it again from the already final-valid set. Financial-only discounts/refunds do not change Q when acceptance remains valid. Retain dates of actual movement and of status revision separately. Service amount=Q/Q; original goods mass is an independent QA ledger, never nominal pack mass*Q as measured mass. | original_ID; pool_h; final_valid_acceptance; cutoff; movement_date; revision_date; scope_evidence; cp_retail | Q and the one-service reference |  |
| original_calc | failed_original | For original i let s_i+f_i+t_i+o_i=1 with one current indicator=1. N_F=sum_i f_i; W_F=sum_i f_i*W_i; I_F=sum_i f_i*I_i. failed_original=N_F/Q with a per-original provider W_F/N_F only when N_F>0 and homogeneous complete original vectors are evidenced; expand heterogeneous vectors into separate actual cards and do not add W_F again. N_F=0 has evidenced zero F, no division by zero. Original corrected reference mass m0_i and full original carton/BOM stay frozen with W_i; any proven baseline correction replaces all historical quantities/vectors/owners, never a disposal adjustment. S backgrounds enter only separate GOODS. T and O have named continuing owners and unresolved scope, never a zero credit. | original_ID; pool_h; s_i; f_i; t_i; o_i; W_i; I_i; m0_i; original_BOM; original_version; Q; cp_retail | N_F; W_F; independent I_F; one-hot history |  |
| stock_calc | retail_service; failed_original; counter_handover; supplier_return | Keep independent goods and quarantine ledgers. Every actual customer return first enters quarantine pending a documented disposition, regardless of sale eligibility; an unqualified return is not automatically waste. Transfer a previously held good to quarantine by goods_to_q once. Release to goods only after the documented scope/state gate passes; actual supplier return, external transfer or condemnation is a separate linked event. Goods-only P_count=opening_count+received_count+internal_in_count+released_to_goods_count-gross_handover_count-internal_out_count-goods_supplier_return_count-goods_to_q_count-condemned_count-confirmed_missing_count. Goods P_kg=opening_kg+received_kg+internal_in_kg+released_to_goods_kg-gross_handover_kg-internal_out_kg-goods_supplier_return_kg-goods_to_q_kg-condemned_kg-confirmed_missing_kg+state_delta_kg. Quarantine P_q_count=opening_q_count+returned_to_q_count+goods_to_q_count+internal_in_q_count-released_to_goods_count-q_supplier_return_count-q_external_transfer_count-q_condemned_count-q_confirmed_missing_count-internal_out_q_count; P_q_kg=opening_q_kg+returned_to_q_kg+goods_to_q_kg+internal_in_q_kg-released_to_goods_kg-q_supplier_return_kg-q_external_transfer_kg-q_condemned_kg-q_confirmed_missing_kg-internal_out_q_kg+q_state_delta_kg. Each count uses unique(original_ID,event_ID) pairs; every kg term is the actual same-event current whole original mass, never nominal mass times count. goods_to_q and released_to_goods are paired internal state transfers and cancel once in combined custody. supplier_return_count=goods_supplier_return_count+q_supplier_return_count and supplier_return_kg=goods_supplier_return_kg+q_supplier_return_kg are the disjoint actual movements for the supplier_return satellite. gross_handover_count includes accepted AND never-accepted actual counter handovers; status revisions create no move. Internal counterpart transfer_ID cancels on rollup. R_count=observed_close_count-P_count; R_kg=observed_close_kg-P_kg; R_q_count=observed_close_q_count-P_q_count; R_q_kg=observed_close_q_kg-P_q_kg: all are observed minus predicted, positive surplus and negative deficit. Count and weigh goods and quarantine close independently. state_delta_kg/q_state_delta_kg use event-free same retained portions and independent endpoint weights, never closure reconstruction. Only an actual recorded condemnation moves the corresponding goods OR quarantine portion to held waste once; q_condemned is not also condemned_count and a later waste dispatch is not another condemnation. Q, original W/I ownership and quarantine custody are independent. No new manufacture or characterized exchange arises from internal isolation/release. An actual outside transfer or changed physical state needs its matching atomic state-specific card before completeness; no fictitious waste or movement is created to close a ledger. No dry mass, moisture loss, chemical flux or residual correction is inferred. | original_ID; event_ID; transfer_ID; opening_count; received_count; internal_in_count; released_to_goods_count; gross_handover_count; internal_out_count; goods_supplier_return_count; goods_to_q_count; condemned_count; confirmed_missing_count; observed_close_count; opening_kg; received_kg; internal_in_kg; released_to_goods_kg; gross_handover_kg; internal_out_kg; goods_supplier_return_kg; goods_to_q_kg; condemned_kg; confirmed_missing_kg; state_delta_kg; observed_close_kg; opening_q_count; returned_to_q_count; internal_in_q_count; q_supplier_return_count; q_external_transfer_count; q_condemned_count; q_confirmed_missing_count; internal_out_q_count; observed_close_q_count; opening_q_kg; returned_to_q_kg; internal_in_q_kg; q_supplier_return_kg; q_external_transfer_kg; q_condemned_kg; q_confirmed_missing_kg; internal_out_q_kg; q_state_delta_kg; observed_close_q_kg; supplier_return_count; supplier_return_kg; quarantine_disposition; quarantine_state; quarantine_recipient_ID; endpoint_weights; cp_retail | P_count; R_count; P_kg; R_kg; P_q_count; R_q_count; P_q_kg; R_q_kg; independent Q and custody |  |
| ac_calc | ac | For each disjoint source k retain raw meter end-start kWh, or sum mean_W_k_interval*delta_seconds_k_interval/3600000 exclusively when interval power logging replaces that meter. Subtract excluded_submeter_k only with proved containment and external duplicate-stage evidence. Split actual measured active, reserved-idle and facility-fixed kWh pools with their same-unit sum reconciling the parent. q_k_h=q_direct_k_h+q_shared_k*a_k_h. Active and reserved-idle lamp/device pools use measured reserved_device_seconds_k_h / all_reserved_device_seconds_k; facility-fixed pools use served_area_time_k_h / all_served_area_time_k. Retain empty/failed reservations and closed intervals. E_MJ=3.6*sum_k q_k_h. Do not subtract a disjoint circuit, allocate a source twice, or integrate a mean_W*duration product a second time. | meter_ID; source_k; meter_start_kWh; meter_end_kWh; mean_W_k_interval; delta_seconds_k_interval; measurement_mode; excluded_submeter_k; containment_evidence; q_direct_k_h; q_shared_k; reserved_device_seconds_k_h; all_reserved_device_seconds_k; served_area_time_k_h; all_served_area_time_k; Q; cp_retail | E_MJ and parent reconciliation |  |
| support_calc | cleaning; qa_service | For each actual cleaning pass c, C_c_h=direct_m2_c_h+shared_m2_c*cleaned_m2_c_h/all_cleaned_m2_c; C_m2=sum C_c_h, with complete pass coverage and measured area partition. cleaned_m2_c_h/all_cleaned_m2_c uses only the shared pass portion; direct portions are excluded from that driver, and sum direct areas plus shared area reconciles the original complete measured pass. No additional water or wet carrier exchange overlaps a verified complete contract. If contract completeness is unproved, retain the whole original contract measurement and add disjoint actual resource/carrier cards before completeness, not an assumed factor. N_QA=sum actual unique panel_attempt_ID attributed by direct sample ownership, or for a genuinely shared panel by measured sample_preparation_seconds_h/all_sample_preparation_seconds. Failed runs/repeats and sacrificed sample originals remain included. The test report must identify actual analytical method/revision, controls, preparation, consumed specimen and all disposal/provider stages; a catalogue purity claim or a pass count cannot establish chemical identity. | pass_ID; direct_m2_c_h; shared_m2_c; cleaned_m2_c_h; all_cleaned_m2_c; contract_ID; provider_vector; provider_D; provider_stages; panel_attempt_ID; sample_original_ID; sample_preparation_seconds_h; all_sample_preparation_seconds; test_method_revision; test_controls; sample_fates; Q; cp_support | C_m2; N_QA; original provider stage scope |  |
| asset_calc | building; shelf; lamp; terminal | Apply asset_allocation per actual physical instance A. Building K_B_A=D_A*f_A_h m2 uses v_A=V_A/D_A, hence K_B_A*v_A=f_A_h*V_A exactly once. For shelf/lamp/terminal, recorded count_shelf_A/count_lamp_A/count_terminal_A is one for each unique instance and D_A=1 Item(s); K_S_A/K_L_A/K_T_A=D_A*f_A_h, each expanded against that same instance v_A once. A displayed K_B/K_S/K_L/K_T may sum only quantities sharing identical unit vector, original model/BOM, D basis and version; otherwise separate actual cards are required. Installed fleet count is stock QA, not a second multiplier of per-instance V_A. Restore any normalized provider vector with its actual provider_D/provider_unit before establishing the matching whole-instance V_A and D_A. Keep D_old_A/D_new_A and whole-vector historical deltas consistent with asset_allocation; no extra manufacture/area/count factor. Full-device terminal net weighing already excludes removed components; do not subtract them again. Reconcile acquisitions, installed/reserved/retired stocks and removed-component destinations. Complete-package contained components and terminal treatment are not extra foreground consumption/waste. Operational electricity stays ac. | asset_ID; asset_model; asset_BOM; V_A; D_A; D_unit_A; provider_D; provider_unit; vector_version; actual_building_area_A; count_shelf_A; count_lamp_A; count_terminal_A; e_A_h; L_A; historical_exposure; e_actual_A_h; E_A; f_old_A_h; f_new_A_h; V_old_A; V_new_A; D_old_A; D_new_A; unit_vector_version; installed_stock; retired_stock; removed_component_fates; Q; cp_support | K_B; K_S; K_L; K_T; matched whole-instance/unit vectors and all-history deltas |  |
| digital_calc | network; payment; administration; capture; storage | For each unique source interval retain raw original activity and provider D/vector/stages. Network H_N=sum source_connection_h*(endpoint_seconds_h/all_endpoint_seconds), unless exact original owner/pool/version attribution is already evidenced. N_P=sum authorization_attempt_count*line_processing_seconds_h/all_line_processing_seconds. N_A=sum batch_count*batch_line_seconds_h/all_batch_line_seconds. Include all failed/empty reservations, attempts and batches. For capture interval c construct disjoint timestamped FOV beneficiary footprints times coverage duration: b_c_h=FOV_area_time_c_h/all_FOV_area_time_c, summing one over all actual/empty reserved beneficiaries; N_C=sum n_capture_c*b_c_h. Verify per-frame original source quantities in their actual units and D_capture; capture_raw_h=sum_c n_capture_c*b_c_h*capture_quantities/D_capture, with each vector coordinate keeping its own exchange identity/unit. This expands the provider once and is not added beside a second expansion of N_C. Undecomposed non-frame totals remain incomplete. Freeze b_c_h with capture source/pool/version forever. Storage direct mode sums actual bytes_copy*retained_hours*b_c_h/1073741824; aggregate mode uses original storage source byte-hours times actual packet byte-hours / all_packet_byte_hours, then b_c_h once; modes are exclusive. B_H is attributed GiB*h. GB=10^9 bytes; GiB=2^30 bytes. Later retention never reallocates capture production. Every service vector excludes local ac/device capital and other separately counted remote stages; unknown overlap is incomplete. | source_ID; source_interval; source_connection_h; endpoint_seconds_h; all_endpoint_seconds; authorization_attempt_count; line_processing_seconds_h; all_line_processing_seconds; batch_count; batch_line_seconds_h; all_batch_line_seconds; n_capture_c; D_capture; capture_quantities; capture_units; FOV_area_time_c_h; all_FOV_area_time_c; capture_owner_pool_version; bytes_copy; retained_hours; storage_mode; storage_source_byte_hours; packet_byte_hours; all_packet_byte_hours; provider_D; provider_vector; provider_stages; attribution_level; Q; cp_digital | H_N; N_P; N_A; N_C; B_H; frozen capture ownership |  |
| transport_calc | loaded; empty; idle | Record each actual trip j and disjoint mode m with provider native unit/D/vector and source extent. Loaded mass allocation is eligible only with documented mass_binding_evidence that actual payload mass is the limiting shared capacity and no volume/other constraint governs the admitted load; a volume-constrained or unknown load needs a reviewed matching allocation extension, not the mass formula. Use actual measured payload_kg_j_c_i_segment and distance_km_j_segment: payload_tkm_j_c_i=sum_segment(payload_kg_j_c_i_segment/1000*distance_km_j_segment). payload_tkm_j_c=sum_i payload_tkm_j_c_i; all_payload_tkm_j=sum_c payload_tkm_j_c; A_j_L=all_payload_tkm_j and a_j_L_c=payload_tkm_j_c/all_payload_tkm_j. Loaded source-to-original share b_j_L_c_i=payload_tkm_j_c_i/all_payload_tkm_j_c, where all_payload_tkm_j_c=sum_i payload_tkm_j_c_i for the complete actual consignment. For empty mode, A_j_E=empty_vehicle_km_j; reserved_capacity_empty_km_j_c=sum_i reserved_capacity_j_c_i*empty_km_j_c_i; all_reserved_capacity_empty_km_j=sum_c reserved_capacity_empty_km_j_c; a_j_E_c=reserved_capacity_empty_km_j_c/all_reserved_capacity_empty_km_j. Its separate within-consignment b_j_E_c_i=reserved_capacity_j_c_i*empty_km_j_c_i/all_reserved_capacity_empty_km_j_c, with all_reserved_capacity_empty_km_j_c=sum_i reserved_capacity_j_c_i*empty_km_j_c_i. For powered stationary mode, A_j_I=powered_stationary_vehicle_h_j; reserved_capacity_idle_h_j_c=sum_i reserved_capacity_j_c_i*idle_h_j_c_i; all_reserved_capacity_idle_h_j=sum_c reserved_capacity_idle_h_j_c; a_j_I_c=reserved_capacity_idle_h_j_c/all_reserved_capacity_idle_h_j; b_j_I_c_i=reserved_capacity_j_c_i*idle_h_j_c_i/all_reserved_capacity_idle_h_j_c, where the latter denominator sums all i. Empty and idle reservations are frozen before departure from the actual causal trip, in one verified binding kg OR m3 capacity unit, including failed/unused reservations; their own mode-specific shares never reuse loaded shares. All two-level denominators cover the complete actual source/consignment, must be known positive when the mode occurs, and cannot renormalize known portions to conceal unknowns. Final mode numerator A_j_m_h=sum_c sum_i A_j_m*a_j_m_c*b_j_m_c_i*r_j_m_i_h. For INITIAL ORIGINAL-GOODS INBOUND only, r_j_m_i_h=f_i*indicator(original_receiving_pool_i=h), so independent I_F follows current F and S inbound stays outside RETAIL. For actual retail return/failure/corrective/QA/waste handling trips, r_j_m_i_h=indicator(frozen_event_pool_i=h), with responsibility one in the documented originating retail event pool; subsequent S/T/O reclassification cannot erase the already occurred activity. Late corrections replace the original event-pool version with actual dates, not a new trip. Asset modes first enter the exact instance V_A and then lifetime f once, outside these current retail totals. Exact consignment-attributed activity uses the actual provider_consignment_activity_j_m_c as the source numerator for that c and skips a only, still applying b and the applicable r once; never retain the whole-trip A_j_m after skipping a; exact original final-owner/pool/version attribution skips only the layers already evidenced. T_K=sum_j A_j_L_h; V_K=sum_j A_j_E_h; V_H=sum_j A_j_I_h. A proved exact complete trip provider may include modes once; separate mode measurements then remain QA and are not added again. Unknown empty/idle inclusion is incomplete, never zero. | trip_ID; consignment_ID; mode_m; trip_purpose; mass_binding_evidence; payload_kg_j_c_i_segment; distance_km_j_segment; payload_tkm_j_c_i; payload_tkm_j_c; all_payload_tkm_j; all_payload_tkm_j_c; empty_vehicle_km_j; reserved_capacity_j_c_i; empty_km_j_c_i; reserved_capacity_empty_km_j_c; all_reserved_capacity_empty_km_j; all_reserved_capacity_empty_km_j_c; powered_stationary_vehicle_h_j; idle_h_j_c_i; reserved_capacity_idle_h_j_c; all_reserved_capacity_idle_h_j; all_reserved_capacity_idle_h_j_c; binding_capacity_unit; reservation_evidence; original_ID; original_receiving_pool_i; f_i; frozen_event_pool_i; event_ID; event_date; event_pool_version; source_ID; owner_pool_version; attribution_level; provider_D; provider_unit; provider_vector; provider_stages; asset_ID; Q; cp_freight; provider_consignment_activity_j_m_c | T_K; V_K; V_H; independent I_F and frozen actual event responsibility; asset V_A |  |
| waste_calc | boxed_wax_waste; wax_sample_waste; cardboard_waste | For each same-state carrier_ID retain all dispatch/physical-return attempts and the complete original/source portion map. The treatment quantity M_c=treatment_input_wet_kg_c is the actual same-state wet net mass RECEIVED BEFORE TREATMENT at the matched provider, from receiver_intake_gross_kg_c-receiver_outside_tare_kg_c with calibrated weighing, intake time, carrier/attempt/state and provider linkage. It is neither post-treatment residue nor all dispatch kg. Outside container tare excludes only the actual external collection container, never original cardboard or contained wax. U contains unique received carrier portions whose actual complete treatment is subsequently proven by that matching full-treatment provider; receipt only, rejection, return, partial treatment and still-held portions do not qualify. Keep those real movements, handling and partial processing via disjoint actual extensions. Within each matched carrier c direct subdivision has priority: q_c_i=direct_carrier_wet_kg_c_i+shared_carrier_wet_kg_c*shared_source_portion_wet_kg_c_i/all_shared_source_portion_wet_kg_c. direct_carrier_wet_kg_c_i is independently measured disjoint original-source full-carrier wet mass; shared_carrier_wet_kg_c=M_c-sum_i direct_carrier_wet_kg_c_i is the independently reconciled remaining whole carrier. all_shared_source_portion_wet_kg_c=sum_i shared_source_portion_wet_kg_c_i covers ALL current same-state actual source portions, measured before mixing and reconciled to the shared carrier. Unknown parts or unproved current maps are incomplete, never a known-only renormalization. Direct-only mode has evidenced shared_carrier_wet_kg_c=0 and evaluates no shared ratio. A positive shared carrier requires a known positive complete denominator and matching current wet-state portions. Shared ratios apply once and never reallocate direct portions. Changed/segregated returned states require newly measured current maps and matching atomic cards. q_c_h=sum_i q_c_i*event_owner_c_i_h, where event_owner_c_i_h=indicator(frozen_waste_event_pool_i=h) is the recorded originating retail condemnation/sample/waste event-pool responsibility one, independent of subsequent S/F/T/O background revisions; retain source/event/owner/pool/version. Exact already-final-attributed target quantities skip only that evidenced source/owner layer, not remaining layers. D_box/D_sample/D_card=sum_U q_c_h using the matched PRE-TREATMENT receiver wet mass only once. Status revisions create no movement. P_w=opening_waste_kg+generation_waste_kg+physical_waste_return_kg-gross_waste_dispatch_kg-sample_exit_kg-confirmed_missing_waste_kg+independent_waste_state_delta_kg; R_w=observed_close_waste_kg-P_w, positive surplus and negative deficit, with independent aggregate close. Actual goods OR quarantine condemnation supplies generation_waste_kg once; condemnation_count is not kg. A retained specimen is not also sample_exit. Waste dispatch is not a second goods/quarantine condemnation. No state change or environmental flux is inferred from residuals. | carrier_ID; attempt_ID; original_ID; source_portion_map; owner_pool_version; gross_kg; outside_tare_kg; dispatch_kg; returned_kg; recipient_ID; treatment_status; provider_stages; treatment_input_wet_kg_c; receiver_intake_gross_kg_c; receiver_outside_tare_kg_c; receiver_intake_time; receiver_state_ID; receiver_provider_ID; direct_carrier_wet_kg_c_i; shared_carrier_wet_kg_c; shared_source_portion_wet_kg_c_i; all_shared_source_portion_wet_kg_c; event_owner_c_i_h; frozen_waste_event_pool_i; source_ID; event_ID; event_pool_version; attribution_level; opening_waste_kg; generation_waste_kg; physical_waste_return_kg; gross_waste_dispatch_kg; sample_exit_kg; confirmed_missing_waste_kg; independent_waste_state_delta_kg; observed_close_waste_kg; endpoint_weights; Q; cp_residual | D_box; D_sample; D_card from matched pre-treatment received wet kg; P_w; R_w; held/incomplete portions |  |
| completion_calc | all inventory rows | For each exact exchange identity e/property/unit retain raw core numerator n_core_e including ac and the linked failed_original expansion W_F, and disjoint support/digital/freight/treatment raw module numerators n_ext_e. When an external record is normalized z_e per original D, reconstruct n_ext_e=z_e*D in the same original pool/version, then apply only still-missing attribution layers. Completed RETAIL_e=(n_core_e+sum disjoint n_ext_e)/Q. Expand provider vectors once: do not add the selected exchange AND its expanded constituents as two inventories. Compare actual source_ID, event_ID, asset_ID, time, stage and included constituents, not just provider labels. Raw records already final-attributed to h skip only that exact ownership multiplication. Keep open T/O/held/unknown modules and signed residuals disclosed as incomplete. Successful merchandise remains separate GOODS_e=RETAIL_e+(W_S_e+I_S_e)/Q when expressly requested and evidenced, never a prerequisite for complete RETAIL. | exchange_identity; property; unit; n_core_e; n_ext_e; z_e; D; Q; source_ID; event_ID; asset_ID; stage; included_constituents; attribution_level; owner_pool_version; W_S_e; I_S_e; cp_retail; cp_support; cp_digital; cp_freight; cp_residual | Completed RETAIL vector or explicit partial status; optional separate GOODS |  |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| identity_quality | all inventory rows | Bind every actual row only after direct public Tiangong response and integrity receipt confirm UUID, observed state, exact bilingual baseName, type, qualifiers, property/unit chain and compartment against the actual object. Historical observations remain historical. Count/mass unit support does not bind merchandise, contracted services or waste. ac binds point-of-use AC only, not voltage, geography, provider or technology. Unknown identities retain row-specific unresolved status and cannot support final complete datasets. | Original responses and exact hashes; actual object/medium/property comparison and bilingual names |
| quantity_quality | all inventory rows | Require complete calibrated raw quantities and the protocol-specific unit/denominator. Unknown is not zero. Never substitute list prices, nominal 1kg, catalogue density/composition/melting ranges or a generic per-item factor for actual quantity/provider source. Preserve direct subdivision, all-beneficiary coverage and single final normalization. Report uncertainty, detection/resolution and missing intervals; no fabricated numerical tolerance or zero clamp. | Typed raw records; calibration/clock/outage evidence; complete source/owner reconciliation and replacement history |
| method_quality | all inventory rows | The dataset producer is responsible for scope gates, actual counter trade, recorded grade/variant/lot/BOM, W/I stage separation, all provider inclusion and S/F/T/O responsibility. Retain original method revisions and lot/sample evidence. Routine retail QA resources/travel and F/sample fates remain retail; method research is separate only with prospectively documented purpose and actual shared-source allocation, never burden-driven relabelling. No purity, food-grade suitability, safe use, standard conformity or scientific approval is inferred from this PCR or a supplier advertisement. | Signed foreground responsibility declaration, source stage map, laboratory order and complete sample chain |
| completeness_quality | all inventory rows | For every conditional real exchange prove occurrence or absence with full-period records. Unknown scope, outside wax constituents, provider coverage, missing stock, signed residuals, identity or a needed state-specific extension must be listed as incomplete. A local algebra/parser check does not establish field, provider, scientific or publication approval. All revised obligations must appear in supported rules/protocols/cards and synchronized Chinese/English projection before complete reuse. | Occurrence/absence register, unbound-row list, explicit skipped scope, all-history deltas and bilingual business-field audit |

## 9. Validation Rules

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| validate_scope | all inventory rows | Check scope_gate, route_gate, plant_gate and wax_state against actual records. A category mapping is not applicability or scientific approval; 0296 includes refined/coloured insect wax, while this method deliberately admits only its narrower unrefined uncoloured subset. Require actual supplier route and counter SKU evidence, never a website basket as a counter transaction. | un-cpc62219 |
| validate_reference | retail_service; failed_original | Confirm one common Q from final-valid distinct originals, gross unique physical events separately, one-hot source history and actual current-state count/kg ledgers. Q=0 is unnormalizable. Replace original versions for late returns, baseline corrections and changed fates, rather than charging another pool or subtracting twice. |  |
| validate_inventory | all inventory rows | Check every row process/direction/product-waste-elementary type, actual state, property/unit, amount and protocol membership. Real complete mixtures/packages may remain intact with exact scope evidence. Require atomic extensions for actual different models, states, chemicals or outside species before completeness. No arbitrary principal-material identity or combined VOC selector. |  |
| validate_balance | all inventory rows | Reconcile raw parent sources, direct/shared allocations, all lifetime histories, service and custody separation, physical held waste, actual full-treatment unique U and source-owner maps. R_count/R_kg/R_w are observed minus predicted, positive surplus and negative deficit. Report residuals and uncertainty, never manufacture a treatment, default-zero absence, emission, credit or stock correction. |  |
| validate_completion | all inventory rows | Apply completion_calc once after provider/stage/identity checks; all final card bases are reference_flow. Keep all raw native units and disjoint vectors. A still unbound or scientifically unresolved dataset is partial/incomplete and cannot claim complete retail service or publication readiness. Preserve the actual checks performed, skipped scope and outstanding field/provider/scientific decisions. |  |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Incremental specialist-counter RETAIL service dataset; partial until complete supported boundaries/evidence |
| downstream_use | secondary_dataset; background_dataset after methodological/identity/field/provider completion |
| allowed_use | Only the fixed original boxed unrefined beeswax grade/variant, actual specialist counter route and evidence-bounded period |
| excluded_use | Other waxes/grades/processed products/channels, nominal mass factors, complete-business claims from partial modules, chemical/food/safety approval, silent zero-emission assumptions |
| required_metadata | Twelve qualifiers; actual Q/cutoff and revised original IDs; raw provider D/unit/source/stage/pool/version; S/F/T/O and actual physical carrier history |
| required_quality_disclosure | Actual checks performed/skipped, calibration/uncertainty, identity and scientific/field/provider gaps, outside constituent scope, signed residuals, held/missing stocks and all-history replacement deltas |
| update_trigger | Grade/lot/species/pack/route or plant changes, return/acceptance revisions, provider boundaries/identity changes, discovered outside transfers or new asset lifetime evidence |

## 11. Data Sources

| Source id | Type | Reference | Used for |
| --- | --- | --- | --- |
| un-cpc62219 | official_guidance | UNSD CPC Version 3.0, subclass 62219 explanatory note; https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/62219 ; accessed 2026-11-01 | Classification scope including 0296; narrower subset is this PCR choice, no mapping acceptance or methodology approval |
| bax-wax | handbook | Bax Bees, Beeswax Block (food grade, dark, light, heather), manufacturer commercial specification; https://baxbees.co.uk/shop/beeswax-products/beeswax-block/ ; accessed 2026-11-01 | Candidate grade/1000g variant/original box and stated unrefined state only; historical small-bar weight conflict and actual lot/BOM/route require evidence; no LCI, purity or use endorsement |
| bax-shop | handbook | Bax Bees, The Honey Shop, first-party outlet description; https://baxbees.co.uk/the-honey-shop/ ; accessed 2026-11-01 | Physical specialist bee-product shop existence and offered range; not actual selected-SKU availability, transaction, equipment or quantities |
| bax-products | handbook | Bax Bees, Beeswax Products, first-party range description; https://baxbees.co.uk/product-category/beeswax-products/ ; accessed 2026-11-01 | Supplier explicitly describes melting collected wax; advertising unprocessed does not exclude upstream rendering/moulding; exclude added-formulation products |
| fao-wax | official_guidance | R. Krell, Value-added products from beekeeping, FAO Agricultural Services Bulletin 124 (1996), chapter 4, sections 4.1–4.3 and 4.6–4.9; https://www.fao.org/4/w0076e/w0076e12.htm ; accessed 2026-11-01 | Natural mixture/species distinction, actual rendering, storage segregation and chemical-identification caution; volatile constituents mean inert does not prove zero outside transfer. No historical numeric range/composition factor adopted |
