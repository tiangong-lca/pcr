---
pcr_id: pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.non-specialized-store-retail-trade-services-of-games-and-toys
language: en-US
status: candidate
sync_with: pcr.zh-CN.md
---

# In-store retail of sealed unpowered magnetic wooden toy train sets: custody and checkout module

## 1. Scope and Applicability

This PCR covers a reusable partial incremental custody/checkout service class: new factory-made, manually pushed unpowered toy train sets with multiple wheeled vehicles joined by magnetic couplings, wooden or moulded wood-composite vehicle bodies, and their own metal/plastic wheels, axles, couplings, coatings and included detachable play parts. The complete manufacturer-defined set must be supplied in one unopened original retail package at a non-specialized walk-in physical store, held ambient and collected by the customer. It starts at actual first store receiving and ends at documented customer handover, supplier/internal transfer or waste dispatch, retaining subsequent acceptance corrections. The reference is a retail service, not toy manufacturing, rail transport or play time. Loose vehicles, tracks/scenery or powered accessories bundled as a railway system, non-wood-bodied toys, used/opened retail offers, battery/electronic/motor-driven trains, online/telephone-only sales, delivery, repair, assembly, functional demonstration and repacking are excluded routes. An opened or rejected return is an actual exception state requiring its own specific carrier and protocol; it is never an accepted sealed-set service or omitted event. A configuration inspection and signed activity absence record are mandatory; absence is never inferred from a web page. The partial module cannot represent complete retail until boundary_completion and completion_sum have been executed.

Manufacturers and commercial article numbers are traceability variables, not class gates. Each dataset fixes one manufacturer/model/lot and original configuration g: vehicle count, included play parts, solid-wood versus moulded wood-composite construction and actual cutting/drilling/moulding/assembly source route, complete material/BOM revision, magnetic assembly, finish/adhesive, label and original packaging. Final accepted configuration h must equal that complete sealed g. Another manufacturer in this class uses the same stock, source-responsibility, all-beneficiary allocation and one-final-Q methods, with its own measured masses, source-native inventories and actual flow identities; configurations are neither physically interchangeable nor assigned a shared generic BOM. IKEA LILLABO and PlanToys Classic Train are independent construction examples only; neither proves site eligibility, complete LCI, battery absence or safety conformity. No listed example mass, age statement or package weight is a class default.

