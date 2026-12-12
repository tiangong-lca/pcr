---
pcr_id: pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.specialized-store-retail-trade-services-of-agricultural-lawn-and-garden-machinery-and-e-8d7a57cf
language: en-US
status: candidate
sync_with: pcr.zh-CN.md
---

# Incremental specialist-store counter retail of factory-boxed corded rotary walk-behind electric lawnmower kits

## 1. Scope and Applicability

This cross-brand category covers new, complete manufacturer-boxed, mains-corded, wheeled rotary lawnmower kits controlled by an operator walking behind, sold originally over a specialist physical-store counter to a final consumer. Mains supply, rotary cutting, pedestrian operation and complete original-box state define the equipment and handover class; no brand, model, country voltage, motor rating, blade width, nominal weight, grassbox size or manual edition is a universal admission limit. g is the actual manufacturer/model/article/country/plug/control/drive/blade/body/material/BOM/packing/manual-revision configuration of one field dataset, not a brand eligibility rule. Keep every originally supplied component and original protective packing together as that one complete g: body, blade, motor/control/lead, handles, collection or mulching parts, fasteners and instructions only as actually supplied by that original manufacturer. Collector or cable accessories are not presumed universal. Stratify results by actual g and supplier gate; do not claim mowing-performance or mass equivalence across configurations. The box may require customer assembly after sale; this retail service certifies neither assembly nor powered performance. Exclude battery-only, petrol/combustion, robotic, ride-on, cylinder/reel or nonwheeled hover mowers and loose parts, as these have a different equipment/source boundary. Preserve the original incremental-service boundary: normal finally supplied S goods manufacture/first inbound remain outside this service; restore retailer-responsible condemned/lost F originals under source_responsibility, not a goods-inclusive 624 route.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.specialized-store-retail-trade-services-of-agricultural-lawn-and-garden-machinery-and-e-8d7a57cf |
| classification_refs | CPC 3.0 62286; narrower |
| covered_products | This cross-brand category covers new, complete manufacturer-boxed, mains-corded, wheeled rotary lawnmower kits controlled by an operator walking behind, sold originally over a specialist physical-store counter to a final consumer. Mains supply, rotary cutting, pedestrian operation and complete original-box state define the equipment and handover class; no brand, model, country voltage, motor rating, blade width, nominal weight, grassbox size or manual edition is a universal admission limit. g is the actual manufacturer/model/article/country/plug/control/drive/blade/body/material/BOM/packing/manual-revision configuration of one field dataset, not a brand eligibility rule. Keep every originally supplied component and original protective packing together as that one complete g: body, blade, motor/control/lead, handles, collection or mulching parts, fasteners and instructions only as actually supplied by that original manufacturer. Collector or cable accessories are not presumed universal. Stratify results by actual g and supplier gate; do not claim mowing-performance or mass equivalence across configurations. The box may require customer assembly after sale; this retail service certifies neither assembly nor powered performance. Exclude battery-only, petrol/combustion, robotic, ride-on, cylinder/reel or nonwheeled hover mowers and loose parts, as these have a different equipment/source boundary. Preserve the original incremental-service boundary: normal finally supplied S goods manufacture/first inbound remain outside this service; restore retailer-responsible condemned/lost F originals under source_responsibility, not a goods-inclusive 624 route. |
| excluded_products | Start at the specialist store receiving gate with individually identified complete original boxes; end at documented physical counter handover and payment acceptance by a final consumer. Include receiving, storage, advice, stock control, checkout, electronic receipt, returns, refusals, quarantine, losses and disposition attributable to that service. Exclude internet/mail order, wholesale/onward-resale acquisition, hire, used goods, parts-only sales, store assembly, energised demonstrations, commissioning, modifications, repair, mowing and customer travel after/before the store gate. A later qualifying final-consumer resale of the same original is eligible if every original state and acceptance condition still holds; preserve its history. Retailer delivery is excluded from this route. |
| representative_product | One complete g-stratified original factory-boxed mains-corded wheeled rotary pedestrian lawnmower kit; actual manufacturer configuration and supplied BOM, no universal brand/specification |
| production_route | Original-box receiving, store storage, electronic checkout and counter pickup without assembly/energising |
| market_state | New complete original closed factory box and actual g-specific supplier packing declaration; no retail assembly, energising or delivery |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Specialist-store final-consumer retail handover of the complete matching boxed kit |
| How much | One finally valid whole-kit handover event |
| How well | Satisfies scope, gates and denominator rules; no claim of assembled operation/compliance |
| How long or cycle | One complete retail event with its linked cancellation/return/disposition history |
| reference_flow_link | retail_service |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Incremental specialist-store counter retail of factory-boxed corded rotary walk-behind electric lawnmower kits |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | Item(s) |
| Required qualifiers | g and actual manufacturer/article/country/voltage/power/blade/control/drive/material configuration; actual label and applicable manual revision; complete original supplier BOM/packing and closed state; specialized counter original order and final-consumer purpose; pool_ID/g/Q and full original history; exact supplier native sources/stage ownership and S/F/T/O merchandise-system exclusion/restoration; all metrology/uncertainty and identity completion |

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| reference_count | retail_service | Number of items | Item(s) | Reference output1Item(s) is a fixed_value/source_rule unit convention; Q is actual observed eligible original-entitlement count under cp_goods. All other card activities have independent native numerator/Q once; Q=0 retains actual activity as incomplete. |
| energy_units | electricity | Net calorific value | MJ | kWh times 3.6 is only energy-unit conversion, not an emission factor; use cp_energy same-instrument segments. |
| native_units | all |  |  | Use each card exact property/unit: assets Item(s), surfaces m2*h, dry cleaning crew*h, sanitary person*h, account/line h, loaded t*km, empty km, waste/full treatment kg. Never disguise these as Item(s) or convert with any illustrative manual nominal mass. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Complete new original boxes linked from original supplier gate to store receipt |
| starting_condition_role | declared_foreground_start |
| product_classification_scope | 44121 lawn mower is a concrete machine subclass within 441; this retail service is a narrower 62286 subset |
| recursive_input_rule | Same-category outsourced retail requires an explicit nonoverlapping native source; do not recursively duplicate this service |
| upstream_dataset_requirement | source_responsibility and native_services require independent native B/D and complete V |
| disclosure | Disclose start gate, S/F/T/O, stage exclusions, source incompleteness and pending field/scientific/identity review |

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| scope | all | This cross-brand category covers new, complete manufacturer-boxed, mains-corded, wheeled rotary lawnmower kits controlled by an operator walking behind, sold originally over a specialist physical-store counter to a final consumer. Mains supply, rotary cutting, pedestrian operation and complete original-box state define the equipment and handover class; no brand, model, country voltage, motor rating, blade width, nominal weight, grassbox size or manual edition is a universal admission limit. g is the actual manufacturer/model/article/country/plug/control/drive/blade/body/material/BOM/packing/manual-revision configuration of one field dataset, not a brand eligibility rule. Keep every originally supplied component and original protective packing together as that one complete g: body, blade, motor/control/lead, handles, collection or mulching parts, fasteners and instructions only as actually supplied by that original manufacturer. Collector or cable accessories are not presumed universal. Stratify results by actual g and supplier gate; do not claim mowing-performance or mass equivalence across configurations. The box may require customer assembly after sale; this retail service certifies neither assembly nor powered performance. Exclude battery-only, petrol/combustion, robotic, ride-on, cylinder/reel or nonwheeled hover mowers and loose parts, as these have a different equipment/source boundary. Preserve the original incremental-service boundary: normal finally supplied S goods manufacture/first inbound remain outside this service; restore retailer-responsible condemned/lost F originals under source_responsibility, not a goods-inclusive 624 route. | un-retail-62286; un-mower-44121; bosch-rotak-manual; webb-mower-manual |
| gates | p_retail | Start at the specialist store receiving gate with individually identified complete original boxes; end at documented physical counter handover and payment acceptance by a final consumer. Include receiving, storage, advice, stock control, checkout, electronic receipt, returns, refusals, quarantine, losses and disposition attributable to that service. Exclude internet/mail order, wholesale/onward-resale acquisition, hire, used goods, parts-only sales, store assembly, energised demonstrations, commissioning, modifications, repair, mowing and customer travel after/before the store gate. A later qualifying final-consumer resale of the same original is eligible if every original state and acceptance condition still holds; preserve its history. Retailer delivery is excluded from this route. |  |
| denominator | retail_service | Freeze a g-specific service pool_ID/version containing all actually assigned original work/resources, including failed events. Q=count(E_Q), where E_Q contains unique finally valid original final-consumer counter entitlements e with one complete conforming retained kit original_ID each; each e and final original appears once. Physical outward/return movements retain event_ID, actual node, state and responsibility separately, never infer Q from gross deliveries or money. Refusal without handover, physical return, financial-only refund/price correction, cancellation, repeat advice and internal transfer remain distinct. Money alone never invalidates retained qualified output; a proved extinguished original entitlement requires actual contract/acceptance evidence, separate physical custody/fate and S/F/T/O determination, not a fictitious return. A returned original removed from an entitlement may later fulfil one qualifying final entitlement if original new-box conditions remain; its history/resources are retained. Replacement is a different original under the same fulfilment lineage, not an automatic extra service unit. Declare Q_g separately; shared pools include all configurations/users, but no cross-g mowing-performance equivalence is asserted. Q=0 keeps absolute original resources and unresolved responsibility incomplete; later corrections recompute original Q/fate/source descendants rather than opening a clean cohort. |  |
| source_responsibility | failed_kit | Separate current custody from disjoint original responsibility states S=finally supplied valid retail original; F=retailer-responsible condemned or confirmed lost original; T=continuing stock/return/internal transfer with retained original owner; O=proved other owner. S manufacture and first inbound belong to the separately declared merchandise system and are excluded here; restore F manufacture W at the original supplier dispatch gate plus actual first inbound I once. T preserves history until resolved and cannot be treated as zero or F. For each F original obtain independent supplier native source numerator B_W, native complete-kit extent D_W and full vector V_W at that same source/gate. B_W is the independently matched number of original F kits drawn from that exact native source; D_W counts all complete original kits of that source, not target sales; restore W=(B_W/D_W)*V_W, then actual I from cp_freight. Do not use Q as D_W. Complete original packing is included in W, not another packaging input. Financial credits and carrier returns create neither another manufacture nor an avoided-product credit. |  |
| actual_route | all | The selected route uses electronic checkout and network services, electric lighting and electric heat-pump conditioning; collect their actual data. No eligible site, contract or measured quantity is claimed. Admit only sealed original-box handling with electronic receipts and no retailer-added packing; opening/repacking requires another reviewed route. No combustion, refrigerant handling outside the complete conditioning source, powered handling, other operational asset class or additional store IT/security system may be silently zero: inspect full period, all relevant areas, landlord/shared/temporary/standby/closed-hours resources and contracts. An actual extra exchange makes this bounded profile incomplete until separately modelled and reviewed; absence requires evidence, not lack of invoices. |  |
| native_services | p_support | Each support card is one prospective fully specified service, not an acquired provider or an opaque all-support vector. The immutable stage registry assigns every actual raw activity, asset, maintenance/calibration, utility, material, transport and final fate once to a named source_ID/stage_ID. For each native source retain complete actual vector V_s and independent native denominator D_s covering ALL beneficiaries in the same unit, including failed, idle, interrupted and reserved consumption as specified below. Collect actual target native extent B_s; amount=B_s/Q and vector=(B_s/D_s)*V_s/Q. Positive source with absent/nonpositive D_s is incomplete. Native invoices/fees alone do not measure D_s or V_s. All source updates propagate original owners and Q; a corrected stage vector replaces only that stage within V_s, while D_s changes only on independent extent correction. |  |
| service_scopes | p_support | conditioning_service supplies electric heat-pump operation for surveyed zone m2*h, including its own equipment/installation, operation electricity, actual refrigerant charge/recovery/releases, maintenance, metrology and terminal fates, excluding store building and unrelated lighting/POS. cleaning_service is actual dedicated dry-cleaning crew operation in crew*h from physical mobilisation start through demobilisation end, including travel, idle, interrupted, failed and partial work plus its own tools, consumables, utilities, maintenance and dust/residue final treatment, excluding store building manufacture. Crew identity and member configuration are fixed per source; clock includes actual consumed reservation only, never future bookings. Completed pass_m2 is QA, not its quantity or denominator. sanitary_service supplies actual toilet-access person*h including water, paper/soap, electricity, cleaning and wastewater/solid fates but excluding fixed building fixtures; include all accessors and no-access standby resources in its full source. network_service is an actual reserved site-connection h source, including remote/local-line infrastructure and backend energy but excluding separately owned store router/POS. payment_service is actual acquiring-account h including authorisations, refusals, settlement, backend IT and their source resources, excluding local terminal/network already assigned. Contract/provider source must evidence these exact scopes and metrology; otherwise incomplete, never a fee proxy. |  |
| waste_stages | p_waste | Keep the complete unusable original g kit as one electrical-waste carrier only while the actual complete-kit condition and accepted contract still hold, including original packing actually present. Extra exchanges/externally separated children or missing components require a reviewed extension; no pure-steel or contained-substance duplication. Maintain separate store, transit and receiver physical ledgers with independently observed opening/closing quantities for each actual location and material state. Receiver ledgers further distinguish untreated intact carrier, partial-treatment/WIP and each finished-residue state; residues are not still untreated kits. For each location/state s: close_s=open_s+actual_in_s-actual_out_s+measured_transform_in_s-measured_transform_out_s-confirmed_loss_s; observe close_s independently and retain signed residual/uncertainty. A dispatch leaves one node and enters transit; receiver intake leaves transit and enters receiver, not store stock. Receiver return enters transit and later store/receiver only on its actual arrival. Internal node moves cancel only in an aggregate of the same measured state; never subtract kg across unlike states. Each transformation has matched parent/child IDs, actual before/after gross/tare kg, material additions/removals/releases and uncertainty; retain each state separately rather than assume mass unchanged. Unknown missing mass is unresolved, never a species emission or invented transfer. At generation record immutable generation_ID, original g/original_ID, state s_gen, observed m_gen and original retail owner/pool/Q0. At first actual receiver custody entry record immutable entry_ID, generation link, first-entry state s0 and observed mass e0_kg. If generation and entry differ in state/mass, collect paired measurements and all intervening additions/removals/losses to establish that exact original carrier conversion c_entry=e0_kg/m_gen with uncertainty; do not substitute c_entry=1 or a nominal kit mass. Subsequent receipt/re-entry/return/redispatch retains entry_ID/e0/s0 and never creates another first-entry portion. Record actual current kg for physical ledgers separately from immutable original entry-equivalents. Splits map original entry fractions alpha_child with sum alpha=1 at the original basis, established by measured unchanged-state splits or a complete measured transformation/genealogy balance; current wet/residue mass alone cannot define alpha. A new material, package or moisture change creates no original e0. Independently retain actual D_dispatch kg, every intake/return kg and unique newly qualified final-completion portions U_complete=sum(e0_kg*alpha_new_final) in original s0-equivalent kg. Each entry/fraction can become final only once across all years; a later view is not a second completion. U_complete is neither current receiver intake nor residue output kg. The original result's waste-card quantity is actual D_dispatch/Q0 with its declared dispatch state; complete-treatment quantity uses U_complete/Q0 on the fixed original-entry equivalent basis. Current-calendar views may display these distinct native quantities but may not replace the original retail Q0 or imply that mixed physical/entry-equivalent kg are interchangeable. Keep generation, first entry, each custody move, each partial stage and final qualified fate as separate linked events. Physical inventory closure or a receiver receipt does not prove final treatment; all required finished-residue final fates and resources must be evidenced. Ordinary later stages or corrected mass/genealogy records update the original result/owner/source and all affected original Q0 results; no automatic recycling credit or new clean cohort. |  |
| treatment_sources | p_waste | Before actual work fix immutable source_ID/stage_ID/line_ID and original owner/pool/Q0 for three disjoint portions: carrier transport under cp_freight; preparation/wait/interruption/partial receiver line operation under treatment_partial; final processing and its complete terminal-residue fates under treatment_complete. Every actual resource event belongs to exactly one portion, including failed/partial attempts; a whole source and its contained stage cannot both be charged. Dedicated partial jobs record actual consumed line h H_partial=(end-start)/3600 for one original owner, with independently collected all-owner same-source line-hour denominator D_partial_h and full V_partial including its owned failed/idle stages. H_partial/resources survive U_complete=0. Final-source V_complete excludes transport and every partial-service-owned ID; any owned failed/interrupted final-campaign resources remain in that predeclared source/campaign with absolute responsibility until a positive final denominator, never also in V_partial. Qualified final output requires both measured original-entry genealogy and proof of all contract terminal fates; keep actual current material/residue kg and unfinished stocks separately. For each fixed final-source cohort c_U, independently collect all owners' uniquely qualified newly completed original-entry-equivalent kg D_U=sum_all(e0_kg*alpha_final), with exact entry/fraction set, s0 basis, completion gate and source period/version. Target U_complete is that original owner's subset, not a new physical weighment at a changed state. Closing that source cohort fixes its completed portion set; later redispatch or re-entry cannot add the same portion or change D_U. Newly completed previously unfinished portions can enter one later final-source cohort only once, retaining their original retail owner/pool/Q0, with independent all-owner D_U for that cohort. For positive native denominators initial treatment resources are X0=(U_complete/D_U)*V_complete+(H_partial/D_partial_h)*V_partial, then X0/Q0 once. No native/source denominator is retail Q0. Any original Q0_b=0 retains its original absolute responsibility without normalization; it cannot be moved to later positive sales. Ordinary later costs/corrections on an already owned stage revise its original V and all prior beneficiary results: DeltaX_b=(U_b0/D_U0)*DeltaV_complete+(H_b0/D_partial_h0)*DeltaV_partial, using only the applicable stage's fixed original source denominator/subset and the original Q0_b; never current dispatch kg, new entry or later sales Q. Source membership/extent changes require independently evidenced original-cohort correction and recomputation of every affected result/version, not an append-only duplicate completion. Zero D_U or D_partial_h with resources retains the actual original absolute vector and unresolved responsibility, not zero or an exception allocated to later sales. An additional genuinely new stage/portion is charged once with its own predeclared source/line/native extent and the original retail Q0; later completion adds only previously uncharged actual final stages, preserving every prior partial history. The source/stage registry, receiver untreated/WIP/finished-residue ledgers and resource totals must reconcile. An inseparable bundle, missing measured state conversion, original fraction, all-owner extent or final fate remains incomplete. |  |
| supplier_native | failed_kit | For each g and original supplier dispatch source, D_W independently counts all qualified complete original kits at that exact gate and state; B_W counts the matched F originals from that source, not retail Q or all incoming boxes. V_W covers the complete actual kit including original BOM and packing once; never combine a whole-kit factor with included motor, cable, blade, plastics, metals, packing or upstream electricity/freight. If a source is mass-native, first establish a compatible whole-kit dispatch vector from independently measured source-gate complete-kit masses M_i and all-source qualified mass, keeping removable weighing-container tare distinct from actual supplied original packing; no manual nominal kg or assumed material/density conversion. Retain original kit counts independently and record the exact mass/count conversion and uncertainty before using that source. Before the earliest procurement, stock reservation, site/equipment/personnel/energy commitment or manufacturing result, lock the source campaign/failure-retry family, each actual manufacturing/assembly gate, native unit/state, all beneficiaries/co-products and failure/zero-output policy with signed timestamp/hash evidence. Independently record each actual stage/pass raw input/output and accepted intermediate quantities, raw-material/WIP opening/closing stocks, rework turnovers, rejects, scrap and releases in their native units; never copy final retail Q or final kit count into intermediate denominators. Compatible measured stage yield has its own native numerator/positive denominator; otherwise keep them separately as incomplete. Directly subdivide measured output-specific resources first; residual allocation by same-gate qualified whole-kit mass is permitted only with a documented reviewed causal relationship and all beneficiaries. Unsupported co-product allocation requires prior review, not an after-result revenue switch. Failed/zero-qualified campaign resources remain absolute within the prelocked causal family and all its beneficiaries until positive same-gate output permits normalization; never move them to a later successful-only scope. Internal stage transfers carry resources once. Actual supplier data remain to be collected; no generic manufacturer process, composition, yield, quantity or approval is asserted. |  |
| source_limits | all | UN CPC3.0 62286 explicitly includes trade related to group441; 44121 is mowers for lawns, parks or sportsgrounds. Groups622/62 distinguish specialized stores from non-specialized, remote and other non-store routes; this narrower machinery service does not cover the whole leaf. Bosch2014 and Webb2018 original manuals independently illustrate mains-corded wheeled mower form, original packaging/components and later assembly; their model/country/ratings/weights/BOM are examples only, not cross-brand defaults or proof of a supplied box. JB Hostetter original outdoor-power showroom text explicitly offers corded/cordless and other mowers to homeowners and contractors, invites in-person mower advice, and reproduces Beverly G. first-person mower purchases for household use. This is original seller/hosted customer channel evidence, not a receipt, a proved 62286 classification of every department, exact g/closed-box transaction or proof of no assembly/demonstration/delivery. Every instance still needs actual specialized counter/original-order/final-consumer and sealed-box evidence. Mixed showroom stocks, servicing and remote ordering do not become eligible merely because the seller also offers this class. | un-retail-62286; un-mower-44121; un-specialized-622; un-retail-62; bosch-rotak-manual; webb-mower-manual; showroom-counter |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| p_retail | Counter retail | required | Each actual service pool | foreground | per reference flow |
| p_support | Bounded store support | required | Exact actually used support services | foreground | per reference flow |
| p_freight | Responsible transport | required | F inbound and actual waste legs | foreground | per reference flow |
| p_waste | Condemned carrier and receiver treatment | required | Actual generation and historical treatment | foreground | per reference flow |

