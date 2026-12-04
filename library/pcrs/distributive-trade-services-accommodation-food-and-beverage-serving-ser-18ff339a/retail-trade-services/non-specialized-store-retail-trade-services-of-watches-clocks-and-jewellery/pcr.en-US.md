---
pcr_id: pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.non-specialized-store-retail-trade-services-of-watches-clocks-and-jewellery
language: en-US
sync_with: pcr.zh-CN.md
status: candidate
content_maturity: authored_methodology
---

# Incremental secure-counter retail service for original-packed plain sterling-silver band rings

## 1. Scope and Applicability

This partial incremental rule concerns secure custody and final-valid counter retail handover of new, unplated plain sterling-silver closed-band finger rings in unchanged complete original retail packaging. Each dataset fixes one actual configuration g; manufacturers and sizes are parameters of this reusable physical class, not PCR identity. It does not characterize the ring as the reference service, nor cover all jewellery/watches/clocks. The fixed completion duties remain binding before any complete-store claim.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.non-specialized-store-retail-trade-services-of-watches-clocks-and-jewellery |
| classification_refs | CPC 3.0 62154 — Non-specialized store retail trade services, of watches, clocks and jewellery; narrower / 较窄 |
| covered_products | New unplated plain sterling-silver finger rings with one solid continuous closed band, no mounted stone, enamel, moving/electrical part or personal engraving; factory-finished and unchanged complete original retail package; non-specialized walk-in secure-counter service |
| excluded_products | Other alloys or plated/coated/enamelled, hollow/open/adjustable/assembled rings; mounted stones, charms or multiple-ring sets; watches/clocks/parts; specialist stores; retailer opening/try-on/polishing/resizing/personalization, repaired/used goods, added/replaced packaging or home delivery |
| representative_product | Tiffany 1837 narrow ring SKU 22993771 size 6 and Pandora Polished Wishbone Ring 196314 are manufacturer specification cases only; neither proves complete class gates, actual non-specialized channel, supplier LCI or packaging BOM |
| production_route | Supplier casting or forming/joining followed by finishing is documented in its own complete background; store receiving, unchanged closed-packet secure storage, wired steel/glass cabinet, attended qualified counter handover and electronic receipt; no added packaging |
| market_state | New, dry ambient, original closed complete packet; no powered preservation; actual manufacturer/lot/material/structure/size/finish/package revision verified |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Incremental secure-counter retail service, not original ring manufacturing |
| How much | One final-valid service for one distinct original packet ID |
| How well | Declared configuration g and size in complete unchanged original packaging, physically qualified and finally accepted at counter; no proof from payment alone |
| How long or cycle | Declared pool from receiving through observation cutoff, with linked late-return replacement revisions |
| reference_flow_link | retail_service |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Incremental secure-counter retail service for original-packed plain sterling-silver band rings |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | Item(s) |
| Required qualifiers | non-specialized assortment/channel; site/counter; configuration_g; manufacturer/model/SKU/size; measured solid closed-band structure and mass; no stone/mounted part/electrics/personalization; actual sterling-alloy assay and casting_or_forming_joining route; unplated_uncoated finish; original complete pack revision/BOM; ambient dry state; observation cutoff; final-valid acceptance rule; S/F/O/T source owners; partial core/modules; supplier receiving gate; original inbound; cabinet model; all-electric support gate; meter/provider geography/voltage; native_source_A_D_X; original_g_to_beneficiary_h |

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| measure_count | retail_service; failed_original_packet; cabinet_manufacture; packet_receipt; packet_customer_return; packet_customer_handover; packet_supplier_return; packet_successor | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` | Item(s) | Count the precisely named complete packet, installed cabinet unit share or service; these are separate ledgers. No mass/count substitution; each final amount is per reference flow. |
| measure_energy | cabinet_electricity | Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` | MJ | Actual kWh times 3.6 gives MJ; divide common Q once. Provider-free electricity identity does not imply supply mix. |
| measure_carrier | packet_waste; cabinet_retirement | Mass | kg | Actual dry whole carrier net kg with cp_dispatch/cp_terminal; no catalogue tare or new composition multiplication. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | One actual class-admitted complete original packet configuration g at store receiving gate with its own U_i source and inbound boundary |
| starting_condition_role | incremental_service |
| product_classification_scope | Narrower subset of CPC 62154 linked to precious-metal jewellery in group 382/3824 only; no watch/clock group 484 equivalence |
| recursive_input_rule | Do not recurse retail service into itself; original merchandise U_i is a different product and only F enters this incremental service |
| upstream_dataset_requirement | Complete lot/pack-specific receiving-gate U_i with original inbound once; no generic pure silver substitute |
| disclosure | Partial counter core, mandatory exact completion, source owners, excluded consumer stages and unverified identities |

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| b_scope | all inventory rows | Admit only a documented non-specialized store selling mixed product categories; retain assortment, business/channel declaration and floor plan. A branded specialist shop is excluded. The physical class is a new unplated, uncoated plain sterling-silver finger ring with one solid continuous closed band, no hollow/open/adjustable construction, mounted stone/charm/enamel, moving/electrical part or personal engraving, supplied factory-finished in unchanged complete original retail packaging. Factory hallmark/brand inscriptions and plain wishbone contours are allowed; multiple-ring sets are excluded. Verify actual lot, assay, solid structure, mass, finish, solder/join and every actual original box/pouch/liner/label/adhesive component. Supplier casting or forming/joining and finishing route must be documented within its own U_i; this retail method never equates their manufacturing inventories. Sterling silver is a commercial material claim, not an assumed complete Ag925 recipe. Before admission obtain the actual manufacturer sterling-grade specification and lot-linked assay certificate: declared Ag mass fraction, measured Ag and other alloy/solder components, sampling coverage, named validated bulk-alloy assay SOP, calibration, detection limits, uncertainty and pass/fail decision against that predeclared specification. A hallmark or surface-only reading alone does not establish bulk alloy. Require the lot-specific finishing-process declaration showing no plating, coating or protective lacquer, supported by traceable inspection records; unresolved surface/bulk disagreement blocks admission. Supplier testing occurs before original retail closure and belongs to U_i; never open or destructively test a store packet within this route. Tiffany 1837 SKU 22993771 size 6 and Pandora 196314 are independent specification examples only, not admission, quantity, packaging or channel defaults. Another manufacturer meeting these same gates uses the fixed service method with its own measured/source evidence. | un-cpc-62154; un-cpc-382; tiffany-ring-spec; pandora-ring-spec |
| b_gates | counter | Start at the store receiving gate with counted individually identified complete packets; end at the final-valid customer counter acceptance for that original ID. No retailer opening, try-on, polishing, tarnish removal, resizing, engraving, battery operation, added bag or new gift wrap is admitted. Keep dry ambient storage without powered preservation; issue a traceable electronic receipt linked to the original ID, never proof of acceptance by itself. Incoming transport packaging removal is outside this incremental counter but mandatory in completion. Record intactness and packaging revision on every movement; a damaged/opened configuration requires concrete state-specific cards and bilingual sync before completeness. Customer travel/use/end-of-life are excluded; no delivery-to-home service output is claimed. | tiffany-ring-spec |
| b_acceptance | retail_service | cp_custody keeps gross physical movements and a separate acceptance-state history. Q is the count of distinct original packet IDs with one final-valid qualified counter handover at the stated observation cutoff. Refused/unaccepted handovers, revoked acceptance without physical return, internal transfers, missing packets and open stock do not enter Q. A financial refund/discount with still-valid acceptance does not remove Q. Physical return alone does not prove revocation. Repeated sale/return/resale before cutoff retains the same original ID and at most one final-valid service. Late revocation replaces the original pool denominator AND all its attributed numerators/fates, with actual event dates and version links; never subtract revocations again from an already final-state count. | ghg-product-2011 |
| b_ownership | failed_original_packet | At the SAME store receiving gate bind each original packet to one complete supplier vector U_i including ring plus evidenced complete original packaging and original supplier-to-store inbound transport exactly once. Partition original IDs into disjoint S (final-valid accepted), F (irrecoverable retail failure, discarded, genuinely lost or externally retained without acceptance), O (open stock) and T (named supplier/internal successor retaining the original background). N_received = N_S + N_F + N_O + N_T for the declared receipt cohort, including opening-stock source IDs. failed_original_packet is an actual characterized Product input N_F/Q of that complete receiving-gate packet, linking each F source once; it is not a custody satellite. Original production for S/O/T is outside this incremental service and stays with named merchandise/successor ledgers. Supplier return does not erase U_i; resale uses the same U_i. F recipients, physical condition and treatment/continuing responsibility must be known; lost is an investigation status, not an air emission or automatic waste dispatch. | ghg-product-2011 |
| b_physical | counter | Use TOTAL-CUSTODY counts (goods plus held waste): opening + new receipts + physical customer returns = closing + all gross customer handovers + supplier handoffs + internal successor handoffs + confirmed missing originals + actual waste dispatch. All gross handovers include both accepted and never-accepted events once; a later no-movement revocation reclassifies an existing event, never adds a second exit. Condemnation is an internal goods-to-held-waste state change and does not exit total custody; waste dispatch exits later. Opening/closing held waste and measured original-packet masses independently reconcile dispatch tickets. Named physical satellite cards are non-characterized custody transfers only; do not attach a second manufacturing dataset or transport to them. F background and treatment inputs remain characterized. |  |
| b_core | counter | This is a PARTIAL incremental secure-counter service: core includes separately metered cabinet electricity, the complete model-specific cabinet manufacturing/installation lifetime portion, cabinet retirement carrier, F original-packet background and actual complete discarded-packet dispatch. Core excludes common shop operation, cleaning, payment/receipt infrastructure, common building/fixed fixtures, shared security, maintenance/replacements and post-receipt freight. These remain mandatory completion modules b_completion through a_transport, never zero or assumed included. Counter electricity covers all wired LED/lock loads and idle/closed/failed periods; meter topology must distinguish included parent submeter from disjoint meters. The electricity flow specifies no provider/voltage; supply geography, voltage, losses and contract source require separate actual evidence. | jrc-retail-2013 |
| b_asset | cabinet_manufacture; cabinet_retirement | Admit one single actual complete wired steel/glass lockable display cabinet asset_id for this pool (installed_count=1), with verified full hardware/LED/lock/wiring BOM, no battery, and a signed provider boundary for manufacture plus installation. Exclude building, room lighting, payment terminal, external network, operation electricity, cleaning, repairs/replacements and end-of-life from that provider. cp_asset fixes complete installed-unit count, measured whole retirement carrier kg and actual component removals. Whole retirement direct net weighing already excludes removed parts; BOM reconstruction is an exclusive alternative with component weighed sums, never subtract removed parts twice. Repair/LED/lock replacement events are separate mandatory completion sources unless evidenced inside the original complete package; do not hide them in cabinet kg or charge a second full cabinet. |  |
| b_completion | counter | Completion responsibility belongs to the dataset producer before any whole-store retail-service claim. Create named atomic rows/protocols in both languages for each actual module exchange, bind its identity/provider and sync before declaring completeness. Required source modules: M_shop residual store electricity and landlord electricity; M_clean actual cleaning inputs and carriers; M_pay actual payment/receipt/network operation; M_build complete building plus room lighting/fan/fixed shelves/security infrastructure manufacture, maintenance and terminal carriers; M_repair actual cabinet and support-device repair/replacement events; M_freight all post-receipt store handling/returns/waste logistics excluding embedded original inbound; M_treat actual discarded-packet and cabinet treatment. Record present/absent/unknown for every module: quantify each present exchange; support absent status with actual full-period evidence; unknown is not absence. Keep this PCR partial until every required module is quantified and passes v_completion; a list of missing modules alone cannot become a complete-business result. | jrc-retail-2013 |
| b_support_gate | counter | The ONLY admitted completion configuration is all-electric shop/landlord support with documented absence of all on-site/landlord fuel combustion, purchased heat/cooling and refrigerant-containing systems serving this service, including backup, security and fire systems. Inspect plant registers, landlord signed scope, nameplates, service/refrigerant records, fuel/heat invoices and every study-period change. A heat pump or unknown refrigerant record fails this gate; no default zero refrigerant/fuel or deferred choice of estimation method is allowed. A different actual configuration requires separately authored species/fuel/emission cards and a complete executable method, reviewed and synced before any complete result. |  |
| b_clean | counter | M_clean must measure each actual supplied cleaning formulation separately in original-formulation kg: opening + receipts = closing unused + final retained used origin + dispatched liquid-origin + dispatched wipe-origin + dispatched container-residue-origin + measured spill/air-species origin. Intermediate used-to-rinsed changes REPLACE states, not add destinations. Complete original solution includes its water once. The source component input is original-formulation kg times verified component mass fraction once; this is original component kg, NOT an exterior molecular species emission. Original formulation kg, original component kg, exterior molecular species kg and whole wet carrier kg remain distinct. Actual whole wet rinsate/wipe/container dispatch is directly net weighed; never multiply it by original formulation fraction. Keep retained container residue distinct from actually dispatched container residue. Water input meters exclude internal reuse: do not subtract reuse. Metered wastewater = actual discharge volume times measured same-state density, with no evaporation/storage deduction. No volume-balance reconstruction is admitted by this completion route. Missing meter/density or unresolved origin/carrier balance blocks completion; source fractions/analytical blanks are applied once. For each original component c retain input_component_c_kg=formulation_kg*source_fraction_c once and disjoint original-component-origin destination kg. Species molecule kg is not original-component kg when chemical reaction adds/removes atoms: require actual reaction/tracer source-origin coefficient origin_ratio_c_s, with molecular weights/stoichiometry documented; component_origin_c_kg=species_corrected_s_kg*origin_ratio_c_s. Sum only conserved source-origin component kg, not whole wet or species molecule kg. Purchased solution water stays inside formulation input; separately metered tap/rinse water is additional only once. | jrc-retail-2013 |
| b_clean_species | counter | For each actual exterior port/species s and matched interval t collect kg/h and actual interval_h_t. Mutually exclusive flux modes: absolute mode J_net_st=J_out_st-J_in_st-J_blank_st; raw differential mode J_net_st=J_diff_st-J_blank_st; already-blank-corrected differential mode J_net_st=J_corr_st with no second background/blank subtraction. Record exactly which inlet/background and instrument blank are included; do not duplicate them. For source attribution choose one exclusive mode: actual source-resolved J_source_st directly OR measured net port flux times one evidenced source_origin_fraction_st; never apply component composition fractions to infer an exterior flux. Exterior attributed molecular species kg=sum J_attributed_st*interval_h_t over matched ports/intervals. Actual air/capture stock changes, internal generation/uptake, inlet, capture/condensate/export and outlet form an independent complete control-volume check; they are NOT subtracted again from already measured exterior flux. Internal capture/condensation is not exterior emission; whole wet condensate is a disjoint actual liquid carrier. Original component-origin accounting excludes atoms added from outside reactions: actual origin_ratio_c_s and molecular weights/stoichiometry map measured molecular species to conserved original component-origin kg; never divide every species by source concentration to reconstruct whole formulation. Investigate negative fluxes with uncertainty; no zero clamp, negative output or automatic uptake credit. Unknown ports, stocks, source attribution or origin coefficients block completion. |  |
| b_strata | counter | Before observations define one homogeneous dataset configuration g: manufacturer/model/market and SKU, solid-band contour/size/measured net mass, actual alloy assay/finish/join, documented manufacturing route/lot, complete original packaging revision/BOM, site/cabinet and receiving-to-counter gate. Changes create separate source/variant strata with their own U_i, original IDs, final Q_h, stocks, measured terminal kg and source boundaries. Different sizes, shapes or suppliers share only these fixed service equations. Cabinet/store sources may serve many strata and unrelated beneficiaries: retain all of them in allocation denominators, including idle/failure/stock periods and operator residuals. Never average already normalized stratum results or silently omit a zero-output stratum. Examples do not establish an actual site is eligible. | tiffany-ring-spec; pandora-ring-spec |
| b_reentry | counter | Keep separate goods and held-waste stock ledgers in addition to total custody. With K actual condemnation and J documented held-waste release before dispatch, goods_open + receipts + customer_returns + J = goods_close + all_customer_handoffs + supplier_handoffs + successor_handoffs + missing_goods + K; held_waste_open + K = held_waste_close + waste_dispatch + missing_held_waste + J. Every K/J preserves original ID/date/state and source owner. J is admitted only after actual inspection confirms the same unchanged closed class configuration and supplier acceptance; it does not create a receipt, new manufacture or second U_i. Opening/polishing/repair/repacking requires a different reviewed route, never a fictitious J. Actual dispatch/treatment is not undone on paper. Reclassify final S/F/O/T once when evidence changes, while retaining and attributing every already incurred storage, handling, return, inspection and treatment activity; no negative activity or avoided-treatment credit. Actual return after dispatch requires its real boundary/state-specific cards before use. |  |
| b_native | all inventory rows | cp_native for counter sources and cp_terminal for retirement sources retain source native A_s, original denominator D_s, original configuration g, source/version/event/boundary, original property/unit and disjoint component X_sc separately from final beneficiary h and Q_h. Declare exclusive native mode: raw A_s stays raw; normalized A_s is restored to X_s=A_s*D_s once. A provided disjoint raw component X_sc is already a numerator and is not multiplied by D_s. Cumulative meter/stock observations yield endpoint differences or interval totals, never sum snapshots. Map actual beneficiaries under existing a_electric/a_asset/a_support/a_transport; these weights are not applied again when the provider or existing formula already attributes X. Record original raw, overlap removal, already-attributed status, each h share and residual responsibility; sum shares and residuals to the complete original source. Unknown D_s, original g/source boundary, conversion or beneficiary map and positive source with zero driver/Q_h remain raw unresolved blockers, not zero. Each compatible final amount is attributed raw numerator divided by Q_h once; incompatible units/states/providers stay separate. |  |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| counter | Secure cabinet custody and counter acceptance | required | every admitted pool | incremental service | Q final-valid original IDs |
| retirement | Actual cabinet retirement | conditional | actual retirement; otherwise retain documented live asset | terminal carrier | same Q |