The manufacturer’s damp-cloth care instruction is not evidence of actual store cleaning. The premises route is naturally ventilated, with no combustion, refrigerant-containing equipment, HVAC or purchased heat/cold in any store or landlord service supporting this pool. Require full store/landlord equipment and utility registers, contracts and inspection evidence. Unknown or present excluded equipment makes this route inapplicable; no default zero or deferred fuel/refrigerant method is permitted. No numerical mass, composition, efficiency or emission factor is prescribed. These records must be collected for the actual pool.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.non-specialized-store-retail-trade-services-of-games-and-toys |
| classification_refs | CPC3.0 62153; Non-specialized store retail trade services, of games and toys; narrower subset of group385 goods |
| covered_products | New complete sealed original sets of manually pushed, unpowered magnetic-coupled multi-vehicle wooden/wood-composite toy trains under the stated retail route; any manufacturer meeting the physical and site conditions |
| excluded_products | Toy manufacturing or play service; loose vehicles; bundled tracks/scenery/powered railway systems; non-wood bodies; battery/electronic/motor trains; used/opened sale offers; online/telephone-only retail; delivery, demonstration, repair, store assembly or repacking |
| representative_product | Examples only: IKEA LILLABO603.200.94 has three magnetic vehicles and listed beech/ABS/polyethylene/steel parts; PlanToys Classic Train6288 has three magnetically linked vehicles and solid wood plus PlanWood. Neither is a mandatory model or complete mass BOM; each real configuration needs its own inspection and sources |
| production_route | Store receipt; ambient sealed holding; visual package/label check; digital checkout; customer collection; reconciliation of returns and failures |
| market_state | New complete unopened original manufacturer set; actual configuration g and final h=g; country/lot/labels and physical absence of cells, motor and electronics verified for that instance |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Retail custody/checkout of one complete sealed original toy set |
| How much | One final-valid accepted originalID; the entire declared vehicle-and-play-part set is one service regardless of vehicle count, never one service per vehicle |
| How well | Actual complete sealed configuration, traceable originalID and qualified acceptance criterion; financial settlement alone is insufficient |
| How long or cycle | One prospectively fixed pool with acceptance cutoff and versioned late corrections; no assumed toy service life |
| reference_flow_link | accepted_service |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | In-store retail custody and checkout of one finally accepted sealed unpowered magnetic wooden toy train set |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | Item(s) |
| Required qualifiers | actual manufacturer/model/article/lot; original configuration g and final h=g; vehicle and included play-part counts; solid-wood/wood-composite construction; complete supplier BOM and finish/adhesive/magnet revisions and measured toy/package/component masses; verified absence of cells/motor/electronics; originalID register; actual country and age/warning labels; receiving gate and sourceIDs/native A/D/component X scope; pool dates/cutoff/correction versions; qualified final acceptance; non-specialized walk-in site and ambient customer-collection route; meter hierarchy/all-beneficiary denominators; partial exclusions and completion versions |

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| service_count | accepted_service | Number of items | Item(s) | One complete sealed original set corresponds to1 Item(s) accepted service. Q is final-valid unique originalID count; gross custody count is independent. All final cards are per1 Item(s) reference flow. |
| mass_carrier | toy_waste | Mass | kg | Measure actual complete dispatched carrier net kg excluding outside container; count-to-mass checks use matched originalID measured kg, never package catalog shipping weight. |
| electricity_energy | checkout_ac | Net calorific value | MJ | 1 kWh=3.6 MJ; preserve raw kWh, attribution and one final /Q; do not use toy power ratings. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Original complete sealed goods at actual first store receiving gate; partial service includes G_F separately via failed_supply |
| starting_condition_role | Incremental service with satellite physical goods and separately coupled failure supply |
| product_classification_scope | Narrower than CPC3.0 62153 and its group385 games/toys goods; manually pushed magnetic wooden/wood-composite toy-train subset, not all toys or all electric trains |
| recursive_input_rule | Do not feed this retail service back as its own input; original item resale keeps one source; provider source vectors must be nonoverlapping |
| upstream_dataset_requirement | Actual G_i toy/package/inbound source per originalID; F bound once; S/O/T continuing responsibility explicit |
| disclosure | Partial custody/checkout and failure-supply module; fixed missing modules in boundary_completion; unverified identities and data gaps |

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| class_function | all inventory rows | Class requires new manually pushed unpowered multi-vehicle train toys with magnetic couplings and wooden or moulded wood-composite bodies, own wheels/axles/coatings and original included detachable play parts, complete unopened original set at a non-specialized walk-in ambient customer-collection store. Each homogeneous dataset fixes manufacturer/model/lot, vehicle/play-part counts, wood construction and actual cutting/drilling/moulding/assembly source route, full BOM/finish/magnets/adhesive/package and original g; qualified final h=g and one originalID equals one service regardless of vehicle count. Brands are examples only. Other manufacturers meeting these conditions use the same methods but their own measured mass, source-native inventory and exact identities. Exclude loose/opened/used offers, tracks/scenery/powered-system bundles, non-wood bodies, battery/electronic/motor devices, online/phone-only channels, delivery, demo, testing, assembly, repair and repacking. No equivalence of play performance or BOM is implied. Declare every required reference qualifier with evidence; unknown physical eligibility, acceptance or required source data blocks completed use. Actual opening/rejection events remain in physical and responsibility ledgers, never silently dropped or counted in Q. | un-cpc3-62153; un-cpc3-385; ikea-lillabo-spec; plantoys-classic-spec; plantoys-planwood-process |
| route_gate | all inventory rows | Require a complete real set including all vehicles and included play parts declared by configuration g, detachable parts, magnets, coatings/adhesives/fasteners and original package body, closure, insert, label and printing. Supplier records plus inspection/weighing must resolve each material/state and net mass; website package shipping weight is not toy or package tare. Never use pure wood kg for a complete composite toy. Manufacturer age or certification statements are descriptive statements only: retain actual labels and jurisdiction evidence, do not claim verified compliance or prescribe a safety limit. Opened/missing-piece returns and actual added bag/receipt/pallet require concrete state-specific atomic cards/protocols in both languages before dataset completeness. Such returns cannot enter Q until the original sealed qualification is genuinely restored outside this route; physical exception quantities and already incurred activities remain recorded. Battery/electronics, assembly, testing, demo, repair and repacking are excluded routes and cannot be admitted merely by adding a card. | ikea-lillabo-spec; plantoys-classic-spec |
| custody_boundary | receipt; customer_return; customer_handover; supplier_transfer; internal_transfer; external_retention; toy_waste | Use goods-only stock G separately from held waste W. Gross event balance: G_open+N_receipt+N_return+N_reentry=G_close+N_handover+N_supplier+N_internal+N_external+C_condemned+L_missing. N_handover is an initially qualified customer handover; N_external is an initially never-accepted external handover. Their eventID sets are disjoint and each physical exit appears once. A later acceptance revocation without return changes no physical count. Count every physical return/handover event even for the same originalID. Condemnation moves goods to held waste once; W_open+kg_condemned+kg_other_admitted=W_close+kg_dispatch+kg_recovered_exit. N_reentry is only an actual independently documented recovery/re-entry event under a named state-specific extension; never relabel a customer return or add source production. kg_recovered_exit is the actual non-dispatch removal from held waste linked to that recovery, measured net kg and mutually exclusive from kg_dispatch; both ledgers must identify the same physical carrier and actual admissible or exception state. Without recovery both are zero only on evidenced absence. Actual dispatch is weighed net carrier kg, never subtracted from goods again. L_missing is a discrepancy requiring investigation, not an environmental emission or waste exchange; unresolved recipient/state blocks completeness. External retention without qualified acceptance remains a failed event and uses its actual recipient/state transfer, not retailer waste. |  |
| source_responsibility | all inventory rows | At first store receiving bind each originalID to its full supplier source vector G_i, in original complete-set units, containing toy, original package and supplier-to-store transport exactly once with separate component/source locators. Partition original source responsibility into disjoint S (final accepted), F (retailer failed/lost responsibility), O (open inventory), T (named supplier/internal/external continuing owner); G_total=G_S+G_F+G_O+G_T, component by component. These are environmental source ownership ledgers, not extra physical exchanges. The partial service includes G_F exactly once through failed_supply; it excludes G_S, G_O and G_T. Each originalID has one whole final responsibility; partial component ownership requires a supplier-inventory-vector extension before completeness. Downstream sold product couples G_S/Q separately; O and T carry their sources forward by signed ownership. Supplier return never deletes burden. A retained failed item, stolen/lost item or acceptance revoked without return keeps its same original source; F unless evidenced continuing T owner accepts it. No new production on resale; demo conversion transfers the same source to an asset T and is outside this route. |  |
| native_source | all inventory rows | Preserve source configuration g, actual service beneficiary h, sourceID/version and stage, each original numerator A_gkr and original reference denominator D_gk with units/property. For actual required source-reference quantity n_pgk, restore raw exchange N_pgkr=A_gkr*n_pgk/D_gk (or z_gkr*n_pgk for a source already normalized to that same denominator); never substitute final Q or h for D_gk. g need not equal h for support/provider assets; document measured conversion, completeness and applicability instead of renaming g. Preserve contained component X separately as included/excluded/unknown: an included component is not added beside the complete object, an actually excluded required component gets its own verified source, and unknown inclusion blocks completeness. Supplier toy, package, first-store freight, support capital and treatment stages retain disjoint source scopes. Attribute raw vectors to all beneficiaries before one final /Q; kg, count, area/time and energy are not interchangeable. Known positive source activity with zero compatible output, unknown conversion or nonpositive D remains unnormalizable, never zero or a guessed range. | ghg-product2011 |
| executed_activity | all inventory rows | Returns, rejection, cancellation, stock carry-forward, transfer, condemnation and subsequent recovery do not cancel electricity, labour-support, transport, cleaning or treatment already performed. Re-entering the same physical originalID retains its sourceID/version and prior activity links; no fresh manufacturing or negative treatment credit. Goods and held-waste ledgers record each actual gross movement and state change once. A recovered waste carrier must have receiver authorization, measured state/quantity, a specific return card and linked waste exit/goods re-entry; the same carrier cannot remain in W or be dispatched again. Rework/repair/repacking and toy demonstration remain outside this route; any such transfer records the actual named recipient/state and continuing source responsibility, rather than pretending the item still qualifies. All already performed activity stays with its causal pool/beneficiary, including refused, failed, closed and zero-output events. |  |
| boundary_completion | all inventory rows | This is explicitly a partial custody/checkout module, including gross goods movements, service, dedicated local checkout AC, actual whole toy-waste dispatch and G_F background through failed_supply. Complete retail requires disjoint modules for (1) premises operation: storage/lighting/natural ventilation fans and cleaning water/formulation/wipe/effluent carriers, under the evidenced no-combustion/no-refrigerant/no-HVAC/no-purchased-heat/cold route; (2) ICT/network and digital receipt service, separating measured local AC; (3) full capital: building including fixed luminaires/fan, shelves, checkout hardware and handling equipment, installation, actual maintenance and terminal carriers; (4) all post-gate supplier/internal/waste transport and actual empty/idle trips; (5) waste treatment after this dispatch gate. G_F is already included and must not be added again. Supplier-to-store freight stays solely in G_i and is excluded from module4. Source BOMS and package identity are mandatory for G_i even though sold-G_S manufacture is outside incremental service. Execute completion_collect, lifetime_share, transport_complete and completion_sum with the same pool/version and Q. No claim of complete business, whole-product LCA or standard conformity is allowed for this module alone. | ghg-product2011 |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| retail | Sealed toy-set custody and checkout | required | Actual homogeneous admitted-class sealed original route; conditional flows need presence/absence evidence | foreground | 1 Item(s) final accepted_service; Q final-valid originalIDs |