### Process: p_retail (`p_retail`)

#### Inputs

##### Product flows

###### Complete original factory-boxed corded rotary walk-behind electric lawnmower kit condemned or lost under retailer responsibility (`failed_kit`)

N_F is actual unique F originals, not Q. Link each whole-kit W source and first-inbound I restoration under source_responsibility; a loss can exist without a physical waste output.

- Selected flow: Complete original factory-boxed corded rotary walk-behind electric lawnmower kit condemned or lost under retailer responsibility
- Flow property / unit: Number of items / Item(s)
- Amount rule: N_F/Q
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_goods`
- Sources: `un-mower-44121`

###### Alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca` (`electricity`)

Actual store noncontained AC for lighting, POS, router, scale and standby. Remove only metered and proved included support-service stages once; do not infer store demand from any mower rated power.

- Selected flow: Alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- Flow property / unit: Net calorific value / MJ
- Amount rule: 3.6*K_owner/Q
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_energy`
- Sources:

###### Complete specialist retail building (`building_asset`)

Each actual instance has its own complete source and net floor m2*h exposure/life under asset_history. sum_f_building is the sum of that row instances e_a/L_a, not an arbitrary representative asset.

- Selected flow: Complete specialist retail building
- Flow property / unit: Number of items / Item(s)
- Amount rule: sum_f_building/Q
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_assets`
- Sources:

###### Complete retail storage rack (`rack_asset`)

Each actual instance has its own complete source and net shelf-level m2*h exposure/life under asset_history. sum_f_rack is the sum of that row instances e_a/L_a, not an arbitrary representative asset.

- Selected flow: Complete retail storage rack
- Flow property / unit: Number of items / Item(s)
- Amount rule: sum_f_rack/Q
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_assets`
- Sources:

###### Complete retail counter (`counter_asset`)

Each actual instance has its own complete source and net workstation m2*h exposure/life under asset_history. sum_f_counter is the sum of that row instances e_a/L_a, not an arbitrary representative asset.

- Selected flow: Complete retail counter
- Flow property / unit: Number of items / Item(s)
- Amount rule: sum_f_counter/Q
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_assets`
- Sources:

###### Complete unpowered box-handling trolley (`trolley_asset`)

Each actual instance has its own complete source and device h exposure/life under asset_history. sum_f_trolley is the sum of that row instances e_a/L_a, not an arbitrary representative asset.

- Selected flow: Complete unpowered box-handling trolley
- Flow property / unit: Number of items / Item(s)
- Amount rule: sum_f_trolley/Q
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_assets`
- Sources:

###### Complete touchscreen payment terminal (`pos_asset`)

Each actual instance has its own complete source and device h exposure/life under asset_history. sum_f_pos is the sum of that row instances e_a/L_a, not an arbitrary representative asset.

- Selected flow: Complete touchscreen payment terminal
- Flow property / unit: Number of items / Item(s)
- Amount rule: sum_f_pos/Q
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_assets`
- Sources:

###### Complete store network router (`router_asset`)

Each actual instance has its own complete source and device h exposure/life under asset_history. sum_f_router is the sum of that row instances e_a/L_a, not an arbitrary representative asset.

- Selected flow: Complete store network router
- Flow property / unit: Number of items / Item(s)
- Amount rule: sum_f_router/Q
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_assets`
- Sources:

###### Complete digital platform weighing scale (`scale_asset`)

Each actual instance has its own complete source and device h exposure/life under asset_history. sum_f_scale is the sum of that row instances e_a/L_a, not an arbitrary representative asset.

- Selected flow: Complete digital platform weighing scale
- Flow property / unit: Number of items / Item(s)
- Amount rule: sum_f_scale/Q
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_assets`
- Sources:

#### Outputs

##### Product flows

###### Incremental specialist-store counter retail of factory-boxed corded rotary walk-behind electric lawnmower kits (`retail_service`)

One finally valid counter handover of one complete matching original kit; Q/Q defines the service reference, excluding merchandise manufacture for S.

- Selected flow: Incremental specialist-store counter retail of factory-boxed corded rotary walk-behind electric lawnmower kits
- Flow property / unit: Number of items / Item(s)
- Amount rule: 1 Item(s)
- Value mode: `fixed_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `source_rule`
- Collection protocol: `cp_goods`
- Sources: `un-retail-62286`

### Process: p_support (`p_support`)

#### Inputs

##### Product flows

###### Electric heat-pump zone-operation service (`conditioning_service`)

The exact service_scopes and support_owner rules fix contained stages, actual native source and all-owner denominator; a prospective eligible source is not an acquired contract.

- Selected flow: Electric heat-pump zone-operation service
- Flow property / unit: Area-time / m2*h
- Amount rule: B_conditioning/Q
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_support`
- Sources:

###### Dedicated dry floor-cleaning crew operation service (`cleaning_service`)

The exact service_scopes and support_owner rules fix contained stages, actual native source and all-owner denominator; a prospective eligible source is not an acquired contract.

- Selected flow: Dedicated dry floor-cleaning crew operation service
- Flow property / unit: Crew-time / crew*h
- Amount rule: B_cleaning/Q
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_support`
- Sources:

###### Toilet-access operation service (`sanitary_service`)

The exact service_scopes and support_owner rules fix contained stages, actual native source and all-owner denominator; a prospective eligible source is not an acquired contract.

- Selected flow: Toilet-access operation service
- Flow property / unit: Person-time / person*h
- Amount rule: B_sanitary/Q
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_support`
- Sources:

###### Reserved store network-connection service (`network_service`)

The exact service_scopes and support_owner rules fix contained stages, actual native source and all-owner denominator; a prospective eligible source is not an acquired contract.

- Selected flow: Reserved store network-connection service
- Flow property / unit: Time / h
- Amount rule: B_network/Q
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_support`
- Sources:

###### Acquiring-account operation service (`payment_service`)

The exact service_scopes and support_owner rules fix contained stages, actual native source and all-owner denominator; a prospective eligible source is not an acquired contract.

- Selected flow: Acquiring-account operation service
- Flow property / unit: Time / h
- Amount rule: B_payment/Q
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_support`
- Sources:

### Process: p_freight (`p_freight`)

#### Inputs

##### Product flows

###### Loaded road-freight movement (`loaded_freight`)

Actual attributed gross-load tonne-kilometres; loaded stages only under freight.

- Selected flow: Loaded road-freight movement
- Flow property / unit: Mass-distance / t*km
- Amount rule: T_loaded/Q
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_freight`
- Sources:

###### Empty road-vehicle repositioning (`empty_freight`)

Actual empty km, separate from loaded freight and stationary engine use.

- Selected flow: Empty road-vehicle repositioning
- Flow property / unit: Distance / km
- Amount rule: K_empty/Q
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_freight`
- Sources:

###### Stationary road-vehicle reserved-capacity operation service (`idle_freight`)

Actual stationary reserved vehicle h includes engine-on and engine-off waiting; engine-on h is measured separately. Five disjoint source classes under freight compose this exact stationary service without omitted capacity or repeated engine energy.

- Selected flow: Stationary road-vehicle reserved-capacity operation service
- Flow property / unit: Time / h
- Amount rule: H_idle/Q
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_freight`
- Sources:

### Process: p_waste (`p_waste`)

#### Inputs

##### Product flows

###### Completed final treatment of unusable factory-boxed corded rotary walk-behind electric lawnmower kit (`treatment_complete`)

Unique original first-entry s0-equivalent portion kg qualifies once only after all contract terminal fates; it is neither current residue nor re-entry kg. waste_stages/treatment_sources retain original owner and Q0.

- Selected flow: Completed final treatment of unusable factory-boxed corded rotary walk-behind electric lawnmower kit
- Flow property / unit: Mass / kg
- Amount rule: U_complete/Q
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_waste`
- Sources:

###### Dedicated electrical-waste preparation and partial-treatment line operation (`treatment_partial`)

Actual independently consumed line h; preparation/wait/interruption/partial and final sources have disjoint predeclared resource IDs. Retain when U_complete=0; ordinary later corrections return to original owner Q0.

- Selected flow: Dedicated electrical-waste preparation and partial-treatment line operation
- Flow property / unit: Time / h
- Amount rule: H_partial/Q
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_waste`
- Sources:

#### Outputs

##### Waste flows

###### Complete unusable factory-boxed corded rotary walk-behind electric lawnmower kit (`waste_kit`)

Actual store dispatch-state complete original-g carrier kg including original packing present, measured by calibrated gross/tare; not interchangeable with different entry-state or residue kg. Each node/state and original genealogy is reconciled independently.

- Selected flow: Complete unusable factory-boxed corded rotary walk-behind electric lawnmower kit
- Flow property / unit: Mass / kg
- Amount rule: D_dispatch/Q
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_waste`
- Sources:

## 7. Allocation and Co-product Handling

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| shared_driver | all | Use direct physical subdivision first. Retained common store-resource layers use fixed all-beneficiary reservation drivers: building/lighting/conditioning/cleaning share surveyed net assigned floor m2*h; rack uses net shelf-level support m2*h; counter uses net workstation support m2*h; trolley, POS, router and scale use actual device reservation h. Include occupied, failed, empty, idle, reserved and closed-hour owners; map residual capacity explicitly. At every interval owner shares sum to one in a single common unit; positive source with missing denominator or unassigned remainder is incomplete. Do not renormalise known fractions or use revenue. General staff administration uses actual person*h per original shift; map all actual work, rest and support reservations to owners with full timeline closure; labour is a driver, not wage emissions. |  |
| asset_history | building_asset; rack_asset; counter_asset; trolley_asset; pos_asset; router_asset; scale_asset | For EACH actual asset a link immutable asset_ID, exact row, configuration/BOM, full native lifecycle source V_a, independently evidenced expected total exposure life L_a and all-owner original history. Building includes structure/fixed wiring/lighting/metering/sanitary fixtures but excludes separately inventoried fixtures and conditioning equipment. Other cards include their complete named object only. Source includes manufacture, installation, actual repair parts/calibration/reference instruments and their staff/energy/transport, and terminal fate, each stage once; operating electricity remains electricity unless specifically contained elsewhere. No sale-stock asset is admitted; all operational assets are independently sourced. Define interval duration_h=(end-start)/3600. Exposure e_a=sum_i(duration_h_i*net_area_ai*share_ai) for surface classes; e_a=sum_i(duration_h_i*share_ai) for devices. Use exactly one outer object clock; never repeat it inside i. Rack polygons are unioned and holes subtracted WITHIN each shelf_level_ID, then distinct levels summed even where XY overlaps. L_a uses identical dimensions and level sets. f_a=e_a/L_a; quantity per asset row=sum_a f_a/Q Item(s), vector=sum_a(f_a*V_a)/Q, never one representative vector. Across ALL owners/periods sum f_a<=1 and expected L_a>=actual cumulative exposure. Final actual life or source change replaces whole history, retaining signed corrections and original Q. Terminal responsibility is in this same lifecycle allocation once, not another manufacture fraction or retirement-owner dump. |  |
| support_owner | p_support | conditioning native D_s=sum all zone net_m2*duration_h; target B_s uses original floor reservations. cleaning native D_s=sum independently clocked actual consumed crew*h across ALL original jobs including mobilisation/travel/wait/interruption/failed/partial stages. Target B_s uses directly dedicated job clocks, with genuinely shared jobs allocated once by actual reserved net floor m2*h across all original beneficiaries. Preserve actual consumed stages even when completed pass_m2=0; no completed-area multiplication is allowed. sanitary native D_s=sum actual accessor occupancy_h over all facilities; target B_s is actual matched accessor_ID: for staff link original shift_ID/person_ID and assign by that full shift timeline, while visitors/customers link their own actual service pool and never borrow staff shifts. Network and payment native D_s=sum actual connection/account reservation_h across all accounts, including interrupted/no-transaction intervals; target B_s uses actual site account hours then the closed POS/router reservation owner map. Mere future booking is not consumed capacity. Dedicated utility/asset components contained in these source stages are excluded from local electricity/assets; all remaining common layers still apply. |  |
| freight | p_freight | Only actual first inbound of F originals and retailer-responsible waste movements enter this incremental service; normal S/T/O first inbound remains outside with responsibility evidence. Fix each vehicle_ID, full closed tour, segment/interval, date and all original request/owner records including failed/cancelled requests. Partition the entire actual vehicle timeline into loaded movement, empty repositioning and stationary reserved-capacity intervals, including engine-off waiting and unused capacity; each interval has one stage_ID. loaded_freight keeps measured gross-load t*km, empty_freight actual empty km, and idle_freight actual stationary vehicle h H_idle whether engine-on or off; engine-on h is a separate measured operational field, not the stationary denominator. Measure each request's actual occupied/reserved envelope m3, including indivisible booked empty slots. All assigned request volumes plus unbooked operator/commissioner capacity equal the same vehicle's serviceable m3 at each interval. Loaded target native B=sum allocated volume fraction*gross_load_t*segment_km; empty and stationary target native B use the all-request reserved m3*h from actual acceptance to final route release, including cancellations/failures; record the exact closed request window and allocate genuinely unreserved remainder to its evidenced commissioner, not only successful loads. Keep independently measured full D_loaded t*km, D_empty km and D_idle vehicle h for those same source segments/intervals. No resource intensity is used to calculate these native B/D activities. Fix five disjoint resource classes with immutable source/component IDs and exclusion coverage: OP actual operating energy; DW distance-dependent additional wear; TC time/capacity-dependent external standing/support resources; MT actual maintenance jobs; VL whole-vehicle manufacture/installation/terminal lifecycle capacity. OP uses calibrated fuel/charging/energy records aligned to each actual loaded/empty/stationary segment; engine-on/off state and signed stock/meter changes are independent, never nameplate or nominal distance factors. A source model instead requires its exact validated energy equation, native inputs and uncertainty; absent evidence is incomplete. DW uses actual identified distance-dependent replacement/consumption resources not already in VL or MT, with the same component installation/removal cycle's actual all-owner same-vehicle km as denominator. First attribute that cycle's resource vector to each stage by its actual km/all-cycle km; then to beneficiaries using that stage's recorded capacity ownership once. Original factory BOM is already VL and is not another wear manufacture. If wear actually depends on load or another variable, a documented validated native causal relationship is required before use; no universal axle exponent or unsupported km equivalence. TC is the exact external depot/parking/dispatch capacity source excluding the vehicle itself, OP and all VL/MT/DW contents; use measured serviceable vehicle-envelope capacity m3 and actual reservation hours to define same-provider same-period all-owner capacity m3*h. Attribute to the matched stage/owner m3*h once; parked/idle/unused capacity belongs to the actual predeclared operator/commissioner. Monetary rent/insurance/fees are not physical sources. Any external asset capital in TC is first periodized by that exact asset's installed serviceable capacity-hours in the period/full evidenced actual-forecast lifetime, then attributed once by target/all installed same-period capacity-hours, with unused remainder retained by the operator. MT fixes each actual job, causal component, source resources and triggering cycle endpoints/unit before job results. A proved exclusively caused repair is directly attributed; otherwise collect actual all-owner same-vehicle/component trigger activity over that cycle, using the one evidenced actual trigger unit km, engine h or calendar service h. Each stage/owner uses the identical unit/cycle; calendar exposure includes measured allocated reservation and operator-unused time. No mixing km and h or retrospectively choosing a successful cycle. Job labour/parts/calibration/energy/transport/fates are actual native resources, excluding DW and any VL/TC-owned components. An unsupported trigger or unclosed required cycle remains absolute and incomplete, never a default job rate. VL includes the complete actual vehicle original BOM, manufacture, installation and terminal fate only, excluding OP/DW/TC/MT. Fix measured serviceable vehicle capacity m3 and actual/forecast full lifetime capacity exposure L_VL=integral(serviceable_m3*dt_h), across all owners, moving, parked, failed, reserved and unused periods. First periodize V_VL_period=V_VL_life*E_period/L_VL, then allocate that period once to its disjoint loaded/empty/stationary stage and owner reservation m3*h / all installed period m3*h; unused capacity stays with its operator, never a last-owner retirement dump. Life changes/retirement correct all affected original beneficiaries and original Q with versioned receipts. For every class/source interval first remove all beneficiaries' direct vectors and matched physical drivers: R_k=V_k-sum_all Direct_bk; X_bk=Direct_bk+R_k*d_res_bk/sum_all d_res_bk, with d_res in one matching class-specific unit after removing the direct share. Fully attributed source vectors bypass this second share. Stage attribution and beneficiary attribution are separate, each applied once. Sum each target's five X vectors, preserving mutually exclusive component coverage. For a positive row native B, K_row=sum target X/B and row activity B/Q carries sum X/Q once; never multiply already attributed X by B/D again. Pure shared native (B/D)*V is allowed only when its declared native ratio equals the fixed physical share and all direct vectors are zero. Zero native activity with owned resources retains an explicit original-cohort absolute-resource path excluded from every K numerator, never deletion or transfer to unrelated later sales. Complete same-source period/cycle/lifetime all-owner records are mandatory; no modeller/provider-selected later boundary or missing remainder. |  |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_goods | p_retail | failed_kit; retail_service | primary_records | g; original_ID; e; E_Q; article_ID; label_photo; country; voltage; power; blade_configuration; control_drive; material_BOM; manual_revision; packing_list_ID; seal_state; original_owner; pool_ID; version; event_ID; event_time; event_type; physical_node; accepted; payment_link; return_link; S_F_T_O; N_F; handover_ID; B_W; D_W; V_W; source_ID; actual_M_i; supplier_gate; precommit_timestamp_hash; native_stage_input_output; WIP_stocks; rework_passes; all_beneficiaries; source_failure_policy | Store inventory custodian records each g/original and every physical/status/financial event at receiving/counter/quarantine and any actual outside custody node. Independently verify manufacturer/actual label/manual/BOM, sealed complete new state, original specialized counter order, final-consumer purpose and E_Q entitlement/original mapping; no fixed brand/specification is substituted. Reconcile mutually exclusive S/F/T/O originals and physical movements independently from money; Q=count(E_Q), N_F=count(unique F original_ID). Supplier provides independent exact same-gate B_W/D_W/V_W under supplier_native, actual mass/count conversion if needed and precommit/stage/WIP/rework/failure/all-beneficiary records. Preserve all original provenance, uncertainty and corrections. | Item(s); kg; supplier native stage units | Every event; final close and every subsequent correction | All assigned work since original receipt, including later returns | Exact store and original supplier gates | per reference flow | Original records, label/contract, calibration, uncertainty, all-owner reconciliation and historical corrections |
| cp_energy | p_retail | electricity | primary_records | meter_ID; segment_ID; start_time; end_time; start_kWh; end_kWh; signed_correction_kWh; reset_endpoint; replacement_endpoint; included_submeter_ID; contained_stage_ID; owner_driver; K_owner | Energy custodian reads same-instrument no-reset segments at all boundaries and observed reset/replacement endpoints. K_raw=sum(end_kWh-start_kWh+signed_correction_kWh); no cross-meter subtraction or extra reset correction. Subtract only proved parent-contained submeter stages once; do not subtract independent disjoint meters. Partition remaining exact source using original driver ledger. Retain raw K_raw, contained exclusions and all-owner assigned K_owner separately; electricity=3.6*K_owner/Q once. | kWh | Each interval boundary and reset/replacement | Full period including closed hours | All actual store supply and support submeter gates | per reference flow | Original records, label/contract, calibration, uncertainty, all-owner reconciliation and historical corrections |
| cp_assets | p_retail | building_asset; rack_asset; counter_asset; trolley_asset; pos_asset; router_asset; scale_asset | primary_records | ledger_ID; record_ID; asset_ID; row_id; BOM_ID; source_ID; stage_ID; V_a; L_a; life_evidence; interval_ID; start; end; duration_h; shelf_level_ID; net_area; share; owner_ID; cumulative_e; prior_Q; version | Asset custodian and surveyor retain each actual object configuration, independent complete source and full life evidence. Measure polygons with calibrated survey instrument, union per shelf level and subtract holes. Record each actual reservation interval and original owner; retain calibration/reference/survey/clock resources with their native source and owner in the exact contained asset stage. Apply asset_history exactly: sum_f_row=sum actual instances e_a/L_a; vector=sum f_a*V_a. Views read the same immutable ledger_ID/record_ID for each original interval. | m2*h; h; Item(s) | Every acquisition/repair/calibration and interval boundary | Complete lifetime across all owners and periods | Each actual building/object and original provider | per reference flow | Original records, label/contract, calibration, uncertainty, all-owner reconciliation and historical corrections |
| cp_support | p_support | conditioning_service; cleaning_service; sanitary_service; network_service; payment_service | primary_records | service_ID; source_ID; stage_ID; contract_scope; V_s; D_s; B_s; native_unit; all_owner_ID; zone_ID; net_m2; start; end; pass_ID; completed_pass_m2; accessor_ID; person_ID; shift_ID; account_ID; reservation_h; crew_ID; crew_configuration; mobilisation_start; demobilisation_end; consumed_crew_h; incomplete_attempt; contained_meter_ID; native_record_ID | Each named provider measures complete native activity and V_s for exact service_scopes; operator collects target B_s from actual zone reservation, dedicated cleaning mobilisation/crew clocks and pass-area QA, observed toilet access clock and actual site/account reservation clocks. D_s is independently collected ALL-beneficiary native extent under support_owner, never B_s or Q by assumption. Link staff sanitation to actual accessor and original shift; visitors use own pool. No cameras or clinical personal details are required; pseudonymous IDs suffice. B_s/Q is card quantity; environmental vector=(B_s/D_s)*V_s/Q. Stage registry excludes exactly proved contained local electricity/assets once. Preserve partial/idle/failed resources in native source and report nonnormalisable D_s=0. | m2*h; crew*h; person*h; h | Every original service/interval/pass/access; reconcile each source close | Full provider source period and original target history | Named provider stages and actual store accounts/zones | per reference flow | Original records, label/contract, calibration, uncertainty, all-owner reconciliation and historical corrections |
| cp_freight | p_freight | loaded_freight; empty_freight; idle_freight | primary_records | consignment_ID; original_ID; carrier_owner; request_ID; vehicle_ID; tour_ID; source_ID; component_ID; stage_ID; interval_start_end; loaded_km; gross_load_t; serviceable_m3; occupied_reserved_operator_m3; request_start; request_end; empty_km; stationary_start_end; engine_on_start_end; OP_energy_segments; DW_replacement_cycle_km; TC_capacity_m3h; MT_job_trigger_unit_cycle; VL_lifetime_capacity_m3h; all_owner_period_cycle_life; Direct_bk; d_res_bk; X_bk; row_native_B; D_loaded; D_empty; D_idle; V_loaded; V_empty; V_idle; owner_ID; original_Q | Only actual first inbound of F originals and retailer-responsible waste movements enter this incremental service; normal S/T/O first inbound remains outside with responsibility evidence. Fix each vehicle_ID, full closed tour, segment/interval, date and all original request/owner records including failed/cancelled requests. Partition the entire actual vehicle timeline into loaded movement, empty repositioning and stationary reserved-capacity intervals, including engine-off waiting and unused capacity; each interval has one stage_ID. loaded_freight keeps measured gross-load t*km, empty_freight actual empty km, and idle_freight actual stationary vehicle h H_idle whether engine-on or off; engine-on h is a separate measured operational field, not the stationary denominator. Measure each request's actual occupied/reserved envelope m3, including indivisible booked empty slots. All assigned request volumes plus unbooked operator/commissioner capacity equal the same vehicle's serviceable m3 at each interval. Loaded target native B=sum allocated volume fraction*gross_load_t*segment_km; empty and stationary target native B use the all-request reserved m3*h from actual acceptance to final route release, including cancellations/failures; record the exact closed request window and allocate genuinely unreserved remainder to its evidenced commissioner, not only successful loads. Keep independently measured full D_loaded t*km, D_empty km and D_idle vehicle h for those same source segments/intervals. No resource intensity is used to calculate these native B/D activities. Fix five disjoint resource classes with immutable source/component IDs and exclusion coverage: OP actual operating energy; DW distance-dependent additional wear; TC time/capacity-dependent external standing/support resources; MT actual maintenance jobs; VL whole-vehicle manufacture/installation/terminal lifecycle capacity. OP uses calibrated fuel/charging/energy records aligned to each actual loaded/empty/stationary segment; engine-on/off state and signed stock/meter changes are independent, never nameplate or nominal distance factors. A source model instead requires its exact validated energy equation, native inputs and uncertainty; absent evidence is incomplete. DW uses actual identified distance-dependent replacement/consumption resources not already in VL or MT, with the same component installation/removal cycle's actual all-owner same-vehicle km as denominator. First attribute that cycle's resource vector to each stage by its actual km/all-cycle km; then to beneficiaries using that stage's recorded capacity ownership once. Original factory BOM is already VL and is not another wear manufacture. If wear actually depends on load or another variable, a documented validated native causal relationship is required before use; no universal axle exponent or unsupported km equivalence. TC is the exact external depot/parking/dispatch capacity source excluding the vehicle itself, OP and all VL/MT/DW contents; use measured serviceable vehicle-envelope capacity m3 and actual reservation hours to define same-provider same-period all-owner capacity m3*h. Attribute to the matched stage/owner m3*h once; parked/idle/unused capacity belongs to the actual predeclared operator/commissioner. Monetary rent/insurance/fees are not physical sources. Any external asset capital in TC is first periodized by that exact asset's installed serviceable capacity-hours in the period/full evidenced actual-forecast lifetime, then attributed once by target/all installed same-period capacity-hours, with unused remainder retained by the operator. MT fixes each actual job, causal component, source resources and triggering cycle endpoints/unit before job results. A proved exclusively caused repair is directly attributed; otherwise collect actual all-owner same-vehicle/component trigger activity over that cycle, using the one evidenced actual trigger unit km, engine h or calendar service h. Each stage/owner uses the identical unit/cycle; calendar exposure includes measured allocated reservation and operator-unused time. No mixing km and h or retrospectively choosing a successful cycle. Job labour/parts/calibration/energy/transport/fates are actual native resources, excluding DW and any VL/TC-owned components. An unsupported trigger or unclosed required cycle remains absolute and incomplete, never a default job rate. VL includes the complete actual vehicle original BOM, manufacture, installation and terminal fate only, excluding OP/DW/TC/MT. Fix measured serviceable vehicle capacity m3 and actual/forecast full lifetime capacity exposure L_VL=integral(serviceable_m3*dt_h), across all owners, moving, parked, failed, reserved and unused periods. First periodize V_VL_period=V_VL_life*E_period/L_VL, then allocate that period once to its disjoint loaded/empty/stationary stage and owner reservation m3*h / all installed period m3*h; unused capacity stays with its operator, never a last-owner retirement dump. Life changes/retirement correct all affected original beneficiaries and original Q with versioned receipts. For every class/source interval first remove all beneficiaries' direct vectors and matched physical drivers: R_k=V_k-sum_all Direct_bk; X_bk=Direct_bk+R_k*d_res_bk/sum_all d_res_bk, with d_res in one matching class-specific unit after removing the direct share. Fully attributed source vectors bypass this second share. Stage attribution and beneficiary attribution are separate, each applied once. Sum each target's five X vectors, preserving mutually exclusive component coverage. For a positive row native B, K_row=sum target X/B and row activity B/Q carries sum X/Q once; never multiply already attributed X by B/D again. Pure shared native (B/D)*V is allowed only when its declared native ratio equals the fixed physical share and all direct vectors are zero. Zero native activity with owned resources retains an explicit original-cohort absolute-resource path excluded from every K numerator, never deletion or transfer to unrelated later sales. Complete same-source period/cycle/lifetime all-owner records are mandatory; no modeller/provider-selected later boundary or missing remainder. Carrier reads calibrated fuel/charging/weight/geometry/odometer/GPS and stationary/engine clocks at every segment/state boundary; source custodian reconciles five-class native period/cycle/lifetime resources and all-owner denominators. | t*km; km; vehicle h; engine h; m3; m3*h; actual source energy and trigger native units | Each segment/request change and stop | Complete actual routes including failed legs | Original supplier to receiving gate; store to waste receiver and physical returns | per reference flow | Original records, label/contract, calibration, uncertainty, all-owner reconciliation and historical corrections |
| cp_waste | p_waste | waste_kit; treatment_complete; treatment_partial | primary_records | carrier_ID; original_ID; portion_ID; generation_ID; m_gen; s_gen; entry_ID; e0_kg; s0; alpha_genealogy; measured_state_conversion; conversion_uncertainty; source_ID; stage_ID; event_ID; event_time; actual_from_to_node; store_open_close_by_state; transit_open_close_by_state; receiver_untreated_WIP_residue_open_close; original_pool; original_Q0; state; gross_kg; tare_kg; material_add_remove_release; D_dispatch; physical_returns; R_intake; U_complete_e0eq; completed_fraction_flags; source_completed_set; D_U_e0eq; D_partial_h; line_ID; t_start; t_end; H_partial; V_complete; V_partial; source_original_version; DeltaV; all_owner_ID; corrected_original_results | Keep the complete unusable original g kit as one electrical-waste carrier only while the actual complete-kit condition and accepted contract still hold, including original packing actually present. Extra exchanges/externally separated children or missing components require a reviewed extension; no pure-steel or contained-substance duplication. Maintain separate store, transit and receiver physical ledgers with independently observed opening/closing quantities for each actual location and material state. Receiver ledgers further distinguish untreated intact carrier, partial-treatment/WIP and each finished-residue state; residues are not still untreated kits. For each location/state s: close_s=open_s+actual_in_s-actual_out_s+measured_transform_in_s-measured_transform_out_s-confirmed_loss_s; observe close_s independently and retain signed residual/uncertainty. A dispatch leaves one node and enters transit; receiver intake leaves transit and enters receiver, not store stock. Receiver return enters transit and later store/receiver only on its actual arrival. Internal node moves cancel only in an aggregate of the same measured state; never subtract kg across unlike states. Each transformation has matched parent/child IDs, actual before/after gross/tare kg, material additions/removals/releases and uncertainty; retain each state separately rather than assume mass unchanged. Unknown missing mass is unresolved, never a species emission or invented transfer. At generation record immutable generation_ID, original g/original_ID, state s_gen, observed m_gen and original retail owner/pool/Q0. At first actual receiver custody entry record immutable entry_ID, generation link, first-entry state s0 and observed mass e0_kg. If generation and entry differ in state/mass, collect paired measurements and all intervening additions/removals/losses to establish that exact original carrier conversion c_entry=e0_kg/m_gen with uncertainty; do not substitute c_entry=1 or a nominal kit mass. Subsequent receipt/re-entry/return/redispatch retains entry_ID/e0/s0 and never creates another first-entry portion. Record actual current kg for physical ledgers separately from immutable original entry-equivalents. Splits map original entry fractions alpha_child with sum alpha=1 at the original basis, established by measured unchanged-state splits or a complete measured transformation/genealogy balance; current wet/residue mass alone cannot define alpha. A new material, package or moisture change creates no original e0. Independently retain actual D_dispatch kg, every intake/return kg and unique newly qualified final-completion portions U_complete=sum(e0_kg*alpha_new_final) in original s0-equivalent kg. Each entry/fraction can become final only once across all years; a later view is not a second completion. U_complete is neither current receiver intake nor residue output kg. The original result's waste-card quantity is actual D_dispatch/Q0 with its declared dispatch state; complete-treatment quantity uses U_complete/Q0 on the fixed original-entry equivalent basis. Current-calendar views may display these distinct native quantities but may not replace the original retail Q0 or imply that mixed physical/entry-equivalent kg are interchangeable. Keep generation, first entry, each custody move, each partial stage and final qualified fate as separate linked events. Physical inventory closure or a receiver receipt does not prove final treatment; all required finished-residue final fates and resources must be evidenced. Ordinary later stages or corrected mass/genealogy records update the original result/owner/source and all affected original Q0 results; no automatic recycling credit or new clean cohort. Before actual work fix immutable source_ID/stage_ID/line_ID and original owner/pool/Q0 for three disjoint portions: carrier transport under cp_freight; preparation/wait/interruption/partial receiver line operation under treatment_partial; final processing and its complete terminal-residue fates under treatment_complete. Every actual resource event belongs to exactly one portion, including failed/partial attempts; a whole source and its contained stage cannot both be charged. Dedicated partial jobs record actual consumed line h H_partial=(end-start)/3600 for one original owner, with independently collected all-owner same-source line-hour denominator D_partial_h and full V_partial including its owned failed/idle stages. H_partial/resources survive U_complete=0. Final-source V_complete excludes transport and every partial-service-owned ID; any owned failed/interrupted final-campaign resources remain in that predeclared source/campaign with absolute responsibility until a positive final denominator, never also in V_partial. Qualified final output requires both measured original-entry genealogy and proof of all contract terminal fates; keep actual current material/residue kg and unfinished stocks separately. For each fixed final-source cohort c_U, independently collect all owners' uniquely qualified newly completed original-entry-equivalent kg D_U=sum_all(e0_kg*alpha_final), with exact entry/fraction set, s0 basis, completion gate and source period/version. Target U_complete is that original owner's subset, not a new physical weighment at a changed state. Closing that source cohort fixes its completed portion set; later redispatch or re-entry cannot add the same portion or change D_U. Newly completed previously unfinished portions can enter one later final-source cohort only once, retaining their original retail owner/pool/Q0, with independent all-owner D_U for that cohort. For positive native denominators initial treatment resources are X0=(U_complete/D_U)*V_complete+(H_partial/D_partial_h)*V_partial, then X0/Q0 once. No native/source denominator is retail Q0. Any original Q0_b=0 retains its original absolute responsibility without normalization; it cannot be moved to later positive sales. Ordinary later costs/corrections on an already owned stage revise its original V and all prior beneficiary results: DeltaX_b=(U_b0/D_U0)*DeltaV_complete+(H_b0/D_partial_h0)*DeltaV_partial, using only the applicable stage's fixed original source denominator/subset and the original Q0_b; never current dispatch kg, new entry or later sales Q. Source membership/extent changes require independently evidenced original-cohort correction and recomputation of every affected result/version, not an append-only duplicate completion. Zero D_U or D_partial_h with resources retains the actual original absolute vector and unresolved responsibility, not zero or an exception allocated to later sales. An additional genuinely new stage/portion is charged once with its own predeclared source/line/native extent and the original retail Q0; later completion adds only previously uncharged actual final stages, preserving every prior partial history. The source/stage registry, receiver untreated/WIP/finished-residue ledgers and resource totals must reconcile. An inseparable bundle, missing measured state conversion, original fraction, all-owner extent or final fate remains incomplete. Store, carrier and receiver custodians separately weigh calibrated gross/tare at each movement/transformation and independently observe each node/state opening/closing; receiver records dedicated line clocks and unique original-entry completion flags, reconciling all original-source correction receipts. | actual physical kg by state; s0-equivalent kg; h; dimensionless original fraction alpha | Each movement/portion completion/line boundary and independent stock close | Original carrier generation through actual final fate across periods | Store, transport handoff and actual receiver line gates | per reference flow | Original records, label/contract, calibration, uncertainty, all-owner reconciliation and historical corrections |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| q | retail_service | Q=count(E_Q), unique eligible final original entitlements e/original_ID; fixed reference=1Item(s), not an observed machine quantity. Apply denominator original acceptance/return/custody rules and report Q_g. | g; E_Q; e; original_ID; event_type; accepted; return_link; physical_node; contract_status | Q; reference |  |
| failed | failed_kit | N_F=count(unique F original_ID); amount=N_F/Q. W_total=sum_exact_sources (B_W/D_W)*V_W under source_responsibility and supplier_native; retain independently evidenced g/gate/count/mass conversion and failure-family resources. Restore actual first inbound I once under cp_freight; normal S manufacture/first inbound remain excluded, T/O follow proved original ownership. | g; original_ID; S_F_T_O; B_W; D_W; V_W; actual_M_i; supplier_gate; native_stage_records; precommit_timestamp_hash; Q | N_F/Q; W_total/Q |  |
| ac | electricity | K_raw=sum(end_kWh-start_kWh+signed_correction_kWh); K_owner=allocated noncontained K_raw; amount=3.6*K_owner/Q | start_kWh; end_kWh; signed_correction_kWh; contained_stage_ID; owner_driver; Q | MJ per reference flow |  |
| asset | building_asset; rack_asset; counter_asset; trolley_asset; pos_asset; router_asset; scale_asset | duration_h=(end-start)/3600; e_a=sum duration_h_i*net_area_ai*share_ai for surfaces, sum duration_h_i*share_ai for devices; f_a=e_a/L_a; sum_f_row=sum actual instances f_a; quantity=sum_f_row/Q; vector=sum f_a*V_a/Q | start; end; net_area; share; L_a; V_a; asset_ID; Q | Item(s) and lifecycle vector per reference flow |  |
| support | conditioning_service; cleaning_service; sanitary_service; network_service; payment_service | amount=B_s/Q; vector=(B_s/D_s)*V_s/Q; use service_scopes and support_owner fixed metrology | B_s; D_s; V_s; native_unit; Q | native service unit and vector per reference flow |  |
| freight_calc | loaded_freight; empty_freight; idle_freight | Measure T_loaded, K_empty and H_idle including engine-off waiting under the fixed five-class freight method. First determine same-source period/cycle/lifetime stage shares, then X_bk under direct/residual rules with beneficiary attribution once. Row activity=B_row/Q0; for positive B_row, K_row=sum X_bk/B_row and resources=sum X_bk/Q0; never apply B/D again to attributed X. Pure shared (B/D)*V requires the equivalence declared in freight. Zero B with resources retains original-owner absolute paths excluded from all K numerators. | vehicle_ID; stage_ID; OP_energy_segments; DW_replacement_cycle_km; TC_capacity_m3h; MT_job_trigger_cycle; VL_lifetime_capacity_m3h; all_owner_period_cycle_life; serviceable_m3; request_start_end; gross_load_t; loaded_km; empty_km; stationary_h; engine_on_h; Direct_bk; d_res_bk; X_bk; B_row; D_loaded; D_empty; D_idle; original_Q | t*km; km; h and vector per reference flow |  |
| waste_calc | waste_kit; treatment_complete; treatment_partial | Under waste_stages reconcile each store/transit/receiver and receiver untreated/WIP/residue state: close_s=open_s+actual_in_s-actual_out_s+measured_transform_in_s-measured_transform_out_s-confirmed_loss_s; measured residual=observed_close_s-predicted_close_s. D_dispatch is actual dispatch-state kg; U_complete=sum unique newly final(e0_kg*alpha), never current intake/residue kg; H_partial is independent native line h. Under treatment_sources X0=(U_complete/D_U)*V_complete+(H_partial/D_partial_h)*V_partial, then divide original Q0 once. Ordinary late resources correct DeltaX_b using the original stage fixed D and original beneficiary subset, then original Q0_b. Newly completed portions enter one independently all-owner-denominated new final source once, still correcting their original retail result. Re-entry creates no e0 and later views no additional completion; zero denominators retain absolute responsibility. | generation_ID; m_gen; s_gen; entry_ID; e0_kg; s0; alpha_genealogy; measured_state_conversion; store_transit_receiver_state_ledgers; D_dispatch; R_intake; physical_returns; U_complete_e0eq; unique_completion_flags; H_partial; D_U_e0eq; D_partial_h; V_complete; V_partial; DeltaV; fixed_original_source_set; original_pool; original_Q0; observed_close_by_state; confirmed_loss | state-specific physical kg; original-entry-equivalent kg; h; original-Q0 treatment vector and independent residual |  |
| support_aliases | conditioning_service; cleaning_service; sanitary_service; network_service; payment_service | For each immutable service_ID/source_ID/owner_ID: B_conditioning=B_s for conditioning_service; B_cleaning=B_s for cleaning_service; B_sanitary=B_s for sanitary_service; B_network=B_s for network_service; B_payment=B_s for payment_service. These aliases read the same actual B_s record, not additional activity. Each D_s/V_s is keyed to that same native source, period and unit. | service_ID; source_ID; all_owner_ID; B_s; D_s; V_s | B_conditioning; B_cleaning; B_sanitary; B_network; B_payment |  |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| complete_fields | all | All raw fields, native denominators, complete sources, exclusions, instrument status, responsibility and history must reproduce results; unknown is never zero. | Protocol originals and independent reconciliation |
| candidate_limits | all | Field eligibility, provider sources, flow bindings and scientific review remain to complete; this method reports no measured store values or approval. | Per-row completion record and disclosed limitations |
| identity_failed_kit | failed_kit | Completion: independently confirm exact object/state, Inputs/Product flows, Number of items/Item(s) and official bilingual names for Complete original factory-boxed corded rotary walk-behind electric lawnmower kit condemned or lost under retailer responsibility; verify native source, protocol cp_goods and amount N_F/Q. Remain an unbound candidate until complete. | Official original response and original field/provider evidence |
| identity_building_asset | building_asset | Completion: independently confirm exact object/state, Inputs/Product flows, Number of items/Item(s) and official bilingual names for Complete specialist retail building; verify native source, protocol cp_assets and amount sum_f_building/Q. Remain an unbound candidate until complete. | Official original response and original field/provider evidence |
| identity_rack_asset | rack_asset | Completion: independently confirm exact object/state, Inputs/Product flows, Number of items/Item(s) and official bilingual names for Complete retail storage rack; verify native source, protocol cp_assets and amount sum_f_rack/Q. Remain an unbound candidate until complete. | Official original response and original field/provider evidence |
| identity_counter_asset | counter_asset | Completion: independently confirm exact object/state, Inputs/Product flows, Number of items/Item(s) and official bilingual names for Complete retail counter; verify native source, protocol cp_assets and amount sum_f_counter/Q. Remain an unbound candidate until complete. | Official original response and original field/provider evidence |
| identity_trolley_asset | trolley_asset | Completion: independently confirm exact object/state, Inputs/Product flows, Number of items/Item(s) and official bilingual names for Complete unpowered box-handling trolley; verify native source, protocol cp_assets and amount sum_f_trolley/Q. Remain an unbound candidate until complete. | Official original response and original field/provider evidence |
| identity_pos_asset | pos_asset | Completion: independently confirm exact object/state, Inputs/Product flows, Number of items/Item(s) and official bilingual names for Complete touchscreen payment terminal; verify native source, protocol cp_assets and amount sum_f_pos/Q. Remain an unbound candidate until complete. | Official original response and original field/provider evidence |
| identity_router_asset | router_asset | Completion: independently confirm exact object/state, Inputs/Product flows, Number of items/Item(s) and official bilingual names for Complete store network router; verify native source, protocol cp_assets and amount sum_f_router/Q. Remain an unbound candidate until complete. | Official original response and original field/provider evidence |
| identity_scale_asset | scale_asset | Completion: independently confirm exact object/state, Inputs/Product flows, Number of items/Item(s) and official bilingual names for Complete digital platform weighing scale; verify native source, protocol cp_assets and amount sum_f_scale/Q. Remain an unbound candidate until complete. | Official original response and original field/provider evidence |
| identity_retail_service | retail_service | Completion: independently confirm exact object/state, Outputs/Product flows, Number of items/Item(s) and official bilingual names for Incremental specialist-store counter retail of factory-boxed corded rotary walk-behind electric lawnmower kits; verify native source, protocol cp_goods and amount 1 Item(s). Remain an unbound candidate until complete. | Official original response and original field/provider evidence |
| identity_conditioning_service | conditioning_service | Completion: independently confirm exact object/state, Inputs/Product flows, Area-time/m2*h and official bilingual names for Electric heat-pump zone-operation service; verify native source, protocol cp_support and amount B_conditioning/Q. Remain an unbound candidate until complete. | Official original response and original field/provider evidence |
| identity_cleaning_service | cleaning_service | Completion: independently confirm exact object/state, Inputs/Product flows, Crew-time/crew*h and official bilingual names for Dedicated dry floor-cleaning crew operation service; verify native source, protocol cp_support and amount B_cleaning/Q. Remain an unbound candidate until complete. | Official original response and original field/provider evidence |
| identity_sanitary_service | sanitary_service | Completion: independently confirm exact object/state, Inputs/Product flows, Person-time/person*h and official bilingual names for Toilet-access operation service; verify native source, protocol cp_support and amount B_sanitary/Q. Remain an unbound candidate until complete. | Official original response and original field/provider evidence |
| identity_network_service | network_service | Completion: independently confirm exact object/state, Inputs/Product flows, Time/h and official bilingual names for Reserved store network-connection service; verify native source, protocol cp_support and amount B_network/Q. Remain an unbound candidate until complete. | Official original response and original field/provider evidence |
| identity_payment_service | payment_service | Completion: independently confirm exact object/state, Inputs/Product flows, Time/h and official bilingual names for Acquiring-account operation service; verify native source, protocol cp_support and amount B_payment/Q. Remain an unbound candidate until complete. | Official original response and original field/provider evidence |
| identity_loaded_freight | loaded_freight | Completion: independently confirm exact object/state, Inputs/Product flows, Mass-distance/t*km and official bilingual names for Loaded road-freight movement; verify native source, protocol cp_freight and amount T_loaded/Q. Remain an unbound candidate until complete. | Official original response and original field/provider evidence |
| identity_empty_freight | empty_freight | Completion: independently confirm exact object/state, Inputs/Product flows, Distance/km and official bilingual names for Empty road-vehicle repositioning; verify native source, protocol cp_freight and amount K_empty/Q. Remain an unbound candidate until complete. | Official original response and original field/provider evidence |
| identity_idle_freight | idle_freight | Completion: independently confirm exact object/state, Inputs/Product flows, Time/h and official bilingual names for Stationary road-vehicle reserved-capacity operation service; verify native source, protocol cp_freight and amount H_idle/Q. Remain an unbound candidate until complete. | Official original response and original field/provider evidence |
| identity_waste_kit | waste_kit | Completion: independently confirm exact object/state, Outputs/Waste flows, Mass/kg and official bilingual names for Complete unusable factory-boxed corded rotary walk-behind electric lawnmower kit; verify native source, protocol cp_waste and amount D_dispatch/Q. Remain an unbound candidate until complete. | Official original response and original field/provider evidence |
| identity_treatment_complete | treatment_complete | Completion: independently confirm exact object/state, Inputs/Product flows, Mass/kg and official bilingual names for Completed final treatment of unusable factory-boxed corded rotary walk-behind electric lawnmower kit; verify native source, protocol cp_waste and amount U_complete/Q. Remain an unbound candidate until complete. | Official original response and original field/provider evidence |
| identity_treatment_partial | treatment_partial | Completion: independently confirm exact object/state, Inputs/Product flows, Time/h and official bilingual names for Dedicated electrical-waste preparation and partial-treatment line operation; verify native source, protocol cp_waste and amount H_partial/Q. Remain an unbound candidate until complete. | Official original response and original field/provider evidence |

