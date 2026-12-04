---
pcr_id: pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.other-non-store-retail-trade-services-of-fish-and-other-seafood
language: en-US
status: candidate
sync_with: pcr.zh-CN.md
---

# Goods-inclusive market-stall retail of chilled farmed whole head-on gutted Atlantic salmon

## 1. Scope and Applicability

Apply scope_gate and all boundary/measurement/collection rules. This is a product-class method, not an observed transaction or complete foreground dataset.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.other-non-store-retail-trade-services-of-fish-and-other-seafood |
| classification_refs | CPC 3.0 62424; narrower |
| covered_products | Raw chilled never-frozen farmed Atlantic salmon (Salmo salar), head-on gutted whole fish with skin and skeleton retained, sold face-to-face to final users at temporary market stalls without further cutting. Actual origin, farm system/feed, harvest/gutting/gill/scaling state, lot, cold history, packaging and supplier define configuration g. All suppliers, brands and size grades are eligible if these physical conditions hold; no fixed size, colour, pack or brand requirement. Retail admits chilled transport/holding, ice display, weighing and protective packing, without cutting, filleting, brining, cooking, freezing or thawing. |
| excluded_products | Exclude wild salmon, other species, live fish, frozen/thawed fish, headless fish, fillets/steaks, smoked/cured/cooked products, modified-atmosphere manufacture, retailer washing or chemical treatment, wholesale resale, fixed-shop/online/mail-order/vending/door-to-door sales, customer travel and normal consumption/disposal after retained handover. Farmed species fixes upstream feed/stock system; chilled whole gutted state fixes net-fish, cold custody and absence of retail cutting coproducts. Different head/gut/scaling states need exact g evidence, never assumed equal burdens. Actual excluded intervention requires a revised method before applicability; its incurred burden cannot disappear. |
| representative_product | Chilled farmed head-on gutted whole Atlantic salmon across suppliers and size grades, no brand gate. |
| production_route | Aquaculture inputs and farming -> slaughter/gutting and supplier chilled preparation -> supplier dispatch -> road cold chain and iced stall display -> qualified whole-fish handover -> original-cohort returns and fate closure. |
| market_state | Non-living chilled head-on gutted whole fish at actual tissue-water/gill/scaling/custody and handover state. |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Market-stall retail supply of chilled farmed whole head-on gutted Atlantic salmon |
| How much | 1kg finally retained conforming actual wet net fish. |
| How well | Actual g and declared acceptance condition met; unknown is not conforming. |
| How long or cycle | Complete responsible cycle of the closed original cohort under c_cohort. |
| reference_flow_link | retail_service |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Market-stall retail supply of chilled farmed whole head-on gutted Atlantic salmon |
| Reference flow property | Mass `93a60a56-a3c8-11da-a746-0800200b9a66` |
| Reference unit group | Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` |
| Reference unit | kg |
| Required qualifiers | Actual g/farmed species/head-gut-gill-scale state/lot/origin/cold history; original/entitlement; wet net fish/ice/free liquid/tare; source B/D/gates; sites/owners/period; acceptance/returns/final fates; uncertainty and unverified identity. |

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| m_ref | retail_service | Mass | kg | Reference 1kg; Q under c_cohort; all native inputs and stocks independently collected. |
| m_units | all inventory rows |  |  | Keep native card units and divide by Q once; 1000kg=1t, 3600s=1h. Volume/mass or gas conversion requires matched measured density/composition/T/P and wet/dry basis, no default fish mass. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Goods from aquaculture inputs and actual production through supplier dispatch; retail collection begins at that dispatch. |
| starting_condition_role | Goods-inclusive source interface and retail custody boundary. |
| product_classification_scope | CPC3.0 62424; narrower |
| recursive_input_rule | Same-fish returns/internal transfers inherit the original vector, not new recursive final retail service. |
| upstream_dataset_requirement | Actual g/composition/gates/complete B/D and source hash under source_gate. |
| disclosure | Disclose complete scope, actual presence/absence evidence and quantity/source/identity gaps. |

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| scope_gate | retail | Raw chilled never-frozen farmed Atlantic salmon (Salmo salar), head-on gutted whole fish with skin and skeleton retained, sold face-to-face to final users at temporary market stalls without further cutting. Actual origin, farm system/feed, harvest/gutting/gill/scaling state, lot, cold history, packaging and supplier define configuration g. All suppliers, brands and size grades are eligible if these physical conditions hold; no fixed size, colour, pack or brand requirement. Retail admits chilled transport/holding, ice display, weighing and protective packing, without cutting, filleting, brining, cooking, freezing or thawing. Exclude wild salmon, other species, live fish, frozen/thawed fish, headless fish, fillets/steaks, smoked/cured/cooked products, modified-atmosphere manufacture, retailer washing or chemical treatment, wholesale resale, fixed-shop/online/mail-order/vending/door-to-door sales, customer travel and normal consumption/disposal after retained handover. Farmed species fixes upstream feed/stock system; chilled whole gutted state fixes net-fish, cold custody and absence of retail cutting coproducts. Different head/gut/scaling states need exact g evidence, never assumed equal burdens. Actual excluded intervention requires a revised method before applicability; its incurred burden cannot disappear. | un-route; un-leaf; tassal-class |
| reference_gate | retail_service | Reference is 1kg finally retained conforming actual wet net head-on gutted salmon at last accepted handover, including inherent retained skin/head/bones and tissue water; exclude packaging, attached ice and free draining liquid. Do not use edible-flesh yield, count, nominal size, dry matter or a fixed moisture correction. Record g, source gates, original/lot/entitlement IDs, all responsible sites/periods, acceptance conditions, claims closure and uncertainty. This prospective class does not prove an actual stall transaction. |  |
| gates | retail | Goods source covers actual hatchery/feed/juvenile production, farm infrastructure/energy, stock mortality and farm emissions, harvest/slaughter/gutting/scaling where actual, chilled preparation, original packaging/ice and all transport through supplier dispatch. Supplier dispatch is the no-overlap handoff. Retail covers subsequent road tours, holding/display, work and site resources, packing/payment, losses, claims/returns and accountable waste treatment. Keep upstream emissions/feed and processing losses in source B; do not substitute zero-burden purchased fish. Customer normal use is outside, retailer-responsible original claims remain. |  |
| source_gate | all input sources | Every actual provider/g/stage, including owned operations, requires inspectable contract/configuration, exact object/state/composition, complete resource vector B, matching native output D>0, dates/geography, model hash and exclusions. Include energy/water/materials, personnel and instruments where the service requires them, capital manufacture/maintenance/lifetime/end-of-life, actual emissions and waste treatment. A native factor f=B/D is not money or an undefined service item. Retain all component owners and all-beneficiary denominators; a fee or industry-average title is insufficient. Missing source or unknown occurrence remains incomplete, not zero. |  |
| cold_gate | goods; cold_road; cold_hold; work | Before the cohort, a competent operator declares actual g-specific acceptance and temperature/time limits with current applicable evidence; this PCR supplies no universal legal or shelf-life limit. At receipt and handover inspect lot/species/head-gut state, contamination/spoilage, packaging and temperatures at representative positions; log custody temperature continuously and all excursions, ice replacement and drainage events. Segregate rejects and close their fates; unknown acceptance never enters Q. Codex supports cold display, traceability, hygiene and drainage qualitatively; its cited edition is not proof of present local compliance. | codex-fish |
| custody_ownership | cold_road; cold_hold; ice; wastewater; treat_water | Cold road and holding sources are physical service scopes, not opaque logistics charges. Record each owned/subcontract custody component. Their B contains cooling energy, refrigerants and leakage, cold assets, containers, staff, scheduled cleaning, supplied ice/water and actual fish/ice atmospheric exchanges and drainage treatment only where that contract/component actually owns them. Independently merchant-supplied ice and merchant-managed collected drainage use the separate ice/wastewater/treat_water cards and are explicitly excluded from the service B. Original ice acquired before dispatch is in goods; no second ice production charge, but its subsequent melt fate is retained. The same litter, ice, drainage, cleaning or worker interval must have exactly one owner; simultaneous distinct assets are not duplicates. Real uncontained discharge is an elementary exchange to its actual medium, not sewer wastewater: add a specific measured card/source before completing such a dataset. |  |
| source_water | cold_road; cold_hold | Custody sources must explicitly reconcile all incoming/outgoing fish, ice, liquid, container and water-vapour inventories for the actual covered operation. Independently measure fish mass at each gate, ice supplied/remnant, collected melt/drip and stock changes. Preserve dissolved/suspended fish material in the wastewater carrier and its treatment composition; do not count the contained material as another wastewater mass. A mass residual is an uncertainty diagnostic, not an inferred CO2 or water emission. Actual atmospheric evaporation/condensation or spoilage gas must be identified and measured with an appropriate matched process method, blank/storage correction and uncertainty within that service source; unsupported residual is unresolved. Enclosure tests must represent the actual operation and account for test resources and specimens under lab_gate, never assume living-fruit respiration or use a default loss rate. |  |
| packing_gate | goods; ldpe; eps; crate | Original supplier packaging is in goods. Each merchant-added LDPE bag or EPS fish box is a separate measured material, used only when its actual formulation is matched; other actual material requires its own card. Reusable HDPE fish-crate service includes manufacture, repair, cleaning and empty return movements once over actual lifetime use. Do not purchase a whole crate and included parts again. Retain ice and fish contents separately from empty packaging. Retired crate treatment belongs to crate source, not disposable EPS waste. |  |
| lab_gate | lab; all source measurements | Actual analytical/QC/repeat/failed tests, if needed for acceptance, source water/gas identity or composition, require separate method/configuration records and resource accounting; this PCR does not require a fictional routine test. Native lab activity is occupied instrument-hours for a specified method/run/result, with all shared readiness/idle/calibration resources retained. Source includes actual staff time, instrument/lifetime, space, energy/water/gases/reagents, sample transport after handoff and actual altered residue/emission treatment. Original specimen fish burden is already goods; destructive specimens cannot enter Q. At test handoff their real exchanges move exclusively to the lab source; extrapolation to non-test exposure excludes those specimens afterwards. No test Item(s), duplicate sample goods or whole-fish waste for already-treated altered lab residues. The lab source is target-attributed under c_lab; instrument-hours are a native activity, not permission to pool directly traced run consumptions into a common mean. |  |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| retail | Goods-inclusive market-stall retail of chilled farmed whole head-on gutted Atlantic salmon | required | Actual scope_gate fulfilled | foreground | retail_service |

### Process: Goods-inclusive market-stall retail of chilled farmed whole head-on gutted Atlantic salmon (`retail`)

#### Inputs

##### Product flows

###### Chilled farmed head-on gutted whole Atlantic salmon at supplier dispatch (`goods`)

Exact g/lot net fish at original dispatch; complete upstream fish source including original packaging/ice, whose physical masses are separate from net fish.

- Selected flow: Chilled farmed head-on gutted whole Atlantic salmon at supplier dispatch
- Flow property / unit: Mass / kg
- Amount rule: A_goods/Q
- Value mode: foreground_record
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: collected_record
- Collection protocol: `cp_fish`

###### Chilled road freight service for iced whole Atlantic salmon (`cold_road`)

One real closed tour and matched g, including refrigeration and assigned empty legs under a_transport; component-specific ice/drainage ownership under custody_ownership.

- Selected flow: Chilled road freight service for iced whole Atlantic salmon
- Flow property / unit: Transport activity / tkm
- Amount rule: A_cold_road/Q
- Value mode: foreground_record
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: collected_record
- Collection protocol: `cp_service`

###### Chilled holding and display capacity service for whole Atlantic salmon (`cold_hold`)

One actual reserved cold capacity-time instance; full physical resource/water/emission source with explicit exclusions for separately supplied ice and separately managed drainage.

- Selected flow: Chilled holding and display capacity service for whole Atlantic salmon
- Flow property / unit: Volume-time / m3*h
- Amount rule: A_cold_hold/Q
- Value mode: foreground_record
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: collected_record
- Collection protocol: `cp_service`

###### Temporary fish-market stall infrastructure occupancy service (`stall`)

Actual reserved area-time, including stall setup/idle/lifetime infrastructure; exclude cold units, labour and cleaning already owned by other sources.

- Selected flow: Temporary fish-market stall infrastructure occupancy service
- Flow property / unit: Area-time / m2*h
- Amount rule: A_stall/Q
- Value mode: foreground_record
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: collected_record
- Collection protocol: `cp_service`

###### Whole-salmon retail handling labour service (`work`)

Actual active person-hours for receipt/weighing/packing/claims outside cold/hygiene/lab service personnel; includes used scales, thermometers and associated instrument calibration resources.

- Selected flow: Whole-salmon retail handling labour service
- Flow property / unit: Time / h
- Amount rule: A_work/Q
- Value mode: foreground_record
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: collected_record
- Collection protocol: `cp_service`

###### Fish-stall food-contact surface cleaning service (`hygiene`)

Actual cleaned area, method and cycle with full measured water/detergent/disinfectant/energy/labour and collected effluent/residue treatment source; exclude service-included cold cleaning.

- Selected flow: Fish-stall food-contact surface cleaning service
- Flow property / unit: Area / m2
- Amount rule: A_hygiene/Q
- Value mode: foreground_record
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: collected_record
- Collection protocol: `cp_service`

###### Reusable HDPE fish-crate occupancy service (`crate`)

Actual crate-hours from recorded crate IDs; full manufacture/maintenance/washing/return/lifetime source, excluding crates already included in goods/custody sources.

- Selected flow: Reusable HDPE fish-crate occupancy service
- Flow property / unit: Time / h
- Amount rule: A_crate/Q
- Value mode: foreground_record
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: collected_record
- Collection protocol: `cp_service`

###### Electronic retail-payment terminal session service (`payment`)

Conditional actual typed authorisation/capture/reversal session seconds, uniquely deduplicated; complete provider compute/network/storage and terminal resource source required. Price/payment fees are not activity. Preserve native actual session-seconds; target resource factor is X_payment/A_payment only after c_payment component attribution, not provider-average resource per second.

- Selected flow: Electronic retail-payment terminal session service
- Flow property / unit: Time / s
- Amount rule: A_payment/Q
- Value mode: foreground_record
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: collected_record
- Collection protocol: `cp_service`

###### Potable-water ice for chilled fish handling (`ice`)

Only new separately merchant-supplied ice, solid water at supply; matched freezing/delivery source. Original or source-included ice is tracked without repeating its production.

- Selected flow: Potable-water ice for chilled fish handling
- Flow property / unit: Mass / kg
- Amount rule: A_ice/Q
- Value mode: foreground_record
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: collected_record
- Collection protocol: `cp_water`

###### LDPE protective fish bag (`ldpe`)

New merchant-added empty bag at actual verified composition and mass, without fish/ice contents.

- Selected flow: LDPE protective fish bag
- Flow property / unit: Mass / kg
- Amount rule: A_ldpe/Q
- Value mode: foreground_record
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: collected_record
- Collection protocol: `cp_material`

###### EPS fish transport box (`eps`)

New merchant-added empty EPS box, excluding its separately supplied contents and any separately modelled liner.

- Selected flow: EPS fish transport box
- Flow property / unit: Mass / kg
- Amount rule: A_eps/Q
- Value mode: foreground_record
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: collected_record
- Collection protocol: `cp_material`

###### Whole-salmon method-specific analytical instrument service (`lab`)

Conditional actual method/configuration/run/result instrument-hours with complete lab_gate resource source and no specimen goods duplication.

- Selected flow: Whole-salmon method-specific analytical instrument service
- Flow property / unit: Time / h
- Amount rule: A_lab/Q
- Value mode: foreground_record
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: collected_record
- Collection protocol: `cp_lab`

###### Treatment of collected whole-salmon waste (`treat_fish`)

Exact accepted as-received fish-waste kg at the documented receiver and stage; not an avoided coproduct.

- Selected flow: Treatment of collected whole-salmon waste
- Flow property / unit: Mass / kg
- Amount rule: A_treat_fish/Q
- Value mode: foreground_record
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: collected_record
- Collection protocol: `cp_waste`

###### Treatment of separated waste LDPE fish bags (`treat_ldpe`)

Exact empty bag waste carrier kg and actual treatment route; contents excluded.

- Selected flow: Treatment of separated waste LDPE fish bags
- Flow property / unit: Mass / kg
- Amount rule: A_treat_ldpe/Q
- Value mode: foreground_record
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: collected_record
- Collection protocol: `cp_waste`

###### Treatment of separated waste EPS fish boxes (`treat_eps`)

Exact empty box waste carrier kg and actual route, excluding reusable crate retirement.

- Selected flow: Treatment of separated waste EPS fish boxes
- Flow property / unit: Mass / kg
- Amount rule: A_treat_eps/Q
- Value mode: foreground_record
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: collected_record
- Collection protocol: `cp_waste`

###### Treatment of collected fish meltwater and drip wastewater (`treat_water`)

Exact collected liquid carrier accepted for treatment; dissolved/suspended material included once; no direct waterbody emission proxy.

- Selected flow: Treatment of collected fish meltwater and drip wastewater
- Flow property / unit: Mass / kg
- Amount rule: A_treat_water/Q
- Value mode: foreground_record
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: collected_record
- Collection protocol: `cp_water`

##### Waste flows

##### Elementary flows

#### Outputs

##### Product flows

###### Market-stall retail supply of chilled farmed whole head-on gutted Atlantic salmon (`retail_service`)

Finally retained conforming wet net fish under c_cohort; no ice/tare, returned fish, loss, sampling or internal transfer in Q.

- Selected flow: Market-stall retail supply of chilled farmed whole head-on gutted Atlantic salmon
- Flow property / unit: Mass / kg
- Amount rule: 1 kg
- Value mode: foreground_record
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: collected_record
- Collection protocol: `cp_fish`

##### Waste flows

###### Collected whole-salmon waste (`waste_fish`)

Actual rejected whole-fish carrier at handoff with its measured attached moisture; exclude separately drained liquid and altered specimens already owned by lab.

- Selected flow: Collected whole-salmon waste
- Flow property / unit: Mass / kg
- Amount rule: A_waste_fish/Q
- Value mode: foreground_record
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: collected_record
- Collection protocol: `cp_waste`

###### Separated waste LDPE fish bag (`waste_ldpe`)

Actual empty discarded bag carrier, contents assigned separately; source-owned waste excluded.

- Selected flow: Separated waste LDPE fish bag
- Flow property / unit: Mass / kg
- Amount rule: A_waste_ldpe/Q
- Value mode: foreground_record
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: collected_record
- Collection protocol: `cp_waste`

###### Separated waste EPS fish box (`waste_eps`)

Actual empty discarded EPS box carrier; no reusable HDPE crate or fish/ice contents.

- Selected flow: Separated waste EPS fish box
- Flow property / unit: Mass / kg
- Amount rule: A_waste_eps/Q
- Value mode: foreground_record
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: collected_record
- Collection protocol: `cp_waste`

###### Collected fish meltwater and drip wastewater (`wastewater`)

One liquid waste carrier to a treatment system; actual composition and owner retained, not water-to-river elementary emission.

- Selected flow: Collected fish meltwater and drip wastewater
- Flow property / unit: Mass / kg
- Amount rule: A_wastewater/Q
- Value mode: foreground_record
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: collected_record
- Collection protocol: `cp_water`

##### Elementary flows

## 7. Allocation and Co-product Handling

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| a_resource | all sources | Choose one exclusive path per component. For each component distinguish complete directly covered beneficiaries F with Full_j and their complete matching native demand from remaining J with disjoint partial direct T_j. Gross R=B-sum_F Full_j-sum_J T_j; F receives Full_j only and J receives X_g=T_g+R*w_remaining,g/sum_J w_remaining. The remaining driver is independently measured same-component native demand after removing exactly the demand already covered by its direct vector, not a burden-vector fraction, fee or another component demand. Require nonnegative component/demand closure and sum_all X=B; R=0 uses direct vectors without division and positive R with zero/unknown remaining demand keeps named absolute responsibility and incomplete allocation. If input is already residual R, do not subtract again. Already target-allocated absolute X receives no extra share or T. Already native factor f multiplies matching A once; never divide f by D again. Final exchange A/Q multiplied by f equals X/Q, normalized once. Nonzero resources with missing/zero matching denominator are incomplete. |  |
| a_goods | goods | Separate actual hatchery/farm/harvest/slaughter resources and coproduct treatment first. Fish-only farm outputs share residual resources by actual live-fish net kg across all harvested grades for the complete farm stock cohort; mortality keeps its production and disposal burdens in that cohort. At processing, separate causal steps; residual common gutting resources allocate by actual wet mass of ALL saleable fish and saleable byproducts at the same separation gate. Waste is not a saleable coproduct and receives no avoided-product credit. Record the actual upstream allocation chain and moisture/state; retained whole fish never use a fillet yield default. Farm capital uses actual lifetime net harvested fish output including all beneficiaries, with complete maintenance/idle/end-of-life in that capital pool; annual/feed inputs stay in their actual stock cohort and do not reenter capital. Insufficient lifetime or coproduct data remain source uncertainty/incompleteness. This fixed wet-mass base is a candidate material-partition proxy, not demonstrated output-specific feed/energy causality or a universal salmon LCA standard. Its rationale is conserved tissue material at the same actual biological/separation gate, with independently traced product-specific work removed first. Retain actual common-gate wet masses and independently measured moisture/attached-water state for each output; exclude free ice/water, containers and downstream rendering additions. Different functions, composition and water content of edible fish versus viscera may materially change its interpretation: disclose these differences and the proxy limitation rather than claim equal function or identical moisture. Henriksson et al.2015 applies mass/economic sensitivity to Asian fish/shrimp, not Atlantic salmon validation. Fix a separate economic sensitivity on the SAME residual pool: V_j=q_j*p_j for actual useful output production, including its assigned finished stock, and matched same-gate same-period actual net producer unit values; X_econ,j=T_j+R*V_j/sum_all V. Use all output destinations and identical direct/subdivision boundaries as the wet-mass base; price or quantity unknown is incomplete sensitivity, never zero or a switch of base method. Keep residual/waste classification and actual recipients; losses receive no product credit and their causal resources stay in B once. At each hatchery/farm/harvest/processing handoff retain original stock/lot IDs and actual component vectors; reconcile V_open+V_added+V_transfer_in=V_actual_dispatch+V_other_transfer_out+V_close, including living work-in-progress and finished stock. Allocate new production to its complete useful-output pool before dispatch splitting; inherited stocks keep their original vectors without fresh allocation. Actual original dispatch units or measured homogeneous original-output split shares carry B_dispatch=V_actual_dispatch, including assigned mortality/treatment once, and only that vector divides matching D_dispatch net fish kg. Other dispatches, recoverable transfers and closing stock keep separate original vectors; never divide all production by a smaller dispatch. Already dispatch-specific sources bypass stock reconstruction without a second subtraction; later stock losses retain original accountable-cohort responsibility. | henriksson-aquaculture-2015 |
| a_transport | cold_road | Each actual closed vehicle tour starts at depot departure and ends final return. Retain all loaded/empty/reposition/dwell segments and all beneficiaries. For each physical vehicle/cooling component apply a_resource complete/partial direct coverage and matching removed demand first. Allocate its complete residual tour resources, including empty/dwell, by independently measured still-uncovered transported gross kg*km portions across every remaining beneficiary. Never infer covered kg*km from a resource-vector fraction. With no directly covered demand this is the full all-beneficiary mass-distance. The native A_g below remains the complete observed loaded mass-distance, independent of resource attribution. Retain segment/payload/coverage IDs and component closure; R=0 needs no division, positive residual with unknown/zero remaining driver is incomplete. A_g=sum_loaded gross_payload_kg_g,s/1000*km_s in tkm; f_g=X_g/A_g; no separate empty-leg factor. Vehicle lifetime standing/idle capital enters tours by actual tour vehicle-hours/all lifetime tour hours, with off-tour idle retained in the pool. Ice/packaging payload is included in gross kg but not Q. Zero A with positive X is incomplete; do not charge full tour per segment. |  |
| a_shared | cold_hold; stall; work; hygiene; crate; payment; lab | Direct metering first. Cold facilities and display assets use actual reserved capacity m3*h within compatible temperature regimes; stall infrastructure uses m2*h; crate capital uses occupied crate-hours/all lifetime occupied crate-hours with idle retained in source. Work uses active person-hours, hygiene actually cleaned m2 and payment retains independently observed typed terminal-session seconds as native activity, while its actual compute/network/storage/terminal/staff/facility resource attribution follows c_payment separately by component, never a provider resource mean per session-second. Lab shared instrument resources use occupied/reserved instrument-hours across all matching methods/users; room resources use m2*h across all users. Energy residual uses measured device-load*time, not revenue. For every source record actual all-user denominator and one resource owner; simultaneous room and cabinet are separate assets. Allocate residual laboratory staff resources by active person-time across all beneficiary runs, after excluding all disjoint directly traced personnel components; use the same source period and all-user denominator. Include setup/idle personnel burden in the residual pool. Keep staff, instrument and room resource ownership distinct. |  |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_fish | retail | goods; retail_service; internal_fish | Raw measurement and source-ownership ledger | g; farm_route; species; lot; original_id; entitlement; site; owner; timestamp; gate; gross; tare; ice; free_liquid; drainage_endpoint; net_fish; temperature; acceptance; gross_dispatch; returns; replacements; stocks; samples; final_fate; claims_close; calibration; original_dispatch_net_kg; original_stage_stock_IDs; opening_WIP_finished_vectors; stage_added_vectors; all_output_wet_mass_moisture_state; same_gate_output_unit_values; economic_sensitivity_vectors; actual_dispatch_other_transfer_closing_vectors; B_dispatch; D_dispatch; U_g; T_g_original_equivalent; original_vector_fraction; sending_receiving_id; receiver_acknowledgement | Responsible merchant and custody operator retain paired calibrated scale records, actual g/source/temperature and documented drainage procedure at each gate. Preserve gross and every subtracted component independently, acceptance reason and unique signed transfer receipt. Continuously log cold custody temperature and excursion action; inspect representative product positions at receipt/release. Close physical stock separately from Q and claims; retain measured uncertainty and unresolved states. Independently record original dispatch net kg, U_g/T_g and exact original source/vector fractions under c_stock; link each recoverable transfer and receiver acknowledgement while recording actual changed wet mass separately. Reconcile transfers without removing loss or specimen burdens. Supplier source owner records a_goods original-ID stage/WIP/finished/transfer vectors, all same-gate wet-mass and moisture bases and net producer values; reconcile the fixed wet-mass base, separate economic sensitivity and actual B_dispatch/D_dispatch before admission. Neither a class catalogue nor a generic fish factor supplies these observations. | kg; degC; date/time | Every dispatch/receipt/handover/return/state change and closed-cohort reconciliation | Complete closed cohort and all associated responsible periods | Supplier dispatch, each custody site and final handover | per reference flow | Raw records/calibration/sources/contracts/reconciliation and uncertainty |
| cp_service | retail | cold_road; cold_hold; stall; work; hygiene; crate; payment | Raw measurement and source-ownership ledger | provider; contract; component_owner; source_B_D_hash; g; stage; tour; segment; all_payloads_gross_kg_km; temperature; reserved_volume_area; start_end; active_person_seconds; cleaned_area_method; crate_id; payment_event_id_type_session_seconds; materials_energy_water_refrigerant_emissions_waste; asset_life_capacity; all_beneficiaries; exclusions; occurrence_evidence; actual_air_boundary; inlet_outlet_flow_m3_s; species_mass_concentration_kg_m3; T_P_humidity; air_storage_start_end; wall_line_condensate_species_stocks; sampled_species_not_outlet; external_reaction_species_mass; predefined_interval_keys; response_calibration; signed_net_uncertainty; independent_directional_records; matched_blank; calibration_limits_uncertainty; species_direction_medium; direction_resolving_intervals; detection_recovery_bounds; full_period_coverage; all_component_Full_T; matching_total_covered_remaining_demand; all_component_closure; segment_payload_coverage_IDs; payment_unique_session_ids; payment_actual_native_seconds; payment_CPU_core_seconds; payment_network_bytes; payment_storage_byte_hours; payment_terminal_reserved_seconds; payment_provider_person_seconds; payment_facility_area_seconds; payment_target_X; zero_activity_owner | Service owner records calibrated distance/payload/geometry/time, actual methods/configuration, all-beneficiary exposure and complete B/D resource originals. Custody sources retain metered cooling, refrigerant fill/recovery/leaks, supplied ice/water, collected drainage and treatment receipts, actual atmospheric exchange method and stock corrections under source_water; independently merchant-owned portions are excluded with matching ledger IDs. Record complete asset/maintenance/lifetime, staff, space and idle resource pools. Reconcile invoice only as a locator to physical records. For each service component collect all complete Full and partial T resource vectors with independently measured matching total/covered/remaining demand under a_resource/a_transport and reconcile sum_all X=B, actual native A and target X/A. Typed electronic sessions require unique provider/stage/type/result/session IDs, nonoverlapping actual start/end seconds, all provider component meters/task logs and target membership under c_payment: actual CPU core-seconds, network bytes, storage byte-hours, terminal reserved seconds, active staff person-seconds and facility area-seconds, with source-period/lifetime all-user coverage, direct-covered-demand receipts and zero-activity responsibility. Reconcile provider totals diagnostically, never use them as target factor or a fee proxy. Include ordinary measurement instruments once under work and laboratory tests only under lab. For source atmospheric exchanges retain c_custody_exchange direction-resolving intervals, species/medium, full-period coverage and independently validated recovery/detection bounds; preserve each directional uncertainty interval. | tkm; m3*h; m2*h; h; m2; s; core*s; byte; byte*h; person*s; m2*s; kg; m3/s; kg/m3; K; Pa | Every tour, custody interval, work/cleaning/session event, and source/component change | Complete closed cohort and all associated responsible periods | Actual merchant and each contracted or owned service boundary | per reference flow | Raw records/calibration/sources/contracts/reconciliation and uncertainty |
| cp_water | retail | ice; wastewater; treat_water; internal_ice_liquid | Raw measurement and source-ownership ledger | site; owner; lot; timestamp; original_ice; new_ice; source_included_ice; remaining_ice; free_liquid; liquid_mass; density_temperature; composition; receiver_stage; accepted_kg; water_balance; atmosphere_owner; source_B_D_hash; calibration; generated_liquid_kg; opening_closing_kg; dispatch_return_ids; stage_accepted_rejected_kg; completed_stage_ids; partial_failed_stage_X | Operator weighs supplied/remnant ice independently of fish and records its source/ownership. Measure each collected liquid carrier and actual composition, separately identify cleaning-source exclusions; verify accepted transfer kg and full treatment source. Calibrated mass is preferred; volume conversion uses measured density/T for that same liquid. Reconcile ice carried to customer, stock, drainage and source-owned atmosphere without forcing closure or treating unknown as zero. Direct discharge requires actual medium-specific method/card before completion. Apply c_ice_water/c_waste stage records to liquid: newly collected mass, opening/closing stocks, actual transfers/receiver returns, accepted/rejected kg, completed stages, partial/failed-stage resource vectors and causal reverse transport. Never substitute generated liquid for every treatment-stage input. | kg; kg/m3; degC | Each ice supply/replacement, drain/stock/transfer event and custody interval | Complete closed cohort and all associated responsible periods | Actual ice supply point, stall collection sump and treatment receiver | per reference flow | Raw records/calibration/sources/contracts/reconciliation and uncertainty |
| cp_material | retail | ldpe; eps; internal_packaging | Raw measurement and source-ownership ledger | material_composition; supplier; lot; source_hash; empty_mass; receipts; issued; returns; opening_closing; owner; carrier_id; calibration | Weigh actual empty components with matched tare; verify supplier composition/specification and acquisition source. Reconcile opening+new-return-to-supplier-closing against issued/wasted mass; internal reuse never creates new manufacture. Identify original/source-included materials separately. Owner signs full-period presence/absence and measurement uncertainty. | kg | Each purchase/issue/return and stock closure | Complete closed cohort and all associated responsible periods | Merchant material store and packing station | per reference flow | Raw records/calibration/sources/contracts/reconciliation and uncertainty |
| cp_waste | retail | waste_fish; waste_ldpe; waste_eps; treat_fish; treat_ldpe; treat_eps | Raw measurement and source-ownership ledger | original_lot; carrier_id; material; state; gross; tare; attached_moisture; separated_contents; owner; receiver; stage; route; transfer_kg; treatment_source_hash; fate; generated_kg; opening_closing_kg; dispatch_return_ids; accepted_rejected_kg; completed_stage_ids; partial_failed_stage_X; reverse_haul_owner | Waste owner separately weighs each exact carrier after documented separation and records actual moisture/state, original lot, transport and receipt. Verify treatment resource source, final emissions/residue destinations and ownership exclusions; reconcile physical waste outputs with accepted treatment input and no credit assumptions. Original goods burden remains in cohort, altered lab residues and source-owned waste remain there. Record generation separately from every dispatch/return, opening/closing stock, receiver accepted/rejected quantities, completed stage IDs and directly attributable partial/failed-stage resources under c_waste. Reconcile each stage and preserve evidence for zero accepted mass with positive resource use. | kg | Every rejection/disposal/receiver handoff and final cohort fate | Complete closed cohort and all associated responsible periods | Stall/custody rejection point and actual receiver | per reference flow | Raw records/calibration/sources/contracts/reconciliation and uncertainty |
| cp_lab | retail | lab | Raw measurement and source-ownership ledger | lab_id; method_version; configuration; run_id; result; QC_repeat_failure; specimen_id; handoff; instrument_start_end; operator_seconds; room_area_time; reagents_water_gases; energy; capital_calibration; sample_transport; altered_residue; emissions; all_matching_runs; B_D_hash; all_user_active_person_seconds; direct_personnel_components; staff_setup_idle_pool; target_run_ids; component_B; all_direct_T; residual_R; remaining_driver_w; target_X_lab; observed_A_lab; component_source_hash | Lab owner retains actual method, instrument occupation, all matching runs and complete raw resource source under c_lab. Meter consumables/energy, record staff/space/asset lifetime, blanks/calibration and sample chain of custody. Identify sample physical changes and every liquid/gas/residue destination. Destructive samples remain out of Q; their post-handoff exchanges occur only here, not again in retail exposure extrapolation or whole-fish waste. Retain all-user active person-time and disjoint directly traced personnel components for the complete matching resource period, including setup/idle burden attribution under a_shared. Reconcile complete provider pools to every run, but bind the target factor X_lab/A_lab only after component-wise direct and residual attribution under c_lab. All-run B/D is diagnostic; preserve direct resource heterogeneity, target membership and independent native hours. | h; s; m2*h; kg; kWh | Each actual test/QC/repeat/failed run and source revision | Complete closed cohort and all associated responsible periods | Actual laboratory and post-handoff sample transport/residue receiver | per reference flow | Raw records/calibration/sources/contracts/reconciliation and uncertainty |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| c_cohort | retail_service | Before collection fix a finite original-receipt cohort and link every replacement/return to its original entitlement. Close only after all original stock and accountable fates reconcile and actual dated claim/return clocks finish. Q is finally retained conforming net fish kg at last accepted handover: reverse actual returned earlier handover kg, then include finally retained replacement kg. Refund alone is not a physical return. Internal transfer, repeat weighing, loss and destructive test never create Q. Q<=0 or unknown forbids a unit result. Late events reopen a linked correction. | g; original_lot; entitlement; receipt; dispatch; returns; claims_clock | Q |  |
| c_mass | goods; retail_service | At dispatch, receipt, changed state and handover separately weigh gross fish carrier, matched empty tare, removed ice and separately drained free liquid using calibrated scales and a documented reproducible drainage endpoint: net fish M=G-T-I-L. Do not subtract tissue water or inherent retained head/skin/bones. Any absorption/drip changes actual wet fish mass; do not infer fish loss from ice melting or reuse dispatch weight as handover weight. Retain uncertainty, drainage time/temperature/state and sequential readings. No nominal fish weight, density or dry-mass conversion. | gross_kg; matched_tare; loose_ice; free_liquid; state | net_fish_kg |  |
| c_stock | goods; all internal stocks | Per original lot and actual state: opening+new external receipts+actual returns+measured mass ingress = gross outward dispatch+closing+physical waste+destructive samples+measured mass egress. Gross dispatch, not Q, belongs in this physical balance; Q excludes subsequently returned deliveries. Track internal moves as matched source/receiver events independently, then cancel once at aggregate level. Preserve original acquisition burden vectors across inventory/returns even when wet mass changes, allocating actual cohorts by traceable original quantities, not altered current weight. Final unsold fish needs documented final fate; no hidden residual. Define the goods numerator separately for each original source g: A_goods,g=U_g-T_g in original supplier-dispatch-equivalent net fish kg. U_g includes each introduced original quantity and inherited incoming original burden vector once. T_g is only the documented recoverable outgoing original-vector share on that same original dispatch basis. Preserve original IDs, fractions and matching receiver acceptance; changed wet transfer mass is a separate physical observation, never the vector conversion basis. Internal return/resale does not recreate U_g; losses and destructive samples retain their original goods burden in U_g-T_g. Incoming and outgoing internal vectors cancel at a combined boundary. Use sum_g(A_goods,g*f_goods,g)/Q with the matching original source; causal retail resources remain with the operation that incurred them. | opening; new; returns; gross_outward; closing; waste; tests; signed_mass_transfer; U_g; T_g_original_dispatch_equivalent; original_vector_fractions; receiver_links; f_goods_g; Q | physical_balance; inherited_vectors; A_goods_g; goods_burden_per_Q |  |
| c_resources | all input cards | Collect every native A independently. For each matching source instance obtain f and target absolute X under a_resource; sum equivalent instances only after verifying gates/units. Report A_i/Q in the card native unit per reference; upstream contribution is A_i*f_i/Q. Never use Q as provider D or divide a normalized factor twice. Retain direct and shared components and absence evidence. Personnel h=seconds/3600; tonnes=kg/1000; use measured geometry*time for m2*h or m3*h. | native_A; source_B_D; owners; all_drivers; all_component_Full_T; matching_total_covered_remaining_demand; all_component_closure; segment_payload_coverage_IDs; Q | A_i/Q and X_i/Q |  |
| c_payment | payment | A_payment is the independently logged sum of actual nonoverlapping typed target terminal-session seconds, including real failed/reversed work, not event count or all-provider time. Preserve provider/configuration/stage/type/result and unique session IDs. For each owned component apply a_resource Full/partial matching remaining demand with separate fixed drivers: CPU core-seconds for compute, transferred bytes for network, occupied byte-hours for storage/retention, reserved terminal-seconds across all users for terminal standing resources, active person-seconds for staff and reserved area-seconds for facility resources. Collect actual component meters/tasks and independently validate driver applicability for that configuration; no terminal-duration share substitutes for unobserved compute/network/storage work. Capital/maintenance/end-of-life retain the appropriate complete lifetime component-capacity driver and setup/idle/all-user resources, with no full-device plus parts duplication. Sum actual target component vectors X_payment; for A_payment>0 use f_target=X_payment/A_payment and (A_payment/Q)*f_target=X_payment/Q once. All-provider B/D is diagnostic only; already-target-attributed X bypasses a second share. A_payment=0 with incurred X retains named absolute original-cohort responsibility, mutually exclusive component IDs and incomplete factor, not zero or redistribution to unrelated later users. Merchant work/cash handling remains disjoint; only complete tender/cash/provider ledgers proving no electronic attempts establish absence. | cp_service; payment_unique_session_ids; payment_actual_native_seconds; payment_CPU_core_seconds; payment_network_bytes; payment_storage_byte_hours; payment_terminal_reserved_seconds; payment_provider_person_seconds; payment_facility_area_seconds; all_component_Full_T; matching_total_covered_remaining_demand; all_component_closure; payment_target_X; zero_activity_owner; Q | A_payment/Q; X_payment/Q; payment_target_factor |  |
| c_ice_water | ice; wastewater; treat_water | A_ice is only new merchant-supplied ice outside goods/custody sources; identify source water and freezing/delivery burdens. Original or service-supplied ice is an internal tracking field, not another production input. A_wastewater is actual collected melt/drip carrier mass with fish matter and any matched cleaning residues, measured by mass or measured density at recorded temperature. A_treat_water equals accepted transfer to the actual treatment receiver/stage, not a water emission. Treatment B includes sewer/transport, energy/reagents, sludge and final emissions once. Reconcile ice/liquid stocks, drains, carried-away ice and source-owned atmospheric exchanges; never equate all ice input to drainage. Cleaning-source wastewater is excluded here when already treated there. Apply the c_waste generation/stock/receiver-return and nonoverlapping-stage accounting also to this liquid carrier: A_wastewater records new collected liquid once, A_treat_water,s records the actual accepted quantity at stage s. Retain rejects, return/re-dispatch, actual completed treatment and causal reverse transport. Partial or failed treatment with zero accepted kg retains its attributable X_stage/Q; do not repeat completed stages or turn a returned carrier into newly generated liquid. | ownership; ice_mass; liquid_mass; composition; receiver; source_water_balance; opening_closing; receiver_returns; stage_accept_reject; completed_stage_ids; partial_stage_X; Q | A_ice; A_wastewater; A_treat_water; stage_treatment_kg; partial_stage_X_per_Q |  |
| c_waste | waste_fish; waste_ldpe; waste_eps; treat_fish; treat_ldpe; treat_eps | Weigh actual separated fish waste and each empty material carrier at handoff with container tare removed. Waste fish includes inherent tissue and attached moisture in its declared as-received state; removed ice/free liquid is separately drained, never count contents again as carrier waste. Match each treatment input to its exact receiver/route/stage with transfer records; treatment source includes actual transport/process/residues/emissions and no assumed recycling or avoided-product credit. Waste outputs carry physical accountability, not an additional treatment inventory or another goods-production vector. Retired reusable assets and altered laboratory residues already in their source are excluded. A_waste,i is newly generated carrier kg at its defined transfer, not every repeated dispatch. Maintain opening waste + generation + receiver returns = outward transfers + closing stock, with separately measured physical changes. A_treat,i,s is accepted kg at each exact nonoverlapping treatment stage s; retain rejected/returned/redelivered quantities and which stages were actually completed. Do not repeat a completed stage after rejection or multiply fate shares twice. Attribute actual partial-treatment, failed-attempt and reverse-haul resource vectors even where accepted kg is zero; report the directly attributable X_stage/Q separately instead of forcing it through a zero activity factor. Receiver returns are not new waste. Unresolved stocks, identity or destination block completion. | carrier_id; mass; tare; composition; owner; receiver; stage; generation; opening_closing; receiver_returns; accepted_rejected; completed_stage_ids; partial_stage_X; Q | waste_kg; treatment_kg; waste_stock_balance; partial_stage_X_per_Q |  |
| c_lab | lab | Keep actual provider/method/configuration/specimen-load/result and every run ID, including blanks, repeats and failed work. For each native resource component k and its complete source period, retain gross B_k and disjoint directly traced quantities T_jk for ALL beneficiary runs. R_k=B_k-sum_all T_jk; X_target,k=sum_target T_jk+R_k*sum_target w_jk/sum_all w_jk. Each w covers only the remaining work actually served by that residual component: exclude exactly the portions whose requirement is already fully covered by direct records, retain unmatched portions of partly direct runs, and do not delete a whole run because one different component was direct. Fix separate residual drivers under a_shared: active staff-hours, occupied/reserved instrument-hours, occupied laboratory m2*h and metered/calibrated device-load*time for energy; never merge these units. Preserve complete lifetime capital/maintenance, setup/idle and all-user coverage in their own component pools. When R_k=0, X_target,k is the direct amount without any residual division; positive residual with zero/unknown driver remains incomplete. An already residual or target-attributed source follows a_resource without subtracting/reallocating again. Independently observe A_lab=sum target instrument seconds/3600. Assemble X_lab=sum component target vectors, then for A_lab>0 bind only f_target=X_lab/A_lab to this exact target/method/source; (A_lab/Q)*f_target=X_lab/Q once. All-matching-run B/D is a diagnostic average, never a substitute for X_lab and never applied over traced heterogeneous direct consumptions. The factor construction does not change observed instrument-hours. Source hashes bind target IDs, period, component coverage, direct/residual modes, all-user drivers, A_lab and X_lab. Original specimen goods remain once in goods; actual post-handoff specimen exchanges/residues belong only to the lab source. No shared-pool average or zero amount may erase an uninstrumented positive-burden run: A_lab=0 with owned X_lab>0 remains incomplete until an exact separately measurable resource path is present, without charging that component twice. Missing sources, negative unexplained residuals or unresolved attribution prevent completion. | method; run; result; instrument_seconds; B_D; sample_ids; source_gate; all_user_active_person_time; direct_personnel_components; target_run_ids; component_B; all_direct_T; residual_R; remaining_driver_w; target_X_lab; observed_A_lab; component_source_hash | A_lab/Q; X_lab/Q |  |
| c_custody_exchange | cold_road; cold_hold source inventories | Where a custody source owns atmospheric fish/ice exchanges, measure its complete actual unaltered operational boundary over each declared interval: for each identified species s, F_s=integral(sum_out v*c_s - sum_in v*c_s)dt + (S_s,end-S_s,start) + F_s,sample - F_s,external_reaction - F_s,blank. Use calibrated inlet/outlet volumetric rates and species mass concentrations on the same actual temperature/pressure/humidity basis, species mass storage in the actual external gas plus dynamic wall/line and condensate stocks, excluding fish/ice/product stocks, synchronized clocks and a matched no-product background; c in kg/m3, v in m3/s and dt in s yield kg. F_s,sample is only cumulative sampled species mass not already in measured outlet. F_s,external_reaction is independently measured or bounded signed external-apparatus species generation minus destruction, not actual fish/ice/container exchange. The no-product blank uses this same complete signed external balance and never subtracts real container exchange. Actual matrix-induced wall/line retention/re-release requires measured recovery/storage bounds; fixed empty blank alone cannot justify zero dynamic storage. Unknown relevant terms are incomplete. F_s is the interval NET exchange, not two simultaneous gross totals. Fix nonoverlapping object/species/source-role/medium/state interval keys before outcomes using calibrated response and recorded operating events. Preserve already independently identified emission/uptake records separately and exclude their represented object-intervals from net addition. Only strictly positive/negative uncertainty intervals establish outward/inward net direction; cross-zero bounds remain unresolved, not zero/clipped. No net-to-gross inference or cancellation across unlike keys/opposite times. Gross-specific downstream uses remain incomplete for unidentifiable parts, and no salmon apparatus validation is claimed. Water vapour retains this net direction at the stated resolution, not net fish weight loss. Track fish/ice/liquid stocks independently; refrigerant leaks are a separately identified equipment component, never fish gas. Store raw observations/calibration/limits/uncertainty with B. A boundary that cannot be captured without changing actual thermal/air conditions needs an independently validated source method before completion; no extrapolation from a changed enclosure or default zero. If actual destructive analytical work occurs use lab_gate; no sample-rate extrapolation is prescribed here. Allocate the complete measured source vector using its declared native activity and a_resource/a_shared only once. Retain each species and direction separately over direction-resolving observation intervals; aggregate outward positive and inward negative magnitudes separately rather than cancelling opposite intervals. Validate temporal resolution, recovery/detection bounds and full-period coverage for actual operating conditions. Unchanged total mass or no incident log alone cannot prove directional absence; nondetection is a bounded uncertainty interval, not exact zero. Recovery correction is applied only once. The measured source inventory retains exact species, direction and receiving medium; unidentified exchanges remain incomplete. | actual_boundary; interval; inlet_outlet_flow; concentration; T_P_humidity; storage_start_end; wall_line_condensate_species_stocks; sampled_species_not_outlet; external_reaction_species_mass; predefined_interval_keys; response_calibration; signed_net_uncertainty; independent_directional_records; matched_blank; species; owner; source_B_D; directional_intervals; detection_recovery_bounds; coverage_validation | signed_species_mass_in_source_B; direction_specific_species_mass_bounds | epa-product-chambers-1989 |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| q_identity | all exchanges | Concrete flow UUIDs are unverified and absent. Historical official Mass and mass-unit-group records bind measurement identity only. Before a real dataset is complete, obtain actual official direct response/receipt for each reference/selected flow and any additional property/unit identity, verify payload hash/status/UUID, EN/ZH official names, type, state, composition, property/unit and elementary compartment against the real object and B/D source. Do not bind search hits, similar species, approximate services or another author conclusion. | Per-instance originals/signed ledgers/complete sources/calibration/semantic and projection checks |
| q_completeness | all exchanges | Each conditional card needs positive occurrence or whole-period signed absence evidence. Additional actual packaging, cleaning chemical, energy carrier, uncontained discharge or emission outside complete source coverage needs a concrete separate card/method before completion. Missing sources, identity, stock closure or measured water/gas balance are explicit incompleteness; never zero. Retain detection limits, scale/sampling/time/drift uncertainties, method representativeness and sensitivity. No provisional source number is a default temperature, legal limit, fish size, lifetime, yield or loss factor. | Per-instance originals/signed ledgers/complete sources/calibration/semantic and projection checks |
| q_translation | all source semantics | Verify both languages include identical gates, negatives, exceptions, units, allocation/ownership and collection/calculation duties, and inspect every projected card/rule/protocol. Schema/fingerprint or atomic/localized markers do not establish scientific approval, current legal compliance or publication eligibility. | Per-instance originals/signed ledgers/complete sources/calibration/semantic and projection checks |

## 9. Validation Rules

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| v_complete | retail | Before dataset completion verify all scope/reference/source/quality obligations, exact card identities/units/formulas and native stock/source reconciliation. Missing cards, sources, identities or denominator remain incomplete; do not infer approval from passing schema. |  |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | secondary_dataset |
| downstream_use | Downstream modelling for matching actual g and stall route. |
| allowed_use | Same-boundary use after all identity/source/measurement/fate obligations are complete. |
| excluded_use | Not whole-leaf average, brand compliance, nutrition equivalence or zero-burden goods. |
| required_metadata | Complete qualifiers, Q, native activity, source gates/hashes and ownership. |
| required_quality_disclosure | Coverage, unknowns, absence evidence, uncertainty and candidate identity state. |
| update_trigger | Changed species/farm configuration/route/treatment/site/material/source/contract/method or late event. |

## 11. Data Sources

| Source id | Type | Reference | Used for |
| --- | --- | --- | --- |
| un-route | official_guidance | https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/624 | CPC3.0 includes market stalls; no observed sale claimed. |
| un-leaf | official_guidance | https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/62424 | Fish/seafood leaf; selected species/state/route narrower. |
| codex-fish | official_guidance | https://www.fao.org/input/download/standards/10273/CXP_052e.pdf | CAC/RCP52-2003, revisions through2011/amendments2013, sections18.1 and18.1.7: receiving, hygiene, chilling and drainage qualitatively; no numeric or current-law adoption. |
| tassal-class | handbook | https://tassalfoodservice.com.au/wp-content/uploads/2024/09/Tassal-Foodservice-Product-Catalogue-September-2024.pdf | PDF pages2,4,6-7: farmed Atlantic salmon and chilled HOG class across size grades, contrasted with frozen/fillets; manufacturer case only, no brand/size/carton/yield defaults. |
| henriksson-aquaculture-2015 | literature | Henriksson et al. (2015), Environmental Science & Technology49(24),14176–14183, DOI10.1021/acs.est.5b04634, section2/p.14178; https://doi.org/10.1021/acs.est.5b04634 | Primary Asian fish/shrimp LCA uses mass and economic coproduct sensitivity; supports transparent proxy/sensitivity design only, not Atlantic salmon wet-mass causality or source validation. |
| epa-product-chambers-1989 | official_guidance | EPA/600/8-89/074, August1989; https://nepis.epa.gov/Exe/ZyPURL.cgi?Dockey=P1011ZEF.TXT | External product-chamber net balance, response, blank/recovery and wall sinks inform candidate custody measurement; no salmon apparatus validation or simultaneous gross inference. |