### Process: Sealed toy-set custody and checkout (`retail`)

#### Inputs

##### Product flows

###### Complete sealed magnetic wooden train-set original retail pack (`receipt`)

First store receiving of complete original packs counted by originalID; retain actual toy/package masses and source ownership separately.

- Selected flow: Complete sealed magnetic wooden train-set original retail pack
- Flow property / unit: Number of items / Item(s)
- Amount rule: N_receipt / Q; physical throughput only; no G_i background attached in this module
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_custody`

###### Complete sealed magnetic wooden train-set pack physically returned by customer (`customer_return`)

Returning the same pack does not create new manufacture. An opened/incomplete return needs its own state card before completeness.

- Selected flow: Complete sealed magnetic wooden train-set pack physically returned by customer
- Flow property / unit: Number of items / Item(s)
- Amount rule: N_return / Q; every actual intact sealed return event
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_custody`

###### Alternating current (`checkout_ac`)

Actual local checkout, scanner and local receipt-processing AC within the measured dedicated circuit; no assumed operating wattage, no toy charging or demonstration. Provider electricity background remains to be bound.

- Selected flow: Electricity, alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- Flow property / unit: Net calorific value / MJ
- Amount rule: 3.6 * E_checkout_attributed_kWh / Q
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_power`

###### Cradle-to-store supply of one complete sealed magnetic wooden train-set original pack (`failed_supply`)

Background-coupled input for retailer-responsible failed originalIDs, expressed as original complete-pack equivalents. Bind each actual provider inventory G_i including full toy, original package and supplier-to-store transport. It is separate from satellite gross receipt: never attach production to receipt as well. No arbitrary mass/count splitting of G_i.

- Selected flow: Cradle-to-store supply of one complete sealed magnetic wooden train-set original pack
- Flow property / unit: Number of items / Item(s)
- Amount rule: N_F / Q; each original source G_i once
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_supply`

#### Outputs

##### Product flows

###### In-store retail custody and checkout of one finally accepted sealed unpowered magnetic wooden toy train set (`accepted_service`)

One final-valid unique originalID service after all cutoff corrections, distinct from gross product handover.

- Selected flow: In-store retail custody and checkout of one finally accepted sealed unpowered magnetic wooden toy train set
- Flow property / unit: Number of items / Item(s)
- Amount rule: 1 Item(s)
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_acceptance`

###### Complete sealed magnetic wooden train-set pack handed to customer (`customer_handover`)

Count every initially qualified gross customer handover including a later-reversed sale; eventIDs are disjoint from initially unaccepted external_retention; acceptance ledger determines final service.

- Selected flow: Complete sealed magnetic wooden train-set pack handed to customer
- Flow property / unit: Number of items / Item(s)
- Amount rule: N_handover / Q
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_custody`

