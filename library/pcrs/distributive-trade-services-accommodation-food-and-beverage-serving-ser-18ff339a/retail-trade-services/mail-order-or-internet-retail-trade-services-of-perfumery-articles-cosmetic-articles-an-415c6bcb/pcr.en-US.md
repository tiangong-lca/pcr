---
pcr_id: pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.mail-order-or-internet-retail-trade-services-of-perfumery-articles-cosmetic-articles-an-415c6bcb
language: en-US
status: candidate
sync_with: pcr.zh-CN.md
---

# Goods-inclusive Internet retail of factory-wrapped unscented vegetable sodium soap bars


## 1. Scope and Applicability

Admit a substantive class of new solid personal-washing sodium soap bars made from vegetable oils by heat/pressure saponification, drying, roller milling and pressing, retained glycerin as specified, no added fragrance, in complete original printed paper wrappers. Retail is Internet ordering, ambient fulfilment and documented road-parcel delivery to a consumer, with contractual return handling. Class eligibility follows b_class, b_gate and b_support; brand is traceability only. This is a candidate methodology, not a measured merchant dataset.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.mail-order-or-internet-retail-trade-services-of-perfumery-articles-cosmetic-articles-an-415c6bcb |
| classification_refs | CPC3.0:62375 proposed narrower; UN related-goods class3532; no mapping acceptance by this draft. |
| covered_products | Admit a substantive class of new solid personal-washing sodium soap bars made from vegetable oils by heat/pressure saponification, drying, roller milling and pressing, retained glycerin as specified, no added fragrance, in complete original printed paper wrappers. Retail is Internet ordering, ambient fulfilment and documented road-parcel delivery to a consumer, with contractual return handling. Class eligibility follows b_class, b_gate and b_support; brand is traceability only. This is a candidate methodology, not a measured merchant dataset. |
| excluded_products | Exclude liquid/paste soap, synthetic-detergent or mixed syndet bars, animal-fat feedstock, added perfume/essential-oil bars, cold-cured/unmilled routes, medicated/antimicrobial claims, testers, refill/decanting, retail reformulation, use-stage washing, store counter sale, wholesale and air/sea/rail delivery. Opened responsible returns are failure/tail states, never new eligible originals. |
| representative_product | Dr Bronner Baby Unscented Pure-Castile Magic Bar Soap, nominal5oz, is one official product/manufacturing/online-policy case. Its vegetable oils, consumed alkali, retained glycerin and paper wrapper support feasibility only. Neither its size, oil ratios, recycled content, process yield nor45day policy is a class default or brand gate. |
| production_route | Upstream raw-material extraction through finished wrapped factory acceptance -> inbound road legs -> ambient retailer custody -> Internet order/payment/pick/parcel preparation -> road delivery -> qualified physical release; responsible returns/replacements and policy closure remain linked. |
| market_state | Solid as-supplied formulation with actual water, glycerin, free oil and additives; original paper is not hermetic. Source configuration, net/tare/wet/dry basis and remaining shelf life are measured/verified per lot. |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Goods-inclusive completed Internet retail fulfilment of one configured original soap bar. |
| How much | 1 Item(s) final entitlement; Q counts distinct finally valid entitlements, not parcel dispatches, payments, grams, washing uses or replacement attempts. |
| How well | Correct declared bar/configuration, intact original wrapper and soap, verified shelf condition and complete qualified physical release under b_gate; no efficacy equivalence across sizes/formulations. |
| How long or cycle | Prospectively fixed merchant/site/configuration pool plus the actual policy-clock algorithm b_clock and all later original-version corrections; physical custody ends at qualified release. |
| reference_flow_link | retail_output |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Completed goods-inclusive Internet retail fulfilment of one factory-wrapped unscented vegetable sodium soap bar |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | Item(s) |
| Required qualifiers | actual supplier/lot/source g; final entitlement/configuration h; plant-oil formulation and glycerin/free-oil/water basis; no-added-fragrance and hot-saponified milled route; measured net/tare/conditioning/assays; original paper construction/printing; storage/shelf-life instructions and actual remaining life; merchant/site/geography/period; Internet channel and actual road legs; actual parcel material construction; goods-inclusive scope and all source-stage owners; native A/D and component X/source profiles; all-beneficiary drivers; actual policy clocks/timezone/claim closure; Q and S/F/T/O ledgers; responsible returns/waste stages; source identities/uncertainty/gaps |

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| m_reference | retail_output | Number of items | Item(s) | Reference amount1 Item(s); c_pool fixes Q; c_once is the only final normalization. |
| m_native | all |  |  | Each row retains its stated native unit and exact source basis. c_mass/b_state control state conversions; actual original counts, native service activity and component resource vectors are distinct quantities. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Cradle of every actual source for goods and supporting resources; factory acceptance gate fixes merchandise source ownership; retailer receiving gate fixes custody, not zero upstream burden. |
| starting_condition_role | Goods-inclusive retail service; upstream complete original manufacture and all attributable failed originals included once. |
| product_classification_scope | Narrower online retail subset of class3532 related goods under UN62375, limited by b_class. |
| recursive_input_rule | merchandise is a factory-gate whole wrapped soap, not an identical completed retail service. Never recursively purchase retail_output or add ingredient/wrapper burdens already in merchandise. |
| upstream_dataset_requirement | Verified instance-specific supplier Y/D, native unit, actual BOM/state/process route, capital/yields/co-products and accepted gate; provider resources and treatment stages resolved under a_source and c_service. |
| disclosure | Candidate class rules and unresolved flow identities; actual foreground quantities and all service resource profiles await collection. A source specification or verified Count support is not a complete product LCI or concrete flow binding. |

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| b_class | all | Each dataset declares final entitlement configuration h separately from each original g: supplier/model/lot, actual dimensions/net mass, full formulation incl water/free oil/glycerin/additives, original wrapper construction/print, process route, shelf instructions and geographic merchant/consumer channel. Admit the class defined in scope only; no brand/SKU prerequisite. Separate h strata for different mass, composition, size or service level; no claimed washing-performance equivalence. Every unlike actual source/state/property/unit is a separate flow instance, including a failed predecessor unlike its replacement. | bronner-product; bronner-manufacture; un-cpc62375 |
| b_gate | merchandise; retail_output | At factory finished-pack acceptance and retailer receiving, inspect actual lot and paper-wrapper closure, identity, count, net/tare, moisture condition, contamination/breakage and remaining shelf life against actual manufacturer storage/expiry instructions. Recheck at dispatch and delivery using batch/packing photos, recipient evidence and incident records; receipt scan or no-signature carrier policy alone does not prove condition. Qualified release is correct complete original physically handed over in acceptable shelf condition; normal later customer opening/use/wrapper disposal is downstream and does not retroactively create retail failure. Original unopened means undisturbed manufacturer paper closure, not an invented tamper seal. Carrier legal risk transfer is recorded separately and never replaces the physical output gate. | bronner-shipping; bronner-terms; bronner-product |
| b_clock | retail_output | Before pooling, retain dated applicable sale, cancellation, damage, guarantee, return, payment/dispute policies and responsible parties. For each actual clock record trigger event/time, duration and unit, calendar/timezone and exclusions; compute latest applicable cutoff for that entitlement, then wait for all known claims/returns/replacements to close. A policy without a finite relevant clock needs documented merchant/provider closure evidence, not an invented horizon. No universal45days applies. Keep late events version-linked and replace the original pool result; never create another Q. Financial refund alone neither proves fate nor vetoes an otherwise valid entitlement. A final conforming retained replacement fulfils an unfulfilled entitlement once; repeated attempts are not extra outputs. | bronner-shipping; bronner-terms |
| b_source | merchandise | A whole original source includes actual vegetable-oil agriculture/extraction/refining, each oil and alkali/water/additive input, heat-pressure saponification, glycerin retained/recovered as actually documented, drying and real water/volatile outputs, rolling/pressing, process/reject/rework/waste treatment, utilities, complete capital and original wrapper/printing up to factory acceptance. Use matching supplier full source Y_gk and independently measured accepted native output D_g. Retained glycerin is part of the soap, not an exported co-product. Actual separate co-products follow a_source; label ingredient order and the fact that alkali is consumed never imply fractions, zero upstream alkali or zero process wastes. Do not add these components again outside the complete whole original. Unknown supplier coverage blocks completion. | bronner-product; bronner-manufacture |
| b_state | merchandise; waste_soap | Weigh as-supplied net soap and wrapper tare separately at actual gates using calibrated balances, sampled same-lot sealed controls and full count reconciliation. Record conditioning temperature/RH/time and actual validated moisture/volatile assay for that formulation. Dry solids=m_wet*(1-w) only when w is measured mass fraction on that exact wet state; dry basis or active soap concentration is a separate tested basis, never label ingredient order. Quantify drying/volatile/water change separately from breakage, use and disposal; species-resolved actual exterior emissions require additional separate elementary rows with medium, measured quantity and source evidence. Indoor transfer is not an outdoor emission. Missing mass/species/assay or unresolved pathway stays unknown and blocks completed mass/emission claims. No zero-volatilization assumption from paper wrapping or absence of a complaint. | bronner-product; bronner-manufacture |
| b_pack | corrugated; kraft; tape; label; waste_liner | Admit actual corrugated-paperboard parcel carton, kraft-paper cushioning, finished paper-backed self-adhesive tape and finished printed paper-face label with actual adhesive/silicone-paper liner only when actual parcel construction is verified. Each is one physical object and distinct actual construction is a separate instance. Other packing materials need bilingual atomic extension before completion, not zero. Manufacture includes substrate, coatings/adhesive, liner and actual printing/conversion resources with pre-finished-acceptance rejects; post-acceptance foreground rejects have retailer ownership. Customer/responsible return preparation and printing are included once; reused original packaging has no second manufacture. Full label purchase count includes liner, while transport payload excludes removed liner and includes only actual carried label. No double count of an inseparable coating or attached label/tape as separate waste from its carrier. |  |
| b_support | all service inputs | Before completion identify every real provider/owner/configuration/contract and component/stage for warehouse space, pick/pack/support person-time, ICT, payment, road transport and treatment. Each service row is permissible only as its exact measured native activity with complete independently checked constituent resource vector and a_source/c_service attribution. Warehouse owns room operations/building/racks and cleaning; handling owns manual activity workstations/tools/consumables, excluding warehouse room. Compute owns CPU/cooling/server capital; storage owns storage and controller; network owns links/switches; forbid overlapping original hardware fractions. Payment includes actual distinct authorization/capture/settlement/cancellation/reversal/refund/failure/dispute activities as separate provider-operation instances, not one operation per sale; support persons remain handling. Record electronic consumer ordering device/network and actual attributable household packing under the same owner/meter rules, without inventing a contract for own operations. Actual contracts are required where outsourced. Service price/wage is never a physical proxy. Unknown component coverage, unmeasurable native activity or missing owner blocks completeness; disaggregate into actual atomic resources if the complete service cannot be verified. | bronner-shipping; bronner-terms |
| b_waste | waste rows | Use one net-new carrier generation basis c_waste, with source/member IDs. Waste_soap is actual wet soap residue only, waste_wrapper is separated original paper only, waste_corrugated is actual carton with still-attached members, waste_liner is peeled silicone-paper backing, waste_kraft is loose cushioning, waste_tape is actually separated tape and waste_label is actually removed printed face/adhesive. No liquid-effluent assumption. A parent losing a member decreases by the same actual state mass before that child appears. Opened/refused/used returns require actual responsibility, quantity/state and provider acceptance; never infer disposal from refund. Include all responsible preparation, reverse road legs and actual partial/rejected treatment stages, including professional processing where actually used. A service is not proof of complete treatment. Normal consumer washing and downstream original/parcel-pack disposal after valid release are excluded unless a real responsibility-triggered return brings actual members back. | bronner-shipping |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| online_retail | Goods-inclusive Internet retail of factory-wrapped unscented vegetable sodium soap bars | required | Entire declared cohort and actual source/provider tails; b_class/b_gate/b_support | foreground | Q |

