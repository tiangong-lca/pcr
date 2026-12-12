---
pcr_id: pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.other-non-store-retail-trade-services-of-fruits-and-vegetables
language: en-US
status: candidate
sync_with: pcr.zh-CN.md
---

# Goods-inclusive market-stall retail of fresh whole dessert apples

## 1. Scope and Applicability

Apply scope_gate and all boundary/measurement/collection rules. This is a product-class method, not an observed transaction or complete foreground dataset.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.other-non-store-retail-trade-services-of-fruits-and-vegetables |
| classification_refs | CPC 3.0 62421; narrower |
| covered_products | Fresh whole uncut dessert apples (Malus domestica), sold face-to-face at temporary market stalls to final users. Cultivar, maturity, lot, origin, actual upstream washing/coating/treatment/storage history and handover condition define separate configurations g; no brand, cultivar name, colour, size, count, pack size or supplier is an eligibility default. Retail custody admits dry inspection/sorting and ambient-air or refrigerated holding and road transport; no retailer washing, cutting, coating, chemical dosing, gas injection or controlled-atmosphere operation. |
| excluded_products | Exclude cut/peeled/cooked/dried/frozen/preserved fruit, juice, other fruit species, wholesale resale, permanent shops, Internet/mail-order/vending/door-to-door routes, customer travel, consumption and normal disposal after retained handover. Whole fruit versus processed forms fixes living-tissue, wet-mass and custody methods; the stall route fixes physical handover and shared-site responsibility. Actual excluded interventions require an explicit boundary/card/protocol revision before claiming applicability, never silently remove incurred burdens. |
| representative_product | Whole fresh dessert apple class across cultivars/origins, no brand gate. |
| production_route | Orchard and postharvest preparation through supplier dispatch -> road transport and actual holding -> stall dry sorting/weighing/packing and qualified handover -> original-order claims and accountable fates closure. |
| market_state | Whole, uncut living fruit at actual maturity/moisture/treatment/custody and handover state. |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Market-stall retail supply of fresh whole dessert apples |
| How much | 1kg finally retained conforming actual wet net fruit. |
| How well | Actual g and declared acceptance condition met; unknown is not conforming. |
| How long or cycle | Complete responsible cycle of the closed original cohort under c_cohort. |
| reference_flow_link | retail_service |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Market-stall retail supply of fresh whole dessert apples |
| Reference flow property | Mass `93a60a56-a3c8-11da-a746-0800200b9a66` |
| Reference unit group | Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` |
| Reference unit | kg |
| Required qualifiers | Actual g/cultivar/maturity/lot/origin/treatment history; original/entitlement; wet/dry net mass/free liquid/tare; source B/D/gates; sites/owners/period; acceptance/returns/final fates; uncertainty and unverified identity. |

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| m_ref | retail_service | Mass | kg | Reference 1kg; Q under c_cohort; all native inputs and stocks independently collected. |
| m_units | all inventory rows |  |  | Keep native card units and divide by Q once; 1000kg=1t, 3600s=1h. Volume/mass or gas conversion requires matched measured density/composition/T/P and wet/dry basis, no default fruit mass. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Goods from orchard establishment and actual production through supplier dispatch; retail collection begins at that dispatch. |
| starting_condition_role | Goods-inclusive source interface and retail custody boundary. |
| product_classification_scope | CPC3.0 62421; narrower |
| recursive_input_rule | Same-fruit returns/internal transfers inherit the original vector, not new recursive final retail service. |
| upstream_dataset_requirement | Actual g/composition/gates/complete B/D and source hash under source_gate. |
| disclosure | Disclose complete scope, actual presence/absence evidence and quantity/source/identity gaps. |

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| scope_gate | retail | Fresh whole uncut dessert apples (Malus domestica), sold face-to-face at temporary market stalls to final users. Cultivar, maturity, lot, origin, actual upstream washing/coating/treatment/storage history and handover condition define separate configurations g; no brand, cultivar name, colour, size, count, pack size or supplier is an eligibility default. Retail custody admits dry inspection/sorting and ambient-air or refrigerated holding and road transport; no retailer washing, cutting, coating, chemical dosing, gas injection or controlled-atmosphere operation. Exclude cut/peeled/cooked/dried/frozen/preserved fruit, juice, other fruit species, wholesale resale, permanent shops, Internet/mail-order/vending/door-to-door routes, customer travel, consumption and normal disposal after retained handover. Whole fruit versus processed forms fixes living-tissue, wet-mass and custody methods; the stall route fixes physical handover and shared-site responsibility. Actual excluded interventions require an explicit boundary/card/protocol revision before claiming applicability, never silently remove incurred burdens. | un-route; un-leaf |
| reference_gate | retail | Reference is 1kg actual finally retained conforming net apple fruit at its last accepted handover, including edible and inherent inedible fruit tissue, excluding packaging, free surface liquid and detached debris. It is not dry kg, fruit count, nutrition equivalence or a standard-moisture conversion. Declare actual g, specification, original/entitlement/lot IDs, source gates/B/D, sites/owners, full observation period, methods, uncertainty and unresolved identities. Record fruit origin/treatment/maturity and storage history; different g are not automatically comparable. |  |
| gates | retail | Goods include orchard establishment/management, actual production inputs/emissions, harvest, sorting, supplier washing/coating/treatments and storage, original packaging and transport through supplier dispatch. Actual prior controlled-atmosphere or 1-MCP treatment is declared in the goods source, not assumed absent. Retail includes subsequent custody, ambient/refrigerated transport/storage, stall resources, payment, sampling, losses, original-order replacements/returns and waste treatment. Supplier dispatch is the no-overlap interface; do not charge upstream-contained operations again. Customer normal use/disposal is excluded but retailer-responsible claims remain. | cde-apple; umd-ca |
| source_gate | retail | Each actual g/provider/stage needs an independently inspectable source: exact object, composition/state, actual contract or owned-operation specification, resource vector B, native output D>0, geography/period, model hash and exclusions. Goods D is dispatched net fruit kg, with original packaging included once. B covers materials, energy/water, capital/maintenance/end-of-life, emissions and treatment within the declared gates; every source component has one owner. A bounded service is admissible only with native measurable activity and this complete source, not fees or an opaque industry average. Missing source/identity is incomplete, not zero. |  |
| care_gate | retail | At receipt, movement and handover record actual cultivar/maturity, bruising/decay, free liquid and release specification; segregate rejects. Continuously log actual temperature/humidity and all holding exposure. The competent operator fixes actual cultivar/history-specific acceptance and handling conditions before the cohort; no universal temperature, shelf life, ethylene rate or loss factor is supplied here. Check upstream treatment and gas history, not a generic untreated-fruit assumption. Honeycrisp evidence is a counterexample to uniform chilling/ethylene assumptions, not a cultivar gate. | cde-apple; umd-ca; ucd-apple |
| bio_gate | retail | Fruit remains living tissue. Separate actual external O2 uptake, CO2/ethylene/water release and atmospheric water uptake from fruit wet/dry mass and internal bag/crate gas/liquid stocks. Transport and storage source profiles exclude the separately measured fruit exchanges; included refrigeration energy still remains in those service profiles. No upstream orchard CO2 uptake credit is repeated at retail. Unsupported gas direction/species or actual liquid discharge needs an exact identity/card and protocol before dataset completion; net weight loss cannot stand for CO2 or transpiration. | umd-ca; ucd-apple |
| packing_gate | retail | Record each actual original and newly added packaging member. Incoming original cartons/trays/film are already in goods, not new material purchases here. Actual repeated HDPE produce-crate use is a measured capital/circulation service including manufacture, maintenance, washing and return movements under its source; do not add those components again. New kraft bags and LDPE bags are distinct optional material inputs, not interchangeable identities. Other actual compositions/liners/labels require their own exact card before completion. Separate removed fruit, drained liquid, empty carriers and their treatment; never parent carrier plus included contents/children twice. |  |
| laboratory_gate | retail | Moisture, elemental and gas-flux measurements require actual method-specific laboratory activity. One lab_service instance is one uniquely identified executed analytical run under a documented laboratory/method/configuration and specimen batch; separate distinct assays/configurations and failed/quality-control/repeat runs, never equate a run to fruit kg or Q. Its complete resource source includes sample preparation, actual solvents/reagents/water/gases, energy, personnel, apparatus manufacture/calibration/maintenance, laboratory space, sample-specific transport after test handoff, actual specimen gas/liquid exchanges and exact cut/ground/dried residues with their treatment. Owned laboratories use the same complete resource inventory. Original sample apple production is already in goods and is excluded from the lab source; do not create another goods vector. Merchant handling before the laboratory handoff is work; post-handoff laboratory handling/shipping/treatment is lab_service, with matching exclusions from other services. Actual laboratory specimens leave the retail exposure ledger at test handoff; their subsequent real emissions/condensate/residues belong only to the lab source. Their measured rate may still inform representative non-laboratory fruit exposure under c_flux; that actual exposure denominator excludes those tested specimens after handoff. Altered analytical residues are not whole apple waste and are not added again to waste_apple/treat_apple or liquid/treatment cards when already in this complete lab source. |  |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| retail | Goods-inclusive market-stall retail of fresh whole dessert apples | required | Actual scope_gate fulfilled | foreground | retail_service |

### Process: Goods-inclusive market-stall retail of fresh whole dessert apples (`retail`)

#### Inputs

##### Product flows

###### Fresh whole dessert apples at supplier dispatch (`goods`)

One exact g/lot at its original measured dispatch net fruit mass; includes its complete upstream source and original packaging, not current handover mass.

- Selected flow: Fresh whole dessert apples at supplier dispatch
- Flow property / unit: Mass / kg
- Amount rule: A_goods/Q
- Value mode: foreground_record
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: collected_record
- Collection protocol: `cp_fruit`

###### Non-refrigerated road freight service for packaged apples (`road`)

Actual ambient vehicle/tour/g instance including its causal empty legs and lifetime resources under a_transport; exclude refrigerated vehicle instances.

- Selected flow: Non-refrigerated road freight service for packaged apples
- Flow property / unit: Transport activity / tkm
- Amount rule: A_road/Q
- Value mode: foreground_record
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: collected_record
- Collection protocol: `cp_services`

###### Refrigerated road freight service for packaged apples (`cold_road`)

Actual cold vehicle/tour/g instance with refrigeration energy/refrigerant loss and transport assets in its source; no separate duplication of those resources.

- Selected flow: Refrigerated road freight service for packaged apples
- Flow property / unit: Transport activity / tkm
- Amount rule: A_cold_road/Q
- Value mode: foreground_record
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: collected_record
- Collection protocol: `cp_services`

###### Ambient-air apple storage space service (`storage`)

One actual non-refrigerated space/interval and complete facility source; exclude only same component owned by stall/cold_storage, not distinct simultaneous assets.

- Selected flow: Ambient-air apple storage space service
- Flow property / unit: Volume-time / m3*h
- Amount rule: A_storage/Q
- Value mode: foreground_record
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: collected_record
- Collection protocol: `cp_services`

###### Refrigerated ambient-atmosphere apple storage service (`cold_storage`)

One actual cold room/interval under normal air, complete facility/cooling energy/refrigerant/maintenance source; excludes fruit flux separately measured under c_flux. No controlled-atmosphere source substitution.

- Selected flow: Refrigerated ambient-atmosphere apple storage service
- Flow property / unit: Volume-time / m3*h
- Amount rule: A_cold_storage/Q
- Value mode: foreground_record
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: collected_record
- Collection protocol: `cp_services`

###### Temporary market-stall space service (`stall`)

Actual reserved space-time with structures/common lighting/security/site cleaning; excludes independently owned merchant devices, work and cold equipment.

- Selected flow: Temporary market-stall space service
- Flow property / unit: Area-time / m2*h
- Amount rule: A_stall/Q
- Value mode: foreground_record
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: collected_record
- Collection protocol: `cp_services`

###### Reusable HDPE produce-crate circulation service (`crate_service`)

One actual HDPE crate construction/provider/retail-use interval; complete manufacture/maintenance/cleaning/return source with actual lifetime use. Exclude supplier-period crate exposure already in goods and loaded apple freight already separately owned; allocate each real component once.

- Selected flow: Reusable HDPE produce-crate circulation service
- Flow property / unit: Volume-time / m3*h
- Amount rule: A_crate_service/Q
- Value mode: foreground_record
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: collected_record
- Collection protocol: `cp_services`

###### Manual apple inspection packing and retail work service (`work`)

Actual active person-hours including failed handling, cash and claims; specified weighing/handling/till equipment capital and maintenance source excludes separately recorded electricity, crates, payment-provider and stall resources.

- Selected flow: Manual apple inspection packing and retail work service
- Flow property / unit: Time / h
- Amount rule: A_work/Q
- Value mode: foreground_record
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: collected_record
- Collection protocol: `cp_services`

###### Apple-contact work-surface cleaning service (`hygiene`)

One completed cleaning operation for a specified surface and actual chemistry, with complete water/chemicals/energy/wastewater-treatment source per cleaned m2; not apple washing or crate cleaning already in crate_service.

- Selected flow: Apple-contact work-surface cleaning service
- Flow property / unit: Cleaned area / m2
- Amount rule: A_hygiene/Q
- Value mode: foreground_record
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: collected_record
- Collection protocol: `cp_services`

###### Grid electricity delivered to merchant equipment (`electricity`)

Metered input at merchant boundary, matching region/time grid source; exclude refrigeration or common-site electricity already in complete services.

- Selected flow: Grid electricity delivered to merchant equipment
- Flow property / unit: Energy / kWh
- Amount rule: A_electricity/Q
- Value mode: foreground_record
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: collected_record
- Collection protocol: `cp_services`

###### Electronic retail payment-processing event service (`payment`)

One actual provider-stage/type/result event with unique log ID and complete processor/terminal/network resource source. Item(s) counts this defined event, not money or an undefined computing activity.

- Selected flow: Electronic retail payment-processing event service
- Flow property / unit: Number of items / Item(s)
- Amount rule: A_payment/Q
- Value mode: foreground_record
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: collected_record
- Collection protocol: `cp_services`

###### Unlined kraft-paper apple carry bag (`kraft`)

Actual complete bag formulation including original glue/ink, no plastic liner; per new first consumption and causal unused discard kg, not assumed bag count.

- Selected flow: Unlined kraft-paper apple carry bag
- Flow property / unit: Mass / kg
- Amount rule: A_kraft/Q
- Value mode: foreground_record
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: collected_record
- Collection protocol: `cp_materials`

###### LDPE apple carry bag (`ldpe`)

Actual LDPE formulation and construction, separately measured from paper bags and original supply film; first-consumed plus causally discarded new kg.

- Selected flow: LDPE apple carry bag
- Flow property / unit: Mass / kg
- Amount rule: A_ldpe/Q
- Value mode: foreground_record
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: collected_record
- Collection protocol: `cp_materials`

###### Discarded whole apple fruit treatment service (`treat_apple`)

One exact receiver/route/stage with complete collection/haul/processing source under c_waste, measured accepted carrier kg; not live-product freight.

- Selected flow: Discarded whole apple fruit treatment service
- Flow property / unit: Mass / kg
- Amount rule: A_treat_apple/Q
- Value mode: foreground_record
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: collected_record
- Collection protocol: `cp_waste`

###### Apple-contact drainage liquid treatment service (`treat_liquid`)

One exact receiver/route/stage with complete collection/haul/processing source under c_waste, measured accepted carrier kg; not live-product freight.

- Selected flow: Apple-contact drainage liquid treatment service
- Flow property / unit: Mass / kg
- Amount rule: A_treat_liquid/Q
- Value mode: foreground_record
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: collected_record
- Collection protocol: `cp_waste`

###### Discarded empty corrugated fibreboard apple carton treatment service (`treat_board`)

One exact receiver/route/stage with complete collection/haul/processing source under c_waste, measured accepted carrier kg; not live-product freight.

- Selected flow: Discarded empty corrugated fibreboard apple carton treatment service
- Flow property / unit: Mass / kg
- Amount rule: A_treat_board/Q
- Value mode: foreground_record
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: collected_record
- Collection protocol: `cp_waste`

###### Discarded moulded-pulp apple tray treatment service (`treat_pulp`)

One exact receiver/route/stage with complete collection/haul/processing source under c_waste, measured accepted carrier kg; not live-product freight.

- Selected flow: Discarded moulded-pulp apple tray treatment service
- Flow property / unit: Mass / kg
- Amount rule: A_treat_pulp/Q
- Value mode: foreground_record
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: collected_record
- Collection protocol: `cp_waste`

###### Discarded LDPE apple packaging film treatment service (`treat_film`)

One exact receiver/route/stage with complete collection/haul/processing source under c_waste, measured accepted carrier kg; not live-product freight.

- Selected flow: Discarded LDPE apple packaging film treatment service
- Flow property / unit: Mass / kg
- Amount rule: A_treat_film/Q
- Value mode: foreground_record
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: collected_record
- Collection protocol: `cp_waste`

###### Discarded unlined kraft-paper apple bag treatment service (`treat_paper`)

One exact receiver/route/stage with complete collection/haul/processing source under c_waste, measured accepted carrier kg; not live-product freight.

- Selected flow: Discarded unlined kraft-paper apple bag treatment service
- Flow property / unit: Mass / kg
- Amount rule: A_treat_paper/Q
- Value mode: foreground_record
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: collected_record
- Collection protocol: `cp_waste`

###### Apple analytical test-run service (`lab_service`)

One actual method/configuration/specimen-batch run with full resource and altered-residue treatment ownership under laboratory_gate/c_lab; counted by unique execution ID, including actual failed or QC runs as separate result types.

- Selected flow: Apple analytical test-run service
- Flow property / unit: Number of items / Item(s)
- Amount rule: A_lab_service/Q
- Value mode: foreground_record
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: collected_record
- Collection protocol: `cp_lab`

##### Waste flows

##### Elementary flows

###### Oxygen taken from ambient air (`oxygen`)

Only measured external custody uptake under c_flux, not an assumed sugar reaction factor.

- Selected flow: Oxygen taken from ambient air
- Flow property / unit: Mass / kg
- Amount rule: A_oxygen/Q
- Value mode: foreground_record
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: collected_record
- Collection protocol: `cp_flux`

###### Water vapour taken from ambient air (`vapour_in`)

Actual atmospheric uptake/condensation separately from retained liquid stock and purchased product water.

- Selected flow: Water vapour taken from ambient air
- Flow property / unit: Mass / kg
- Amount rule: A_vapour_in/Q
- Value mode: foreground_record
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: collected_record
- Collection protocol: `cp_flux`

#### Outputs

##### Product flows

###### Market-stall retail supply of fresh whole dessert apples (`retail_service`)

One kg finally retained qualified actual wet fruit under reference_gate; goods and packing burdens included in the service are not separate credited co-products.

- Selected flow: Market-stall retail supply of fresh whole dessert apples
- Flow property / unit: Mass / kg
- Amount rule: 1 kg
- Value mode: foreground_record
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: collected_record
- Collection protocol: `cp_fruit`

##### Waste flows

###### Discarded whole apple fruit (`waste_apple`)

Actual separated fruit at measured wet state, inherent tissues and attached liquid; no bag/carton and no detached drainage counted twice. Physical custody only; treatment belongs exclusively to treat_apple.

- Selected flow: Discarded whole apple fruit
- Flow property / unit: Mass / kg
- Amount rule: W_apple/Q
- Value mode: foreground_record
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: collected_record
- Collection protocol: `cp_waste`

###### Apple-contact drainage liquid (`waste_liquid`)

Actual collected free condensate/juice drainage carrier, characterized composition and receiving state; not an assumed wastewater volume and not fruit Q. Physical custody only; treatment belongs exclusively to treat_liquid.

- Selected flow: Apple-contact drainage liquid
- Flow property / unit: Mass / kg
- Amount rule: W_liquid/Q
- Value mode: foreground_record
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: collected_record
- Collection protocol: `cp_waste`

###### Discarded empty corrugated fibreboard apple carton (`waste_board`)

Actual complete empty corrugated carton with known glue/ink and contamination; liners or mixed attached members require exact characterization, not pure cellulose by assumption. Physical custody only; treatment belongs exclusively to treat_board.

- Selected flow: Discarded empty corrugated fibreboard apple carton
- Flow property / unit: Mass / kg
- Amount rule: W_board/Q
- Value mode: foreground_record
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: collected_record
- Collection protocol: `cp_waste`

###### Discarded moulded-pulp apple tray (`waste_pulp`)

Actual empty moulded pulp tray, binder/coating and moisture characterized; distinct from the carton and fruit. Physical custody only; treatment belongs exclusively to treat_pulp.

- Selected flow: Discarded moulded-pulp apple tray
- Flow property / unit: Mass / kg
- Amount rule: W_pulp/Q
- Value mode: foreground_record
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: collected_record
- Collection protocol: `cp_waste`

###### Discarded LDPE apple packaging film (`waste_film`)

Actual separated original LDPE film or spent LDPE carry-bag carrier with matching actual formulation/state, instantiated separately when composition differs. Physical custody only; treatment belongs exclusively to treat_film.

- Selected flow: Discarded LDPE apple packaging film
- Flow property / unit: Mass / kg
- Amount rule: W_film/Q
- Value mode: foreground_record
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: collected_record
- Collection protocol: `cp_waste`

###### Discarded unlined kraft-paper apple bag (`waste_paper`)

Actual empty whole paper bag including its original glue/ink and actual contamination; no fruit or other separately measured carrier mass. Physical custody only; treatment belongs exclusively to treat_paper.

- Selected flow: Discarded unlined kraft-paper apple bag
- Flow property / unit: Mass / kg
- Amount rule: W_paper/Q
- Value mode: foreground_record
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: collected_record
- Collection protocol: `cp_waste`

##### Elementary flows

###### Biogenic carbon dioxide released to ambient air (`co2`)

Measured external CO2 transfer with verified biogenic provenance; source-stored nonbiogenic gas requires a different exact identity.

- Selected flow: Biogenic carbon dioxide released to ambient air
- Flow property / unit: Mass / kg
- Amount rule: A_co2/Q
- Value mode: foreground_record
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: collected_record
- Collection protocol: `cp_flux`

###### Ethylene released to ambient air (`ethylene`)

Actual external ethylene kg, not cultivar table rates or all fruit carbon.

- Selected flow: Ethylene released to ambient air
- Flow property / unit: Mass / kg
- Amount rule: A_ethylene/Q
- Value mode: foreground_record
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: collected_record
- Collection protocol: `cp_flux`

###### Water vapour released to ambient air (`vapour_out`)

Positive measured external water-vapour flux; liquid drainage/inside-bag condensation is not already an ambient vapour emission.

- Selected flow: Water vapour released to ambient air
- Flow property / unit: Mass / kg
- Amount rule: A_vapour_out/Q
- Value mode: foreground_record
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: collected_record
- Collection protocol: `cp_flux`

## 7. Allocation and Co-product Handling

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| a_source | retail | Use exactly one resource path per component: gross B includes all disjoint beneficiary direct parts T_j, so R=B-sum_all T_j and X_g=T_g+R*w_g/sum_all w; already residual R uses the latter formula without subtraction again; already target-allocated absolute X is unchanged with no extra T or share. A supplied native factor f multiplies matching native A once to yield X. Never divide an already per-unit factor by its original D again. Exchange A/Q times f=X/Q, one final normalization. Zero/missing denominators with nonzero resources remain incomplete. For each resource component and source period, define w_g and sum_all w only on remaining unmatched work/capacity after the direct-covered scopes of all beneficiaries are paired with T_j. Remove both the fully direct-covered resource and its matching demand; retain only unmatched scope for partially direct beneficiaries. Directly metered work still using independently shared base/capital retains that separate shared driver. The complete beneficiary set includes responsible failed/unused capacity. Preserve component/period receipts and do not apply the original all-event count to a smaller residual-resource pool. |  |
| a_drivers | retail | Direct metering first. Shared holding/cold equipment uses measured reserved crate/room volume[m3]*time[h] exposure within compatible temperature regimes; stall facilities use reserved m2*h; work uses active person-seconds; hygiene uses actually cleaned m2. Merchant residual electricity uses calibrated device-load*time, not sales value. Capital uses complete lifetime capacity-time across all users, including setup/idle/reserved exposure in the resource pool; repairs use actual causal asset exposure. Distinct equipment may coexist at the same time: remove duplicate physical component/stage/interval ownership only. Payment event sources allocate direct traced compute/network/storage and shared active core-seconds; terminal standing resources use reserved terminal-seconds across all sessions, then form actual event-type factors. |  |
| a_goods | goods | Orchard and packhouse sources first separate directly attributable operations. Within a fruit-only harvest/handling pool, allocate remaining common resources by measured net fruit kg across ALL marketed grades/routes at the same separation gate; rejected nonsaleable fruit retains its causal loss and treatment burden. The fruit-only net-mass rule is this PCR's physical policy for comparable whole-fruit grades serving the same essential function at the same gate, with actual resource-throughput comparability documented; it is not nutrition equivalence. If a useful different-function non-fruit co-product shares an inseparable pool, do not impose a dry-matter split: use the independently demonstrated source-specific physical relation only under the admission rule below, otherwise intrinsic physical inapplicability fixes the whole remaining pool to economic allocation. No assumed pruning product or avoided-burden credit. Tree establishment/removal form a separate complete orchard-lifetime capital pool. Allocate it by each harvest cohort net marketed fruit kg divided by ALL actual lifetime marketed fruit kg (before the declared coproduct split where applicable). Ordinary annual field inputs and land occupation are directly assigned to their actual growing period and must not reenter this capital pool; within that period common fruit outputs use the same all-grade net fruit mass rule above. No occupation-time alternative for tree establishment/removal; incomplete lifetime output evidence is explicit source uncertainty/incompleteness, never a default lifespan or zero. Preserve actual g/source histories; source D is qualified dispatch net kg including upstream losses once. For each actual upstream g/common gate/source period, first retain stage-native input/intermediate/output quantities, compatible moisture/state, failed/rework resources and original-ID opening, finished-closing and work-in-progress stock vectors. After the specified stage/co-product allocation, reconcile B_available_g=B_open_g+B_current_g into mutually exclusive actually dispatched goods, closing finished stock, WIP and other outgoing transfer vectors: B_dispatch_g=B_available_g-B_close_g-B_WIP_g-B_other_transfer_g. Every vector uses the same actual ownership/component boundary and original version; no missing stock vector is estimated from final retail Q or current wet mass. D_dispatch_g is independently measured actual dispatch net apple fruit kg for those same original lots. The source used here is f_g=B_dispatch_g/D_dispatch_g only for positive D_dispatch_g, never the entire production-period vector divided by a smaller dispatched quantity. Retain all causally assigned failed/rejected/setup resources in the committed production campaign and its actual qualified outputs/stocks; an all-zero qualified campaign remains absolute, not shifted to a later selected successful batch. Preserve dispatch/stock/source-version corrections to every original beneficiary. These are fixed candidate-PCR allocation policies, informed by GHG Product chapter 9; the cited standard does not validate the actual source model. At each common separation gate first subdivide and directly assign causal operations. A physical model is admissible only with an independently reviewed source-specific resource/output relation, complete same-gate quantities/state, all beneficiaries, formula, validity dates and source version, fixed consistently for every output and purchaser. Dry mass alone is not evidence of causality. If such a physical basis is intrinsically unable to be established or used for the inseparable different-function co-product pool, apply economic allocation to that entire remaining common pool, not selected outputs: alpha_j=q_j*p5_j/sum_all(q*p5), X_j=direct_j+R*alpha_j. q_j is independently measured qualified output at that common gate; p5_j is its documented common five-year average net ex-gate unit value, with period/currency/price basis and downstream costs removed if only later-market prices exist. All useful co-products must be included, grouping only equivalent essential functions; no disposal fee, waste or hypothetical avoided product is positive denominator value. Missing actual quantities, obtainable physical records, prices or nonpositive denominator remains an instance-data gap and cannot trigger economic substitution. Record physical-inapplicability evidence and independent reviewer/decision before source admission; sources cannot choose a favourable method later. The same contract/version applies to all output vectors, original stocks and later corrections; dry-mass/economic sensitivity is separately reported and never changes the fixed baseline. All actual useful-output q_j are nonnegative and verified same-gate values nonnegative; keep genuinely zero-priced useful outputs and their stock explicitly in the register with actual zero share. Negative-price disposal retains its waste/treatment classification and responsibility, never a useful-output credit/negative denominator; unresolved negative values require classification/valuation evidence. R=0 retains direct vectors without any fraction; for positive R the existing nonpositive/missing-denominator gate retains absolute common-pool responsibility and incomplete allocation. No invented price/equal share or dropped zero-price identity. | fao-leap-feed-2016; ghg-product-allocation |
| a_transport | road; cold_road | Each vehicle tour has one ID and a depot-departure-to-final-return boundary; every loaded/empty/reposition/dwell segment and ALL payload beneficiaries is retained. Remove direct resource parts for all beneficiaries first. For each actual ambient/refrigerated vehicle source instance, allocate the complete residual tour vector by w_g=sum_loaded gross_kg_g,s*km_s over all loaded segments, denominator sum_all beneficiaries w. Empty and dwell resources are included once, never a separate arbitrary time alternative. Lifetime vehicle standing resources enter each tour by actual tour vehicle-hours/all lifetime tour vehicle-hours, retaining off-tour idle in the pool. Native A_g=sum(gross_kg/1000*km); f_g=X_g/A_g; A_g/Q*f_g=X_g/Q. A_g or total weights zero with positive X is incomplete. Do not duplicate the full tour source per segment. |  |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_fruit | retail | goods; retail_service | Raw measurement and source-ownership ledger | original_id; entitlement_id; g; cultivar; lot; maturity; orchard_route; treatment_history; source_B_D_hash; dispatch_net_kg; G_T_L_H; wet_dry_samples; specimen_id; acceptance; gross_handover_return; policy_clock; final_fate; stage_native_inputs_outputs; stage_moisture_state; precommitted_campaign; B_open_g; B_current_g; B_close_g; B_WIP_g; B_other_transfer_g; B_dispatch_g; D_dispatch_g; original_stock_dispatch_IDs; stock_source_version_corrections; stage_common_gate; all_output_function_and_use; physical_causal_relation; physical_inapplicability_evidence; fixed_allocation_formula; measured_q_moisture_DE; p5_net_exgate_prices; price_period_currency_basis; all_output_denominator; allocation_reviewer_decision; allocation_valid_from_to; allocation_source_version; sensitivity_separate; economic_output_quantity_nonnegative; useful_zero_price_register; negative_value_classification; economic_total_gate_value; zero_residual_no_division | Supplier supplies actual production/treatment source and original-batch release. Merchant weighs/calculates net fruit under c_mass, inspects quality, preserves gross movements and actual contract clocks under c_cohort. Record calibration, sample representativeness, tare/free-liquid method and uncertainty. Laboratory retains dry-material and elemental methods and specimen consumption/fate. All-source reconciliation covers opening inherited fruit and failed predecessors; no nominal label substitution. Supplier/source owner and independent reviewer verify the fixed stage allocation contract and original q/DE/price/physical-admission records before first source use and at every configuration/version change; reconcile all output shares and source-vector corrections. | kg; Item(s); h; timestamp | Every dispatch/receipt/state change/handover/return; lot and condition-matched samples | Complete closed cohort and all associated responsible periods | Supplier dispatch and all custody/handover/test sites | per reference flow | Raw records/calibration/sources/contracts/reconciliation and uncertainty |
| cp_services | retail | road; cold_road; storage; cold_storage; stall; crate_service; work; hygiene; electricity; payment | Raw measurement and source-ownership ledger | provider; object_component_stage_interval; contract; tour_id; all_segments_payloads; gross_kg; km; reserved_m3_h; reserved_m2_h; cleaned_m2; person_seconds; kWh; crate_use_lifetime; payment_event_id_type_result_stage; CPU_seconds; terminal_reserved_seconds; all_beneficiaries; B_D; source_hash; exclusions; A_target; X_target; component_ID; direct_covered_scope; remaining_target_driver; remaining_all_beneficiary_driver; target_source_version; all_provider_closure | Operators weigh loads, log complete tours, measure reserved dimensions and half-open timestamps; merchant meters devices/task time and records actual chemistry and materials within complete cleaning sources. Each source owner gives complete B/D, lifetime capacity, all-beneficiary drivers and component exclusions under source_gate/a_source/a_drivers/a_transport. Count processor events by provider-stage identity and reconcile all cash/electronic events, not fees. Calibration/time synchronization and actual no-activity evidence are mandatory. | tkm; m3*h; m2*h; m2; h; kWh; Item(s) | Each trip/occupation/task/cleaning/payment event and meter interval; every source change | Complete closed cohort and all associated responsible periods | All actual carrier/storage/market/merchant/crate/processor operations | per reference flow | Raw records/calibration/sources/contracts/reconciliation and uncertainty |
| cp_materials | retail | kraft; ldpe | Raw measurement and source-ownership ledger | member_id; exact_BOM; grade; opening_kg; new_receipt_kg; first_use_kg; causal_discard_kg; transfers; closing_kg; source_B_D_hash | Merchant and supplier identify exact bag construction/formulation and weigh actual new material consumption separately by member. Preserve source/BOM and original packaging already in goods; track reusable assets without new manufacture per reuse. Reconcile all movements and closing unused stock, with representative tare weighing and scale calibration. Other actual members are explicit missing cards until authored. | kg | Each receipt/first-use/discard and cohort closing inventory | Complete closed cohort and all associated responsible periods | Actual packing and custody sites | per reference flow | Raw records/calibration/sources/contracts/reconciliation and uncertainty |
| cp_flux | retail | oxygen; vapour_in; co2; ethylene; vapour_out | Raw measurement and source-ownership ledger | g_lot; maturity; upstream_history; net_fruit_kg; T_K; P_Pa; RH; light; custody_interval; flow_m3_s; species_kg_m3; dry_wet_basis; enclosure_stock_kg; same_sign_blank; leak_recovery; detection_limit; fruit_kg_h; condensate_kg; sample_representativeness; uncertainty | Qualified laboratory measures matched representative fruit transfer by calibrated gas flow/concentration, paired blanks and recovery/leak controls under c_flux. Log actual full-custody temperature/humidity/exposure, including rejected fruit before disposition; sample declared variation, not only best specimens. Record calibrated chemical speciation, measurement conversion, enclosure stock and free condensate separately. Retain measured dry C/H/O on paired fruit/liquid/waste specimens for independent c_balance checks; testing resources and altered specimen residues belong to lab_service under laboratory_gate, not manual work or whole-fruit waste; no default respiratory quotient or gas inferred from weight loss. | kg; kg/m3; m3/s; s; K; Pa; kg*h | Each lot/condition stratum and changed regime, continuous actual custody exposure | Complete closed cohort and all associated responsible periods | Every custody stage and matched laboratory capture enclosure | per reference flow | Raw records/calibration/sources/contracts/reconciliation and uncertainty |
| cp_waste | retail | all waste and treatment rows | Raw measurement and source-ownership ledger | carrier_id; parent_child; exact_BOM; attached_water; new_generated_kg; stocks; transfer_id; stage_id; accepted_rejected_kg; actual_receiver_route; source_B_D_hash; haul_owner | Merchant weighs each physically separated carrier with moisture/contamination, and receiver records stage acceptance/rejection and real fate. Preserve parent-child links and completed treatment/haul IDs under c_waste; no assumed bin fate. Measure liquid composition and carrier water separately from fruit mass. Keep signed transfer records, calibrated scales and exact source boundaries; unknown receiver or unallocated incurred resource blocks completion. | kg | Every generation/drainage/separation/transfer/receiver stage and closing stock | Complete closed cohort and all associated responsible periods | All actual custody and receiver sites | per reference flow | Raw records/calibration/sources/contracts/reconciliation and uncertainty |
| cp_lab | retail | lab_service | Raw measurement and source-ownership ledger | laboratory_id; method_id_version; run_id; specimen_batch_ids; test_handoff_time; run_start_end_result; QC_repeat_failure; dry_mass_method; chemical_speciation; consumed_reagent_water_gas; instrument_kWh; operator_seconds; instrument_occupancy; space_time; sample_transport; altered_residue_identity_mass_receiver; emissions; B_D_hash; all_runs_drivers; exclusions; A_target; X_target; component_ID; direct_covered_scope; remaining_target_driver; remaining_all_beneficiary_driver; target_source_version; all_provider_closure | Laboratory owner records the actual method and batch, unique run IDs and test handoff, output/result and raw resource inventory for every run. Meter apparatus and chemical/water/gas consumption, record personnel/space/asset occupancy, retained capital calibration and all-beneficiary denominators. Weigh and identify altered residues/effluent and record actual receiver/stage/transport; no whole-fruit or zero-waste assumption. Reconcile sample IDs to goods once and exclude post-handoff specimens from E_actual under c_flux. Preserve instrument calibration, blanks, chain of custody and uncertain source components; invoices are only supporting evidence. | Item(s); kg; kWh; s; m2*h | Every executed analytical/QC/repeat/failed run and source change | Complete closed cohort and all associated responsible periods | Actual laboratory, sample transport and residue receivers | per reference flow | Raw records/calibration/sources/contracts/reconciliation and uncertainty |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| c_cohort | retail_service | Define a finite original-receipt cohort by g/lot/merchant and first dispatch before collection. Trace all original fruit, losses, replacement and return events until no unresolved original stock/custody remains and all actual dated original-order return/claim clocks close. Q=sum finally retained conforming net fruit kg at last accepted handover; reverse physically returned prior kg before adding retained replacement kg. Refund alone is not physical return. Internal transfer/rehandling does not create Q; zero or unknown Q forbids a unit result. Late events reopen a linked corrected version. | g; original_id; entitlement_id; handover_net_kg; returns; policy_clock | Q |  |
| c_mass | goods; retail_service; analytical_specimens | This rule defines sale-fruit net mass and analytical tissue basis only; it does not subtract attached liquid from the actual as-received waste_apple carrier mass under c_waste. At dispatch/receipt/each changed state/handover weigh gross mass on calibrated scales and subtract matched actual tare, separately measured free liquid and detached debris: M=G-T-L-H. Retain inherent skin/core/stem tissue in whole-fruit M; do not subtract an assumed edible fraction. Measure same-lot representative moisture separately: w=(wet-dry)/wet using a validated fruit moisture method with drying endpoint and volatile-loss bias; dry=M*(1-w). Q remains actual wet fruit kg, no default moisture. Destructive specimens are uniquely identified, never reenter sale/Q; their inherited goods, test resources, samples and wastes belong to the responsible cohort once. Record sampling/heterogeneity uncertainty and do not substitute nominal fruit or bag mass. | gross_kg; tare_kg; free_liquid; debris; moisture_samples; drying_endpoint | net_fruit_kg; dry_fruit_kg |  |
| c_goods | goods | Let U_g be original dispatch net fruit kg introduced for the closed cohort, including attributable rejects/losses/sacrificial samples and failed predecessors, once per original. For a recoverable outward supplier transfer, T_g is its inherited original-dispatch-equivalent kg, traced from original IDs and source vectors, not its changed current wet kg. A_goods,g=U_g-T_g; transferred and retained source shares cannot overlap. Partial original-cohort transfers partition the inherited vector by independently measured original net fruit mass assigned to those physical subgroups; missing original-to-subgroup allocation is incomplete, not a current-weight proxy. Returned same fruit retains its original source vector without new orchard manufacture. Reconcile opening inherited sources, new receipts and transfers; a recoverable source transfer carries its original goods vector out, while retailer-caused custody costs stay with their causal cohort. Apply actual g source B_g/D_g, with B_g=B_dispatch_g and D_g=D_dispatch_g under a_goods, to its independently collected A_goods,g then sum compatible X_g/Q; never set A_goods=Q or use current wet weight to recreate its original production. | original_dispatch_net_kg; g; source_B_D; original_history; stage_native_inputs_outputs; stage_moisture_state; precommitted_campaign; B_open_g; B_current_g; B_close_g; B_WIP_g; B_other_transfer_g; B_dispatch_g; D_dispatch_g; original_stock_dispatch_IDs; stock_source_version_corrections; stage_common_gate; all_output_function_and_use; physical_causal_relation; physical_inapplicability_evidence; fixed_allocation_formula; measured_q_moisture_DE; p5_net_exgate_prices; price_period_currency_basis; all_output_denominator; allocation_reviewer_decision; allocation_valid_from_to; allocation_source_version; sensitivity_separate | A_goods; X_goods/Q |  |
| c_activity | all service and material rows | Record native A independently: road/cold_road actual tour tkm; storage/cold_storage reserved volume m3*h; stall reserved m2*h; crate_service actual available crate volume m3*h per use; work active person-seconds/3600; hygiene cleaned surface m2; electricity imported meter kWh; new packaging first-consumed plus causally discarded kg excluding unused closing stock. Payment is count of unique provider-stage/type/result events, including failed/refund/dispute events, not sales or money. Deduplicate repeated log exports but retain real distinct stages. Each event type has matching native source and all-event denominator; electronic-payment nonoccurrence in a cash-only cohort requires full cash and processor reconciliation. Apply a_source and actual source factors once; no identical physical component counted in two service/material sources. For every target service, including each payment provider-stage/type/result, independently record A_target and assemble complete X_target under a_source and the fixed physical drivers; use only f_target=X_target/A_target with the same target native A_target/Q. An all-provider event-count B/D average does not substitute for this target vector. The all-event logs verify complete scope and native counts; they do not replace the compute/network/storage/core-time and reserved-terminal-time allocation specified in a_drivers. | native_A; source_B_D; allocation_driver; owner_matrix; A_target; X_target; component_ID; direct_covered_scope; remaining_target_driver; remaining_all_beneficiary_driver; target_source_version; all_provider_closure | A_i/Q; X_i/Q |  |
| c_flux | oxygen; vapour_in; co2; ethylene; vapour_out | For each lot/maturity/storage-history and actual T/RH/ventilation/light regime, measure representative fruit in a validated external capture enclosure, preserving custody conditions and bag/crate boundaries. For each species s and synchronized nonoverlapping interval, J_s=integral(F_out*C_out-F_in*C_in)dt+DeltaS_s-J_blank,s; F in m3/s, C in kg/m3 at matched T/P and declared dry/wet basis, dt seconds, S and matched same-sign blank in kg. S is the external analytical enclosure stock, not gas/liquid still in a delivered bag. Positive J is actual outward transfer; negative J is uptake abs(J), accumulated separately by interval. O2 uptake, CO2/ethylene release and water uptake/release are separate cards; unexpected reverse direction/species requires an exact added card, not zero or cross-period netting. CO2 card requires verified biogenic carbon origin; unknown or other origin requires correct identity. For each matched stratum and direction, E_sample=integral(sample net fruit kg)dt_h, r=measured direction-specific J/E_sample and A=sum(r*E_actual), where E_actual integrates independently measured actual fruit kg over custody hours. Interpolate only between dated same-state mass observations, split at every movement or state change and bound interpolation error; no extrapolation through unobserved changes. E_sample>0 is required. Use these measured rates only for matched exposure strata; condition/coverage gaps are incomplete, no generic respiration ratio. Independently meter escaped liquid condensate and fruit/packaging stocks. Do not infer one gas from gross mass loss. Analytical blank, leaks, detection limits, sampling and external transfer boundary must be recorded; below detection is bounded uncertainty. | lot; matched_environment; F_in_out; C_in_out; gas_storage; blank; fruit_kg_h | A_oxygen; A_vapour_in; A_co2; A_ethylene; A_vapour_out | umd-ca; ucd-apple |
| c_balance | all inventory rows | Maintain separate physical fruit-count, net fruit wet mass, dry matter, free-liquid, packaging and resource-vector ledgers. The total compatible custody mass balance is opening+new receipts+gross physical returns+transfer_in+actual atmospheric uptake = gross physical customer handover+transfer_out+new waste+actual atmospheric emissions+closing. Gross handover includes later returned/refused physical deliveries, not Q; no handover without physical transfer. Internal fruit-to-liquid/packaging changes are paired transfers, never new external input. Reconcile carbon/hydrogen/oxygen using measured matched fruit/solid/liquid composition and gas species, retaining inherent wet/dry bases. Water molecules are not conserved through respiration: any separate H2O balance must explicitly include independently determined net biochemical water formation/consumption using measured dry-material H/O and documented reactions, not fit an unknown to the balance residual or assume zero. Free surface condensate/juice draining away is liquid carrier, not fruit Q and not duplicate vapour emission. Unexplained imbalance is unresolved with uncertainty; do not fabricate a waste or emission to close it. | opening; new_receipts; gross_returns; gross_handover; transfers; waste; external_flux; closing; C_H_O_analysis | reconciled ledgers |  |
| c_waste | all waste and treatment rows | W_i is actual newly generated exact carrier kg; separately record opening/closing waste stocks and transfers. Treatment A_i is actual accepted kg for each distinct receiver/route/stage, with complete source including that waste collection/haul/rejected-load movements. Retail apple freight does not carry these waste streams. Track unique movement/stage IDs so later treatment does not repeat completed haul or treatment. Whole fruit and attached liquid are one carrier until actual drainage; emptied packaging is separate only after actual removal, with contamination/BOM measured. Waste-output cards record custody only and never add a second automatic treatment factor. Fate-specific sources are not multiplied by fate fraction twice. Missing receiver/route or zero accepted kg with incurred resources remains incomplete. | carrier_id; parent_child; W; stage_id; accepted_kg; rejected_kg; transport_owner; source_B_D | W_i/Q; A_treat_i/Q |  |
| c_lab | lab_service | A_lab_service is the count of actual executed runs separately by laboratory/method/configuration/result, including real failed/QC/repeat runs; duplicate log exports are not new runs. Direct reagents, energy, operator and residue resources are assigned by measured run records. Shared apparatus and readiness/capital residual use measured occupied/reserved instrument-seconds across ALL runs/users; shared room resources use measured occupied m2*h across all users. Fixed maintenance/calibration/idle resources remain in the shared pool and use the same complete exposure denominator. Under a_source, obtain target absolute X and native factor f=X/A_lab_service for matching run types; For this target factor D=A_lab_service counts all matching actual target runs; all-provider run counts only reconcile scope and allocation drivers, not a target-X/provider-D factor. Apply the paired direct-resource/remaining-demand scopes in a_source per laboratory component. It is not fruit kg or Q. Exchange A_lab_service/Q times f yields X/Q once. A zero run count with positive resources remains incomplete. Sample original-production vector is excluded from X because goods already owns it. | cp_lab; actual_run_ids; method_configuration; B; D; direct_resource; occupied_instrument_seconds; all_runs; A_target; X_target; component_ID; direct_covered_scope; remaining_target_driver; remaining_all_beneficiary_driver; target_source_version; all_provider_closure | A_lab_service/Q; X_lab/Q |  |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| q_identity | retail | All concrete flow UUIDs are unbound. Historical Mass/unit-group support identifies measurement only. Before completing any actual exchange obtain matching official direct response and receipt, verify hashes/status/UUID/official EN-ZH names/type/state/property/unit and elementary compartment against its real object. Search hits or this prospective class are not binding. Distinct actual formulations/providers/routes remain separate instances. | Per-instance originals/signed ledgers/complete sources/calibration/semantic and projection checks |
| q_complete | retail | Use whole-period source/component/event/stock records to prove occurrence or nonoccurrence of each conditional activity. Unknown is never zero. Additional packaging, washing, direct fuel, refrigerant, emissions or other actual materials outside existing exact source/card coverage must be explicitly authored before dataset completion. All native sources/denominators, ownership, sample consumption, returns, losses and final fates must reconcile. No evidence table or estimate is a default compliance limit, lifespan or emission factor. | Per-instance originals/signed ledgers/complete sources/calibration/semantic and projection checks |
| q_uncertainty | retail | Retain calibrated raw records, full dates/geography/g strata, detection limits, sampling/scale/drift/covariance and source uncertainty. Below detection is an interval, not a verified zero. Check complete bilingual source-to-structured rules/cards/protocols, not schema/hash alone; candidate/atomic/localized markers do not establish scientific or publication approval. | Per-instance originals/signed ledgers/complete sources/calibration/semantic and projection checks |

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
| update_trigger | Changed cultivar/route/treatment/site/material/source/contract/method or late event. |

## 11. Data Sources

| Source id | Type | Reference | Used for |
| --- | --- | --- | --- |
| un-route | official_guidance | https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/624 | Market-stall inclusion only; not a claim of observed trading. |
| un-leaf | official_guidance | https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/62421 | Fresh and processed fruit coverage; this fresh whole apple class is narrower. |
| cde-apple | official_guidance | https://www.cde.ca.gov/ls/nu/fd/apples.asp | Storage handling context only; school-food temperatures, lifetimes, sizes and nutrient figures are not defaults. |
| umd-ca | extension_guidance | https://extension.umd.edu/resource/controlled-atmosphere-storage-apples | Cultivar/history-specific atmosphere and respiration mechanisms; no chemical naming, dosage, gas setpoint, brand or storage-life default adopted. |
| ucd-apple | extension_guidance | https://postharvest.ucdavis.edu/produce-facts-sheets/apple | Honeycrisp fact sheet as counterevidence to universal chilling and ethylene models; no cultivar restriction, numbers or legal guidance adopted. |
| fao-leap-feed-2016 | handbook | FAO 2016, Environmental performance of animal feeds supply chains, sections 9.2 and 11.2.5; https://www.fao.org/4/i6433e/i6433e.pdf | Feed-sector examples and five-year economic window inform this PCR policy; not a rose/apple-specific empirical model or mandate. |
| ghg-product-allocation | standard | GHG Protocol 2011 Product Life Cycle Accounting and Reporting Standard, chapter 9; https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf | Subdivision/direct attribution, demonstrated physical relationship before intrinsic nonphysical economic allocation at the common gate, consistency across outputs; concrete drivers and five-year window here are PCR policies, not source-validated actual models. |