## 9. Validation Rules

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| acceptance | all | Before use verify original supplier packing list and actual label/manual/state; the manufacturer source proves neither a current store stock nor a transaction, measured mass, lifetime, LCI or compliance. Use actual final acceptance evidence for Q; document all failed/internal/return histories and S/F/T/O closure. No methodological or field approval follows from this candidate. |  |
| identity | all | Only electricity has a retained historical official flow binding: Product flow Alternating current at point of use, provider/voltage unspecified, 1 MJ reference NCV, no elementary compartment. Other row identities remain explicit unbound candidates. Complete each row by independently confirming exact object/state/direction/type/property/unit and official bilingual names; Count or Mass support alone never binds a flow. Do not fabricate UUIDs or borrow a related machine/pure-material identity. |  |
| metrology | all | Responsible operator retains original calibrated instrument_ID, range, resolution, calibration validity and uncertainty for every scale, meter, survey and clock, before/after checks and all gaps. Scale actual gross/tare measurements belong to the same carrier/state/time; use signed true-minus-indicated correction once. Clock endpoints and error coverage must resolve each dedicated interval; missing intervals are incomplete, never zero or default-filled. Routine calibration/reference/survey/clock resources must have an actual complete native source stage, independently measured D and owner; prove containment in asset/support sources or add a reviewed exchange before claiming completeness. A context logger does not establish continuous compliance; no numeric acceptance limit or grace interval is invented here. |  |
| closure | all | Check every actual source_ID/stage_ID against exactly one row or contained-stage exclusion. All positive sources require finite native D and complete all-owner closure. Reconcile asset cumulative histories, freight, same-state carrier balances, treatment U and partial line clocks, support B/D and actual meter segments. Unknown quantity, supplier, release species/medium, source stage or identity remains incomplete and must be reported; absence requires affirmative evidence. No residual identifies an emission. Sources with unavailable required stages cannot be represented by a generic zero or fee. |  |
| projection | all | Preserve identical row/protocol/rule IDs, qualifiers, units, formulas, obligations and exceptions in both languages. Generate structured from Markdown, read actual supported arrays and full cell text in both languages, and verify every rule/source/card/protocol projects without orphan references. Translation alignment, finite check and identity markers are observations, not science/publication approval. |  |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | secondary_dataset; background_dataset |
| downstream_use | Incremental counter-retail service within the declared cross-brand class, each actual g/source/route stratum separately qualified; only after all completion gates, without cross-configuration mowing-performance equivalence |
| allowed_use | Separate service/F-original burden; when combined with merchandise system check S/F/T/O per original |
| excluded_use | Exclude all-machinery extrapolation, complete machine production/use, wholesale, online sales, energising/commissioning or incomplete sources |
| required_metadata | All reference qualifiers; original pool_ID/Q/version; native sources/stage registry; all owners/periods/cards/protocols |
| required_quality_disclosure | Per-card unbound identity; pending field/science review; gaps/uncertainty/lifetime and source updates |
| update_trigger | Configuration/state/route/resource/contract/metrology/life/source/return/treatment-completion/identity change recomputes original history |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| un-retail-62286 | official_guidance | UN CPC 3.0 62286; https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/62286 | Original note refers to group 441; does not extend this methodology to all machines. |
| un-mower-44121 | official_guidance | UN CPC 3.0 44121; https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/44121 | Confirms lawn/park/sportsground mower machine class within 441, distinct from hand tools. |
| bosch-rotak-manual | handbook | Bosch Rotak 32 R Original instructions F 016 L81 167 (30.10.14), pp.5–6,9; https://www.bosch-diy.com/storage/pl-pl/rotak-32-r-100048325-original-pdf-195110-pl-pl.pdf | Historical manufacturer example of mains-corded wheeled mower purpose and original delivery/assembly form only. Its brand/article/country/ratings/mass/manual and illustrated BOM are not cross-brand eligibility, default quantities or actual supplied-box evidence; no LCI/store/transaction/life/current approval. |
| un-specialized-622 | official_guidance | https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/622 | Specialized-store channel hierarchy; actual site eligibility still requires original store evidence |
| un-retail-62 | official_guidance | https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/62 | Separates specialized/non-specialized/remote/other non-store retail routes; no whole-leaf assertion |
| webb-mower-manual | handbook | Webb WEER33 Original Instructions 18 10 18, manufacturer PDF pp.1-3,7,9-10; https://webbgardenpower.co.uk/wp-content/uploads/2020/12/WEER33-1938122002-Instruction-Manual-v3-18-10-2018.pdf | Independent second-brand mains-corded wheeled rotary walking mower and packed components/assembly example only; no model ratings, mass, dimensions, pack or quantities adopted as defaults |
| showroom-counter | web_evidence | https://jbhostetter.com/departments/power-equipment/riding-push-mowers/ | Primary showroom/counter advice, homeowner corded-mower offer and hosted Beverly G. household purchase narrative; partial real-channel evidence, not a qualified exact boxed g transaction or independent receipt |
