---
pcr_id: pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.specialized-store-retail-trade-services-of-grains-and-oilseeds-and-oleaginous-fruits-se-8c3c898e
language: en-US
sync_with: pcr.zh-CN.md
status: candidate
---

# Specialized-store counter retail service for original bags of whole-oat horse feed


## 1. Scope and Applicability

A bounded incremental service for specialist physical counter retail of actual homogeneous original whole-oat horse-feed bags. All admission, acceptance, state and mandatory completion conditions are fixed in scope_gate through digital_method. The commercial source is not a verified local transaction or lot.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.specialized-store-retail-trade-services-of-grains-and-oilseeds-and-oleaginous-fruits-se-8c3c898e |
| classification_refs | CPC3.0 62211; specialist subset of cereals/animal-feed trade, not the entire leaf |
| covered_products | Specialist counter service for original sealed bags of single-ingredient whole Avena sativa oats for horse feeding, meeting scope_gate; brand and bag size are configuration parameters |
| excluded_products | Other cereals/oilseeds/seeds/feeds; seed use; food; crimped/rolled oats; open/repacked sales; wholesale; online/pickup transaction |
| representative_product | KBC Quality Sourced Whole Oats - 50 lbs, SKU61-608T is a commercial evidence case only, not an eligibility or quantity default; every manufacturer/lot requires its own scope_gate evidence |
| production_route | Receipt; intact ambient dry shelf holding; physical counter purchase; final acceptance; returns/losses |
| market_state | Actual original sealed bag; moisture and biological condition measured, not presumed inert |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Counter retail service of one qualified original bag |
| How much | One finally accepted distinct original bag service |
| How well | Actual lot, whole-grain state, label, fill, moisture and supplier acceptance specification verified under service_gate |
| How long or cycle | Receiving to final customer acceptance, with original-pool corrections for later returns |
| reference_flow_link | service_out |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Counter retail service for one finally accepted original bag of whole-oat horse feed |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | Item(s) |
| Required qualifiers | specialist premise and counter transaction; SKU and species; actual formulation and lot; whole grain state; pack BOM and closure; wet fill and moisture; acceptance specification; pool/cutoff; W/I responsibility; partial core and completion status |

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| count_basis | service_out; failed_original; supplier_return; retained_failure | Number of items | Item(s) | service_out is1 Item(s) per reference flow; failed_original counts whole originals; supplier_return counts actual unique signed movement events; retained_failure counts distinct intact original cutoff states. Follow calc_goods/physical_ledger; never interchange or treat as new manufacture. |
| energy_basis | electricity | Net calorific value | MJ | Meter kWh converted by3.6 MJ/kWh, source attribution before E/Q. |
| carrier_mass | feed_waste | Mass | kg | Actual wet net complete carrier mass; do not label as dry oats mass. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Physical custody receipt of original qualified supplier bags |
| starting_condition_role | Retail service gate; supplier-dispatch manufacture separate from mandatory F inbound |
| product_classification_scope | Narrow specialist whole-oat horse-feed counter route within CPC62211 |
| recursive_input_rule | No recursive service substitution for merchandise; actual W/I inputs independently identified |
| upstream_dataset_requirement | Dispatch whole-original W_j and separate inbound I_j follow current one-hot state; electricity and actual modules use fixed methods. Incremental retail includes only failed-original W_F/I_F; successful W_S/I_S only separately declared GOODS. |
| disclosure | Partial incremental core; pending identities/field quantities/providers/biological sources block complete claims |

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| scope_gate | retail |Admit only physical specialist horse-feed retail premises with staff/owner-assisted choice and counter purchase of one homogeneous actual single-ingredient whole Avena sativa oats for horse feeding original bag. Verify the narrow related-goods range and staff/owner assistance under UN group622, using dated premises trade/department records, transaction and acceptance, supplier label, Avena sativa species, intended horse-feed use, actual lot and verified absence of additives/preservatives, whole unrolled/uncrimped grain state, bag closure/liner/label/BOM and receiving condition. The supplier webpage proves a commercial candidate only; online order, pickup reservation, wholesale, mixed non-specialist store, seed/germination use, human food and processed blends are outside this route. Unverified evidence blocks applicability; no invented current local stock or pure-oats composition. This ambient route additionally requires evidence of no heating, cooling, stationary combustion or refrigerant equipment throughout the whole period and ALL direct/shared served areas, including landlord services, closed periods and temporary/standby configurations. Verify actual equipment inventories, landlord contracts/service records and interval inspections; unknown is not0. Any occurrence requires reviewed actual atomic cards and fixed quantity/attribution methods before applicability; current power_method covers electricity only and does not establish complete coverage of other utilities. The reusable class excludes rolled, crimped, pelleted, blended or human-food/seed-use oats. No brand, SKU or nominal bag fill is prescribed. Another manufacturer with the same admitted grain/state/route uses these fixed methods with its own g, actual measurements and source vectors. Define configuration g before collection by manufacturer/site/region, species/cultivar, grain/hull and cleaning/conditioning state, ingredient/additive declaration, lot, pack material/liner/closure/label, measured net wet fill/moisture, storage and acceptance specification. Any additive or mixed-feed formulation is outside this single-ingredient class. Collect actual supplier release/label, lot identity and pack BOM plus observed receiving/acceptance evidence for every g; the commercial example establishes none of these for another lot. Keep original-count Q, S/F/T/O and actual sources W/I, biological fluxes, freight and shared services separated by g, source version and period; do not average raw bags with different fills or substitute 50 lb for actual mass. Apply the existing fixed collection/allocation/normalization methods within each stratum; cross-stratum aggregation requires actual totals divided by the same final-valid service count once and disclosure of the mix. Unknown class evidence blocks applicability, unknown quantities remain missing. | un-cpc62211; un-cpc622; kbc-whole-oats |
| service_gate | service_out | Start at physical acceptance into retailer custody; end at documented customer acceptance of the same intact original bag with legible lot/date, verified declared formulation, actual net fill and recorded moisture/quality state. Qualify using supplier lot acceptance specification and actual validated sampling/test methods, not invented numeric limits. No feeding, animal nutrition result or future shelf-life guarantee is the service. Q counts distinct original_bag_ID with final-valid acceptance at cutoff. Revocation removes that ID even without physical return; purely financial adjustment with valid acceptance does not. Resale/repeated checkout/internal transfer never creates a second final service. Retain original event dates and replace the original owner/pool/version after late corrections. |  |
| pool_gate | retail | Prospectively freeze period, geography, same formulation/pack configuration and all failed/idle/closed-day cohorts in one pool. Retain zero-sale cohorts; Q=0 makes the entire pool unnormalizable. Do not erase losses by choosing only successful days. No mass or price conversion of heterogeneous bags into service count. |  |
| goods_responsibility | failed_original | For each complete original j retain W_j at supplier dispatch (actual grain/cleaning/conditioning without additives plus complete original bag manufacture/packing), and separate I_j actual inbound to receiving. Verified stage separation is mandatory for a bundled provider. Its CURRENT responsibility is one-hot: S_j+F_j+T_j+O_j=1, each value0 or1; S=finally valid original bag, F=finally failed/damaged/sacrificed or event-confirmed missing complete original, T=intact transferred responsibility with named continuation, O=pending. Replace every old owner/pool/version on status correction; do not sum old states. N_F=sum F_j whole bags; failed_original=N_F/Q expands mean_W_F=sum(F_j*W_j)/N_F once, and separate I_F=sum(F_j*I_j) is included once through freight_completion. N_F=0 requires evidenced absence and no mean calculation. Successful W_S/I_S NEVER enter incremental retail, including a completed incremental footprint. Only an explicitly separate GOODS system adds sum(S_j*W_j)/Q and sum(S_j*I_j)/Q once to its own boundary, excluding duplicates. Natural moisture/respiration shrinkage in a still-valid original leaves that original S and the GOODS system carries its entire dispatch W_j/I_j; retail retains actual handling and exterior flux. Wet/dry physical losses never split this whole-kit vector. Opened/partitioned goods require reviewed separate actual grain/package source vectors and typed Product cards before use; no arbitrary common fraction. Supplier-return T continuation cannot create a new physical exchange or manufacturing input. |  |
| physical_ledger | supplier_return; retained_failure; feed_waste | Maintain separate typed goods ledgers u=count_bags, wet_feed_kg, packaging_kg. For each u: predicted_close_u=open_u+received_u+actual_customer_returns_u+actual_supplier_returns_u+internal_in_u-internal_out_u-gross_customer_handover_u-signed_supplier_handover_u-condemned_u-sacrificed_u-confirmed_missing_u+delta_u. At whole-store rollup internal_in/out cancel by shared transfer_ID. delta_count=0; delta_pack=measured packaging state change (unknown cannot be0); delta_feed=measured same-lot moisture/dry-state mass change under moisture_method, excluding all separately recorded removals/samples. Condemned and sacrificed are exclusive full-original goods-to-held-waste events; no additional sample removal from goods after sacrifice. Held-waste predicted_close_kg=open_kg+actual_condemnation/sacrifice_carrier_kg+returned_consignment_kg-actual_dispatch_kg-confirmed_missing_waste_kg+measured_delta_held_kg; internal waste transfers cancel; measured_delta_held_kg is actual held-carrier wet-state change, excluding dispatch/returns/sample removals, and remains unknown without measured state evidence. Actual custody/removal of destructive samples stays in held-waste or an actual sample-removal destination; add that actual measured terminal term once. residual_u=observed_close_u-predicted_close_u: positive excess, negative shortage; confirmed missing with event evidence is separate from unexplained signed residual. Investigate without clamp. No-movement acceptance edit changes neither ledger. supplier_return counts the unique (original_bag_ID, signed real handover_event_ID) pair once per real original-bag movement, so repeated real movement may count again but creates no W_j. retained_failure is distinct original IDs in final external intact failed custody at cutoff, a stock-state output, not another movement. |  |
| waste_boundary | feed_waste | M_W=sum unique carrier_ID/state_ID net_kg finally actually completely treated with a matching whole-carrier complete-treatment provider, each final carrier counted once. feed_waste amount M_W/Q uses this final same-state treatment handoff boundary. Direct net consignment weighing excludes external transport container and is not reduced by stock, composition or original-source fractions. Actual complete carrier includes original feed+bag; no second component waste. All dispatch attempts/returns, including repeated movement of one carrier, are ONLY custody QA quantities. Rejection/receipt/partial processing are not full treatment; freight_completion retains all real failed/return trips and partial processing source vectors, with actual changed-state atomic cards before completeness. A status-only receipt correction replaces a record without movement. Held/confirmed-missing waste is not fictional treated output. |  |
| biological_completion | co2_air; oxygen_air; water_air; condensate | Use moisture_method for water and biology_method for actual CO2, O2 and H2O quantities throughout all actual stock exposure. Whole grains are active; original closure is not proof of sterility, constant moisture or zero respiration. Record lot/species/formulation, time, temperature/RH, insects/mould/heat/odour and supplier acceptance/expiry criteria. Actual change below/above supplier criteria is observed, never invented numerical limits. No onsite drying/fumigation/refrigeration/cleaning/open-pack selling is admitted without reviewed route extension. Natural shrinkage does not split W_j; goods_responsibility controls one-hot source state. Measurements/identifiability unknown block completeness. Collection-only scientific instrument manufacture is excluded as data-acquisition overhead; actual store production equipment/utilities remain included. |  |
| module_completion | retail |Partial core requires actual inbound/return/failure/partial-treatment freight and sources, structural/shelf/cart/checkout/actual production equipment manufacture/installation, operation, maintenance and end-of-life, digital/consumables and biological carriers. Complete incremental retail adds those modules and failed-original W/I once, NEVER successful S manufacture/inbound. Extra actual exchanges use typed atomic cards and one-process protocol views with source_ID/stage/event and fixed methods below; a missing module is incomplete. Presence/absence needs actual inspections/records, not blank or unknown0. No complete retail claim before all actual modules close. Heating/cooling/stationary combustion/refrigerant equipment remain subject to scope_gate whole-period/all-shared-area absence evidence; the electricity module is not their substitute. |  |
| module_math | all inventory rows | Keep raw source X or normalized z with original D0 in exact exchange/property/unit. Restore X=z*D0 ONLY normalized mode; raw mode X unchanged. Allocate source to measured consignment then actual original/asset owner exactly once under freight_completion, or relevant fixed method. Remove exact source_ID/stage/event/version overlaps. Add only compatible identical-exchange/property/unit raw numerators; final divide Q once. A displayed card already divided Q is restored to its source raw numerator before aggregation. Original receiving/background state revision replaces all linked original pool/version contributions, never adds a second copy. Unknown source segmentation, denominator or coverage blocks completeness. |  |
| asset_method | retail | For actual complete model/BOM asset k, measure each historical beneficiary exposure e_h: structure/shelf=served area*time, cart/checkout/powered equipment=reserved device-time. Provisional f_h,V=e_actual_h/L_expected,V; manufacturing/installation attribution=W_asset*f_h,V. At each lifetime revision replace EVERY historical allocation A_h,V with W_asset*e_actual_h/L_new,V, post delta_h=A_new-A_old to original owner/pool/version; never restart manufacturing. At retirement E=sum_all historical e_actual_h, final f_h=e_actual_h/E, replace EVERY prior f_h,V and reconcile fractions1, including closed/failed/idle beneficiaries. Maintenance actual event source and asset freight/end-of-life source have separate vectors, allocated by the same final all-history f_h for asset-wide events; measured exclusive repair event beneficiaries use actual event reserved-time/all-event-time, with documented scope, then final historical correction if coverage changes. No retirement-period residual shortcut. Operation uses power_method, not another manufacture fraction. Terminal complete-device net weighing already excludes removed parts; direct weighing and BOM reconstruction exclusive. Carrier whole net kg*final f_h once, never manufacture fraction again; a complete-contract provider requires exact model/unit/D0/stage exclusions and removes matching duplicates. |  |
| digital_method | retail | Network/source interval: R_b=X_sourceh*(endpoint_reserved_sec_b/all_endpoint_reserved_sec), where X_sourceh is actual interval source-hours times verified per-source-hour vector; all endpoints include idle/failed reservations. Basket/admin event e: R_b=X_event_e*processing_sec_b/sum_all_processing_sec_e. Capture c: frozen g_cb=actual disjoint beneficiary footprint_area*time/sum_all_footprint_area*time for timestamped capture including empty reservations; R_capture_b=sum_c actual_per_capture_vector_c*g_cb, source unit and original D0 verified. No capture production from storage totals. Storage interval t: allocate storage-only X_storage_t to capture c by actual bytes_c*retention_h_ct/sum_all(bytes*retention_h), then to original b by frozen g_cb ONCE. Direct storage-per-capture measurement and aggregate byte*time are exclusive modes per source_ID. Future retention never changes capture production or original map. Preserve capture/source/storage IDs and versions, all beneficiaries and positive measured denominators; unknown undecomposed source or maps blocks completeness. |  |
| moisture_method | failed_original; co2_air; oxygen_air; water_air; condensate | Use oven-transfer coulometric Karl Fischer water assay, not loss-on-drying. For every actual lot/state/receiving/return/cutoff stratum randomly select documented distinct sacrificial original bags, weigh calibrated complete gross kg, recover and weigh full actual body/closure/liner/label tare kg and its moisture state; derive matching unopened fill with measured tare-distribution uncertainty. Homogenize a representative sealed wet-feed portion and weigh independent sealed aliquots; oven-transfer vapor to coulometric cell. w=(titrated_water_kg-matched_empty_vial_water_kg)/aliquot_wet_kg, blank once. Fix temperature by recorded stepwise oven-temperature scan to a water-release plateau with demonstrated no decomposition/volatile interference, verified certified-water recovery and matrix spike/replicate uncertainty; store actual scan steps, chosen temperature, time-to-endpoint, endpoint drift criterion and validation, no default parameters. Water-species specificity and representativity must pass before use; otherwise unknown. D=wet_feed_kg*(1-w), not conditioned mass. Sacrificial bags each become whole-original F; samples and residual carriers retain their own actual fate/quantity once. Destructive receiving/cutoff samples are distinct paired strata, never reuse consumed aliquots; map lot/time measured gross change and water assays to delta_feed with actual pairing/recovery/uncertainty, without inferring outdoor gases. |  |
| power_method | electricity | E=3.6*(K_direct+sum K_active*d_active_b/all_d_active+sum K_idle*d_reserved_b/all_d_reserved+sum K_fixed*a_time_b/all_a_time). K are actual disjoint kWh source pools. Direct measured circuit first; active variable device pools use measured active event device-seconds; idle equipment pools use measured reserved device-seconds including failed/empty reservations; fixed facility pools use measured served area*time. Actual source classification/circuit diagram fixes pool before allocation; no reclassification to select convenient driver. Positive known all-beneficiary denominators and complete source reconciliation mandatory, including idle/closed/zero-sale periods. If source driver all0, retain the full source as unresolved until evidenced actual reservation beneficiaries; do not drop it. Meter subtraction only for physically included submeter, no subtraction from disjoint meters. |  |
| freight_completion | retail | Each real loaded leg l: activity_tkm_l=sum(consignment_gross_kg_l/1000*distance_km_l), vehicle tare excluded; apply verified matching loaded-leg provider vector per tkm. Each actual empty leg: vehicle_km_l*provider_empty_per_vehiclekm. Each powered stationary idle interval: idle_h_l*provider_idle_per_vehicleh. alpha_empty_or_idle_c=reserved_vehicle_capacity_duration_c/all_reserved_vehicle_capacity_duration; R_c=R_source*alpha_c once, then R_j=R_c*consignment_to_original_share_j once. Three scopes are disjoint; if actual complete provider already includes an observed empty/idle stage, preserve contract and remove that exact second source, not drop the physical evidence. Loaded source vector R_l is allocated to consignment c by m_c*d_l/sum_all(m*d_l) ONLY after actual mass-capacity binding evidence; volume-capacity binding requires actual occupied loaded-volume*distance driver instead and matching provider capacity basis fixed from vehicle manifest, never modeller choice. Unknown binding/positive all-beneficiary denominator/provider scope is incomplete. Empty/idle source allocates by measured reserved vehicle-capacity*duration for all causal trip beneficiaries including failed/unused reservations, source->consignment shares sum1. Then consignment->original j share=gross_j/sum_all_gross for actual homogeneous original bags; if mixed dimensional load, use same proven occupied-capacity basis. Preserve carrier and consignment and original_ID separately. Original I_j follows one-hot goods_responsibility: I_F retail once, I_S GOODS only, I_T continuing receiver, I_O pending. Retail-initiated return/failure trips allocate to original service owner once irrespective S/F/T; asset transport uses asset_method lifetime beneficiaries; partial-treatment raw source vectors go by actual consignment/provider quantity to original carrier owner once. All failed/repeated real trips remain measured even if no final treatment. |  |
| consumable_method | retail |Every actual paper/cleaner/container source s has separate actual whole object/formulation W_s at dispatch, I_s inbound, measured source receipt quantity G_s in its own kg or complete-container count and persistent source_portion_ID. Paper first-use event j includes disjoint actual line rectangles (including failed/blank lines) plus exclusive/shared blank-cut area outside rectangles only; allocated paper sourcekg_j=actual_used_net_paperkg_j*area_bj/all_area_j, sum all areas reconciles actual paper. Actual cores/wrapping separate; coating stays paper. Cleaner first-use withdrawal sourcekg_bj=measured_original_formulation_withdrawal_kg_j*actual_cleaned_area_bj/all_cleaned_area_j; pre-use losses are separate measured sourcekg, owner is actual reserved storage area*time pool. Neither rinse-water nor dirt is original formulation kg. Source states unused_sealed/opened_residue/solution/film/tool/held_waste and cumulative final exports are exclusive current original-source portions; every transition replaces state, sum_current+sum_final=original_received, unknown not renormalized. First-use and pre-loss manufacturing/inbound ownership G_b/G_s assigned once; later rinse/film/tool transfers preserve original owner, no second W/I. Each complete disposable original container has separate actual count and full body/closure/liner/label BOM; W_container/I_container follows actual first-open beneficiary event by cleaned area shares (paper container by actual first-use paper-event shares), not formulationkg fraction. Reusable container follows asset_method. Actual complete service contracts may replace components only with verified same whole object/scope/unit/D0 and stage/event overlap removal. Every actual carrier dispatch/treatment follows waste_boundary; original sourcekg inside a carrier is distinct from whole wet carrierkg and provider consignmentkg. Add actual typed atomic rows with these fixed protocols before completeness; no undefined consumables selector. For each container_ID, first_open_event_ID and before_first_open_loss_event_ID are mutually exclusive. If the complete disposable original container is lost/damaged before first opening, attribute its whole W_container/I_container once by actual reserved-storage beneficiary share reserved_storage_area_time_b/all_reserved_storage_area_time, requiring a positive all-beneficiary denominator and event evidence. Damage after first use retains original ownership and adds only actual carrier/handling, never new manufacture/inbound. Current container_owner_state/version replaces history; manufacture/inbound assigned once per container, pending remains unresolved rather than0. |  |
| biology_method | co2_air; oxygen_air; water_air; condensate |Fixed full-exposure mode, no sampled-chamber extrapolation: log each actual original bag entry/exit/time/lot/state and instrument ALL actual stock-hours in two nonoverlapping control volumes nested (bag-stock, its air and its capture stocks) and room_only (remaining room air, capture and liquid stocks); the selected outer boundary is their union against actual outdoors through receiving/holding/handover/return/cutoff including actual retained failed/held-waste custody until final removal. Gaps or changed enclosure temperature/RH/pressure/handling not representative of actual stock block completeness. Measure calibrated absolute dry-gas mass-flow kg/h and species mass fractions for CO2/O2, plus H2O humidity-derived waterkg/h using actual pressure/temperature/humidity and validated calibration; wet-flow to dry-flow conversion uses measured water once, species_i_kg_h=drygas_kg_h*dry_species_massfraction_i; waterkg_h=measured_wetgas_kg_h-measured_drygas_kg_h, not the dry-gas species fraction. Cover ALL inlet/outlet/leak paths and initial/final air, captured species, whole condensate/liquid stocks. Matched empty bag-stock control retains identical air paths and measured blank-flow/state, never an assumed0. For i=CO2/O2/H2O, J_nested_loaded_i=sum_out kg_h-sum_in kg_h; J_nested_empty_i analogous from distinct matched empty control. Internal generation G_i=integral(J_nested_loaded_i-J_nested_empty_i)dt+nested_delta_air_i+nested_delta_capture_i+nested_nonair_to_room_i-room_only_nonair_to_nested_i+nested_nonair_to_exterior_i-exterior_nonair_to_nested_i; nested stock/nonair boundary terms are loaded-minus-matched-empty ONCE, never subtracted again. O2 consumption is -G_O2 if proven. Integrate each measured actual stock interval duration_h once; bag stock sets map by actual original_ID and measured complete-stock hours, no count/mass scaling or multiplying residence again. Internal G is NOT exterior emission. Independently measure actual outer room/outdoor absolute species/tracer flux y and air/capture/liquid stock terms; freeze all actual independent source profiles A and covariance C, use x=(A^T C^-1 A)^-1 A^T C^-1 y with full-rank/conditioning/recovery validation. Source vectors include actual non-goods sources, backgrounds and complete route; subtract matched outer instrument blank only in forming y ONCE, represent actual ambient background in its measured A source column, never subtract nested empty control or ambient background again from x. Actual grain-origin signed exterior air quantity Exterior_i=sum intervals x_grain*measured_species_to_tracer_i*duration_h, positive outward. Outer nonair net export outer_nonair_net_export_i=nested_nonair_to_exterior_i+room_only_nonair_to_exterior_i-exterior_nonair_to_nested_i-exterior_nonair_to_room_only_i. For independent union QA define grain_attributed_union_delta_stock_i and grain_attributed_outer_nonair_net_export_i from separately measured matched counterfactual/source-resolved nested and room_only stocks and nonair flows. The nested terms in G_i already contain their one matched-empty correction; never apply it again. Room_only inventories and outer nonair flows must exclude separately identified ambient/non-grain contributions using independent source observations and the same validated source attribution, not total room stocks or an invented zero. Reconcile G_i=Exterior_i+grain_attributed_union_delta_stock_i+grain_attributed_outer_nonair_net_export_i in matching kg species and common start/end stock cohort; carry any earlier/later cohort stocks explicitly. A stock/export source attribution that is not identifiable leaves closure incomplete; never fit stock terms to force this equality. Nested and room_only stocks are disjoint; record both sides of identical internal transfers with internal_transfer_ID and cancel them. Only crossing the selected union outer boundary is external export; internal capture transfer is not exterior removal. This equality is independent QA only: NEVER deduct any nested/room_only stock or capture again from measured Exterior_i, including a second nested-capture subtraction. Actual condensate and captured whole carrier are not also atmospheric H2O. Exterior_CO2>0 gives C_ENV=Exterior_CO2; Exterior_H2O>0 gives H_ENV=Exterior_H2O; proven Exterior_O2<0 gives O_ENV=-Exterior_O2 as a positive environmental resource input, not unresolved negative emission. Actual reverse CO2/H2O uptake or actual outward oxygen requires a separately reviewed direction-matching elementary card; nonidentifiable/unmeasured flux remains unknown, never zero clamp/automatic credit. All constants/assay relationships/stock corrections measured; no default biological rate. Internal capture transfers change the two disjoint control-volume stocks only, never also exterior export or leak. Whole wet condensate carrierkg and contained water-specieskg are separate; condensate_water_fraction uses independently spike/blank-validated coulometric KF for that actual liquid matrix, water-species export=measured carrierkg*measured water_fraction once, never another formulation share; sampling/stocks remain distinct from final treated netkg. |  |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| retail | Original-bag specialist counter retail | required | Only after scope_gate verified | Partial incremental service | service_out |