### Process: Secure cabinet custody and counter acceptance (`counter`)

#### Inputs

##### Product flows

###### Failed original background (`failed_original_packet`)

Characterized upstream responsibility input, not a second physical receipt. Its provider is the exact ring plus complete original pack manufacturing and original inbound transport U_i; no retailer operation or disposal.

- Selected flow: Complete original-packed plain unplated sterling-silver closed-band ring configuration g at store receiving gate
- Flow property / unit: Number of items / Item(s)
- Amount rule: N_F / Q Item(s)
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_source`
- Sources: `tiffany-ring-spec`

###### Cabinet operating electricity (`cabinet_electricity`)

Input at use point for wired cabinet LEDs/lock including closed/idle/failure. No room lighting or payment device is hidden in this meter.

- Selected flow: Electricity, alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` / MJ
- Amount rule: 3.6 * E_counter_kWh / Q MJ
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_energy`
- Sources: `jrc-retail-2013`

###### Complete cabinet manufacture and installation (`cabinet_manufacture`)

One actual model-specific complete installed package measured by unit count and lifetime exposure. Provider exclusions and complete BOM are b_asset.

- Selected flow: Manufacture and installation of one complete wired steel-glass lockable display cabinet
- Flow property / unit: Number of items / Item(s)
- Amount rule: f_ap / Q Item(s)
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_asset`
- Sources:

###### Original physical receiving custody (`packet_receipt`)

Physical custody satellite from supplier only; original background is assigned by b_ownership, not attached here. Opening stock is a ledger balance, never a new receipt.

- Selected flow: Intact closed original-packed plain unplated sterling-silver closed-band ring configuration g
- Flow property / unit: Number of items / Item(s)
- Amount rule: N_new_receipt / Q Item(s)
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_custody`
- Sources:

###### Customer physical return custody (`packet_customer_return`)

Physical return satellite of an existing original ID, including returns with still-valid acceptance. No second original production or automatic second service.

- Selected flow: Customer-returned intact closed original-packed plain unplated sterling-silver closed-band ring configuration g
- Flow property / unit: Number of items / Item(s)
- Amount rule: N_customer_return / Q Item(s)
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_custody`
- Sources:

#### Outputs

##### Product flows

###### Final-valid service output (`retail_service`)

The service is counted; the original ring is the serviced merchandise, not this service identity.

- Selected flow: Incremental secure-counter retail service for original-packed plain sterling-silver band rings
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: 1 Item(s)
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_custody`
- Sources: `ghg-product-2011`

###### Gross customer physical handover (`packet_customer_handover`)

Non-characterized physical satellite includes all accepted and never-accepted gross handovers once. Final unaccepted external retention records named recipient/state and F background; no automatic waste.

- Selected flow: Intact closed original-packed plain unplated sterling-silver closed-band ring configuration g handed to customer
- Flow property / unit: Number of items / Item(s)
- Amount rule: N_customer_handover / Q Item(s)
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_custody`
- Sources:

###### Physical supplier handoff (`packet_supplier_return`)

Non-characterized physical satellite; named supplier retains original U_i under T. Actual return logistics is M_freight, not original inbound repeated.

- Selected flow: Intact closed original-packed plain unplated sterling-silver closed-band ring configuration g returned to supplier
- Flow property / unit: Number of items / Item(s)
- Amount rule: N_supplier_handoff / Q Item(s)
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_custody`
- Sources:

###### Physical internal successor handoff (`packet_successor`)

Non-characterized physical satellite to a named successor, never a retail output. T retains the same U_i; demonstrator conversion is outside scope and requires explicit asset-source transfer, not F plus new manufacture.

- Selected flow: Intact closed original-packed plain unplated sterling-silver closed-band ring configuration g transferred to internal successor
- Flow property / unit: Number of items / Item(s)
- Amount rule: N_successor_handoff / Q Item(s)
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_custody`
- Sources:

##### Waste flows

###### Actual discarded complete packet dispatch (`packet_waste`)

One actual complete ring-plus-actual-original-package mixed waste carrier sent to a named permitted receiver with an evidenced whole-package sorting/treatment contract. Use actual net consignment kg; do not split and also count silver/box kg. Treatment is M_treat, excluded from this transfer. If any component is removed the state differs and this card cannot cover it.

- Selected flow: Discarded complete dry closed original-packed plain unplated sterling-silver closed-band ring configuration g
- Flow property / unit: Mass / kg
- Amount rule: m_packet_dispatch_kg / Q kg
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_dispatch`
- Sources:

### Process: Actual cabinet retirement (`retirement`)

#### Outputs

##### Waste flows

###### Actual cabinet retirement carrier (`cabinet_retirement`)

Actual dry whole cabinet net carrier including retained LED/lock/wiring, no battery; its separately measured removed parts are disjoint. One terminal dispatch with provider treatment in M_treat. In-service years retain absence evidence, not an invented retirement rate.

- Selected flow: Discarded complete wired steel-glass lockable display cabinet
- Flow property / unit: Mass / kg
- Amount rule: m_cabinet_terminal_kg * f_ap / Q kg
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_terminal`
- Sources:

## 7. Allocation and Co-product Handling

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| a_pool | all inventory rows | Prospectively declare one same-configuration site pool and observation/return policy; retain every refused, failed, idle, closed and zero-sale interval in that pool. Q=0 leaves measured raw numerators and original responsibility intact and is unnormalizable; never delete it or borrow a successful SKU denominator. Late evidence replaces old versions across all affected pools; a historical burden cannot remain charged to its old pool and be charged again to a new one. No revenue or silver-price allocation is admitted. | ghg-product-2011 |
| a_electric | cabinet_electricity | Prefer direct cabinet circuit subdivision. If the cabinet serves multiple configurations, attribute each measured cabinet interval kWh by reserved usable shelf area m2 times actual reservation hours for ALL beneficiaries. Include empty reserved slots, closed/idle periods and unused cabinet area as an operator beneficiary; allocate that operator residual across all store service pools by store reserved area m2*h in the SAME interval. All weights have identical units and sum to one. Never sum task counts and area-time. Parent store residual subtracts cabinet submeter only if topology proves inclusion; independent disjoint meters are added without subtraction. | ghg-product-2011 |
| a_asset | cabinet_manufacture; cabinet_retirement | Maintain one persistent cabinet asset ledger for every historical period/beneficiary. e_ap is reserved shelf area m2*h attributed by a_electric (including redistributed operator area-time); L_a is expected lifetime usable shelf area m2*h from measured area, calendar lifetime and reservation plan. Manufacture share f_ap=e_ap/L_a, cumulative shares <=1. At a changed lifetime/BOM, REPLACE every prior beneficiary share and post differences against the same source version, never restart manufacture. At actual retirement use actual lifetime exposure as L_a and reconcile all beneficiary shares to one, allocating final unused time by the same operator rule. Retirement quantity is measured whole carrier kg times this final responsibility f_ap ONCE, never times another manufacture fraction. Terminal carrier occurs once; provider-contained treatment cannot be duplicated. | ghg-product-2011 |
| a_support | counter | M_shop uses measured all-beneficiary interval residual electricity and allocates by reserved store floor area m2*h including stock, refused and closed-time reservations; unused operator area is redistributed across all actual service pools by their positive same-interval reserved area-time. M_clean subdivides measured cleaning batches then uses cleaned area m2 of all benefited zones; common zones use the same store-area-time weights. M_pay splits measured active operation, idle, and network source-numerator pools first: active energy by measured device-active seconds, idle energy by reserved terminal hours, network energy by actual transferred bytes; each pool has its own same-unit all-beneficiary denominator including failures. Reconcile numerator pools to parent meters before allocation. M_build uses each complete asset actual reserved area-time e/L, with all-history replacement/final residual rules of a_asset; device assets use reserved h/h lifetime, never m2*h divided by h. M_repair uses actual event material/service quantities assigned by repair cause then the same beneficiary exposure fractions; no assumed annual rates. M_treat links each actual carrier kg to a provider covering only its evidenced transport/treatment boundary once. | ghg-product-2011; jrc-retail-2013 |
| a_transport | counter | For each actual segment s of post-receipt logistics, obtain actual consumed fuel/energy and provider full segment lifecycle transport service including empty/idle travel. Its verified source boundary must include actual vehicle manufacture/installation, actual maintenance/replacements, vehicle end-of-life and operation fuel/energy plus its upstream supply, each source once; a fuel-only provider is incomplete. Actual measured fuel is QA rather than another characterized input when already included in the provider. Disjoint lifecycle sources may be assembled only with exact source-boundary overlap removal before applying the segment weight. Allocate raw segment numerator X_s to beneficiary j using w_js = reserved payload kg_js * actual reserved h_js divided by the sum of reserved payload kg_bs * actual reserved h_bs across ALL beneficiaries b in that SAME segment. Empty unused payload reservation is the operator beneficiary and is redistributed over all actual service pools by their positive same-segment reserved kg*h; a wholly empty segment remains operator raw responsibility until a documented causative service pool is attached, never zero t*km. Store distance and idle hours separately for QA. A provider already attributed to this consignment is used directly; its segment allocation is QA only and is not multiplied again. Original supplier-to-store inbound embedded in U_i is excluded here for S/F/O/T. Return/supplier/waste legs are new actual segments, counted once; verify provider includes empty route or add measured vehicle-km activity with overlap removed. | ghg-product-2011 |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_custody | counter | physical custody and service states | event ledger | original_id; K; J; missing_goods; missing_held_waste; state_release_inspection; supplier_reacceptance; configuration_g; manufacturer; model; SKU; size; actual_solid_structure; finish_absence_evidence; manufacturing_route; packaging_revision; pool_id; event_id; actual_date; supplier; recipient; physical_state; opening_goods; opening_held_waste; N_new_receipt; N_customer_return; N_customer_handover; acceptance_state; acceptance_qualification; revocation_id; financial_only; N_supplier_handoff; N_successor_handoff; N_confirmed_missing; N_dispatch_originals; closing_goods; closing_held_waste; observation_cutoff; prior_version; S; F; O; T; Q | Barcode/tag each complete original packet; count signed physical events at receiving, cabinet, counter and actual recipients. Reconcile daily counts to POS/return/investigation records independently of payment. Inspect every b_scope/b_strata material/structure/route/state gate and actual SKU/size/package/channel evidence; no scanner event without physical/acceptance evidence. Record actual K/J events with signed state-release inspection and supplier reacceptance and reconcile both goods and held-waste ledgers under b_reentry as well as total custody. Retain no-sale/closed periods and investigate missing originals. Actual tampering/opening blocks the intact-card route. per reference flow; derive disjoint gross custody counts and final-state distinct Q separately using calc_custody and calc_service; no second revocation subtraction | Item(s); date | Each event; daily reconciliation | Full prospectively declared pool plus linked late events | Same site/counter/configuration | per reference flow | Signed events; physical stock audits; return/recipient records; version reconciliation |
| cp_source | counter | complete original background | supplier source ledger | original_id; U_i_source_id; U_i_version; supplier_lot; configuration_g; manufacturer; model; size; manufacturing_route; ring_alloy_certificate; sterling_grade_specification; declared_Ag_mass_fraction; measured_Ag_mass_fraction; alloy_solder_components; assay_SOP; sampling_coverage; calibration; detection_limits; uncertainty; assay_pass_fail; surface_finish_process_declaration; inspection_record; actual_solid_structure; finish_absence_evidence; actual_mass_kg; plating; solder; package_revision; complete_component_BOM; origin_gate; original_inbound_segment_id; original_inbound_included; N_received; N_S; N_F; N_O; N_T; background_owner; fate; recipient; original_denominator; source_boundary | Obtain signed supplier complete packet inventory and original inbound segment service; inspect mass/BOM against actual lot and package. Website is specification only. Verify the lot-linked bulk-alloy certificate, grade specification and no-plating/coating/lacquer finishing declaration under b_scope before admission; retain assay SOP, sampling, uncertainty and decision evidence without opening the retail packet. Link each original ID and partition S/F/O/T; reconcile source inventories, units and original receiving gate. Missing quantified complete background or recipient is unresolved, not zero. per reference flow; calc_ownership; N_F/Q receives complete U_i once; S/O/T retain original source responsibility outside this incremental service | Item(s); kg | Each lot and fate change | All originals including opening sources and late revisions | Supplier to same store gate | per reference flow | Supplier signed BOM/inventory; package photos; alloy evidence; freight boundary; identity bindings |
| cp_energy | counter | cabinet electricity | interval meter | meter_id; topology; parent_includes_submeter; interval_start; interval_end; opening_kWh; closing_kWh; E_counter_kWh; shelf_area_m2; reserved_h; all_beneficiaries; operator_unused_m2h; store_reserved_m2h; closed_idle_failure; provider; geography; voltage; line_loss_boundary; calibration; uncertainty | Read calibrated circuit meter each interval; audit wiring and compare measured parent/child boundaries; integrate every closed/idle/failure interval. Measure shelf geometry and actual reservation histories for all beneficiaries. Apply a_electric once; store independent-meter sums separately. Resolve provider/voltage supply before complete use. per reference flow; calc_electricity converts attributed E_counter_kWh to MJ then divides Q once | kWh; m2*h | Each interval over entire pool | All measured study intervals | Actual cabinet and all beneficiaries | per reference flow | Calibrations; raw reads; topology; reservation and full reconciliation |
| cp_asset | counter | cabinet lifetime manufacture | persistent asset ledger | asset_id; model; complete_BOM; installed_count; provider_source_id; provider_boundary; install_date; shelf_area_m2; reservation_calendar; e_ap; L_a; f_ap; all_prior_beneficiaries; original_source_version; lifetime_revision; replacement_allocation_version; operator_residual; repair_event_ids; retirement_date | Inspect actual complete wired cabinet and provider signed manufacture/installation boundary; measure usable shelf area and preserve every beneficiary reservation period. Establish evidenced expected lifetime calendar, not a default. Recompute all historical versions after revisions and actual retirement under a_asset. Acquire/stock ledger validates installed count only. per reference flow; calc_asset; current e_ap/L_a is manufacturing unit share; historical updates replace old allocations | Item(s); m2*h | Each reservation period, revision and retirement | Full asset life and all previous periods | Actual complete cabinet; all beneficiaries | per reference flow | Provider signed BOM/boundary; dimension measurements; calendar; all-history corrections |
| cp_terminal | retirement | cabinet terminal carrier | actual retirement consignment | asset_id; retirement_event_id; carrier_state; direct_or_BOM_mode; gross_kg; tare_kg; measured_removed_component_kg; m_cabinet_terminal_kg; moisture_state; final_L_a; final_e_ap; f_ap; dispatch_date; receiver; treatment_source_id; transport_included; provider_overlap; calibration; source_id; source_version; event_id; source_boundary; original_g; beneficiary_h; native_mode; A_s; D_s; native_property; native_unit; X_s; component_id; X_sc; cumulative_mode; opening_read; closing_read; conversion_evidence; overlap_portion; already_attributed; allocation_driver; all_beneficiaries; attributed_raw_h; operator_residual; Q_h | At actual retirement weigh the complete remaining dry cabinet net on calibrated scale OR reconstruct from actual weighed retained components; retain mutually exclusive mode. Do not deduct removed parts again from direct net weights. Record receiver/provider transport and treatment; if live, retain asset register and no-retirement evidence. For every retirement source preserve native A_s/D_s and disjoint raw X_sc, original g and final h/Q_h with all beneficiaries and overlap reconciliation under b_native/calc_native; final f_ap is already attributed and must not be applied again. Use final all-history responsibility from cp_asset once. per reference flow; calc_asset_terminal; actual whole carrier kg multiplied by final f_ap once then divided Q | kg; m2*h | Each actual retirement | Full actual lifetime and terminal event | Same cabinet asset | per reference flow | Calibration; weighing; removed-parts partition; receipt; complete provider scope |
| cp_dispatch | counter | discarded complete ring packet | actual waste consignment | original_id; source_id; condemnation_date; K; J; missing_held_waste; opening_held_waste; closing_held_waste; dispatch_id; actual_date; complete_packet_state; gross_kg; tare_kg; m_packet_dispatch_kg; N_dispatch_originals; dry_state; receiver; whole_package_sorting_contract; treatment_boundary; transport_boundary; calibration | Net weigh actual complete dry packet consignment at dispatch with calibrated scale; reconcile individual original IDs and whole-package receiver contract. Reconcile the complete held-waste equation opening_held_waste + K = closing_held_waste + actual_dispatch + missing_held_waste + J by original ID; record each measured state mass independently. J or confirmed missing stock is not dispatch. This is independent QA; never alter measured dispatch by subtracting closing, J or missing stock again. Separate added outside containers/tare. Missing parcels are investigated, not fictitious dispatch. per reference flow; calc_dispatch; actual net consignment kg/Q; source count links F once | kg; Item(s) | Each consignment and period stocktake | All dispatches and held stock | Same counter and named receiver | per reference flow | Calibration; consignment weights; receiver record; stock/source reconciliation |
| cp_completion | counter | all mandatory support modules | source and allocation ledger | module_id; atomic_row_id; flow_identity; property; unit; state; direction; source_id; source_version; event_id; original_boundary; y_mr; D_m; X_mr; original_pool; current_pool; compatible_version; overlap_portion; raw_numerator; active_energy; idle_energy; network_energy; active_seconds; reserved_h; bytes; cleaned_m2; store_m2h; e_asset; L_asset; repairs; water_volume; water_density; formulation_kg; source_fraction_s; source_fraction_c; input_component_c_kg; species_raw_s_kg; blank_s_kg; species_corrected_s_kg; origin_ratio_c_s; component_origin_c_kg; molecular_weight_s; stoichiometry; exterior_port_id; interval_t; interval_h_t; flux_mode; J_out_st; J_in_st; J_blank_st; J_diff_st; J_corr_st; J_net_st; source_attribution_mode; J_source_st; source_origin_fraction_st; J_attributed_st; exterior_species_kg; internal_generation_kg; internal_uptake_kg; condensate_kg; exterior_inlet_kg; exterior_outlet_kg; air_stock_change_kg; capture_stock_change_kg; capture_export_kg; blank_mode; retained_origin_kg; dispatched_origin_kg; wet_carrier_kg; residue_closing_kg; residue_dispatched_kg; absence_evidence; fuel_refrigerant_gate; Q | Inspect every named M_shop/M_clean/M_pay/M_build/M_repair/M_freight/M_treat source with actual meter/BOM/event/recipient boundaries. Keep original raw denominators and source-version/event overlap map; apply b_clean/a_support/a_transport exactly. For cleaning verify original formulation source mass destinations against actual whole wet carriers, density and blank mode; unknown mass/species/stock remains unresolved. Verify all-electric/no-fuel/no-refrigerant gate using complete landlord/plant records. New actual module exchanges get atomic bilingual cards/protocols before complete use. per reference flow; calc_completion; restore raw numerator, remove exact overlaps, attribute fixed drivers, sum compatible quantities only, divide Q once | original row unit; m2*h; m2; h; seconds; bytes; kg | Each source, interval and revision | Whole pool plus all affected historical versions | All shop/landlord/provider beneficiaries | per reference flow | Source originals; actual parent reconciliation; zero/absence evidence; signed completion audit |
| cp_freight | counter | actual post-receipt logistics | segment provider ledger | segment_s; trip_id; beneficiary_j; actual_fuel_energy_X_s; provider_boundary; vehicle_model; vehicle_manufacture_install_source; vehicle_maintenance_source; vehicle_terminal_source; operation_upstream_source; lifecycle_source_overlap; provider_already_attributed; consignment_source_id; reserved_payload_kg_js; actual_reserved_h_js; all_beneficiary_kg_h; operator_unused_kg_h; empty_distance_km; idle_h; actual_vehicle_km; positive_causative_pool; original_inbound_source_id; overlap_removed; attributed_quantity; Q | Read actual route/time/payload reservations, fuel/energy and provider signed service for the same segment and all beneficiaries; use kg*h capacity allocation only where raw shared numerator remains. Already-attributed provider quantities retain their attribution; segment fields are QA. Verify empty-route coverage and actual idle duration, remove overlap with original inbound and treatment transport. Whole empty/zero-driver routes remain raw unresolved responsibility until causative allocation is evidenced. per reference flow; calc_transport; attributed actual original service numerator divided Q once; no extra factor for already-attributed providers | provider original unit; kg*h; km; h | Each segment and revision | All actual post-receipt logistics | Same segment/all beneficiaries | per reference flow | Route logs; reservation evidence; fuel records; provider/empty/idle scope; source deduplication |
| cp_native | counter | counter native sources and beneficiary reconciliation; retirement uses cp_terminal | source-to-beneficiary ledger | source_id; source_version; event_id; source_boundary; original_g; beneficiary_h; native_mode; A_s; D_s; native_property; native_unit; X_s; component_id; X_sc; cumulative_mode; opening_read; closing_read; conversion_evidence; overlap_portion; already_attributed; allocation_driver; all_beneficiaries; attributed_raw_h; operator_residual; Q_h | Read actual supplier/provider/meter originals for every counter core and completion source; retirement sources are collected under cp_terminal with the same b_native/calc_native duties. Preserve native configuration, numerator and denominator; audit source-component hierarchy so parent and child quantities are not counted twice. Record actual g-to-h relation and all beneficiaries; follow b_native and fixed existing allocation methods. Retain raw zero-output pools and unresolved residuals. per reference flow; calc_native; one final Q_h only | actual source unit; Item(s); date | Every source and revision | Whole original source period plus affected histories | All original and final beneficiaries | per reference flow | Hash-bound originals; native basis/conversion; complete beneficiary and overlap reconciliation |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| calc_service | retail_service | Q = count distinct original IDs in final-valid acceptance state; reference output = Q/Q = 1 Item(s), only Q>0. Use b_acceptance and replace late versions. | Q; cp_custody | 1 Item(s) | ghg-product-2011 |
| calc_custody | packet_receipt; packet_customer_return; packet_customer_handover; packet_supplier_return; packet_successor | For each named physical satellite, normalized amount = its disjoint gross physical event count / Q. Apply b_physical total-custody equation as independent QA; never use corrected Q as gross custody exits. | N_new_receipt; N_customer_return; N_customer_handover; N_supplier_handoff; N_successor_handoff; Q; cp_custody | satellite Item(s) per reference flow |  |
| calc_ownership | failed_original_packet | N_F = count distinct F original IDs; failed original amount = N_F/Q Item(s). Attach each exact U_i once; conserve N_received=N_S+N_F+N_O+N_T. | N_received; N_S; N_F; N_O; N_T; U_i_source_id; U_i_version; Q; cp_source | failed complete packets per reference flow |  |
| calc_electricity | cabinet_electricity | E_counter_kWh = sum attributed measured interval kWh using a_electric; final electricity = 3.6*E_counter_kWh/Q MJ. The 3.6 converts kWh to MJ, not an emission factor. | E_counter_kWh; shelf_area_m2; reserved_h; operator_unused_m2h; store_reserved_m2h; Q; cp_energy | MJ per reference flow |  |
| calc_asset | cabinet_manufacture | f_ap=e_ap/L_a under a_asset; manufacturing amount=f_ap/Q Item(s). Expected lifetime revisions replace every old historical fraction; terminal L_a is actual full-life exposure. | e_ap; L_a; f_ap; original_source_version; replacement_allocation_version; Q; cp_asset | complete installed cabinet units per reference flow |  |
| calc_asset_terminal | cabinet_retirement | Final carrier amount = m_cabinet_terminal_kg*f_ap/Q kg; f_ap is the final all-history lifetime responsibility under a_asset, applied once. Direct whole net weighing and component reconstruction are exclusive. | m_cabinet_terminal_kg; f_ap; final_L_a; final_e_ap; Q; cp_terminal | kg per reference flow |  |
| calc_dispatch | packet_waste | Final discarded packet carrier = m_packet_dispatch_kg/Q kg; actual net dispatch is gross minus actual tare. Opening/condemnation/closing stock checks are independent, not additional dispatch corrections. | m_packet_dispatch_kg; N_dispatch_originals; Q; cp_dispatch | kg per reference flow |  |
| calc_completion | counter | For each module row r restore X_mr=y_mr*D_m (or retain evidenced raw X_mr), remove exact source/version/event/boundary overlap once, attribute by a_support/a_transport, then final compatible exchange = (core raw numerator + sum attributed compatible X_mr)/Q. Preserve each row unit/direction/state/provider boundary; do not combine incompatible exchanges. M_clean applies b_clean and b_clean_species: input_component_c_kg=formulation_kg*source_fraction_c; exterior_species_kg=sum J_attributed_st*interval_h_t using exactly one absolute/raw-differential/already-corrected mode and one source-resolved/source-fraction mode; component_origin_c_kg=exterior_species_kg*origin_ratio_c_s with actual molecular weights/stoichiometry excludes externally added atoms. Independent complete air/capture control-volume checks never re-subtract stocks or capture from measured exterior flux; direct wet carrier kg stays separate. | X_mr; y_mr; D_m; overlap_portion; raw_numerator; active_energy; idle_energy; network_energy; active_seconds; reserved_h; bytes; cleaned_m2; store_m2h; e_asset; L_asset; water_volume; water_density; formulation_kg; source_fraction_s; source_fraction_c; input_component_c_kg; species_raw_s_kg; blank_s_kg; species_corrected_s_kg; origin_ratio_c_s; component_origin_c_kg; molecular_weight_s; stoichiometry; exterior_port_id; interval_t; interval_h_t; flux_mode; J_out_st; J_in_st; J_blank_st; J_diff_st; J_corr_st; J_net_st; source_attribution_mode; J_source_st; source_origin_fraction_st; J_attributed_st; exterior_species_kg; internal_generation_kg; internal_uptake_kg; condensate_kg; exterior_inlet_kg; exterior_outlet_kg; air_stock_change_kg; capture_stock_change_kg; capture_export_kg; retained_origin_kg; dispatched_origin_kg; wet_carrier_kg; residue_closing_kg; residue_dispatched_kg; Q; cp_completion | completed row-specific normalized amount |  |
| calc_transport | counter | Raw shared segment mode: w_js=reserved_payload_kg_js*actual_reserved_h_js/sum all beneficiary reserved kg*h in same segment; attributed X_js=X_s*w_js with operator empty/unused handling in a_transport. Already-attributed-provider mode: keep actual provider consignment amount; w_js is QA only. Divide attributed original service quantity by Q once. Modes are exclusive. | actual_fuel_energy_X_s; vehicle_manufacture_install_source; vehicle_maintenance_source; vehicle_terminal_source; operation_upstream_source; lifecycle_source_overlap; reserved_payload_kg_js; actual_reserved_h_js; all_beneficiary_kg_h; operator_unused_kg_h; provider_already_attributed; positive_causative_pool; actual_vehicle_km; idle_h; Q; cp_freight | provider original unit per reference flow |  |
| calc_native | all inventory rows | Apply b_native: raw X_s=A_s OR restored X_s=A_s*D_s in exclusive modes; disjoint raw X_sc stays raw. Deduplicate exact source/version/event/boundary overlap once and attribute by the existing applicable driver once. Final q_rh=sum compatible attributed_raw_rh/Q_h, only Q_h>0. Do not multiply already attributed cabinet f_ap, provider allocations or normalized final rows again; stocks, original U_i and carrier kg remain distinct. | A_s; D_s; X_s; X_sc; original_g; beneficiary_h; native_mode; overlap_portion; already_attributed; attributed_raw_h; operator_residual; Q_h; cp_native; cp_terminal | source-conserved row-specific quantity per reference flow |  |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_trace | all inventory rows | Retain original evidence, calibration/uncertainty, actual date/site/lot, exact source versions and every source-ID/overlap decision; source hash does not prove scientific applicability. | Originals and audit ledger |
| dq_service | retail_service | Keep final service count separate from merchandise mass, price, physical stock and gross transaction count; do not infer actual qualifying acceptance from payment alone. | Original-ID physical and final-state ledgers |
| dq_partial | counter | Disclose unquantified modules and all identity gaps; partial incremental results cannot be presented as complete retail business, whole-leaf coverage, full LCA, or conformity to the complete GHG Product Standard. | Signed scope/completion and gate audit |
| dq_background | failed_original_packet | Actual lot and complete package U_i must be quantified; specification text, silver price, assumed purity, catalogue tare or an unrelated silver/kg dataset cannot replace it. | Supplier inventory/BOM and original inbound service |
| dq_support | counter | For every conditional module collect presence/absence over the whole pool and all landlord beneficiaries. Zero-driver and unknown fuel/refrigerant, moisture/density, source fraction or recipient block completeness; no invented numeric tolerances or uncertainty-free defaults. | Registers; measurements; reconciliations; named provider records |