###### Complete sealed magnetic wooden train-set pack handed back to supplier (`supplier_transfer`)

A signed supplier handover is a physical product transfer; preserve named T or F original background responsibility independently.

- Selected flow: Complete sealed magnetic wooden train-set pack handed back to supplier
- Flow property / unit: Number of items / Item(s)
- Amount rule: N_supplier / Q
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_custody`

###### Complete sealed magnetic wooden train-set pack transferred to another store (`internal_transfer`)

Transfer to a named store keeps the same originalID and T source ownership; not a retail service or new production.

- Selected flow: Complete sealed magnetic wooden train-set pack transferred to another store
- Flow property / unit: Number of items / Item(s)
- Amount rule: N_internal / Q
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_custody`

###### Complete sealed magnetic wooden train-set pack retained by external recipient without acceptance (`external_retention`)

Use only actual documented gross external transfer events distinct from customer_handover. A revocation without return is an ownership/acceptance correction, never a second physical transfer. Retained failed pack has actual recipient/state and F or evidenced continuing T responsibility.

- Selected flow: Complete sealed magnetic wooden train-set pack retained by external recipient without acceptance
- Flow property / unit: Number of items / Item(s)
- Amount rule: N_external / Q
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_custody`

##### Waste flows

###### Damaged complete magnetic wooden train-set toy-and-original-package waste carrier (`toy_waste`)

Actual dispatched dry composite of the complete original set and its own damaged retail package, without cells or added disposal container. Measure whole consignment net kg with actual carrier composition and receiver acceptance. Separately removed components, opened/incomplete sets, wet contamination and outside containers need separate specific cards; never also report constituents of this same carrier. Waste treatment is outside this dispatch gate and completed separately.

- Selected flow: Damaged complete magnetic wooden train-set toy-and-original-package waste carrier
- Flow property / unit: Mass / kg
- Amount rule: kg_dispatch / Q
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_waste`