### Process: Original-bag retail (`retail`)

#### Inputs

##### Product flows

###### Alternating-current electricity at store meter (`electricity`)

Actual imported electrical energy for this retail pool; retains failures and idle reservations.

- Selected flow: Electricity, alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` / MJ
- Amount rule: E/Q
- Value mode: calculated_value
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: calculated_from_collection
- Collection protocol: cp_power

###### Original complete bag of whole-oat horse feed assigned to failed goods (`failed_original`)

Complete failed-original manufacture coupling, not a second physical receipt. N_F whole bags/Q times mean_W_F once; I_F separately once via freight_completion; successful S excluded.

- Selected flow: Original complete bag of whole-oat horse feed assigned to failed goods
- Flow property / unit: Number of items / Item(s)
- Amount rule: N_F/Q
- Value mode: calculated_value
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: calculated_from_collection
- Collection protocol: cp_goods

##### Elementary flows

###### Oxygen taken up from ambient outside air (`oxygen_air`)

Actual measured exterior oxygen resource input, not purchased oxygen/air product and not internal room consumption inferred as environment uptake.

- Selected flow: oxygen `e2fb04b0-6555-11dd-ad8b-0800200c9a66`
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- Amount rule: O_ENV/Q
- Value mode: calculated_value
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: calculated_from_collection
- Collection protocol: cp_biology

#### Outputs

##### Product flows

###### Counter retail service for one finally accepted original bag of whole-oat horse feed (`service_out`)

One defined service, not merchandise production, bag mass or nutritional outcome.

- Selected flow: Counter retail service for one finally accepted original bag of whole-oat horse feed
- Flow property / unit: Number of items / Item(s)
- Amount rule: 1 Item(s)
- Value mode: calculated_value
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: calculated_from_collection
- Collection protocol: cp_goods

###### Intact original whole-oat horse-feed bag physically returned to supplier (`supplier_return`)

Actual unique signed handover_event_ID counts real intact-bag movements; repeated real movement of one original may count again but creates no W_j/I_j; no-movement edits excluded.

- Selected flow: Intact original whole-oat horse-feed bag physically returned to supplier
- Flow property / unit: Number of items / Item(s)
- Amount rule: N_T/Q
- Value mode: calculated_value
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: calculated_from_collection
- Collection protocol: cp_goods

###### Intact original whole-oat horse-feed bag retained externally after failed acceptance (`retained_failure`)

Actual distinct-original external intact failed custody at cutoff, a stock-state not another movement; failed acceptance is not automatically shop waste. Record recipient/state and W_j/I_j owner.

- Selected flow: Intact original whole-oat horse-feed bag retained externally after failed acceptance
- Flow property / unit: Number of items / Item(s)
- Amount rule: N_R/Q
- Value mode: calculated_value
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: calculated_from_collection
- Collection protocol: cp_goods

##### Waste flows

###### Wet discarded complete whole-oat feed bag including original packaging (`feed_waste`)

Unique same-state actual final fully treated whole-carrier netkg with matching full-treatment provider. All dispatch/returns only custody QA; actual failed freight/partial processing separately follows fixed modules.

- Selected flow: Wet discarded complete whole-oat feed bag including original packaging
- Flow property / unit: Mass / kg
- Amount rule: M_W/Q
- Value mode: calculated_value
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: calculated_from_collection
- Collection protocol: cp_waste

##### Elementary flows

###### Carbon dioxide transferred to outside air from stored whole-oat feed (`co2_air`)

Measured actual outer-boundary attributable CO2 mass; internal chamber generation alone is not an exterior transfer. Actual origin/compartment must be verified before binding.

- Selected flow: Carbon dioxide transferred to outside air from stored whole-oat feed
- Flow property / unit: Mass / kg
- Amount rule: C_ENV/Q
- Value mode: calculated_value
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: calculated_from_collection
- Collection protocol: cp_biology

##### Elementary flows

###### Water vapor transferred to outside air from stored whole-oat feed (`water_air`)

Measured actual airborne exterior water mass only; actual captured condensate/stock excluded once, never inferred from wet weight loss.

- Selected flow: water vapour `fe0acd60-3ddc-11dd-ac04-0050c2490048`
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- Amount rule: H_ENV/Q
- Value mode: calculated_value
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: calculated_from_collection
- Collection protocol: cp_biology

##### Waste flows

###### Whole liquid condensate carrier collected from whole-oat storage air (`condensate`)

Actual whole wet liquid carrier including captured matter; unique final fully treated net kg with matching carrier/provider. Generation/held stock are separate QA, not fictional dispatch. No second contained-water elementary output.

- Selected flow: Whole liquid condensate carrier collected from whole-oat storage air
- Flow property / unit: Mass / kg
- Amount rule: L_ENV/Q
- Value mode: calculated_value
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: calculated_from_collection
- Collection protocol: cp_biology

## 7. Allocation and Co-product Handling

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| alloc_fixed | all inventory rows | Direct subdivision first, then fixed power_method/freight_completion/asset_method/digital_method/consumable_method. Retain complete raw source and original owner. Positive measured denominators include all beneficiaries/empty/failure. Unknown is not0, no renormalization to hide it. Original responsibility is current one-hot S/F/T/O; physical transfer creates no W/I; incremental retail excludes successful W_S/I_S. |  |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_goods | retail | service_out; failed_original; supplier_return; retained_failure | Original states and typed physical ledger | original_bag_ID; supplier_label; species; formulation; lot; gross_kg; bag_tare_kg; wet_feed_kg; packaging_kg; water_fraction; assay_ID; sample_ID; sacrifice_ID; open_u; received_u; actual_customer_returns_u; actual_supplier_returns_u; internal_in_u; internal_out_u; transfer_ID; gross_customer_handover_u; signed_supplier_handover_u; handover_event_ID; condemned_u; sacrificed_u; confirmed_missing_u; delta_u; observed_close_u; final_custody; recipient; acceptance_ID; status; cutoff; S_j; F_j; T_j; O_j; W_j; I_j; owner_pool_version | At every receipt/movement/state change/cutoff scan original and independent event IDs; measure count/wet-feedkg/packagingkg under goods_responsibility/physical_ledger/calc_goods, confirmed missing needs event evidence. Water/tare via cp_moisture; acceptance edit creates no movement, current one-hot state replaces history. | Item(s); kg | Every event/interval/cutoff | Complete original history/full pool | Actual all sources/beneficiaries | per reference flow | Original contracts/records, calibration, state replacement/full reconciliation |
| cp_power | retail | electricity | Disjoint power source pools | K_direct; K_active; K_idle; K_fixed; d_active_b; all_d_active; d_reserved_b; all_d_reserved; a_time_b; all_a_time; meter_ID; circuit_boundary; source_ID; timestamp; Q; owner_pool_version | Calibrated meters and circuit map freeze direct/active/idle/fixed pools; collect actual active device-seconds/reserved device-seconds/served-area*time and all beneficiaries; power_method, unknown not0. | kWh; s; m2*h | Every event/interval/cutoff | Complete original history/full pool | Actual all sources/beneficiaries | per reference flow | Original contracts/records, calibration, state replacement/full reconciliation |
| cp_waste | retail | feed_waste | Unique final full treatment and physical custody ledger | carrier_ID; state_ID; consignment_ID; attempt_ID; original_bag_ID; actual_dispatch_kg; returned_consignment_kg; unique_final_treated_net_kg; provider_scope; full_treatment_completion; open_kg; condemnation_carrier_kg; sacrifice_carrier_kg; sample_removal_kg; observed_close_kg; confirmed_missing_waste_kg; measured_delta_held_kg; recipient; timestamp; owner_pool_version | For every actual dispatch/return weigh matching-tare netkg, retain carrier/state/consignment/attempt IDs and full treatment evidence. Under waste_boundary/calc_waste only unique final fully treated netkg is M_W; all movements reconcile physical_ledger, confirmed missing separate. | kg | Every event/interval/cutoff | Complete original history/full pool | Actual all sources/beneficiaries | per reference flow | Original contracts/records, calibration, state replacement/full reconciliation |
| cp_completion | retail | electricity; failed_original; service_out; supplier_return; retained_failure; feed_waste | Original source and fixed module ledger |source_ID; source_version; stage; event_ID; owner_pool_version; unit; property; X; z; D0; Q; consignment_ID; carrier_ID; original_bag_ID; asset_ID; distance_km_l; loaded_gross_kg; vehicle_km_l; idle_h_l; provider_loaded_per_tkm; provider_empty_per_vehiclekm; provider_idle_per_vehicleh; capacity_binding; occupied_capacity; all_occupied_capacity; reserved_vehicle_capacity_duration; all_reserved_vehicle_capacity_duration; source_to_consignment_share; consignment_to_original_share; e_actual_h; L_expected; E_all_actual; A_old; A_new; delta_h; source_hours; endpoint_reserved_sec_b; all_endpoint_reserved_sec; processing_sec_b; all_processing_sec; capture_ID; footprint_area_time_b; all_footprint_area_time; g_cb; actual_per_capture_vector; bytes_c; retention_h_ct; all_bytes_time; G_s; source_portion_ID; original_formulation_withdrawal_kg; actual_cleaned_area_b; all_cleaned_area; actual_used_net_paperkg; line_area_b; all_line_blank_cut_area; first_open_event_ID; original_container_count; pre_use_loss_kg; unused_sealed; opened_residue; solution; film; tool; held_waste; cumulative_final_exports; presence_record; container_ID; first_open_event_ID; before_first_open_loss_event_ID; container_owner_state; reserved_storage_area_time_b; all_reserved_storage_area_time; whole_period_climate_absence_evidence; all_direct_shared_service_areas; landlord_service_record; closed_temporary_standby_record; heating_cooling_combustion_refrigerant_inspection | Every source/interval/event collects actual typed vector/contract/original denominator/all-beneficiary drivers; apply module_math/freight_completion/asset_method/digital_method/consumable_method/calc_completion without downstream choice. | kg; MJ; tkm; vehiclekm; vehicleh; h; s; m2*h; byte*h | Every event/interval/cutoff | Complete original history/full pool | Actual all sources/beneficiaries | per reference flow | Original contracts/records, calibration, state replacement/full reconciliation |
| cp_moisture | retail | failed_original; co2_air; oxygen_air; water_air; condensate | Water-specific oven coulometric KF and paired strata | source_ID; source_version; stage; event_ID; owner_pool_version; unit; property; X; z; D0; Q; lot; state; receiving_return_cutoff_stratum; selection_frame; random_selection_record; independent_sacrificial_original_ID; sample_ID; paired_stratum_ID; gross_kg; recovered_complete_tare_kg; tare_moisture_state; tare_distribution_uncertainty; wet_feed_kg; sealed_aliquot_wet_kg; titrated_water_kg; matched_empty_vial_water_kg; oven_scan_steps; chosen_oven_temperature; time_to_endpoint; endpoint_drift_criterion; certified_water_recovery; matrix_spike; replicate_uncertainty; interference_validation; sample_recovery; water_fraction; D; delta_feed; actual_sample_destination | At each lot/receiving/return/cutoff apply moisture_method: independent random sacrificial bags/aliquots, actual oven scan, blank once, recovery/interference/endpoint validation; no loss-on-drying or nominal fill. | kg; water mass fraction | Every actual lot/state/stratum | Full pool and paired actual intervals | Actual lots and independent analytical samples | per reference flow | Tare/scale calibration, KF water-specific validation, actual random frame/all sample fates |
| cp_biology | retail | co2_air; oxygen_air; water_air; condensate | Full-exposure CO2/O2/H2O and actual exterior control-volume ledger | source_ID; source_version; stage; event_ID; owner_pool_version; unit; property; X; z; D0; Q; original_bag_ID; actual_stock_set_ID; custody_interval_ID; entry_time; exit_time; duration_h; nested_control_volume_ID; room_only_control_volume_ID; selected_outer_union_boundary_ID; instrument_ID; state_ID; matched_empty_ID; inlet_path_ID; outlet_path_ID; leak_path_ID; measured_wetgas_kg_h; measured_drygas_kg_h; dry_species_massfraction_i; temperature; pressure; humidity; J_nested_loaded_i; J_nested_empty_i; nested_delta_air_i; nested_delta_capture_i; nested_nonair_to_room_i; room_only_nonair_to_nested_i; nested_nonair_to_exterior_i; exterior_nonair_to_nested_i; room_only_delta_air_i; room_only_delta_capture_i; room_only_nonair_to_exterior_i; exterior_nonair_to_room_only_i; outer_nonair_net_export_i; internal_transfer_ID; G_i; outer_absolute_species_flux; outer_tracer_flux; outer_instrument_blank; stock_counterfactual_ID; stock_source_attribution; grain_attributed_union_delta_stock_i; grain_attributed_outer_nonair_net_export_i; common_stock_cohort_ID; A; C; y; x; species_to_tracer_i; Exterior_i; Exterior_O2; Exterior_CO2; Exterior_H2O; condensate_wet_kg; condensate_water_fraction; collector_stock_kg; unique_final_treated_net_kg; carrier_ID; provider_scope; uncertainty; identifiability_validation |Under biology_method/calc_biology measure full actual stock time/all gas paths/air/capture/liquid stocks, independent matched empty control and exterior source matrix. Absolute mode only, internal G not exterior flux; gaps/nonidentifiability not0. Record nested/room_only independent IDs/stocks and internal transfer_ID; only union outer crossing is export. Proven measured Exterior_O2<0 yields O_ENV=-Exterior_O2 positive input; independent closure never subtracts capture again. | kg species; kg/h; h; gas mass fraction | Continuous full actual exposure and each carrier event | Receiving through cutoff/full pool/returned exposure | Nested stock/room and actual outdoor boundary | per reference flow | Flow/composition calibration, recovery, rank/conditioning, independent blank, all stocks/final treatment evidence |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| calc_service | service_out | Q=count distinct original_bag_ID whose acceptance is final-valid; service_out=Q/Q=1 Item(s) per reference flow. Replace revocation statuses; do not subtract them again. | original_bag_ID; acceptance_ID; status; cutoff; owner_pool_version; cp_goods | Q and one service |  |
| calc_power | electricity | Use power_method: E=3.6*(K_direct+sum K_active*d_active_b/all_d_active+sum K_idle*d_reserved_b/all_d_reserved+sum K_fixed*a_time_b/all_a_time), then E/Q once; disjoint measured pools and positive complete all-beneficiary drivers. | K_direct; K_active; K_idle; K_fixed; d_active_b; all_d_active; d_reserved_b; all_d_reserved; a_time_b; all_a_time; meter_ID; circuit_boundary; source_ID; timestamp; Q; owner_pool_version; cp_power | E raw MJ; E/Q |  |
| calc_goods | failed_original; supplier_return; retained_failure | N_F=sum_j F_j whole original bags under current one-hot states. N_T=count unique (original_bag_ID, signed real handover_event_ID), each real original-bag physical movement once, not a multi-bag basket event, including repeated actual movement; no new manufacturing. N_R=count distinct original_bag_ID in final external intact failed custody at cutoff, stock-state not extra movement. Divide each numerator Q once; W_j/I_j follow goods_responsibility. | original_bag_ID; supplier_label; species; formulation; lot; gross_kg; bag_tare_kg; wet_feed_kg; packaging_kg; water_fraction; assay_ID; sample_ID; sacrifice_ID; open_u; received_u; actual_customer_returns_u; actual_supplier_returns_u; internal_in_u; internal_out_u; transfer_ID; gross_customer_handover_u; signed_supplier_handover_u; handover_event_ID; condemned_u; sacrificed_u; confirmed_missing_u; delta_u; observed_close_u; final_custody; recipient; acceptance_ID; status; cutoff; S_j; F_j; T_j; O_j; W_j; I_j; owner_pool_version; cp_goods | N_F raw whole bags; N_T actual handover events; N_R cutoff original bag count |  |
| calc_waste | feed_waste | M_W=sum unique carrier_ID/state_ID unique_final_treated_net_kg with matching complete-treatment provider; no stock/composition/source-share subtraction. actual_dispatch_kg/returned_consignment_kg only stock QA; rejected/partial/failed-return sources retained under waste_boundary and freight_completion. Residuals and confirmed missing follow physical_ledger. | carrier_ID; state_ID; consignment_ID; attempt_ID; original_bag_ID; actual_dispatch_kg; returned_consignment_kg; unique_final_treated_net_kg; provider_scope; full_treatment_completion; open_kg; condemnation_carrier_kg; sacrifice_carrier_kg; sample_removal_kg; observed_close_kg; confirmed_missing_waste_kg; measured_delta_held_kg; recipient; timestamp; owner_pool_version; cp_waste | M_W unique actual fully-treated raw kg; M_W/Q |  |
| calc_state | all inventory rows | D=wet_feed_kg*(1-water_fraction) under moisture_method. delta_feed uses measured paired same-lot/state change with independent destructive samples/recovery; it is not a species exterior flux. Every original current S_j/F_j/T_j/O_j is one-hot0/1, sum1, replacing history, never cumulative fractions. Natural shrinkage of valid S does not split W_j/I_j. | source_ID; source_version; stage; event_ID; owner_pool_version; unit; property; X; z; D0; Q; lot; state; receiving_return_cutoff_stratum; selection_frame; random_selection_record; independent_sacrificial_original_ID; sample_ID; paired_stratum_ID; gross_kg; recovered_complete_tare_kg; tare_moisture_state; tare_distribution_uncertainty; wet_feed_kg; sealed_aliquot_wet_kg; titrated_water_kg; matched_empty_vial_water_kg; oven_scan_steps; chosen_oven_temperature; time_to_endpoint; endpoint_drift_criterion; certified_water_recovery; matrix_spike; replicate_uncertainty; interference_validation; sample_recovery; water_fraction; D; delta_feed; actual_sample_destination; S_j; F_j; T_j; O_j; W_j; I_j; cp_moisture; cp_goods | D kg dry matter; measured delta_feed kg; one-hot original responsibility |  |
| calc_biology | co2_air; oxygen_air; water_air; condensate | Follow biology_method fixed full exposure: G_i=integral(J_nested_loaded_i-J_nested_empty_i)dt+nested_delta_air_i+nested_delta_capture_i+nested_nonair_to_room_i-room_only_nonair_to_nested_i+nested_nonair_to_exterior_i-exterior_nonair_to_nested_i, each nested matched-empty correction once. Exterior x=(A^T C^-1 A)^-1 A^T C^-1 y, outer_instrument_blank once in y, background in A column, no second nested blank. Exterior_i=sum intervals x_grain*species_to_tracer_i*duration_h, positive outward. Independent union QA follows biology_method; disjoint-control-volume stocks and cancelling internal transfers are NEVER deducted again from measured Exterior_i. C_ENV=Exterior_CO2 when proven>0; H_ENV=Exterior_H2O when proven>0; O_ENV=-Exterior_O2 when proven<0 is a positive environmental input, not unresolved negative emission. Reverse CO2/H2O or outward oxygen requires new matching-direction card; nonidentifiable/unmeasured flux not zero-clamped/credited. L_ENV is whole-carrier unique final fully-treated netkg, not its water-species amount; each card raw numerator/Q once. | source_ID; source_version; stage; event_ID; owner_pool_version; unit; property; X; z; D0; Q; original_bag_ID; actual_stock_set_ID; custody_interval_ID; entry_time; exit_time; duration_h; nested_control_volume_ID; room_only_control_volume_ID; selected_outer_union_boundary_ID; instrument_ID; state_ID; matched_empty_ID; inlet_path_ID; outlet_path_ID; leak_path_ID; measured_wetgas_kg_h; measured_drygas_kg_h; dry_species_massfraction_i; temperature; pressure; humidity; J_nested_loaded_i; J_nested_empty_i; nested_delta_air_i; nested_delta_capture_i; nested_nonair_to_room_i; room_only_nonair_to_nested_i; nested_nonair_to_exterior_i; exterior_nonair_to_nested_i; room_only_delta_air_i; room_only_delta_capture_i; room_only_nonair_to_exterior_i; exterior_nonair_to_room_only_i; outer_nonair_net_export_i; internal_transfer_ID; G_i; outer_absolute_species_flux; outer_tracer_flux; outer_instrument_blank; stock_counterfactual_ID; stock_source_attribution; grain_attributed_union_delta_stock_i; grain_attributed_outer_nonair_net_export_i; common_stock_cohort_ID; A; C; y; x; species_to_tracer_i; Exterior_i; Exterior_O2; Exterior_CO2; Exterior_H2O; condensate_wet_kg; condensate_water_fraction; collector_stock_kg; unique_final_treated_net_kg; carrier_ID; provider_scope; uncertainty; identifiability_validation; cp_biology | C_ENV kg CO2; O_ENV kg O2; H_ENV kg H2O to air; L_ENV whole condensate kg |  |
| calc_completion | all inventory rows | Restore normalized external X=z*D0 only in that mode, retain raw X otherwise. Apply freight_completion/power_method/asset_method/digital_method/consumable_method fixed drivers and original owners; compatible raw sum after exact source/stage/event/version deduplication, final Q once. I_F included once; I_S/W_S excluded from incremental retail. |source_ID; source_version; stage; event_ID; owner_pool_version; unit; property; X; z; D0; Q; consignment_ID; carrier_ID; original_bag_ID; asset_ID; distance_km_l; loaded_gross_kg; vehicle_km_l; idle_h_l; provider_loaded_per_tkm; provider_empty_per_vehiclekm; provider_idle_per_vehicleh; capacity_binding; occupied_capacity; all_occupied_capacity; reserved_vehicle_capacity_duration; all_reserved_vehicle_capacity_duration; source_to_consignment_share; consignment_to_original_share; e_actual_h; L_expected; E_all_actual; A_old; A_new; delta_h; source_hours; endpoint_reserved_sec_b; all_endpoint_reserved_sec; processing_sec_b; all_processing_sec; capture_ID; footprint_area_time_b; all_footprint_area_time; g_cb; actual_per_capture_vector; bytes_c; retention_h_ct; all_bytes_time; G_s; source_portion_ID; original_formulation_withdrawal_kg; actual_cleaned_area_b; all_cleaned_area; actual_used_net_paperkg; line_area_b; all_line_blank_cut_area; first_open_event_ID; original_container_count; pre_use_loss_kg; unused_sealed; opened_residue; solution; film; tool; held_waste; cumulative_final_exports; presence_record; cp_completion; container_ID; first_open_event_ID; before_first_open_loss_event_ID; container_owner_state; reserved_storage_area_time_b; all_reserved_storage_area_time; whole_period_climate_absence_evidence; all_direct_shared_service_areas; landlord_service_record; closed_temporary_standby_record; heating_cooling_combustion_refrigerant_inspection | Compatible raw completion vectors; once-Q incremental retail excluding successful goods |  |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| quality_complete | all inventory rows | Every actual source/event needs complete raw fields, uncertainty and responsible owner. Unknown is not zero. Missing identity, field quantity, presence/absence, attribution/provider/biological evidence blocks complete reporting. Scientific approval independent of schema, fingerprints and translation alignment. | Original records, calibrations, all-source reconciliations and independent review |
| quality_bilingual | all inventory rows | Match both languages for process/direction/type/object/state/property/unit/formula/Q/conditions/negation/exceptions and all linked IDs. Candidate identities are unbound; binding requires actual official original response with integrity hash, observed public state, bilingual official name, type, property/unit chain and compartment. | Original identity response and row-specific closure; bilingual semantic review |

## 9. Validation Rules

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| validate_gate | all inventory rows | Enforce every boundary/state/quantity/original/module method; current each original S/F/T/O is0/1 and sums1; Q>0; source stage/event deduplicated then raw numerator/Q once. Typed stock confirmed missing and signed residual separate. feed_waste/condensate only unique same-state actual final fully treated netkg. Internal G is not exterior flux; water/gases/carriers disjoint. Incremental retail includes I_F once, excludes W_S/I_S. Unknown quantity/identity/exterior flux/positive denominator/full provider or missing extension is incomplete. |  |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Candidate partial incremental retail service methodology |
| downstream_use | Complete incremental retail adds actual modules and failed-goods W_F/I_F once, NEVER successful W_S/I_S. Only a separately declared GOODS system adds actual S once within its own named boundary with original-source deduplication. |
| allowed_use | Qualified specialist counter route only |
| excluded_use | Entire CPC leaf, online/wholesale, nutrition or complete footprint without completion |
| required_metadata | All qualifiers, original source/owner/pool/version, route and provider scopes |
| required_quality_disclosure | Unbound identities, actual evidence gaps, uncertainty, partial scope and independent review status |
| update_trigger | Actual formulation/pack/state/route changes, late return, revised lifetime or source/provider evidence |

## 11. Data Sources

| source_id | Type | Reference | Use |
| --- | --- | --- | --- |
| un-cpc622 | official_guidance | UN CPC3.0 group622, https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/622 | Narrow related-goods range and staff/owner assistance; actual premises evidence required |
| un-cpc62211 | official_guidance | UN CPC3.0 subclass62211, https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/62211 | Classification context: 011/014/015/016/017/018/0191/0192/0194/233; narrower route only |
| kbc-whole-oats | web_evidence | KBC Horse Supplies, Whole Oats - 50 lbs, SKU61-608T, https://kbchorsesupplies.com/whole-oats-50-lbs/ | Actual commercial whole-oats candidate and horse-supply channel; no proof of species, formulation, bag BOM, current lot or counter transaction |