## 9. Validation Rules

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| v_scope | counter | Verify every b_scope physical/channel/state/route gate and b_strata configuration before admission, including actual absence of plating/coating, stones and hollow or assembled structure. Each dataset holds its own g/size/source/package revision; another admitted manufacturer or size requires a distinct stratum, not a new PCR or inherited Tiffany/Pandora data. No whole-leaf, specialist-store, plated/stone-set/watch/part, altered/opened package or different retail-route substitution. | un-cpc-62154; un-cpc-382; tiffany-ring-spec; pandora-ring-spec |
| v_ledgers | counter | Reconcile each original-ID history, total-custody equation, final-valid Q, S/F/O/T partition and actual event-date revisions independently. Refusal, no-return acceptance revocation, physical return, financial-only refund, resale, supplier return, missing packet and condemnation must each have explicit test cases in the production ledger. A missing final recipient/state is unresolved, never automatic waste. |  |
| v_source | failed_original_packet | Require quantified U_i with exact supplier model/lot/pack BOM and original inbound boundary per original ID. failed_original_packet must carry every N_F original once. One intact packet transfers one complete original vector from its own configuration and supplier; never divide its environmental vector using arbitrary silver mass or box count fractions. F descendants do not each inherit U_i. S/O/T vectors must remain with their named downstream owners. |  |
| v_complete_package | cabinet_manufacture; cabinet_retirement; packet_waste | Verify complete package/provider boundaries, actual dry net whole-carrier kg, disjoint removed components, provider transport/treatment overlap and no duplicate manufacture. Direct dispatch weights are not corrected again using opening/closing stock. |  |
| v_lifetime | cabinet_manufacture; cabinet_retirement | Recompute e/L from actual dimensions/time for all historical beneficiaries, sum shares <=1 and exactly one at actual terminal reconciliation. Lifetime revisions replace every affected prior version. Terminal f appears once; stock acquisition is QA, not another full-unit input. |  |
| v_measurement | all inventory rows | Every final row basis.kind is reference_flow and its actual numerator is divided by the same Q once; intermediate raw totals remain in protocols. Required property/unit rules apply only to their named rows. Keep MJ, Item(s), kg, m2*h, h and kg*h distinct; no currency-to-silver or count-to-kg default. Q=0 fails normalized output with raw evidence retained. |  |
| v_completion | counter | A complete result requires all named modules in b_completion, b_support_gate passed, atomically named rows/protocols and identity/provider bindings before sync. cp_completion restores each normalized external result y_mr to its evidenced original numerator X_mr=y_mr*D_m, removes only exact duplicate source ID/version/event/boundary portions, attributes by fixed a_support/a_transport, sums only matching flow identity/property/unit/state/direction/source-boundary quantities with core raw numerators, then divides once by common Q. Unknown D_m, incompatible pool/version, missing fuel/refrigerant absence, zero shared driver, or unquantified module blocks completeness. Preserve partial status otherwise; never add normalized external rows directly to raw rows or sum kg with MJ. |  |
| v_identity | all inventory rows | Unbound rows remain specific candidates. Before a complete foreground dataset bind original direct-read flow/property/unit records and matched integrity receipts, confirm observed public state, official bilingual names, type, qualifiers and provider/treatment boundary. Historical identity observations do not prove current availability or provider performance. No invented UUID, range or numerical default. |  |
| v_additional | counter | Actual additional exchanges, altered merchandise/pack state, cleaning compounds, repair materials or direct emissions require named atomic cards, correct direction/type/state/property/unit, collection and calculation fields in BOTH languages and fresh sync before completeness. Unknown presence is not not_applicable. Preserve uncertainty/calibration and investigate negative/residual balances rather than zero-clamping. |  |
| v_native_reentry | all inventory rows | Require cp_native for counter sources, cp_terminal for retirement sources and calc_native for every actual source with original g/native A_s/D_s/X and final h/Q_h reconciled, complete all-beneficiary attribution and exactly one normalization. Verify both goods and held-waste ledgers and K/J records under b_reentry; retain already incurred operations/treatment through reclassification. Unknown and positive-source zero-output states block completion. |  |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | secondary_dataset; background_dataset |
| downstream_use | Specified partial incremental service, completed only by this fixed protocol |
| allowed_use | Any manufacturer independently meeting the physical class, same declared configuration per dataset and evidenced non-specialized route; same-boundary incremental comparison only; complete result only after v_completion |
| excluded_use | Whole jewellery/watch retail, original ring footprint alone, brand-store claims, consumer stages or complete standard conformity |
| required_metadata | All class/configuration/route qualifiers, native source A_s/D_s and disjoint X, original g and final beneficiary h, source IDs/versions/gates, Q_h and raw totals, S/F/O/T owners, provider boundaries, remaining modules and lifetime correction history |
| required_quality_disclosure | Partial/complete state, measured coverage, unverified identities, missing/zero drivers, uncertainty and no-sale raw pools |
| update_trigger | Actual manufacturer/model/size/alloy/finish/production route/pack/channel/provider change, late acceptance reversal, source revision, asset lifetime/retirement or new support activity |