## 7. Allocation and Co-product Handling

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| pool_acceptance | accepted_service | Prospectively fix one site/channel/article/BOM/operational configuration pool with start/end dates and correction cutoff, retaining all failed, refused, idle and zero-sale cohorts. Q is the count of distinct originalIDs with final-valid qualified complete sealed-set acceptance at cutoff; do not subtract revoked IDs a second time. Financial refunds/discounts with valid acceptance do not change Q. Revocation without physical return removes acceptance. Repeated handover or resale of the same ID yields at most one final service; record all attempts. Late events replace original pool numerator, Q, stock/fates and S/F/O/T version using actual dates; do not charge a new period again. Q=0 is unnormalizable, carried visibly into the predeclared same-configuration pool, never dropped. |  |
| shared_subdivision | checkout_ac; all completion modules | Use dedicated meters/subdivision first. For a shared electricity parent split measured active, idle and fixed source-numerator pools E_j that reconcile to parent kWh. Within each j allocate E_j*d_pj/sum_b(d_bj) using one causal driver in the same unit for every actual beneficiary: active equipment measured busy h, idle equipment reserved h, premises fixed operation occupied/reserved m2*h. Closed/zero-sale reservations remain. Never sum h with m2*h or incompatible counts. Require known positive all-beneficiary denominators or retain unresolved. Subtract a submeter once only where its physical circuit is inside that parent; an independent disjoint meter needs no subtraction. Convert attributed kWh to MJ by3.6 and divide Q once. | ghg-product2011 |
| lifetime_share | all capital completion modules | For each actual asset retain full manufacturing/installation source vector A_a, complete object BOM and explicit operation/maintenance/end-of-life exclusions. Asset e_ap is beneficiary exposure and L_a is expected total lifetime exposure in the same unit: shelf/building reserved m2*h; checkout/handling equipment reserved device*h, including idle/closed reservations and all beneficiaries/history. f_ap=e_ap/L_a; A_ap=A_a*f_ap. After every life revision replace every historical beneficiary allocation with the new L_a, never restart full A_a. Cumulative fractions must not exceed1; at actual retirement use actual total lifetime exposure and replace all prior allocations so final fractions sum1. For each actual maintenance event m keep raw source vector A_m separate from manufacturing and its evidenced benefit interval; allocate A_mp=A_m*e_mp/sum_b(e_mb) with same-unit measured/reserved exposure for every actual beneficiary, including idle/closed beneficiaries and operator unused reservations. Dedicated events use their measured raw vector unchanged. Unknown or nonpositive denominators remain unresolved; carry cross-period benefit and replace every affected allocation after interval/exposure revisions, never charge a fresh full event to each period. Whole terminal carrier net kg multiplies its final lifetime fraction once, not a second manufacturing fraction; direct net weighing and BOM reconstruction excluding previously removed parts are exclusive. Provider lifecycle package requires signed model scope and sourceIDs; do not add its contained retirement again. | ghg-product2011 |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_custody | retail | receipt; customer_return; customer_handover; supplier_transfer; internal_transfer; external_retention | goods-only event register | N_reentry; recovery eventID and originating held-waste kg; originalID; eventID; article; lot; BOMrevision; package seal/state; declared vehicle/play-part presence; cell/motor inspection; event time; opening/closing goods; gross receipt/return/handover counts; initially qualified versus initially never-accepted disjoint exit eventIDs; condemnation count and actual kg; missing count; named recipient; physical handover signoff; owner S/F/O/T; sourceIDs | Scan originalID at each physical gate; inspect seal/parts and labels; reconcile stock counts, calibrated net weighing and signed handovers. Record financial/acceptance changes separately; do not invent a physical event. Aggregation detail: Raw gross totals by event type; apply custody_boundary; divide attributed event numerator by Q once | Item(s); kg | Each event and period close | Whole pool, including opening inventory and late corrections | Store receiving to final custody gates | per reference flow | Unique event IDs; photos; signed recipient/stock records; scale calibration; correction versions |
| cp_acceptance | retail | accepted_service | final acceptance ledger | originalID; poolID; gross handover links; complete sealed acceptance test and evidence; accept/revoke timestamps; physical return yes/no; financial adjustment only flag; cutoff; final valid state; prior versions; Q | Join acceptance and custody by originalID without using payment as acceptance. Apply acceptance_count to distinct final-valid IDs after corrections. Aggregation detail: Q=count distinct valid IDs; output1 Item(s); Q=0 unnormalizable | Item(s) | Every acceptance/correction and cutoff | Whole pool and reopened original versions | Same manufacturer/model/BOM/g/site/channel | per reference flow | Signed/traceable acceptance criterion; correction history; gross ledger reconciliation |
| cp_power | retail | checkout_ac | meter and causal allocation register | meterID; circuit diagram; time; start/end kWh; calibration; parent/submeter overlap; E_j active/idle/fixed kWh; all-beneficiary driver d_bj and unit; checkout attributable kWh; closed/failed/zero-sale hours; source/provider country/time; uncertainty | Use calibrated submeter for exact checkout circuit; subdivide shared parent only by measured pool and one common causal driver per pool; reconcile full parent. Aggregation detail: electricity_allocate yields attributed raw kWh then MJ/Q once | kWh; h; m2*h | Interval readings plus each configuration change | Entire pool including idle/closed | Dedicated measured checkout boundary | per reference flow | Meter calibration and diagram; all-beneficiary reconciliation; provider boundary |
| cp_waste | retail | toy_waste | whole carrier dispatch and held-waste ledger | kg_recovered_exit; linked re-entry eventID/quantity/state; consignmentID; originalIDs; condemnation times and count/kg; W_open/W_close kg; actual full toy/package material/BOM; dry state; cells absent; whole gross/tare/net kg; carrier/container exclusion; removed parts; receiver; transport/treatment scope; sourceIDs | Calibrated consignment net weighing at dispatch excluding outside container. Reconcile held-waste stock independently; do not reconstruct direct dispatched kg from generation balance. Aggregation detail: waste_dispatch; sum actual nonduplicated net dispatch kg/Q | kg; Item(s) | Each condemnation, dispatch and stock close | Whole pool with opening/closing held waste | Store waste holding to signed dispatch gate | per reference flow | Scale/tare records; photographs; manifests; recipient acceptance; cells/parts audit |
| cp_supply | retail | failed_supply | original supply and final responsibility ledger | originalID; complete article/BOM/package; supplier sourceID and version; G_i original boundary/unit; A_gkr; D_gk; n_pgk; g/h; included component X; cp_native links; production/original packaging/inbound segment source locators; actual supply units; S/F/O/T signed owner; N_F; no-return revocations; loss recipient/state investigation; stock transfer links | Obtain complete supplier inventory or reconstruct from verified supplier component inventories and actual BOM, including wood or wood-composite, polymer/metal, magnets/coating/adhesive/packaging and actual inbound freight; preserve component source conservation. Bind final whole originalID ownership before applying N_F/Q. Missing data remain unresolved. Aggregation detail: Sum G_F from unique final F IDs once; receipt and other custody rows have no background link; divide Q once | Item(s); kg; source-vector units | Each receipt, ownership change and correction | All original sources and current/historical pools | Cradle through first store receiving | per reference flow | Original provider inventories; full BOM/weighings; freight scope; ownership signatures; version conservation |
| cp_native | retail | failed_supply | source-native numerator/denominator and included-component register | sourceID; source version; originalID; source configuration g; final h; source stage/gate; A_gkr; D_gk; numerator/denominator property and unit; normalized flag; n_pgk and conversion; component X identity/amount/included-excluded-unknown; BOM/pack/freight overlap; all beneficiary attribution; positive-source zero-output flag | Read the actual complete original supplier/source inventory and original reference, not only a catalogue. Match its configuration and component scope against receiving inspection and measured required source quantity; reconcile stage overlaps and component inclusion before native_restore and final source ownership. Missing evidence remains unresolved. | native numerator units; native source reference units | Each source/version/receipt/correction | Entire original source cohort and every affected historical pool | Actual original cradle/first-store source and disjoint providers | per reference flow | Original full inventory and hashes; native reference definition; calibration/BOM; component inclusion and source-version ledger |
| cp_completion | retail | checkout_ac; failed_supply; toy_waste | disjoint external completion module ledger | moduleID; X_core_r raw core numerator and source links for exchange r; X_attributed_m_r compatible raw numerator attributed from module m to exchange r; sourceID/version; actual atomic flow identity/type/state/medium/property/unit; provider boundary; original denominator D_m; original raw numerator or normalized z_m; pool dates/site/configuration; all-beneficiary meters/drivers; capital A_a/e_ap/L_a/history/final carriers; maintenance event A_m/benefit interval/all e_mb/exposure unit/correction versions; complete store/landlord no-combustion/no-refrigerant/no-HVAC/no-purchased-heat/cold evidence; actual cleaning formulation final origin-destination kg and exclusive container retained/dispatch/wet carriers; formulation lot and complete source composition; disjoint component/element basis and units; outside molecular species q_out_s kg; molecular composition w_c_s; directly measured source-resolved c kg; source_fraction_c_s and source-fraction basis; source_attribution_mode; correction_mode; source attribution/composition/blank evidence; water/effluent meters; species identity/medium and external-boundary interval start/end, inlet/outlet F kg/h, dt h, correction mode, integrated net kg/capture/storage; actual trip/segment all-beneficiary reserved payload kg/reservation h/operator unused/empty/idle data and signed complete consignment inventory; dedup links; Q | Collect signed complete inventories for the fixed boundary_completion list. Verify measured species molecular composition and original formulation-lot source attribution against laboratory/source records; preserve component/element units and independent source_attribution_mode/correction_mode, excluding outside reaction atoms and avoiding repeated fractions or blank subtraction. Use prescribed completion_collect/lifetime_share/transport_complete; retain actual absence evidence. Add actual named atomic cards and bilingual protocols for each present exchange before a completed dataset is claimed. Aggregation detail: Restore compatible raw module numerators, attribute then completion_sum; no mixed-unit scalar | original module units | Each source event/version, meter interval and pool close | Same full pool plus complete asset history | Each explicitly excluded module with nonoverlapping gates | per reference flow | Signed provider inventory/scope; source hashes; meters/calibration; full driver denominators; asset correction ledger; receiver records |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| acceptance_count | accepted_service | Q = count(distinct originalID with final valid qualified acceptance at cutoff); output=Q/Q=1 Item(s). Revoked IDs are absent from the final set, not subtracted again. Late changes replace original numerator and denominator together. | originalID; final valid state; accept/revoke timestamps; cutoff; cp_acceptance | Q; 1 Item(s) accepted_service |  |
| custody_normalize | receipt; customer_return; customer_handover; supplier_transfer; internal_transfer; external_retention | For each event type r, q_r = N_r/Q using the gross actual physical event count once. Validate custody_boundary first; source ownership or no-return revocation creates no additional physical N_r. | N_receipt; N_return; N_handover; N_supplier; N_internal; N_external; disjoint exit eventID sets; initial acceptance state; G_open; G_close; N_reentry; C_condemned; L_missing; Q; cp_custody | six distinct count/Q exchanges |  |
| electricity_allocate | checkout_ac | E_checkout_attributed_kWh=sum_j(E_j*d_pj/sum_b d_bj); direct dedicated mode uses measured E_checkout unchanged. Modes are exclusive. q_AC=3.6*E_checkout_attributed_kWh/Q MJ. Meter overlaps removed only once using shared_subdivision. | E_j; d_pj; all d_bj and same unit; meter mode/overlap; direct E_checkout; Q; cp_power | checkout_ac MJ/Q | ghg-product2011 |
| waste_dispatch | toy_waste | kg_dispatch=sum actual (gross_kg-tare_kg) over unique dispatched consignments; q_waste=kg_dispatch/Q. Held-waste balance is an independent check, not another correction. No constituent kg duplicated beside the admitted whole carrier. | unique consignmentID; gross_kg; tare_kg; W_open; W_close; kg_condemned; kg_other_admitted; kg_recovered_exit; Q; cp_waste | toy_waste kg/Q |  |
| native_restore | failed_supply | For each compatible source exchange r, N_pgkr=A_gkr*n_pgk/D_gk; if source z is already normalized to the same native reference, N_pgkr=z_gkr*n_pgk instead, never both. Preserve actual original g and beneficiary h, unit conversion and contained X flag. Attribute this raw vector to final whole S/F/O/T originals before completion_sum; F source vector enters exactly once and divides final Q once. No final service count substitutes for native source reference; positive source with zero compatible output is unresolved. | A_gkr; D_gk; z_gkr; n_pgk; g; h; sourceID/version; component X inclusion; cp_native; cp_supply | Compatible raw G_i source vector in original exchange units |  |
| source_responsibility | failed_supply | N_F=count distinct final whole F originalIDs; q_F=N_F/Q original complete-pack equivalents. Couple each ID actual G_i once, not a generic average if suppliers differ; conserve G_total=G_S+G_F+G_O+G_T by original sourceID/version. G_S/Q belongs only to the separate sold-product downstream coupling. | all originalID; G_i supplier/component/package/inbound vectors; S/F/O/T final whole ownership; N_F; sourceID/version; Q; cp_supply | failed_supply Item(s)/Q with actual source links |  |
| completion_collect | boundary_completion | Restore each provider module to its original pool raw exchange vector R_m=z_m*D_m only when z_m is normalized and D_m is its evidenced original denominator; raw inventories remain unchanged. Subdivide source pools and attribute to this pool by shared_subdivision. For premises cleaning retain each actual purchased formulation kg with mutually exclusive final formulation-origin destinations: unused closing stock, used solution/wipe/container-residue closing stock, dispatched liquid/wipe/container, actual product carryout and measured original-formulation component/element mass transferred outside. Keep actual outside molecular species kg separate from original-formulation component/element kg. Source-origin mass excludes atoms acquired from outside reactants, added water or dirt. Use one evidenced disjoint component or element accounting basis across destinations; never add component totals to their constituent element totals or substitute partial elemental kg for whole formulation kg. For species s and source component/element c, retain actual molecular composition w_c_s (kg of c per kg of molecular species), source_attribution_mode and its evidence. In source_resolved mode use the directly measured original-source c kg unchanged. In source_fraction mode apply one evidenced source_fraction_c_s to the measured c mass once: g_origin_c_s=q_out_s*w_c_s*source_fraction_c_s, where q_out_s is outside molecular species s kg and g_origin_c_s is formulation-origin component/element c kg for that species; source_fraction is the share of that measured c mass from the identified formulation lot, not formulation concentration. Do not apply it again to source-resolved data. Never divide each species kg by formulation concentration to reconstruct whole formulation kg and then sum those reconstructed values across species. Complete source composition and conservation are required before reconstructing any whole-formulation source-mass total; otherwise retain the unresolved component/element vector. correction_mode and source_attribution_mode are independent recorded states: already blank-corrected data receive no further background subtraction, and already source-resolved data receive no further source-fraction multiplication. Used is an intermediate state replaced by its final destination, never an additional destination; retained and dispatched portions of the same container are disjoint; added rinse water/dirt is excluded from formulation-origin kg. Actual whole wet liquid/wipe/container kg is separate, never multiplied again by formulation fractions. Imported metered water is already net of internal reuse: no reuse subtraction. Direct effluent is actual V_discharge*rho of whole liquid; no evaporation/storage deductions; supply/stock balance is independent. Require measured full-liquid composition including dissolved formulation/dirt; do not turn water-only volume into whole carrier by an unrelated density. On-site fuel/refrigerant/HVAC and purchased heat/cold are prohibited by this route; verify complete store/landlord equipment and utility evidence or stop applicability. Transport fuel/species remain inside the complete transport provider inventory. Species emissions require actual species kg crossing the outside air/water/soil boundary from inlet/outlet mass flux, reconciled air/capture/storage changes; internal room generation is not outside release. Use either raw absolute inlet/outlet flux minus one background or already differential/blank-corrected data unchanged; never subtract blank twice. Retain capture/condensate in its actual whole carrier once; any discovered refrigerant equipment makes this route inapplicable. For each species and measured external-boundary interval t, integrate q_out_raw=sum_t((F_out,t-F_in,t)*dt) in kg, with measured F in kg/h and dt in h. In raw absolute mode remove the matched measured background/blank once; differential mode uses the observed net rate unchanged; already blank-corrected mode removes nothing further. Direct external flux is not reduced again by capture or storage; measured internal air/capture/storage is an independent mass-conservation check and each actual captured export is a disjoint carrier. Negative/unknown outside flux requires investigation, not clamp/credit. | moduleID; z_m; D_m; raw R_m; sourceID/version; source pool drivers; actual formulation-origin kg by exclusive final destinations; formulation lot and complete source composition; disjoint component/element mass basis; outside molecular species q_out_s kg; molecular composition w_c_s; measured source-resolved c kg; source_fraction_c_s and measured-c-mass basis; source_attribution_mode; independent correction_mode; source attribution/composition/blank evidence; container held/dispatch split; whole wet carrier kg; import/discharge meters; liquid rho/composition; supply/storage check; complete store/landlord absence evidence; species identity/medium; interval start/end; measured inlet/outlet F kg/h; dt h; integrated net kg; correction mode; background/blank; air/capture/storage/carryout; cp_completion | Compatible attributed raw atomic exchange numerators; completion gaps | ghg-product2011 |
| lifetime_share | boundary_completion | For each actual asset and beneficiary p use f_ap=e_ap/L_a and vector A_ap=A_a*f_ap with same-unit lifetime exposure and full historical replacement-version correction under allocation rule lifetime_share. Use actual terminal net kg*f_ap once, with final retirement denominator; maintenance source vectors are separate events. | assetID; full A_a source vector and BOM; e_ap; all beneficiary history; L_a expected/revised/actual unit; old/new versions; actual terminal net kg and mode; maintenance events; cp_completion | Attributed raw capital/maintenance/terminal vectors | ghg-product2011 |
| transport_complete | boundary_completion | Use one signed complete actual consignment-attributed provider life-cycle inventory for every post-gate trip, including all observed loaded, empty-return and stationary-idle legs, actual fuel/species and vehicle manufacturing/maintenance/retirement. Provider allocation evidence must retain segment-specific reserved payload kg and reservation h for every actual beneficiary, including operator unused capacity and empty/idle reservations; full-trip source totals and all positive same-unit kg*h driver totals must reconcile. Preserve the already attributed consignment vector unchanged, without another driver multiplication. A provider inventory excluding actual empty/idle legs, incomplete lifecycle scope or unknown allocation is unavailable; this route has no substitute-distance or unmeasured-fuel fallback. Original supplier-to-first-store segments remain only in G_i. | trip/segmentID; signed consignment source inventory and full lifecycle/empty/idle scope; original provider denominator and allocation evidence; all beneficiary reserved payload kg; reservation h; operator unused/empty/idle reservations; positive kg*h driver totals; full-trip sources; fuel/species/vehicle sourceIDs; inbound overlap; cp_completion | Attributed raw post-gate transport exchange vector | ghg-product2011 |
| completion_sum | all inventory rows | For each matching flow identity/type/state/compartment/property/unit r, X_core_r is its raw core exchange numerator and X_attributed_m_r is the compatible raw numerator already attributed from completion module m; q_complete_r=(X_core_r+sum_m X_attributed_m_r)/Q. Restore normalized provider vectors by completion_collect first, then sum only compatible raw numerators with exact sourceID/version deduplication and disjoint gates. Never add count to kg, kg to MJ, raw to normalized, or satellite goods movements to represented environmental source inputs. G_F is already in failed_supply; G_S/Q remains an explicitly separate downstream product coupling. Require identical pool/configuration/version and Q across modules; retain partial status until all fixed modules and additional actual atomic cards are complete. | X_core_r; all X_attributed_m_r; restored z_m/D_m; flow/property/unit matching; sourceID/version dedup ledger; Q; cp_completion | Complete per-reference atomic inventory, only after coverage acceptance |  |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| q_configuration | all inventory rows | Obtain real full supplier BOM and actual receiving toy/package/component masses; inspect cell/motor absence and complete magnets/paint/label components; actual age labels and signed no-demo/no-assembly/no-repack route evidence are required, not assumed. | Supplier revision; inspection photos; calibrated scale; labels; gate/event records |
| q_coverage | all inventory rows | Cover full prospective pool including refused/failed/closed/idle events, opening/closing stocks, no-return revocations and later corrections. Retain sampling/uncertainty/calibration and raw originals; unexplained missing events or source ownership remain gaps. | Event completeness and stock/source reconciliation; version ledger |
| q_partial | all inventory rows | Core custody rows receipt, customer_return, customer_handover, supplier_transfer, internal_transfer and external_retention are explicitly satellite physical flows without production links. failed_supply alone represents G_F. Disclose each excluded completion module, actual present/absent evidence, unbound identities and fixed completion results; partial core cannot be substituted for full retail. | Module coverage matrix; provider contracts; sourceID deduplication; actual atomic extensions |