### Process: Goods-inclusive Internet retail of factory-wrapped unscented vegetable sodium soap bars (`online_retail`)

#### Inputs

##### Product flows

###### Complete factory-wrapped unscented vegetable sodium soap bar (`merchandise`)

Actual whole accepted original source g; c_goods counts all attributable successful/failed originals, retaining exact original recipe/wrapper/source even when replacement differs. No separate oil/alkali/wrapper manufacture duplicates.

- Selected flow: Complete factory-wrapped unscented vegetable sodium soap bar
- Flow property / unit: Number of items / Item(s)
- Amount rule: N_merchandise/Q
- Value mode: Calculated foreground (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_merchandise`
- Sources: bronner-product; bronner-manufacture

###### Road parcel freight transport service (`road`)

Exact actual vehicle/provider/configuration leg service, inbound/outbound/reverse/replacement, road only; complete fuel/electricity, vehicle/capital, maintenance, roads and empty/standing resources under c_service. Dedicated delivery and common carrier use actual independent owner records; no tariff or assumed distance.

- Selected flow: Road parcel freight transport service
- Flow property / unit: Native service activity / t*km
- Amount rule: A_road/Q
- Value mode: Calculated foreground (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_road`
- Sources: bronner-shipping

###### Ambient warehouse reserved storage-volume service (`warehouse`)

Exact actual ambient space service, including actual room utilities/cleaning, building/racks and all standing resources; native occupied/reserved volume-hours independently measured. Own operation is an accountable physical service, no invented external contract.

- Selected flow: Ambient warehouse reserved storage-volume service
- Flow property / unit: Native service activity / m3*h
- Amount rule: A_warehouse/Q
- Value mode: Calculated foreground (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_warehouse`
- Sources: 

###### Accountable manual retail fulfilment and support person-hour service (`handling`)

Actual unique person-time for receiving/pick/pack/inspection/customer support/returns and responsible customer preparation; workstations/tools/consumables owned once, room is warehouse-owned. No monetary wage or request-count proxy.

- Selected flow: Accountable manual retail fulfilment and support person-hour service
- Flow property / unit: Time / h
- Amount rule: A_handling/Q
- Value mode: Calculated foreground (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_handling`
- Sources: 

###### Reserved processor-core computing service (`compute`)

Actual physical-equivalent reserved core-hours for merchant and consumer ordering/control work; exact host mapping and complete server/cooling resources; no storage/network resource duplication.

- Selected flow: Reserved processor-core computing service
- Flow property / unit: Native service activity / core*h
- Amount rule: A_compute/Q
- Value mode: Calculated foreground (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_compute`
- Sources: 

###### Reserved data-storage byte-hour service (`storage`)

Actual retained order/customer/payment-audit data byte-hours, exact replicas/configuration; complete medium/controller resources allocated separately from compute.

- Selected flow: Reserved data-storage byte-hour service
- Flow property / unit: Native service activity / byte*h
- Amount rule: A_storage/Q
- Value mode: Calculated foreground (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_storage`
- Sources: 

###### Accountable data-transfer network service (`network`)

Actual transferred decimal GB with reserved-bandwidth standing resource retained separately in X; includes merchant/consumer access, actual endpoint/link scope, no arbitrary per-order bytes.

- Selected flow: Accountable data-transfer network service
- Flow property / unit: Native service activity / GB
- Amount rule: A_network/Q
- Value mode: Calculated foreground (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_network`
- Sources: 

###### Individually identified electronic payment processing operation (`payment`)

One exact native processor operation type and configuration per instance, with real event logs and complete independently verified resource profile; authorization and refund are different instances, not equivalent activities or a bundled sale. Zero/failure/standing resources retained.

- Selected flow: Individually identified electronic payment processing operation
- Flow property / unit: Number of items / Item(s)
- Amount rule: A_payment/Q
- Value mode: Calculated foreground (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_payment`
- Sources: bronner-shipping; bronner-terms

###### Finished corrugated-paperboard parcel carton (`corrugated`)

Actual complete carton construction and dry/wet state at purchase; print/conversion pre-acceptance rejects included in source. Direct carton manufacture is not included in warehouse or handling profiles.

- Selected flow: Finished corrugated-paperboard parcel carton
- Flow property / unit: Mass / kg
- Amount rule: N_corrugated/Q
- Value mode: Calculated foreground (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_corrugated`
- Sources: 

###### Finished kraft-paper parcel cushioning (`kraft`)

One actual kraft-paper grade/grammage/configuration instance, no generic mixed packing; measure new quantity and reuse separately.

- Selected flow: Finished kraft-paper parcel cushioning
- Flow property / unit: Mass / kg
- Amount rule: N_kraft/Q
- Value mode: Calculated foreground (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_kraft`
- Sources: 

###### Finished paper-backed self-adhesive parcel tape (`tape`)

One actual finished inseparable paper/adhesive construction per instance, measured as supplied; no wet activation water assumed. Actual water-activated or plastic tape requires a reviewed atomic extension before completion.

- Selected flow: Finished paper-backed self-adhesive parcel tape
- Flow property / unit: Mass / kg
- Amount rule: N_tape/Q
- Value mode: Calculated foreground (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_tape`
- Sources: 

###### Finished printed paper-face parcel-label assembly with silicone-paper liner (`label`)

Exact complete face/adhesive/liner assembly and actual printing ownership under b_pack/a_pack; count accepted assemblies, not printing requests; supplied and carried mass differ after peeling.

- Selected flow: Finished printed paper-face parcel-label assembly with silicone-paper liner
- Flow property / unit: Number of items / Item(s)
- Amount rule: N_label/Q
- Value mode: Calculated foreground (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_label`
- Sources: 

##### Waste flows

##### Elementary flows

#### Outputs

##### Product flows

###### Completed goods-inclusive Internet retail fulfilment of one factory-wrapped unscented vegetable sodium soap bar (`retail_output`)

Final entitlement output only under c_pool; one conforming retained replacement can complete the original entitlement once, and all failed attempts retain resources.

- Selected flow: Completed goods-inclusive Internet retail fulfilment of one factory-wrapped unscented vegetable sodium soap bar
- Flow property / unit: Number of items / Item(s)
- Amount rule: 1 Item(s)
- Value mode: Calculated foreground (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_retail_output`
- Sources: bronner-shipping; bronner-terms

##### Waste flows

###### Discarded wet unscented vegetable sodium soap residue (`waste_soap`)

Actual soap only after separation; measured current moisture/contamination and no assumed dry active mass. Apply b_waste and c_waste; receiver actual accepted constituents/state and all treatment stages required.

- Selected flow: Discarded wet unscented vegetable sodium soap residue
- Flow property / unit: Mass / kg
- Amount rule: N_waste_soap/Q
- Value mode: Calculated foreground (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_waste_soap`
- Sources: 

###### Separated discarded original printed paper soap wrapper (`waste_wrapper`)

Actual separated original wrapper; record adhered soap/ink/coating in its real inseparable carrier state, no duplicate soap mass. Apply b_waste and c_waste; receiver actual accepted constituents/state and all treatment stages required.

- Selected flow: Separated discarded original printed paper soap wrapper
- Flow property / unit: Mass / kg
- Amount rule: N_waste_wrapper/Q
- Value mode: Calculated foreground (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_waste_wrapper`
- Sources: 

###### Discarded corrugated-paperboard parcel carton with remaining attachments (`waste_corrugated`)

Actual carton and its still-attached label/tape; removed members reduce this parent before separate child rows. Apply b_waste and c_waste; receiver actual accepted constituents/state and all treatment stages required.

- Selected flow: Discarded corrugated-paperboard parcel carton with remaining attachments
- Flow property / unit: Mass / kg
- Amount rule: N_waste_corrugated/Q
- Value mode: Calculated foreground (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_waste_corrugated`
- Sources: 

###### Peeled silicone-paper parcel-label liner waste (`waste_liner`)

Actual peeled paper backing and retained silicone coating; not transported outbound with the applied label. Apply b_waste and c_waste; receiver actual accepted constituents/state and all treatment stages required.

- Selected flow: Peeled silicone-paper parcel-label liner waste
- Flow property / unit: Mass / kg
- Amount rule: N_waste_liner/Q
- Value mode: Calculated foreground (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_waste_liner`
- Sources: 

###### Loose discarded kraft-paper parcel cushioning (`waste_kraft`)

Actual loose cushioning source and moisture state; attached assembly follows its actual carrier. Apply b_waste and c_waste; receiver actual accepted constituents/state and all treatment stages required.

- Selected flow: Loose discarded kraft-paper parcel cushioning
- Flow property / unit: Mass / kg
- Amount rule: N_waste_kraft/Q
- Value mode: Calculated foreground (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_waste_kraft`
- Sources: 

###### Separated discarded paper-backed self-adhesive parcel tape (`waste_tape`)

Only truly removed tape with retained adhesive; never also counted attached to carton. Apply b_waste and c_waste; receiver actual accepted constituents/state and all treatment stages required.

- Selected flow: Separated discarded paper-backed self-adhesive parcel tape
- Flow property / unit: Mass / kg
- Amount rule: N_waste_tape/Q
- Value mode: Calculated foreground (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_waste_tape`
- Sources: 

###### Separated discarded printed paper parcel-label face with adhesive (`waste_label`)

Only truly removed face/adhesive or a foreground reject after its liner has been separately recorded; a complete unused reject retains full member history, no invented duplicate liner generation. Apply b_waste and c_waste; receiver actual accepted constituents/state and all treatment stages required.

- Selected flow: Separated discarded printed paper parcel-label face with adhesive
- Flow property / unit: Mass / kg
- Amount rule: N_waste_label/Q
- Value mode: Calculated foreground (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_waste_label`
- Sources: 

##### Elementary flows

## 7. Allocation and Co-product Handling

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| a_source | all source/provider/component layers | At EACH original source/component layer preserve native original extent D and component resource totals. Label amount as gross_total G, verified_residual R or already_target T. From G subtract all beneficiaries disjoint direct components d_j once, R=G-sum(d_j); allocate only R with fixed driver shares p_j, X_h=d_h+R*p_h. From verified R do not subtract direct parts again; add separately evidenced d_h once. Already-target amounts are neither allocated nor deducted again. Prove nonnegative residual and full beneficiary sum. Separate real joint factory outputs first by physical separation; unavoidable joint soap/co-product residual uses actual dry-mass output shares at separation for material/energy/capital, not prices or arbitrary glycerin credits. Retained glycerin is not a beneficiary. Native D is actual accepted finished output after rejects/rework, with actual failures retained in numerator. Zero/unknown D with positive resources is open liability, never zero or borrowed yield. |  |
| a_drivers | service resource components | Fix independent drivers: warehouse room operation area*time and occupied/reserved volume*time for storage share; room/building/rack capital actual allocated capacity*time divided by (service-equivalent capacity*available measured lifetime). Handling person activity uses unique person-hour logs; each workstation/tool capital uses mapped asset capacity*time/lifetime independently. Compute operating CPU core*time, storage operating byte*time, network traffic bytes for variable components and reserved bandwidth*time for standing components. CPU/storage/network capital use actual equivalent capacity*time/(capacity*available lifetime), with actual host/replica mapping, never1vCPU=1physicalcore or warranty=life. Road variable resources use actual carried tonne*km per leg; empty/standing tour resource uses all served parcels volume-distance share, or measured reserved volume*time for an idle reserved vehicle; driver cannot vanish because a leg is empty. Payment operating resource components use actual processor work-time; native operation counts and shared-event attribution follow c_native independently. Each standing/asset component uses its own capacity*time. Direct dedicated measured component precedes residual allocation. No common fee/activity fraction substitutes for these component drivers. |  |
| a_intervals | all activities/assets | Use unique event/person/asset/spatial-capacity cells and half-open actual intervals. Union overlaps: reservations include their occupied/idle subsets; add only genuinely unreserved occupancy, never task+reservation+idle twice. Preserve positive standing sources with zero target events and all other beneficiaries. Separate native service activity A from component resource X: capital lifetime fractions affect X only, never shrink A. Warehouse/carrier/customer custody intervals are mutually exclusive; contractual observation after physical release is not consumer stock. |  |
| a_goods | merchandise; retail_output | Every original g keeps its actual immutable identity/source coefficient v_gk=Y_gk/D_g; do not relabel it as replacement h. Assign whole original manufacture vector once to its actual entitlement h when released or failed in fulfilling h; still-held O retains open vector, and actual T transfers responsibility with named receiver/version and zero duplication. Separate member vectors only when actually independently additive supplier vectors exist; unknown joint burden is not a mass split. At a closure snapshot S means a successfully released original retained by its recipient, F a failed original attributable to fulfilling h, T an original whose source responsibility is transferred to a named other owner, and O held or unresolved open original stock; these are responsibility states, not four extra exchanges. A late return corrects the original S/F state in the same version lineage. Each original indicator partitions S/F/T/O disjointly, sum1; each component vector independently partitions Y, never adds kg/kWh into Item(s). Original returns and reshipments create no new manufacture. If a formerly accepted original is responsibly returned/treated, its manufacture stays the same once-assigned source; actual new replacement manufacture is additional input for the same single entitlement. Unknown original fate/responsibility remains open. |  |
| a_pack | packing and mixed parcels | For mixed parcels first measure each contents mass m_i and directly assigned carried packing d_i. Allocate common carried packing mass C by p_i=(m_i+d_i)/sum_j(m_j+d_j), before adding any common allocation. Use these completed actual carried masses for transport tonne-km, not nominal label weights. Direct manufacture and pre-acceptance print resource parts are removed from ALL beneficiaries same-layer gross pools before residual allocation a_source. A finished printed label owns its exact actual substrate/adhesive/liner and printing scope; onsite/outsourced/customer print owner must be fixed, with blank-stock procurement and actual printer energy/ink/capital captured if printing is not in finished purchase. Complete printer original head is not separately bought again; actual dated replacements exclude original/included parts. Positive printing resources with zero accepted label output stay open. |  |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_merchandise | online_retail | merchandise | measured_records | N_merchandise; Q; factory and receiving source/lot, actual accepted count D_g, raw source Y_gk and per-source full BOM/process/resource model, S/F/T/O and entitlement IDs, actual net/tare/state assays | Retain raw named records from responsible source/provider and calibrated meters/balances/event logs; apply c_pool/c_stock/c_goods/c_service/c_mass/c_pack/c_waste as applicable, fixed a_source/a_drivers/a_intervals and b_support owner coverage. Positive resources/zero events and direct/residual provenance are mandatory. | Item(s) | Each actual event/lot/reading; continuous interval union for standing resources, reconciliation at each pool closure and late correction. | Entire prospectively fixed pool, including idle/failures, upstream accepted source period and all responsible tails. | Exact real source g, final entitlement h, site/provider/consumer/receiver and all same-layer beneficiaries; never a brand-wide proxy. | per reference flow | Source model and original-byte hash; meter/event/receipt and calibration evidence; full beneficiary/stock/stage reconciliation; actual present/absent/unknown matrix and uncertainty. |
| cp_road | online_retail | road | measured_records | A_road; Q; paired consignment/leg IDs; actual carried kg and km, vehicle/service configuration, all parcels volume-distance, empty/standing/lifetime components and shared beneficiary records | Retain raw named records from responsible source/provider and calibrated meters/balances/event logs; apply c_pool/c_stock/c_goods/c_service/c_mass/c_pack/c_waste as applicable, fixed a_source/a_drivers/a_intervals and b_support owner coverage. Positive resources/zero events and direct/residual provenance are mandatory. | t*km | Each actual event/lot/reading; continuous interval union for standing resources, reconciliation at each pool closure and late correction. | Entire prospectively fixed pool, including idle/failures, upstream accepted source period and all responsible tails. | Exact real source g, final entitlement h, site/provider/consumer/receiver and all same-layer beneficiaries; never a brand-wide proxy. | per reference flow | Source model and original-byte hash; meter/event/receipt and calibration evidence; full beneficiary/stock/stage reconciliation; actual present/absent/unknown matrix and uncertainty. |
| cp_warehouse | online_retail | warehouse | measured_records | A_warehouse; Q; actual m3 capacity cells and half-open occupied/reserved intervals, full room meters/cleaning inventories, building/rack capacity-life records and all beneficiaries | Retain raw named records from responsible source/provider and calibrated meters/balances/event logs; apply c_pool/c_stock/c_goods/c_service/c_mass/c_pack/c_waste as applicable, fixed a_source/a_drivers/a_intervals and b_support owner coverage. Positive resources/zero events and direct/residual provenance are mandatory. | m3*h | Each actual event/lot/reading; continuous interval union for standing resources, reconciliation at each pool closure and late correction. | Entire prospectively fixed pool, including idle/failures, upstream accepted source period and all responsible tails. | Exact real source g, final entitlement h, site/provider/consumer/receiver and all same-layer beneficiaries; never a brand-wide proxy. | per reference flow | Source model and original-byte hash; meter/event/receipt and calibration evidence; full beneficiary/stock/stage reconciliation; actual present/absent/unknown matrix and uncertainty. |
| cp_handling | online_retail | handling | measured_records | A_handling; Q; person/event/time logs with task and owner, each actual workplace/tool/consumable native quantities, asset mapping/life and complete service resource profiles | Retain raw named records from responsible source/provider and calibrated meters/balances/event logs; apply c_pool/c_stock/c_goods/c_service/c_mass/c_pack/c_waste as applicable, fixed a_source/a_drivers/a_intervals and b_support owner coverage. Positive resources/zero events and direct/residual provenance are mandatory. | h | Each actual event/lot/reading; continuous interval union for standing resources, reconciliation at each pool closure and late correction. | Entire prospectively fixed pool, including idle/failures, upstream accepted source period and all responsible tails. | Exact real source g, final entitlement h, site/provider/consumer/receiver and all same-layer beneficiaries; never a brand-wide proxy. | per reference flow | Source model and original-byte hash; meter/event/receipt and calibration evidence; full beneficiary/stock/stage reconciliation; actual present/absent/unknown matrix and uncertainty. |
| cp_compute | online_retail | compute | measured_records | A_compute; Q; actual provider/host/core mapping, request and reserved intervals incl idle, measured CPU activity and full power/cooling/server-lifetime components | Retain raw named records from responsible source/provider and calibrated meters/balances/event logs; apply c_pool/c_stock/c_goods/c_service/c_mass/c_pack/c_waste as applicable, fixed a_source/a_drivers/a_intervals and b_support owner coverage. Positive resources/zero events and direct/residual provenance are mandatory. | core*h | Each actual event/lot/reading; continuous interval union for standing resources, reconciliation at each pool closure and late correction. | Entire prospectively fixed pool, including idle/failures, upstream accepted source period and all responsible tails. | Exact real source g, final entitlement h, site/provider/consumer/receiver and all same-layer beneficiaries; never a brand-wide proxy. | per reference flow | Source model and original-byte hash; meter/event/receipt and calibration evidence; full beneficiary/stock/stage reconciliation; actual present/absent/unknown matrix and uncertainty. |
| cp_storage | online_retail | storage | measured_records | A_storage; Q; actual logical/physical byte mapping, replicas, retained/reserved intervals, storage meters/asset resources and all beneficiaries | Retain raw named records from responsible source/provider and calibrated meters/balances/event logs; apply c_pool/c_stock/c_goods/c_service/c_mass/c_pack/c_waste as applicable, fixed a_source/a_drivers/a_intervals and b_support owner coverage. Positive resources/zero events and direct/residual provenance are mandatory. | byte*h | Each actual event/lot/reading; continuous interval union for standing resources, reconciliation at each pool closure and late correction. | Entire prospectively fixed pool, including idle/failures, upstream accepted source period and all responsible tails. | Exact real source g, final entitlement h, site/provider/consumer/receiver and all same-layer beneficiaries; never a brand-wide proxy. | per reference flow | Source model and original-byte hash; meter/event/receipt and calibration evidence; full beneficiary/stock/stage reconciliation; actual present/absent/unknown matrix and uncertainty. |
| cp_network | online_retail | network | measured_records | A_network; Q; endpoint/link/provider, actual measured traffic bytes; decimal GB=10^9bytes, reservation intervals/bandwidth, switch/link resources/life and all beneficiaries | Retain raw named records from responsible source/provider and calibrated meters/balances/event logs; apply c_pool/c_stock/c_goods/c_service/c_mass/c_pack/c_waste as applicable, fixed a_source/a_drivers/a_intervals and b_support owner coverage. Positive resources/zero events and direct/residual provenance are mandatory. | GB | Each actual event/lot/reading; continuous interval union for standing resources, reconciliation at each pool closure and late correction. | Entire prospectively fixed pool, including idle/failures, upstream accepted source period and all responsible tails. | Exact real source g, final entitlement h, site/provider/consumer/receiver and all same-layer beneficiaries; never a brand-wide proxy. | per reference flow | Source model and original-byte hash; meter/event/receipt and calibration evidence; full beneficiary/stock/stage reconciliation; actual present/absent/unknown matrix and uncertainty. |
| cp_payment | online_retail | payment | measured_records | A_payment; Q; processor/operation-type/configuration/period, unique real event/result ID and time, manual support owner, native D_A and processing-time shares, component operating/standing/asset resources | Retain raw named records from responsible source/provider and calibrated meters/balances/event logs; apply c_pool/c_stock/c_goods/c_service/c_mass/c_pack/c_waste as applicable, fixed a_source/a_drivers/a_intervals and b_support owner coverage. Positive resources/zero events and direct/residual provenance are mandatory. | Item(s) | Each actual event/lot/reading; continuous interval union for standing resources, reconciliation at each pool closure and late correction. | Entire prospectively fixed pool, including idle/failures, upstream accepted source period and all responsible tails. | Exact real source g, final entitlement h, site/provider/consumer/receiver and all same-layer beneficiaries; never a brand-wide proxy. | per reference flow | Source model and original-byte hash; meter/event/receipt and calibration evidence; full beneficiary/stock/stage reconciliation; actual present/absent/unknown matrix and uncertainty. |
| cp_corrugated | online_retail | corrugated | measured_records | N_corrugated; Q; supplier construction/source, calibrated accepted new kg, consumed/rejected/reused/stock/transferred counts and tare; source accepted D and full resource vector | Retain raw named records from responsible source/provider and calibrated meters/balances/event logs; apply c_pool/c_stock/c_goods/c_service/c_mass/c_pack/c_waste as applicable, fixed a_source/a_drivers/a_intervals and b_support owner coverage. Positive resources/zero events and direct/residual provenance are mandatory. | kg | Each actual event/lot/reading; continuous interval union for standing resources, reconciliation at each pool closure and late correction. | Entire prospectively fixed pool, including idle/failures, upstream accepted source period and all responsible tails. | Exact real source g, final entitlement h, site/provider/consumer/receiver and all same-layer beneficiaries; never a brand-wide proxy. | per reference flow | Source model and original-byte hash; meter/event/receipt and calibration evidence; full beneficiary/stock/stage reconciliation; actual present/absent/unknown matrix and uncertainty. |
| cp_kraft | online_retail | kraft | measured_records | N_kraft; Q; supplier actual paper specification/source, new kg and full manufacture, reuse/reject/stock records and actual carried moisture state | Retain raw named records from responsible source/provider and calibrated meters/balances/event logs; apply c_pool/c_stock/c_goods/c_service/c_mass/c_pack/c_waste as applicable, fixed a_source/a_drivers/a_intervals and b_support owner coverage. Positive resources/zero events and direct/residual provenance are mandatory. | kg | Each actual event/lot/reading; continuous interval union for standing resources, reconciliation at each pool closure and late correction. | Entire prospectively fixed pool, including idle/failures, upstream accepted source period and all responsible tails. | Exact real source g, final entitlement h, site/provider/consumer/receiver and all same-layer beneficiaries; never a brand-wide proxy. | per reference flow | Source model and original-byte hash; meter/event/receipt and calibration evidence; full beneficiary/stock/stage reconciliation; actual present/absent/unknown matrix and uncertainty. |
| cp_tape | online_retail | tape | measured_records | N_tape; Q; actual backing/adhesive composition, source accepted mass D, whole manufactured tape resources, measured new applied/reject kg and carrier membership | Retain raw named records from responsible source/provider and calibrated meters/balances/event logs; apply c_pool/c_stock/c_goods/c_service/c_mass/c_pack/c_waste as applicable, fixed a_source/a_drivers/a_intervals and b_support owner coverage. Positive resources/zero events and direct/residual provenance are mandatory. | kg | Each actual event/lot/reading; continuous interval union for standing resources, reconciliation at each pool closure and late correction. | Entire prospectively fixed pool, including idle/failures, upstream accepted source period and all responsible tails. | Exact real source g, final entitlement h, site/provider/consumer/receiver and all same-layer beneficiaries; never a brand-wide proxy. | per reference flow | Source model and original-byte hash; meter/event/receipt and calibration evidence; full beneficiary/stock/stage reconciliation; actual present/absent/unknown matrix and uncertainty. |
| cp_label | online_retail | label | measured_records | N_label; Q; accepted label source/configuration/count D, actual face/adhesive/liner masses, print batch/blank/ink/energy/capital sources and all beneficiaries, foreground rejects/peeling | Retain raw named records from responsible source/provider and calibrated meters/balances/event logs; apply c_pool/c_stock/c_goods/c_service/c_mass/c_pack/c_waste as applicable, fixed a_source/a_drivers/a_intervals and b_support owner coverage. Positive resources/zero events and direct/residual provenance are mandatory. | Item(s) | Each actual event/lot/reading; continuous interval union for standing resources, reconciliation at each pool closure and late correction. | Entire prospectively fixed pool, including idle/failures, upstream accepted source period and all responsible tails. | Exact real source g, final entitlement h, site/provider/consumer/receiver and all same-layer beneficiaries; never a brand-wide proxy. | per reference flow | Source model and original-byte hash; meter/event/receipt and calibration evidence; full beneficiary/stock/stage reconciliation; actual present/absent/unknown matrix and uncertainty. |
| cp_waste_soap | online_retail | waste_soap | measured_records | N_waste_soap; Q; original/member/custody IDs; calibrated kg/current state; opening/closing/new generation/external re-entry/transfers/stage acceptances/rejects; actual provider/resource vectors and responsible final fate | Retain raw named records from responsible source/provider and calibrated meters/balances/event logs; apply c_pool/c_stock/c_goods/c_service/c_mass/c_pack/c_waste as applicable, fixed a_source/a_drivers/a_intervals and b_support owner coverage. Positive resources/zero events and direct/residual provenance are mandatory. | kg | Each actual event/lot/reading; continuous interval union for standing resources, reconciliation at each pool closure and late correction. | Entire prospectively fixed pool, including idle/failures, upstream accepted source period and all responsible tails. | Exact real source g, final entitlement h, site/provider/consumer/receiver and all same-layer beneficiaries; never a brand-wide proxy. | per reference flow | Source model and original-byte hash; meter/event/receipt and calibration evidence; full beneficiary/stock/stage reconciliation; actual present/absent/unknown matrix and uncertainty. |
| cp_waste_wrapper | online_retail | waste_wrapper | measured_records | N_waste_wrapper; Q; original/member/custody IDs; calibrated kg/current state; opening/closing/new generation/external re-entry/transfers/stage acceptances/rejects; actual provider/resource vectors and responsible final fate | Retain raw named records from responsible source/provider and calibrated meters/balances/event logs; apply c_pool/c_stock/c_goods/c_service/c_mass/c_pack/c_waste as applicable, fixed a_source/a_drivers/a_intervals and b_support owner coverage. Positive resources/zero events and direct/residual provenance are mandatory. | kg | Each actual event/lot/reading; continuous interval union for standing resources, reconciliation at each pool closure and late correction. | Entire prospectively fixed pool, including idle/failures, upstream accepted source period and all responsible tails. | Exact real source g, final entitlement h, site/provider/consumer/receiver and all same-layer beneficiaries; never a brand-wide proxy. | per reference flow | Source model and original-byte hash; meter/event/receipt and calibration evidence; full beneficiary/stock/stage reconciliation; actual present/absent/unknown matrix and uncertainty. |
| cp_waste_corrugated | online_retail | waste_corrugated | measured_records | N_waste_corrugated; Q; original/member/custody IDs; calibrated kg/current state; opening/closing/new generation/external re-entry/transfers/stage acceptances/rejects; actual provider/resource vectors and responsible final fate | Retain raw named records from responsible source/provider and calibrated meters/balances/event logs; apply c_pool/c_stock/c_goods/c_service/c_mass/c_pack/c_waste as applicable, fixed a_source/a_drivers/a_intervals and b_support owner coverage. Positive resources/zero events and direct/residual provenance are mandatory. | kg | Each actual event/lot/reading; continuous interval union for standing resources, reconciliation at each pool closure and late correction. | Entire prospectively fixed pool, including idle/failures, upstream accepted source period and all responsible tails. | Exact real source g, final entitlement h, site/provider/consumer/receiver and all same-layer beneficiaries; never a brand-wide proxy. | per reference flow | Source model and original-byte hash; meter/event/receipt and calibration evidence; full beneficiary/stock/stage reconciliation; actual present/absent/unknown matrix and uncertainty. |
| cp_waste_liner | online_retail | waste_liner | measured_records | N_waste_liner; Q; original/member/custody IDs; calibrated kg/current state; opening/closing/new generation/external re-entry/transfers/stage acceptances/rejects; actual provider/resource vectors and responsible final fate | Retain raw named records from responsible source/provider and calibrated meters/balances/event logs; apply c_pool/c_stock/c_goods/c_service/c_mass/c_pack/c_waste as applicable, fixed a_source/a_drivers/a_intervals and b_support owner coverage. Positive resources/zero events and direct/residual provenance are mandatory. | kg | Each actual event/lot/reading; continuous interval union for standing resources, reconciliation at each pool closure and late correction. | Entire prospectively fixed pool, including idle/failures, upstream accepted source period and all responsible tails. | Exact real source g, final entitlement h, site/provider/consumer/receiver and all same-layer beneficiaries; never a brand-wide proxy. | per reference flow | Source model and original-byte hash; meter/event/receipt and calibration evidence; full beneficiary/stock/stage reconciliation; actual present/absent/unknown matrix and uncertainty. |
| cp_waste_kraft | online_retail | waste_kraft | measured_records | N_waste_kraft; Q; original/member/custody IDs; calibrated kg/current state; opening/closing/new generation/external re-entry/transfers/stage acceptances/rejects; actual provider/resource vectors and responsible final fate | Retain raw named records from responsible source/provider and calibrated meters/balances/event logs; apply c_pool/c_stock/c_goods/c_service/c_mass/c_pack/c_waste as applicable, fixed a_source/a_drivers/a_intervals and b_support owner coverage. Positive resources/zero events and direct/residual provenance are mandatory. | kg | Each actual event/lot/reading; continuous interval union for standing resources, reconciliation at each pool closure and late correction. | Entire prospectively fixed pool, including idle/failures, upstream accepted source period and all responsible tails. | Exact real source g, final entitlement h, site/provider/consumer/receiver and all same-layer beneficiaries; never a brand-wide proxy. | per reference flow | Source model and original-byte hash; meter/event/receipt and calibration evidence; full beneficiary/stock/stage reconciliation; actual present/absent/unknown matrix and uncertainty. |
| cp_waste_tape | online_retail | waste_tape | measured_records | N_waste_tape; Q; original/member/custody IDs; calibrated kg/current state; opening/closing/new generation/external re-entry/transfers/stage acceptances/rejects; actual provider/resource vectors and responsible final fate | Retain raw named records from responsible source/provider and calibrated meters/balances/event logs; apply c_pool/c_stock/c_goods/c_service/c_mass/c_pack/c_waste as applicable, fixed a_source/a_drivers/a_intervals and b_support owner coverage. Positive resources/zero events and direct/residual provenance are mandatory. | kg | Each actual event/lot/reading; continuous interval union for standing resources, reconciliation at each pool closure and late correction. | Entire prospectively fixed pool, including idle/failures, upstream accepted source period and all responsible tails. | Exact real source g, final entitlement h, site/provider/consumer/receiver and all same-layer beneficiaries; never a brand-wide proxy. | per reference flow | Source model and original-byte hash; meter/event/receipt and calibration evidence; full beneficiary/stock/stage reconciliation; actual present/absent/unknown matrix and uncertainty. |
| cp_waste_label | online_retail | waste_label | measured_records | N_waste_label; Q; original/member/custody IDs; calibrated kg/current state; opening/closing/new generation/external re-entry/transfers/stage acceptances/rejects; actual provider/resource vectors and responsible final fate | Retain raw named records from responsible source/provider and calibrated meters/balances/event logs; apply c_pool/c_stock/c_goods/c_service/c_mass/c_pack/c_waste as applicable, fixed a_source/a_drivers/a_intervals and b_support owner coverage. Positive resources/zero events and direct/residual provenance are mandatory. | kg | Each actual event/lot/reading; continuous interval union for standing resources, reconciliation at each pool closure and late correction. | Entire prospectively fixed pool, including idle/failures, upstream accepted source period and all responsible tails. | Exact real source g, final entitlement h, site/provider/consumer/receiver and all same-layer beneficiaries; never a brand-wide proxy. | per reference flow | Source model and original-byte hash; meter/event/receipt and calibration evidence; full beneficiary/stock/stage reconciliation; actual present/absent/unknown matrix and uncertainty. |
| cp_retail_output | online_retail | retail_output | measured_records | Q; Q; final configuration h; unique entitlement and all original/replacement IDs; condition/expiry/qualified physical release evidence; actual policy clocks/known-claim closure and late-version links | Retain raw named records from responsible source/provider and calibrated meters/balances/event logs; apply c_pool/c_stock/c_goods/c_service/c_mass/c_pack/c_waste as applicable, fixed a_source/a_drivers/a_intervals and b_support owner coverage. Positive resources/zero events and direct/residual provenance are mandatory. | Item(s) | Each actual event/lot/reading; continuous interval union for standing resources, reconciliation at each pool closure and late correction. | Entire prospectively fixed pool, including idle/failures, upstream accepted source period and all responsible tails. | Exact real source g, final entitlement h, site/provider/consumer/receiver and all same-layer beneficiaries; never a brand-wide proxy. | per reference flow | Source model and original-byte hash; meter/event/receipt and calibration evidence; full beneficiary/stock/stage reconciliation; actual present/absent/unknown matrix and uncertainty. |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| c_pool | retail_output | Q_h=sum_e I_e where each final entitlement e has one eligible declared configuration and one finally valid qualified release under b_gate/b_clock. I_e is0or1, independent of original count/mass/source vectors; failure/replacement/return events remain linked. Pool Q=sum_h Q_h only for a disclosed portfolio, with each distinct configuration retained, no functional equivalence claim. If Q=0 keep all attributable numerators as open liabilities and issue no unit result. | I_e; Q_h | Q | bronner-shipping |
| c_stock | merchandise | At each exclusive custody boundary reconcile original counts opening+new first receipts+real external re-entry+internal inbound=qualified physical releases+internal outbound+newly failed removals+closing. Paired internal movement IDs cancel across boundaries; a return is re-entry of the same original/member, not a new source. Failed removal is a state transition, not proof of treatment. Keep signed separate wet soap/wrapper mass balance with measured moisture change, breakage and real member splits. Use a_goods for source vector responsibility separately; no fractions inferred from count balance. | opening; receipts; reentry; transfers; releases; failures; closing | reconciled_original_ledger |  |
| c_goods | merchandise | For actual source g accepted at factory gate, independent native D_g and attributable full supplier Y_gk give v_gk=Y_gk/D_g after a_source. Actual whole original count n_gh and exclusive responsibility w_gh give goods numerator B_hk=sum_g n_gh*w_gh*v_gk; w is1for the responsible entitlement or0for a named other owner/open stock, with all original responsibilities conserved under a_goods. Maintain O liabilities separately and block completion when positive unassigned source exists. Never use final Q in supplier yield or D_g. Merchandise exchange amount is attributable whole original count N_merchandise/Q; its matching source factor v retains actual native units, actual source g and all losses. | Y_gk; D_g; n_gh; w_gh; N_merchandise; Q | goods_numerator |  |
| c_native | road; warehouse; handling; compute; storage; network; payment | Independently measure native activity before any component-resource or capital factor. Road A follows c_mass. Warehouse A is sum of actual m3 times unioned occupied/reserved hours per unique capacity cell; handling A is unique logged person-hours. Compute A is physical-equivalent reserved core-hours plus only genuinely unreserved occupied core-hours; storage A is actual physical-equivalent reserved byte-hours plus only unreserved occupied byte-hours, retaining real replica mappings once. Network A is actual event-linked transferred bytes/10^9 per exact provider/link scope; paired transmit/receive logs of the same transfer are not two transfers. Payment A is the count of unique actual events of exactly one operation type/configuration; no assumed operation per order. Assign directly linked activity to its actual entitlement. For genuinely shared native activity use all-beneficiary measured native activity weights: actual carried tonne-km for road, volume-hours for warehouse, directly logged support person-hours for handling, mapped core-hours for compute, mapped byte-hours for storage, event-linked bytes for network; a shared payment event uses independently recorded entitlement-specific processor work-time shares, conserving exactly one original event. Retain D^A, all direct d^A, disjoint residual and each p^A; evidence must distinguish activity weights from component X allocation even if numeric shares coincide. Unknown mapping/weights or a zero all-beneficiary weight with positive shared activity remains open, never a fee, sales-count, Q, resource-X or lifetime proxy. No positive shared source can disappear because the target has no events. | actual_native_activity; event_entitlement_links; all_beneficiary_activity_weights | native_A |  |
| c_service | all service inputs | Derive target native activity A_h independently: preserve raw provider activity D^A and all beneficiaries direct activity d^A; allocate gross residual activity with the independently measured native-activity shares in c_native, A_h=d_h^A+(D^A-sum_j d_j^A)*p_h^A, or use evidenced residual/already-target without repeated subtraction. For EACH component k independently derive attributable X_hk from its original G/R/T and appropriate operation/standing/lifetime/empty-tour driver a_source/a_drivers/a_intervals. Then native source coefficient f_hk=X_hk/A_h and normalized service n_h=A_h/Q give n_h*f_hk=X_hk/Q exactly once. Never normalize f by Q, apply capital fraction to A, use service-output shares for every resource or borrow f across configurations. A_h=0 with positive X is retained open liability; unknown native activity/profile/beneficiaries blocks completion. Positive-resource zero-Q strata remain in portfolio numerator; canonical portfolio=sum(all original attributable numerators)/sum(Q_h), not a positive-Q-only weighted average. | D_A; d_A; p_A; A_h; G_k; R_k; T_k; X_hk; Q | native_service_and_component_numerators |  |
| c_mass | mass rows; transport | Use actual kg by calibrated net/tare at stated moisture/temperature state; sum only matching instances. Dry/wet/active conversions require b_state and actual composition assay; volume-to-mass requires actual same-state density, no nominal5oz substitution. Road native A=sum_legs(actual_carried_kg*actual_leg_km/1000) after a_pack; include failed, reverse and replacement legs, do not charge removed liner as carried. Record external road scope already in merchandise/provider and exclude only that exact already-owned stage. Count-labelled source uses actual counted accepted source extent, never kg inferred from a class mass. | actual_kg; actual_km; assay; density; actual_count | native_mass_transport |  |
| c_pack | corrugated; kraft; tape; label | Reconcile unused opening+first accepted new receipts+real external re-entry+internal inbound=consumed+unused closing+internal outbound. Attribute manufacture only to actual consumed new source members, including foreground rejects/replacements; opening members retain original manufacture/source ownership and reused members have no new manufacture. Real external re-entry preserves member origin and is not a first receipt. Apply a_source/a_pack. Keep source accepted native D and full pre-acceptance conversion/printing numerator distinct from retailer consumption. Reuse is a custody event, no new purchase. For labels count complete accepted assemblies; preserve as-supplied mass and member-state splits for waste/transport. Normalize N_row/Q once for every packing row; no second yield, recycled fraction or component share if already in source. | opening_unused; first_receipts; external_reentry; internal_in; consumed; closing_unused; internal_out; Q | packing_numerators |  |
| c_waste | waste rows | For each actual carrier/source/member use net-new-generation W=closing_held-opening_held-external_reentry-internal_in+internal_out+accepted_treatment+other_real_exit; equivalently opening+new_generation+external_reentry+internal_in=closing+internal_out+accepted_treatment+other_real_exit. Identify new generation and distinguish it from opening/closing stocks, logistics returns and repeated treatment. Opening carriers import their immutable original generated W and assigned source vector; an interval balance reconciles additional generation only and never resets that original W. Later treatment X corrects the original generation/entitlement cohort version, never creates current-period manufacture or a second waste output. Original physical mass is generated once; parent-to-child transfer signed to both carriers, not another original. For its attributed W preserve all actual treatment-stage resource vector X, accepted stage quantities, rejects, holds, return preparation and transports; f=X/W and n=W/Q characterize actual complete responsibility once. W=0 with positive X is open liability, never multiply complete-treatment factors per shipment or impose default disposal shares. Partial treatment/receiver rejection and unknown final state block closure. Treatment transport belongs either road row or provider X with exact stage exclusion, never both. | opening_held; closing_held; external_reentry; internal_in; internal_out; accepted_treatment; other_real_exit; X; Q | net_new_waste_and_treatment |  |
| c_once | all inventory rows | Keep every attributed original native numerator N_row, service A and resource X through all failed/zero-output intervals. The only final normalization is amount=N_row/Q (or A/Q for service); retail_output=Q/Q=1 for Q>0. Collect quantity numerator before any source-factor multiplication; match the source unit exactly. For any missing numerator, calibration, ownership, factor or nonpositive/unknown denominator report incomplete, never zero, invented default, arbitrary split, selective deletion or a second normalization. | N_row; A; X; Q | amount |  |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_identity | all | Every unbound actual instance requires exact official direct-response+receipt and original-byte hash; compare UUID, state/status, official EN/ZH name, Product/Waste/elementary type, physical state/medium, property and unit. No class/successor UUID substitutes for another original; Count support binds support only. Record missingness explicitly and do not characterize an unmatched background. | Per-instance original response/receipt/hash and exact source-unit/state comparison retained outside canonical PCR. |
| dq_measurement | all | Keep raw original values, timestamps, meter serial/calibration/uncertainty, tare/state/conditioning and native units. Full prospective pool includes closed/idle/failure intervals and all serving owners; sampled assays use recorded lot sampling design and assay uncertainty, never substitute product label nominal mass for site measurements. | Calibrations, weighing/assay logs, timing/interval audit and full-period supplier/merchant/provider reconciliation. |
| dq_completeness | all | For every source/component/state/stage record present/absent/unknown with owner and overlapping-source exclusions. Absent requires full-period site inspection, equipment/contract/meter/incident evidence. Unknown is not not_applicable or zero. Unmodelled chemical emissions, packaging, utility, capital, cleaning, treatment or professional service blocks complete reporting until actual atomic row/protocol and matching source added bilingually. | Owner/component/stage coverage matrix and independent full-resource service audit; original budgets and all-beneficiary residual proof. |
| dq_stock | merchandise; waste rows; retail_output | Resolve original count, separate wet/dry/member mass, exclusive custody, S/F/T/O source responsibility, real policy clock and treatment stage balances. Do not close unaccepted original loss, partial treatment, unexplained mass or a positive unassigned source. Late corrections supersede original result and conserve previous sources. | Paired movement/member events, release/claim/receiver acceptance and conserved original/component ledgers with version history. |
| dq_bilingual | all | Use same stable row/protocol/rule IDs and actual-instance objects in both languages; full translated obligations must preserve state, owner, units, denominator, strength, exceptions and negations. Every calculation/quality/source cell and protocol must project completely; do not hand-edit generated YAML. | Actual both-language parser full-cell comparison and normal source/projection/core-guidance business-value comparison. |

## 9. Validation Rules

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| v_scope | all | Validate every required qualifier is explicitly recorded in metadata, process notes or equivalent fields; class/route/gates/configurations and goods-inclusive boundary satisfy b_class/b_gate/b_support. Policy/product case sources do not prove field eligibility, legal compliance, scientific review or complete LCI. |  |
| v_quantity | all | Require exactly one Q and native numerator/source chain under c_pool/c_goods/c_service/c_once; same units and actual source state. All service A and component X derived independently; all beneficiaries retained; no double normalization, gross/residual double subtraction, zero-output deletion, lifetime shrinkage of A or invented mass/yield/factor. |  |
| v_identity | all | Exact every instance official evidence and matched native source required before completed characterization. Candidate unresolved identities are disclosed, never verified by a historical Count property/unit. Retain all concrete unbound rows including output; never borrow an approximate UUID to pass checks. |  |
| v_fate | merchandise; waste rows; retail_output | Require c_stock/c_waste closure and original source conservation; qualified retained replacement may fulfil one original entitlement; dispatch alone never does. Normal qualified customer opening is downstream; real responsible opened returns retain source/member state and actual treatment. A known positive unknown vector or unresolved external pathway fails completeness, never passes by a forced zero. |  |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | candidate methodology for goods-inclusive Internet retail fulfilment |
| downstream_use | secondary_dataset; background_dataset only after all actual evidence/identity/source/completeness gates pass |
| allowed_use | Declared actual configuration/route-specific goods-inclusive result with one Q and explicit uncertainty; portfolio includes positive-resource zero-output strata. |
| excluded_use | Not incremental retail-only; not washing-use/safety/medical performance, category-wide averages, whole cosmetics leaf or comparative efficacy equivalence. Do not add merchandise manufacture again downstream. |
| required_metadata | All required qualifiers, actual source g and entitlement h axes, owners/native units/source hashes, policy clocks, periods/geography, component/stage inclusions/exclusions and current revision. |
| required_quality_disclosure | All unbound identities and background/field/assay/clock gaps, zero-denominator liabilities, uncertainty, audit status and finite measurement-check scope; candidate is not independent methodology approval. |
| update_trigger | Actual formulation/wrapper/route/configuration/provider/policy changes, new original fate/late claim, source revision, assay or unresolved component evidence changes. |

## 11. Data Sources

| Source id | Type | Reference | Used for |
| --- | --- | --- | --- |
| un-cpc62375 | official_guidance | https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/62375 | Official CPC3.0 hierarchy and related goods class3532 only; narrower scope, no mapping acceptance. |
| bronner-product | standard | https://www.drbronner.com/products/baby-unscented-pure-castile-bar-soap | Retained2026-10-30 official product specification case: oils/consumed alkali/retained glycerin/paper wrap; no class amounts, measured mass or LCI. |
| bronner-manufacture | extension_guidance | https://drbronner.gorgias.help/en-US/how-is-pure-castile-magic-bar-soap-made-489861 | Official manufacturer technical explanation: heat/pressure saponification, drying/milling/pressing; one actual route case, no quantitative yield/factor. |
| bronner-shipping | standard | https://www.drbronner.com/pages/shipping-and-returns | Actual merchant sale/delivery/guarantee/return specification snapshot2026-11-26; native payment types, ground delivery and45day purchase-date clock are case only, not class defaults or observed events. |
| bronner-terms | standard | https://info.drbronner.com/termsofuse/ | Actual merchant terms snapshot2026-11-26: payment/order acceptance, independent carrier risk and guarantee reference; does not replace actual physical release gate or provide legal advice. |