## 11. Data Sources

| Source id | Type | Reference | Used for |
| --- | --- | --- | --- |
| un-cpc-382 | official_guidance | UNSD CPC 3.0 group 382, class 3824 precious-metal jewellery: https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/382 | Precious-metal jewellery goods hierarchy only; class does not exhaust group 382 |
| pandora-ring-spec | handbook | Pandora Polished Wishbone Ring, sterling silver, ID 196314: https://uk.pandora.net/en/rings/stackable-rings/polished-wishbone-ring/196314.html | Independent manufacturer plain polished ring example only; no alloy recipe, mass, complete BOM/LCI, package or non-specialized-store conformity inferred |
| un-cpc-62154 | official_guidance | UNSD CPC Version 3.0 code62154, explanatory note: https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/62154 | Classification scope includes groups382 and484; no whole-leaf equivalence |
| tiffany-ring-spec | handbook | Tiffany 1837 Ring in Silver, Narrow; SKU22993771; selected size6, no gemstone: https://www.tiffany.com/jewelry/rings/tiffany-1837-sterling-silver-rings-1152144421.html | Manufacturer product specification only; no quantified manufacturing/pack BOM or retailer channel proof |
| ghg-product-2011 | standard | WRI/WBCSD Product Life Cycle Accounting and Reporting Standard (2011), PDF pp29–31,65 (printed27–29,63): https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf | Service/reference-flow distinction and allocation hierarchy only; PCR ledger equations are explicit foreground design, not quoted standard mandates or full conformity |
| jrc-retail-2013 | official_guidance | JRC Best Environmental Management Practice in the Retail Trade Sector, EUR25998EN (2013), PDF pp18,149–150: https://susproc.jrc.ec.europa.eu/activities/emas/documents/RetailTradeSector.pdf | Retail energy, effect/general lighting and support aspect completeness; no numerical benchmark used as inventory defaults |