## 9. Validation Rules

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| v_identity | all inventory rows | Unbound flow identities block database binding and publication, not a license to invent UUIDs. Before complete dataset use, direct-read each selected type, state, compartment and property/unit chain; retain original exact-byte hash and matching receipt. AC UUID is a point-of-use identity only and does not select grid/provider/voltage/loss. Require the actual upstream electricity source and country/time. |  |
| v_balances | all inventory rows | Reconcile gross physical event balance, goods-to-waste count/mass conversion by originalID and actual mass, held-waste balance, final acceptance ledger and G_i source ownership independently. Weigh toy, package and mixed complete waste carriers separately; no nominal webpage mass, unknown-zero or mass fraction split of an environmental vector. S/F/O/T ownership may change without physical movement. Check that every card uses reference_flow and exactly one final /Q; do not multiply source/destination or lifetime fractions twice. |  |
| v_completeness | all inventory rows | For each conditional card/module retain site inspection, provider contract and event/meter evidence of presence or evidenced absence for the complete pool. Unknown is unresolved. Missing BOM/magnets/packaging/cell inspection, source G_i, asset history, air/liquid fate, failed external recipient or provider empty-trip coverage blocks completeness. Additional actual exchanges require named atomic cards, raw protocols, calculations and bilingual sync before completeness; do not silently omit them. Publish partial scope and skipped modules even if numeric totals are available. |  |
| v_versions | all inventory rows | Require one source-version ledger across raw totals, attributed numerators, Q and all completion modules. Preserve original measurements; corrections replace earlier versions for every affected pool/beneficiary. Validate units before row-by-row sum, sourceID deduplication, provider boundaries and final acceptance chronology. This candidate is methodology guidance, not verified safety or environmental approval. |  |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | partial_incremental_retail_module |
| downstream_use | secondary_dataset; background_dataset |
| allowed_use | Custody/checkout and G_F contribution for this exact sealed-set route; complete-retail use only after fixed module completion and acceptance |
| excluded_use | Whole toy environmental claim; safety/legal conformity; whole CPC leaf; mixed-configuration average or unsupported other route; online delivery; uncompleted total retail |
| required_metadata | All reference qualifiers; source and provider boundaries; original denominators; pool/Q versions; S/F/O/T; full module coverage |
| required_quality_disclosure | Partial coverage; unbound identities; BOM/quantity/provider gaps; measurement uncertainty; source age and historical identity observation; all skipped work |
| update_trigger | BOM/package/label/channel/gate change; new actual exchange; acceptance revision; asset life/provider/source change |

## 11. Data Sources

| Source id | Type | Reference | Used for |
| --- | --- | --- | --- |
| un-cpc3-62153 | official_guidance | https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/62153 | Official explanatory note: trade related to group385 goods; classification context only |
| ikea-lillabo-spec | handbook | https://www.ikea.com/us/en/p/lillabo-3-piece-train-set-60320094/ | Actual manufacturer set identity, named parts/materials, magnetic coupling and label statements; not complete mass BOM, cell absence, retail activity evidence or independent compliance |
| un-cpc3-385 | official_guidance | https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/385 | Official games/toys goods list, including other toys; classification context, not environmental or safety equivalence |
| plantoys-classic-spec | handbook | https://www.plantoys.com/products/classic-train | Independent manufacturer example of magnetically linked solid-wood/PlanWood train vehicles. Composition claims and three vehicles are example-only; no full BOM/LCI, measured foreground, cell absence or store route eligibility inferred; no webpage mass becomes a default |
| plantoys-planwood-process | handbook | https://www.plantoys.com/blogs/blog/planwood-what-is-it-how-its-made | Manufacturer qualitative process evidence: wood cutting/sanding/drilling and sawdust/pigment/glue mixed then heat-moulded, trimmed/polished. Supports separate solid-wood/wood-composite route strata only; no universal recipe, yield, energy or supplier LCI inferred |
| ghg-product2011 | standard | GHG Protocol Product Life Cycle Accounting and Reporting Standard (2011), chapter9, printed page63; https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf | General subdivision/physical relationship allocation support only. Specific pools, drivers, lifetime ledgers and completion formulas are explicit PCR design and collection rules, not claims that the source mandates this toy-retail method or grants conformity. |
