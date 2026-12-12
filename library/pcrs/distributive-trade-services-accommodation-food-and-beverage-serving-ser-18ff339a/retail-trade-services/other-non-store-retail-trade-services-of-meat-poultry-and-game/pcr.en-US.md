---
pcr_id: pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.other-non-store-retail-trade-services-of-meat-poultry-and-game
language: en-US
status: candidate
sync_with: pcr.zh-CN.md
---

# Goods-inclusive market-stall retail of chilled whole chicken carcasses

## 1. Scope and Applicability

Apply scope_gate and all boundary, collection, calculation and validation rules.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.other-non-store-retail-trade-services-of-meat-poultry-and-game |
| classification_refs | CPC3.0 62423; narrower |
| covered_products | Face-to-face temporary market-stall retail to final consumers of raw, unseasoned, eviscerated whole meat-chicken carcasses (Gallus gallus domesticus), with skin and bones, in intact supplier primary packs, never frozen during the represented route. Head, feet and separately packed giblets are outside the reference carcass. Breed, husbandry, carcass size/grade, origin, chilling method, retained processing water, pack construction and atmosphere, and actual cold-chain conditions define separate configurations g; no brand, supplier, size, grade, pack count or fixed temperature is an admission default. Retail admits sealed-pack inspection, chilled custody, weighing, secondary bagging and handover, without slaughter, cutting, washing, marinating or opening/repacking food for sale. Bundled carcass-and-giblet kits are excluded because they deliver a separate product function; intact carcass packs without a giblet bundle remain the admitted class. |
| excluded_products | Other poultry/species, spent laying hens, cuts, separate giblets, frozen/thawed, cooked, salted, injected or marinated products, live birds, wholesale resale, permanent shops and Internet/mail-order/vending routes. Consumer travel, cooking/use and normal disposal after retained handover are outside. Whole meat-bird carcass, chilled unfrozen state and no retail food processing determine yield, water/pack and source allocation methods; they are methodological class boundaries, not a single SKU. Actual out-of-route interventions require an amended boundary and exact resources before claiming applicability. |
| representative_product | Chilled whole meat-chicken carcass class across brands and sizes/grades. |
| production_route | Breeding/feed and meat-bird farming -> slaughter/evisceration/chilling and original packing to supplier dispatch -> refrigerated transport/custody -> sealed-pack stall handover -> original-order claims and all accountable fates closure. |
| market_state | Raw eviscerated skin-on bone-in whole carcass, actually chilled never frozen, intact supplier primary pack. |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Market-stall supply of chilled whole chicken carcass |
| How much | 1kg finally retained conforming net carcass at actual last handover state. |
| How well | Meets actual declared acceptance, intact-pack and cold-chain specification; no assumed qualification. |
| How long or cycle | One finite original retail cohort under c_cohort through physical/claims closure. |
| reference_flow_link | retail_service |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Market-stall supply of chilled whole chicken carcass |
| Reference flow property | Mass `93a60a56-a3c8-11da-a746-0800200b9a66` |
| Reference unit group | Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` |
| Reference unit | kg |
| Required qualifiers | Actual g/species/meat-bird route/lot; carcass components, retained water and pack atmosphere/construction; actual net/tare/free-liquid basis; cold-chain logs; source B/D and allocations; owner/site/period; original/entitlement and claim clock; Q, uncertainty and unbound identities. Headspace gas mass and state; census gross versus probability-weighted retained-domain net estimate; final I/sample frame, nondestructive same-gate K, noninterference and joint covariance. |

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| m_ref | retail_service | Mass | kg | Use actual net carcass mass under c_mass and Q under c_cohort, not dry mass/count/nominal pack mass. |
| m_native | all other rows |  |  | Retain each native unit and divide by Q once.1000kg=1t,3600s=1h; volume-to-mass requires measured matching-state density, counts do not imply kg. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Complete allocated breeding/farm/slaughter-to-dispatch source and responsible retail. |
| starting_condition_role | Goods-inclusive upstream interface and retail native collection boundary. |
| product_classification_scope | CPC3.0 62423; narrower |
| recursive_input_rule | Original returns/transfers retain original vector; never recursively input final retail service. |
| upstream_dataset_requirement | Exact g/B/D/source hashes/gates and all allocation fields under source_gate/a_goods. |
| disclosure | Actual g/species/meat-bird route/lot; carcass components, retained water and pack atmosphere/construction; actual net/tare/free-liquid basis; cold-chain logs; source B/D and allocations; owner/site/period; original/entitlement and claim clock; Q, uncertainty and unbound identities. Headspace gas mass and state; census gross versus probability-weighted retained-domain net estimate; final I/sample frame, nondestructive same-gate K, noninterference and joint covariance. |

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| scope_gate | retail | Face-to-face temporary market-stall retail to final consumers of raw, unseasoned, eviscerated whole meat-chicken carcasses (Gallus gallus domesticus), with skin and bones, in intact supplier primary packs, never frozen during the represented route. Head, feet and separately packed giblets are outside the reference carcass. Breed, husbandry, carcass size/grade, origin, chilling method, retained processing water, pack construction and atmosphere, and actual cold-chain conditions define separate configurations g; no brand, supplier, size, grade, pack count or fixed temperature is an admission default. Retail admits sealed-pack inspection, chilled custody, weighing, secondary bagging and handover, without slaughter, cutting, washing, marinating or opening/repacking food for sale. Bundled carcass-and-giblet kits are excluded because they deliver a separate product function; intact carcass packs without a giblet bundle remain the admitted class. | un62423; un624 |
| identity_function | retail | Other poultry/species, spent laying hens, cuts, separate giblets, frozen/thawed, cooked, salted, injected or marinated products, live birds, wholesale resale, permanent shops and Internet/mail-order/vending routes. Consumer travel, cooking/use and normal disposal after retained handover are outside. Whole meat-bird carcass, chilled unfrozen state and no retail food processing determine yield, water/pack and source allocation methods; they are methodological class boundaries, not a single SKU. Actual out-of-route interventions require an amended boundary and exact resources before claiming applicability. Reference is 1kg finally retained conforming actual wet carcass including skin/bones and tissue-retained processing water, excluding packaging, pads, external condensation, free ice/free purge and separately packed giblets. Do not subtract a labelled maximum retained-water percentage from measured carcass mass. It is not edible boneless meat, dry protein, a bird count or a net invoice mass. Mandatory metadata: Actual g/species/meat-bird route/lot; carcass components, retained water and pack atmosphere/construction; actual net/tare/free-liquid basis; cold-chain logs; source B/D and allocations; owner/site/period; original/entitlement and claim clock; Q, uncertainty and unbound identities. | water |
| gates | retail | Goods source includes all allocated breeding/feed/land, farming/manure, slaughter, feathers/blood/offal separation, water chilling or air chilling, processing aids, hygiene, wastewater, losses, original packing and capital/transport to dispatch. Retail covers all accountable custody, transport, display, failed sales, sampling, payment, hygiene, returns/replacements and waste through closure. Original pack manufacture is inside goods and not repurchased at retail; retail-added LDPE or kraft carry bags are independent inputs. Supplier transport before dispatch and waste haul cannot also enter retail freight. | fao |
| source_gate | retail | Every source instance identifies actual object/state/composition, contract or equivalent owned operation, gates, provider, site/period, complete resource vector B, matching native output D>0, model/hash and component exclusions. Include energy, water, chemicals, emissions, equipment manufacture/maintenance/end-of-life and waste transport/treatment. Owned service is held to the same completeness as purchased service. A component-stage-location-interval ownership ledger removes identical included resources, not independent assets operating concurrently. Price is not service activity. Missing source components are unresolved, not zero. |  |
| cold_gate | cold_custody; cold_freight | Record the actual signed product-release and cold-chain specification, product/air temperatures, duration, pack integrity, rejected states and claim terms; this PCR supplies no temperature, shelf-life or microbial compliance limit. Refrigerated custody is an actual occupied/reserved cold-volume-time service including refrigeration electricity, exact refrigerant charge/leak/recovery inventory, insulation, compressor and cabinet manufacture/maintenance/disposal and unit cleaning/defrost water treatment. Cold freight likewise includes its vehicle and refrigeration system. Exclude these same components from standalone electricity/stall/work. Refrigerant species/composition and actual loss must be measured or mass-balanced at the service source, never inferred as zero from a sealed product pack. |  |
| custody_gate | retail | Purge held inside an intact pack or pad is internal product-to-liquid transfer, not an environmental emission. External condensation is not chicken water. Weigh and reconcile complete packs, carcasses, free liquid, pads and outer packing by actual lot/state; no assumed moisture fraction. Leaking/nonconforming packs leave qualified sale stock; retain all associated burdens. Collect leaked chicken purge separately from wash water and defrost condensate. Full-period integrity/condition records and matched package mass reconciliation establish what occurred; unexplained mass loss, gas release/uptake or permeation is not automatically water or zero. For an actual additional species/medium, use c_test measurement and complete an exact card/source/protocol before a complete dataset. Do not infer biological respiration from carcass mass loss. Net unchanged pack weight or no incident log cannot prove species-specific outward and inward exchanges are each zero. For every actually relevant gas/vapour species across the pack/custody boundary, identify whether evidence concerns a resolution-limited directed NET exchange or independently observed gross directions. The single enclosure balance in c_test establishes net only, never hidden simultaneous gross release/uptake. Preserve actually independently identified emission/uptake records separately and exclude their already represented object-intervals from net addition. For the actual measurand require a validated barrier bound matched to actual film/construction/seal integrity, internal atmosphere, temperature/humidity/pressure gradient and full storage/transport/display duration, or perform c_test species-specific capture. Preserve upper/lower bounds and their exposure integration as uncertainty; a generic intact-pack claim or unmatched supplier permeability number is insufficient. Missing relevant measurand bounds/measurement blocks the affected complete result, without inventing a default emission. A bound obtained only for net permeation is labelled net and cannot bound each simultaneous gross direction. A downstream gross-reporting use remains incomplete for unidentifiable parts; no universal packaged-chicken gross apparatus or zero bidirectional transport is asserted. | water |
| service_gate | retail | Stall service covers reserved space/common structure/security/site services; work covers merchant active handling, weighing, administration and claims with scales/tools capital and maintenance, excluding separately metered electricity, cold plant, cleaning and payment-provider resources. Hygiene service is one exact surface-cleaning/disinfection operation per actually cleaned m2, with specified chemistry, water, implements, energy and all effluent/residue treatment in its source; never represent it as an undefined chemical mix. Worker meals, wages and commuting are outside. Cash handling stays in work. |  |
| test_gate | laboratory | One actually performed method/configuration/specimen-load/result-specific run is a laboratory Item(s), including failed, repeated and blank runs in their own matching cells. Source includes staff, instruments, room, calibration, transport after specimen handover, reagents/water/energy, actual specimen exchanges and all altered residues through final treatment. Original specimen chicken burden stays once in goods; merchant sampling work stays once in work. Destructive samples never return to Q. Laboratory owns actual post-handover specimen emissions/uptake/residues; retail exposure and stock exclude exported specimens after handover. In-situ monitoring keeps actual retail stock and direct exchanges at retail, with only apparatus resources in lab service; no fictitious sample export. |  |
| waste_gate | retail | Discarded packaged chicken is one weighed physical carrier with carcass, retained purge/pad and its identified primary package composition; do not add its contents or package as separate waste at the same handover. When unpacked by the treatment provider, its daughter carriers belong to that source. Separately collected leaked purge, corrugated outer box and retailer LDPE/kraft bags have distinct carriers. Waste cards record custody; matching accepted-stage treatment service owns collection/haul/rejected movements and treatment once. Stored/rejected waste is not assumed treated. |  |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| retail | Goods-inclusive market-stall retail of chilled whole chicken carcasses | required | Actual scope_gate satisfied | foreground | retail_service |

### Process: Goods-inclusive market-stall retail of chilled whole chicken carcasses (`retail`)

#### Inputs

##### Product flows

###### Chilled raw whole eviscerated chicken carcass (`goods`)

Actual g/lot net supplier-dispatch carcass kg, including skin/bones/tissue-retained water. Its source includes original primary pack and all a_goods burdens; packing/free purge mass is excluded from the amount.

- Selected flow: Chilled raw whole eviscerated chicken carcass
- Flow property / unit: Mass / kg
- Amount rule: A_goods/Q
- Value mode: foreground_record
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: collected_record
- Collection protocol: `cp_goods`
- Sources: fao; water

###### Refrigerated road freight for packaged raw chicken (`cold_freight`)

One actual provider/vehicle/cold-regime/closed-tour source under a_freight, including vehicle and refrigeration energy/capital/refrigerant; excludes waste haul and transport already in goods/lab.

- Selected flow: Refrigerated road freight for packaged raw chicken
- Flow property / unit: Transport activity / tkm
- Amount rule: A_cold_freight/Q
- Value mode: foreground_record
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: collected_record
- Collection protocol: `cp_services`

###### Refrigerated custody service for packaged raw chicken (`cold_custody`)

One actual cold-room/cabinet/regime interval in measured m3*h, complete cold_gate source; no duplicate same equipment in stall or electricity. Product-internal purge remains internal, not refrigerant or wastewater.

- Selected flow: Refrigerated custody service for packaged raw chicken
- Flow property / unit: Volume-time / m3*h
- Amount rule: A_cold_custody/Q
- Value mode: foreground_record
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: collected_record
- Collection protocol: `cp_services`

###### Temporary market-stall space service (`stall`)

Measured reserved m2*h with exact common-site resources; excludes separately identified cold unit/work/hygiene components, not unrelated concurrent assets.

- Selected flow: Temporary market-stall space service
- Flow property / unit: Area-time / m2*h
- Amount rule: A_stall/Q
- Value mode: foreground_record
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: collected_record
- Collection protocol: `cp_services`

###### Manual sealed-pack chicken retail handling service (`work`)

Actual active person-hours including setup, weighing, claims, failures and cash work; exact tools and administration capital/maintenance under service_gate.

- Selected flow: Manual sealed-pack chicken retail handling service
- Flow property / unit: Time / h
- Amount rule: A_work/Q
- Value mode: foreground_record
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: collected_record
- Collection protocol: `cp_services`

###### Raw-poultry handling-surface cleaning and disinfection service (`hygiene`)

One actual method/formulation/surface operation per cleaned m2, complete chemicals/water/tools/effluent treatment source; excludes cold-unit sanitation already inside cold_custody.

- Selected flow: Raw-poultry handling-surface cleaning and disinfection service
- Flow property / unit: Cleaned surface area / m2
- Amount rule: A_hygiene/Q
- Value mode: foreground_record
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: collected_record
- Collection protocol: `cp_services`

###### Grid electricity delivered to merchant equipment (`electricity`)

Separate metered kWh for merchant devices, actual voltage/location/period; remove any same power already inside cold/site/payment service.

- Selected flow: Grid electricity delivered to merchant equipment
- Flow property / unit: Energy / kWh
- Amount rule: A_electricity/Q
- Value mode: foreground_record
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: collected_record
- Collection protocol: `cp_services`

###### Electronic retail payment processing event service (`payment`)

One unique provider/stage/type/result event under c_payment; failed/refund events retain resources. Item(s) is an event, not a monetary fee or carcass. Its complete target resource factor is formed only after c_target_resources component attribution; all-provider average factors are diagnostics, not admissible substitutes. Preserve the native activity and the zero-activity absolute-resource path.

- Selected flow: Electronic retail payment processing event service
- Flow property / unit: Number of items / Item(s)
- Amount rule: A_payment/Q
- Value mode: foreground_record
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: collected_record
- Collection protocol: `cp_services`

###### Analytical laboratory run service for packaged raw chicken (`laboratory`)

One actual method/configuration/specimen-load/result run under test_gate/c_test, with complete resource and altered-residue ownership. Test specimens are not qualified output or a second goods purchase.

- Selected flow: Analytical laboratory run service for packaged raw chicken
- Flow property / unit: Number of items / Item(s)
- Amount rule: A_lab/Q
- Value mode: foreground_record
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: collected_record
- Collection protocol: `cp_lab`

###### Low-density polyethylene retail carry bag (`ldpe`)

Actual complete LDPE bag construction/formulation and new first-use kg; different polymers/composites need an exact additional card.

- Selected flow: Low-density polyethylene retail carry bag
- Flow property / unit: Mass / kg
- Amount rule: A_ldpe/Q
- Value mode: foreground_record
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: collected_record
- Collection protocol: `cp_materials`

###### Uncoated kraft-paper retail carry bag (`kraft`)

Actual complete bag with declared fibre/adhesive/ink construction, measured new kg; not generic paper/plastic packing.

- Selected flow: Uncoated kraft-paper retail carry bag
- Flow property / unit: Mass / kg
- Amount rule: A_kraft/Q
- Value mode: foreground_record
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: collected_record
- Collection protocol: `cp_materials`

###### Treatment service for discarded packaged chilled whole chicken (`treat_chicken`)

Exact receiver/route/stage accepted carrier kg with complete collection/haul/treatment source under c_waste; waste output itself carries no second treatment dataset.

- Selected flow: Treatment service for discarded packaged chilled whole chicken
- Flow property / unit: Mass / kg
- Amount rule: A_treat_chicken/Q
- Value mode: foreground_record
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: collected_record
- Collection protocol: `cp_waste`

###### Treatment service for collected raw-chicken purge liquid (`treat_purge`)

Exact receiver/route/stage accepted carrier kg with complete collection/haul/treatment source under c_waste; waste output itself carries no second treatment dataset.

- Selected flow: Treatment service for collected raw-chicken purge liquid
- Flow property / unit: Mass / kg
- Amount rule: A_treat_purge/Q
- Value mode: foreground_record
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: collected_record
- Collection protocol: `cp_waste`

###### Treatment service for discarded corrugated-fibreboard chicken outer box (`treat_board`)

Exact receiver/route/stage accepted carrier kg with complete collection/haul/treatment source under c_waste; waste output itself carries no second treatment dataset.

- Selected flow: Treatment service for discarded corrugated-fibreboard chicken outer box
- Flow property / unit: Mass / kg
- Amount rule: A_treat_board/Q
- Value mode: foreground_record
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: collected_record
- Collection protocol: `cp_waste`

###### Treatment service for discarded ldpe retail carry bag (`treat_ldpe`)

Exact receiver/route/stage accepted carrier kg with complete collection/haul/treatment source under c_waste; waste output itself carries no second treatment dataset.

- Selected flow: Treatment service for discarded ldpe retail carry bag
- Flow property / unit: Mass / kg
- Amount rule: A_treat_ldpe/Q
- Value mode: foreground_record
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: collected_record
- Collection protocol: `cp_waste`

###### Treatment service for discarded uncoated kraft-paper carry bag (`treat_kraft`)

Exact receiver/route/stage accepted carrier kg with complete collection/haul/treatment source under c_waste; waste output itself carries no second treatment dataset.

- Selected flow: Treatment service for discarded uncoated kraft-paper carry bag
- Flow property / unit: Mass / kg
- Amount rule: A_treat_kraft/Q
- Value mode: foreground_record
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: collected_record
- Collection protocol: `cp_waste`

#### Outputs

##### Product flows

###### Market-stall supply of chilled whole chicken carcass (`retail_service`)

One kg finally retained conforming net carcass at actual accepted state under c_cohort/c_mass.

- Selected flow: Market-stall supply of chilled whole chicken carcass
- Flow property / unit: Mass / kg
- Amount rule: 1 kg
- Value mode: foreground_record
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: collected_record
- Collection protocol: `cp_goods`

##### Waste flows

###### Discarded packaged chilled whole chicken (`waste_chicken`)

One actual whole packaged chicken waste carrier including its remaining purge/pad/primary pack with exact measured composition. No separate parent-contents duplication.

- Selected flow: Discarded packaged chilled whole chicken
- Flow property / unit: Mass / kg
- Amount rule: W_chicken/Q
- Value mode: foreground_record
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: collected_record
- Collection protocol: `cp_waste`

###### Collected raw-chicken purge liquid (`waste_purge`)

Separately collected leaked aqueous tissue juice with actual solids/protein/fat and water composition; not pure water, disinfectant effluent or liquid still inside a discarded pack.

- Selected flow: Collected raw-chicken purge liquid
- Flow property / unit: Mass / kg
- Amount rule: W_purge/Q
- Value mode: foreground_record
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: collected_record
- Collection protocol: `cp_waste`

###### Discarded corrugated-fibreboard chicken outer box (`waste_board`)

One actual emptied corrugated box with declared adhesive/ink and measured contamination; inner food packs or unknown composite liners are not silently merged.

- Selected flow: Discarded corrugated-fibreboard chicken outer box
- Flow property / unit: Mass / kg
- Amount rule: W_board/Q
- Value mode: foreground_record
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: collected_record
- Collection protocol: `cp_waste`

###### Discarded LDPE retail carry bag (`waste_ldpe`)

Actual LDPE bag carrier with measured attached contamination; no duplicated chicken/purge parent mass.

- Selected flow: Discarded LDPE retail carry bag
- Flow property / unit: Mass / kg
- Amount rule: W_ldpe/Q
- Value mode: foreground_record
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: collected_record
- Collection protocol: `cp_waste`

###### Discarded uncoated kraft-paper carry bag (`waste_kraft`)

Actual paper-bag carrier with its original construction and attached contamination, no second bag manufacture.

- Selected flow: Discarded uncoated kraft-paper carry bag
- Flow property / unit: Mass / kg
- Amount rule: W_kraft/Q
- Value mode: foreground_record
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: collected_record
- Collection protocol: `cp_waste`

## 7. Allocation and Co-product Handling

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| a_goods | goods | Fix direct subdivision first at every breeding, farming and slaughter/packing stage. For inseparable joint burdens this PCR fixes same-stage common-gate realised revenue allocation: R=B-sum_all direct_j; X_j=direct_j+R*V_j/sum_all V. V_j is the actual accepted useful production output quantity, including its allocated finished stock, times matched actual net producer unit value at the same stage/common gate and complete production cohort, excluding sales tax and unrelated downstream services. Keep physical grade/state and transaction evidence; an unsold output uses evidenced same-cohort same-grade gate unit values, never an assumed zero or invented future sale price. Missing matching valuation remains incomplete. Include every saleable output and destination: chicks/eggs/spent breeders, live meat birds, valuable manure and slaughter carcass/offal/blood/feather/by-products as applicable. Waste with treatment cost is not negative revenue and its causal treatment stays in the joint pool. Zero-value usable residual gets no joint share but keeps direct preparation/handling; unknown value/fate is not zero. This is an explicit economic proxy at farm/breeding stages, differing from FAO preferred biophysical allocation there; do not claim LEAP compliance. Report same-cohort price uncertainty and a separate wet-mass allocation sensitivity, not mixed into base. Do not allocate upstream burdens again when an exact already-allocated source is used. Original packing/chilling after separation is direct to the carcass class. At every breeding/farm/slaughter/packing handoff retain original lot/animal/output IDs and component vectors; independently reconcile V_open+V_added+V_transfer_in=V_actual_dispatch+V_other_transfer_out+V_close. Opening/closing living or material work-in-progress and finished stock retain their actual inherited vectors; no fresh allocation of opening stocks. Allocate the complete joint production output first with all its useful beneficiaries, including finished stock; then directly trace each accepted dispatch original or a measured homogeneous split share of that allocated output. Only B_dispatch=V_actual_dispatch, including already assigned production loss/treatment once, divides its matching independently measured net carcass D_dispatch. Other dispatches, recoverable transfers and closing stocks retain their own vectors, not this numerator. An already dispatch-specific source bypasses this stock reconstruction without a second subtraction. Later stock losses retain the original responsible cohort vector, never an export credit or second production loss charge. If any required price/quantity is unknown or sum_all V<=0, economic allocation is undefined and the source remains incomplete; do not use equal shares or disposal payments as negative product values. The separate wet-mass sensitivity uses the same stage/common separation gate and actual usable output masses m_j for ALL products and usable residuals: X_mass,j=direct_j+R*m_j/sum_all_usable m. Exclude disposed waste from this mass denominator while retaining its causal burden; no downstream rendering mass or duplicated parent/child products. Nonpositive/unknown sum_all_usable m prevents that sensitivity. Report base and sensitivity separately, with differences and limitations. | fao |
| a_resources | retail | For each component choose exactly gross B, residual R or already-attributed X. For each component separate beneficiaries F whose complete Full_j and matching entire native demand are directly attributed together from J with disjoint partial direct T_j. Gross R=B-sum_F Full_j-sum_J T_j; F receives Full_j only, while J receives X_g=T_g+R*w_remaining,g/sum_J w_remaining. Measure w_remaining as the same-component actual native demand after removing exactly the demand covered by its direct vector; no burden-vector fraction, money or another component direct work may stand in for covered demand. Residual R is used unchanged with its original disjoint direct receipts and matching demand, not reduced again. Require nonnegative component/demand closure and sum_all X=B. R=0 needs no division; positive R with missing/zero remaining demand keeps named absolute responsibility and incomplete allocation. Already attributed: use X_g unchanged without a new share or direct term. After this target attribution, use f_target=X_target/A_target for independently observed matching positive native A_target and (A_target/Q)*f_target=X_target/Q once; the all-provider B_cell/D_cell is a reconciliation diagnostic only, never a substitute target factor. Zero native activity with incurred resources retains its disjoint absolute responsibility and incomplete dependent factor, not zero resources. Payment and laboratory retain their more specific c_payment/c_test rules. Fixed residual drivers: measured device kWh, or calibrated load*time for unmetered electricity; active person-time for work; reserved m2*h for stall; occupied/reserved m3*h within the SAME temperature/equipment class for cold custody; cleaned m2 for hygiene. Capital/maintenance follows actual complete lifetime service capacity-time with all users and idle/setup resources retained. Missing or zero drivers with incurred resources make the result incomplete. |  |
| a_freight | cold_freight | Use one closed vehicle tour from depot departure to return with unique loaded/empty/reverse/dwell segments. For each actual compatible refrigeration/resource component, trace complete and partial direct resources together with their matching covered native transport demand under a_resources. Allocate only its remaining entire tour vector by actual uncovered transported gross kg*km across all remaining beneficiaries; complete coverage removes both resource and demand, partial coverage removes only the independently identified covered portion. Never infer covered kg*km from a burden-vector fraction. The full independently observed native w_g=sum_loaded(grosskg_g,s*km_s) is retained for A_g below, regardless of direct attribution; it is distinct from the component residual driver. With no directly covered demand the residual driver is the full all-beneficiary mass-distance. Require component sum_all X=B, R=0 without division and positive residual with unknown/zero remaining driver incomplete. Empty/dwell/reposition burdens enter that vector once. Vehicle and cooling capital enter by actual tour hours/all lifetime tour hours with off-tour idle retained in numerator. A_g=w_g/1000 tkm; f_g=X_g/A_g and A_g/Q*f_g=X_g/Q. Do not apply a whole-tour factor per segment. Waste haul belongs to treatment, not this freight. Nonpositive A with resources is incomplete. |  |
| a_loss | retail | No avoided-production credit for rejected, lost or discarded chicken. These original goods and causal retail resources stay with the successful closed cohort. Recoverable transfers carry exact original vectors out under c_goods; same-original return is not new production. Retail has no co-product within this sealed whole-carcass route. An actual sold secondary product requires explicit allocation/source revision before completion, not a negative waste row. |  |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_goods | retail | goods; retail_service | Raw measurement and traceability record | original_id; entitlement_id; g; species; breeder_farm_slaughter_route; lot; carcass_components; G; T; L; C; H; sampling_stratum; drainage_time_orientation_temperature; wet_pad_dry_tare; pack_BOM_atmosphere; original_dispatch_U; original_stage_stock_ids; opening_WIP_finished_vectors; stage_added_vectors; other_dispatch_transfer_vectors; closing_WIP_finished_vectors; B_dispatch; D_dispatch; transfer_equivalent_T; source_B_D_hash; all_coproduct_quantity_gate_price; allocation_mode; actual_cold_logs; acceptance; return_clock; final_fate; headspace_gas_Z; actualgas_volume_density_T_P_humidity_composition; population_N_h; sample_n_h; inclusion_probability; paired_component_covariance; retained_count_by_stratum; gross_net_estimate_flag; Qhat_uncertainty; all_usable_stage_wet_mass; gate_revenue_denominator; frame_id; immutable_original_frame; final_retention_I; final_handover_G; sampled_same_gate_K; noninterference_evidence; destructive_calibration_group; domain_y; Zhat_R; predeclared_precision_and_bounds | Supplier provides traced farm/breeding/slaughter source, all co-output quantities/gate revenues and actual water/packing history. Merchant weighs each received/handed-over/returned pack, signs condition and actual acceptance/claims. Laboratory supplies matched component sampling and uncertainty under c_mass. Reconcile supplier dispatch, original-vector transfers, gross physical movements and finally retained Q; preserve actual physical wet transfers separately from original burden equivalents. Distinguish census gross weights, actual individual component measurements and c_domain weighted retained-domain Qhat. Preserve the complete immutable frame/random draw, all resolved final I values, actual matching nondestructive sampled K, noninterference proof, shared covariance and independent gas correction. Do not use a destructive whole-frame mean for retained goods; failed required observations block completion. Verify economic and wet-mass denominators at their own stage gates. Source owner supplies original-ID opening/closing work-in-progress and finished vectors, all new stage resources and every dispatch/recoverable transfer; reconcile production allocation and actual B_dispatch/D_dispatch under a_goods, without an all-period production numerator divided only by this shipment. | kg; h; timestamp; revenue currency | Every original/event and lot/state/contract change | Complete responsible cohort and all associated intervals | Supplier interfaces and every retail custody/handover | per reference flow | Signed calibrated weights, random-sample plan, source and claims records |
| cp_services | retail | cold_freight; cold_custody; stall; work; hygiene; electricity; payment | Raw measurement and traceability record | owner; component_stage_interval; source_B_D_hash; all_service_Full_T_vectors; matching_total_covered_remaining_native_demand; segment_payload_coverage_IDs; absolute_zero_driver_owner; all_component_closure; gross_residual_allocated; all_beneficiaries; tour_segment; gross_kg; km; loaded_empty_dwell; lifetime_hours; cold_regime; m3_h; m2_h; person_seconds; kWh; cleaning_area_formula_effluent; actual_refrigerant_charge_recovery_loss; payment_event_stage_type_result; core_seconds; terminal_seconds; calibration; component_ID; source_version; source_mode; all_I_ids; complete_F_ids; remaining_J_ids; full_component_vectors; partial_direct_D; gross_B; residual_R; matched_direct_demand_removed; remaining_physical_d; target_membership; target_X; observed_native_A; zero_activity_owner; original_cohort_Q; carry_applied_status; carried_component_IDs; exclusive_path; reconciliation; payment_component_CPU_core_seconds; payment_network_transferred_bytes; payment_storage_byte_hours; payment_terminal_reserved_seconds; payment_provider_person_seconds; payment_room_area_seconds; payment_all_user_period_and_lifetime_drivers | Carrier logs closed-tour loads/distances and all resources under a_freight. Cold operator records occupied/reserved geometry/time, temperature, equipment/energy/refrigerant inventory and component ownership; verify leakage mass balance and actual cleaning/defrost destination. Merchant/site operators measure active work, standalone meters, reserved area and exact hygiene operations. Payment provider supplies unique typed logs and complete profiles under c_payment. For each physical service component obtain all Full/partial direct vectors and independently observed matching total/covered/remaining demand with actual segment/payload keys; reconcile sum_all X=B, native A and target X/A under a_resources/a_freight. Reconcile all source resources/all-user drivers and lifetime denominators; absence of a conditional service needs signed full-period records, not a blank invoice. For payment: the responsible provider supplies component raw meters/task logs, all I/F/J beneficiary IDs, complete and partial direct resource receipts, matched removed physical demand, remaining component drivers and all-user coverage at each event/run and source-period closure. Merchant/source owner reconciles sum_all X to the full owned component B, actual target membership, native A and original-cohort/stock carry. Retain calibration and signed source-version evidence. Bind only target X/A under c_target_resources; any earlier B/D collection is diagnostic, never an all-provider average target factor. A=0 uses separately identified absolute responsibility and disjoint source-component IDs; missing actual ownership/driver evidence is incomplete. | tkm; m3*h; m2*h; h; m2; kWh; kg; Item(s); core*s; byte; byte*h; person*s; m2*s | Every event/meter interval and equipment/source change | Complete responsible cohort and all associated intervals | All carrier, cold-store, stall, hygiene and payment operations | per reference flow | Calibrated meters/GPS/timing, complete contracts and ownership ledger; component-level direct/remaining-demand reconciliation; target-factor proof and zero-activity ownership |
| cp_materials | retail | ldpe; kraft | Raw measurement and traceability record | material_id; formulation_BOM; opening; receipts; first_use; unused_scrap; reuse; closing; netkg; originalpack_owner; source_B_D | Merchant weighs each actual bag type/lot, records first use, causal unused scrap and reuse separately, and reconciles stock. Supplier original packs and outer transport boxes are already in goods; do not procure them again. Identify every actual added tie/label/liner/polymer and add exact source/card before completion if not covered. | kg | Every receipt/use/discard and stock closure | Complete responsible cohort and all associated intervals | Merchant packing and custody | per reference flow | BOM, calibrated net mass and stock reconciliation |
| cp_lab | retail | laboratory; goods | Raw measurement and traceability record | run_id; method_configuration_specimenload_result; original_sample_id; random_sampling_map; G_T_L_C_H; wet_drypad; drainage_conditions; calibration; blanks_replicates; uncertainty; specimen_handover_return; in_situ_stock; actual_species_flux_F_C_dt_storage_blank; external_wall_line_condensate_stocks; sampling_mass_not_outlet; external_reaction_species_mass; predefined_interval_keys; response_calibration; signed_net_bounds; independently_identified_directional_records; matched_exposure_proportionality; sample_actualkg_time; actual_nontest_exposure; direct_resources; all_staff_time; all_instrument_time_lifetime; all_area_time; B_cell; D_cell; actual_residue_carriers_receivers; headspace_Z_V_density_T_P_humidity_composition; population_N_h; sample_n_h; random_draw_log; inclusion_probability; paired_component_covariance; calibration_crosscovariance; declared_precision; directional_barrier_bounds; matched_film_atmosphere_T_RH_pressure_duration; frame_id; immutable_original_frame; final_retention_I; final_handover_G; sampled_same_gate_K; noninterference_evidence; destructive_calibration_group; domain_y; Zhat_R; predeclared_precision_and_bounds; target_run_ids; component_B; all_direct_T; residual_R; remaining_driver_w; target_X_lab | Test owner predefines representative g/lot/age-temperature sampling and repeatable drainage/component separation under c_mass, records actual raw readings, dry construction tare, recovered liquids and destroyed specimen fates. Confirm analyte selectivity and recovery if composition or mass-change investigation is needed; no total-loss-as-water default. For flux use c_test with matched pack atmosphere/geometry/temperature and observed sample/non-test mass-time. Count each performed method/result run and collect direct/all-user/lifetime resource fields, exact reagent/effluent/residue identities and receivers. Reconcile lab-exported specimens separately from in-situ observation and retail Q. Separate destructive method-calibration specimens from c_domain nondestructive probability-sampled sale originals. Before use verify component selectivity/recovery and uncertainty at the actual final-handover state, seal/cold-history preservation and commercial noninterference; no method capability is presumed. Retain matched K and final I, compute y=I*K and the inverse-probability retained total under c_domain with full joint covariance. Destroyed or sampling-altered originals cannot stand in for that sample; unavailable support leaves Q incomplete. Independently measure actual headspace gas and preserve sample failures/coverage gaps. Validate bounds for the declared actual net or independently identified directional measurand under custody_gate, or observe the net under c_test; unchanged gross pack weight is not species/direction absence evidence. Preserve per-component direct and remaining all-user drivers, explicit target run IDs and X_lab; bind only X_lab/A_lab under c_test, not the all-run diagnostic mean. | Item(s); kg; kg*h; m3/s; kg/m3; s; person*h; m2*h; kWh; m3; kg/m3; K; Pa | Every run, lot/state stratum and source/method change | Complete responsible cohort and all associated intervals | Actual sampling, laboratory and residue receiver sites | per reference flow | Raw signed analytical records, calibration, resource and receiver receipts |
| cp_waste | retail | all waste and treatment rows | Raw measurement and traceability record | carrier_id; parent_child; pack_carcass_purge_components; actual_mass_moisture; generation; stock; gross_handover_return; receiver_stage; accepted_rejected_kg; route; haul_owner; source_B_D_hash | Merchant weighs each newly generated carrier and records whether carcass/purge/pack remain together or were actually separated. Receivers provide stage-specific signed weights, acceptance/rejection and full route source including haul. Reconcile stocks/returns and parent-child cancellation under c_balance/c_waste; investigate missing liquid or package mass. Laboratory altered residues stay in lab source unless physically returned with exact state and prior-treatment history. | kg | Every generation/transfer/receiver stage and stock closure | Complete responsible cohort and all associated intervals | Every generator, waste store and receiver | per reference flow | Actual carrier analyses, weigh records and receiver/resource evidence |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| c_target_resources | payment | For the named service rows, retain each exact component k, source version, physical period/gates, all beneficiary run/event IDs I_k and target membership before normalization. Keep raw native activity separate from resource vectors. For a gross component pool B_k, F_k contains only beneficiaries whose COMPLETE k-vector Full_ik and matching whole k-demand are already attributed and removed together; J_k=I_k minus F_k retains every partially direct beneficiary. D_ik is only the disjoint partial direct vector within J_k. R_k=B_k-sum_F Full_ik-sum_J D_ik; for i in J_k set X_ik=D_ik+R_k*d_ik/sum_J d_jk, and for i in F_k set X_ik=Full_ik. d_ik is measured remaining physical work/capacity demand of that same residual component after removing exactly the demand already covered by D_ik. Direct coverage of one resource does not remove a beneficiary from another component or from its unmetered work. Use the physical drivers fixed in the corresponding service rule, separately by component and unit; missing causal evidence or matched direct-demand removal is incomplete, never a chosen event average. If R_k=0 use the direct vectors without dividing by a zero residual driver. Positive R_k with zero/unknown remaining demand retains named absolute responsibility and incomplete allocation; never silently zero or redistribute it to unrelated later work. A documented already-residual R_k is used unchanged with its disjoint direct vectors; do not subtract direct parts again. An evidenced complete already-target-attributed X_target bypasses this reconstruction without another direct addition or share. Require nonnegative component reconciliation and sum_all X_ik equal the same full owned component vector. Assemble the gross target X_gross from its actual beneficiary components once; full-device/BOM, energy, maintenance, shipment, staff and treatment coverage must be disjoint. Apply the record's applicable original-ID resource carry once to obtain net X_target before forming a target factor. If no carry applies, X_target=X_gross. An already-attributed source must declare whether that same carry is already applied and identify the carried component IDs; apply only outstanding carry, never subtract it twice. The independently observed A is the card's actual native activity for that same target scope under its existing activity-carry rule; raw provider totals remain separate. The all-provider B_cell/D_cell, B/D or B_e/n_e is a reconciliation diagnostic ONLY; it is not an admitted target source, including when labels match. No full-pool or residual event-count mean replaces measured target component attribution in this version. For independently observed positive target native activity A, use f_target=X_target/A, then (A/Q)*f_target=X_target/Q once; alternatively use the same absolute X_target/Q, never both. If A=0 with owned resources, exclude their exact IDs from every activity-source numerator and keep the actual absolute vector with its original causal cohort, divided by that original positive Q once. Unknown owner or Q=0 remains absolute/incomplete. Keep distinct native units, gates and original source/result vintages; the applicable stock/resource carry is performed once on the assembled vector before the final reference normalization, not on each part and again on the whole. | component_ID; source_version; source_mode; all_I_ids; complete_F_ids; remaining_J_ids; full_component_vectors; partial_direct_D; gross_B; residual_R; matched_direct_demand_removed; remaining_physical_d; target_membership; target_X; observed_native_A; zero_activity_owner; original_cohort_Q; carry_applied_status; carried_component_IDs; exclusive_path; reconciliation | X_target; f_target; owned_absolute_resources |  |
| c_cohort | retail_service | Before receipt define finite original-lot and merchant cohort. Link all physical handovers, failures, returns, replacements, samples, transfers and waste to original and entitlement IDs. Q=sum actual net carcass kg finally retained at the last accepted handover for each entitlement; reverse returned portions before counting retained replacements once. Refund is not evidence of physical return. Record actual dated acceptance and claim clock trigger/duration/timezone/resolution. Unresolved stocks/fates/claims or Q<=0 preclude a completed unit result; late events reopen linked versions. For unopened retained packs use only c_domain to estimate the retained-domain total Qhat with uncertainty, or its complete nondestructive census. The reference remains 1kg net carcass; no individual net measurement is claimed for unsampled originals. Resolved retention indicators are separate from sample selection; destructive calibration originals are outside Q but keep their burdens. | original_id; entitlement_id; accepted_M; return; claim_clock; c_domain_Qhat; shared_correction_covariance; final_retention_I; sampling_frame | Q |  |
| c_mass | goods; retail_service | Measure actual gross sealed-pack G on calibrated balances. Determine matched package/pad dry construction tare T, separately measured free purge/ice L, external condensation C and any separately packed giblet mass H; independently determined headspace gas mass Z; net carcass M=G-T-L-C-H-Z. Do not count absorbed purge both in pad tare and L: tare is dry construction and absorbed liquid belongs to L. Use representative sacrificed packs from each g/lot/age-temperature stratum with documented random sampling, intact gross measurement, separately recovered carcass/liquid/pad and paired dry-pad tare. Record drainage duration/orientation and temperature established before sampling; retain skin/bones and tissue-retained water without pressing/washing/drying carcasses. Destructive component separation validates the measurement method and its uncertainty only; it does not supply a whole-stratum mean for finally retained unopened packs. Use c_domain for their domain-total estimate, never label net or maximum water percentages. If free liquid cannot be resolved with validated sampling, M/Q remains incomplete. Count and invoice are cross-checks only. H is an inspection field for unexpected bundled contents: H>0 flags an out-of-scope kit, not permission to deduct giblets and admit that kit silently; qualified carcass packs have confirmed H=0. Z is the actual gas in the sealed package at weighing, including modified-atmosphere gas, not carcass tissue mass. Determine it directly by a validated paired gas-mass method or Z=V_head*rho_gas with independently measured headspace volume and mixture density at the same actual temperature, pressure, humidity and composition. A density model requires validated mixture/compressibility and wet/dry basis, with calibration and propagated uncertainty; no default air density or nominal gas blend. Gas already introduced by the supplier remains in the goods source and is not a new retail gas purchase. Direct component observations used for sale-pack inference must satisfy c_domain noninterference and same-gate requirements; destructive reference tests remain separate. | G; T; L; C; H; Z; headspace_V_rho_T_P_humidity_composition; stratum_N_n; paired_component_covariance; sampling_precision; drainage_conditions | Mhat; Kbar_h; Qhat_covariance; uncertainty | water |
| c_domain | goods; retail_service | Keep the reference as finally retained net carcass kg at its last accepted sealed-pack handover. Before any sampling/retention outcome, freeze disjoint finite original-ID frames h (configuration/lot/pack and recorded measurement-condition regime), N_h and n_h, and draw s_h by equal-probability simple random sampling without replacement, pi_h=n_h/N_h. Additional originals/replacements enter their own prospectively fixed disjoint frame, never an outcome-selected addition. Every original has one frame and one final qualifying handover. Only validated NONDESTRUCTIVE, actual-pack-linked measurements of K_j=T_j+L_j+C_j+H_j+Z_j at that same handover state may supply this probability sample. Record the measurement method/version, component selectivity/recovery, matching calibration, actual gate/time and uncertainty; a nominal or earlier unmatched component value is unavailable. Sampling/measurement must preserve seal, cold history, acceptance, sale/return behaviour and final fate independently of selection. Prove this noninterference for the actual method and commercial workflow before adopting the design. Destructive calibration specimens are a separate traced group, never sampled sale originals in this estimator or qualified Q; their goods, lab work and waste remain charged once. No generic nondestructive instrument capability is assumed. If the required component measurement or noninterference is unavailable, this estimator is unavailable and Q remains incomplete; destructive stratum means cannot substitute. For every original j, I_j=1 only for its unique finally retained conforming entitlement under c_cohort, otherwise I_j=0 only on resolved evidence; missing outcome is not zero. Observe G_j for every I_j=1 at that same final handover. Set y_j=I_j*K_j, so a resolved nonretained sample contributes y_j=0 without imputing a missing retained K_j. Estimate Zhat_R,h=(N_h/n_h)*sum_(j in s_h)y_j and Qhat=sum_ALL(I_j*G_j)-sum_h Zhat_R,h. Never use N_retained,h times the unconditional whole-frame K mean or invent per-original net measurements for unsampled packs. This inverse-probability domain-total estimator permits retention to be related to K; it requires the frame outcomes and K not to be altered by selection. For 2<=n_h<N_h, V_design(Zhat_R,h)=N_h^2*(1-n_h/N_h)*s_y,h^2/n_h, using sample variance of y including resolved nonretained zeros, not variance of K alone. A complete nondestructive census n_h=N_h has zero design variance only. Use independent frame draws; retain shared calibration and G/K/component covariances across frames. Add measurement uncertainty once, distinguish it from design variation, and propagate the full joint covariance to Qhat and A/Qhat, including numerator/denominator covariance. Fix precision/coverage and validated component bounds before drawing; observed sample variance zero or no retained sampled member does not prove zero unknown retained correction. Require actual coverage of the retained-state domain and the predeclared uncertainty criterion, otherwise obtain a valid complete nondestructive census or leave incomplete; do not silently redraw, replace failed samples or select a favourable estimate. A missing retained-sample K, unknown I, nonrandom frame, sampling-induced fate change, unsupported state transfer or Q uncertainty interval containing zero blocks a completed unit result. Report Qhat as estimated net mass with its method and bounds; no default sample size, correction or precision threshold is supplied. | original_id; frame_id; N_h; n_h; random_draw_log; pi_h; final_handover_G; I_j; matched_nondestructive_K; noninterference_evidence; y_j; shared_covariance; predeclared_precision | Qhat; Zhat_R; Qhat_uncertainty | statcan-domain-2004 |
| c_goods | goods | A_goods,g=U_g-T_g on original supplier-dispatch-equivalent net carcass kg. U includes each introduced original source vector once; T is the recoverable outgoing original vector expressed on its same original dispatch basis with linked sender/receiver IDs and hash. For split portions use documented original-vector shares from original carcass identities and initial mass; current changed wet mass is not a proxy. Lost/rejected/tested originals remain in U-T, not transfer credits. Same-original customer returns create neither U nor T. Retain initial purge/pack/state and source f_g=B_g/D_g; contribution=sum_g((U_g-T_g)*f_g)/Q. Actual wet physical transfers remain a separate balance and all inherited vector transfers cancel across cohorts. Never set goods equal to Q or reapply water content to a source already per net carcass kg. | U_g; T_g; original_vector; B_g; D_g; original_stage_stock_ids; opening_WIP_finished_vectors; stage_added_vectors; other_dispatch_transfer_vectors; closing_WIP_finished_vectors; B_dispatch; D_dispatch; Q | A_goods; goods_burden_per_Q |  |
| c_native | all product input rows | Independently collect native activity: cold custody measured reserved/occupied m3*h per compatible cold regime; stall m2*h; work active person-seconds/3600 h; standalone electricity kWh; hygiene actually cleaned m2 summed across operations; new bags first-use kg plus causal unused discard after stock reconciliation. Each exact service factor and inventory activity share one native unit. Reuse is not new bag manufacture. Freight uses a_freight; testing and payment use c_test/c_payment. Every source has complete matching resource/output scope, but a provider B_cell/D_cell is diagnostic only. Obtain the actual target X after a_resources/a_freight or specific c_test/c_payment attribution, then use only X/A for that target native activity; never a target numerator over all-provider output or a full-provider average substituted for X/A. Use A_i/Q*f_i once. | native_meters; geometry_time; work_logs; material_stock; source_B_D; all_service_Full_T_vectors; matching_total_covered_remaining_native_demand; segment_payload_coverage_IDs; absolute_zero_driver_owner; all_component_closure | A_i; X_i/Q |  |
| c_payment | payment | For each actual provider/configuration/stage/type/result cell, A_payment_cell is the independently logged unique target event count, including actual failed, retry, authorization, capture, settlement, refund, reversal and dispute work as applicable. Duplicate exports do not create events; different real stages have disjoint components. D_cell counts all actual matching provider events and B_cell their complete source-owned resources for reconciliation only. Assign directly measured event CPU/network/storage/retention/work components first under c_target_resources. Residual processing uses actual active CPU core-seconds, network uses measured transferred bytes, retention/storage uses occupied byte-hours, terminal standing resources use actual reserved terminal-seconds across all sessions, provider staff uses active person-seconds and room resources use occupied/reserved area-time. Each physical component has its own all-beneficiary period and matching driver; causal applicability/calibration for the actual component/configuration must be evidenced, otherwise that source is incomplete. Capital and maintenance are separate source-owned components under the existing lifetime/all-user rules, with setup/idle/failed resources retained and no full-device plus included-part duplication. No unlike-unit addition or event-count allocation is permitted by this rule. Form X_target,cell from actual target components under c_target_resources, not A_payment_cell*(B_cell/D_cell). For positive A_payment_cell use f_target,cell=X_target,cell/A_payment_cell and sum_cell(A_payment_cell/Q)*f_target,cell=sum_cell X_target,cell/Q once; Q means this record's final qualified reference denominator, including Q_g where configuration-specific. Zero activity, direct/residual/full attribution and once-only original resource carry follow c_target_resources. Fees, sales counts or monetary refunds do not measure physical work. Keep merchant work, separately metered electricity and source-covered terminal/provider components disjoint. Only complete cash and processor records proving a cash-only cohort may establish that electronic payment did not occur; missing electronic data alone is insufficient. | event_id; provider_stage_type_result; core_seconds; terminal_seconds; B; D; component_ID; source_version; source_mode; all_I_ids; complete_F_ids; remaining_J_ids; full_component_vectors; partial_direct_D; gross_B; residual_R; matched_direct_demand_removed; remaining_physical_d; target_membership; target_X; observed_native_A; zero_activity_owner; original_cohort_Q; carry_applied_status; carried_component_IDs; exclusive_path; reconciliation | A_payment; X_target; f_target; payment_resources_per_reference |  |
| c_test | laboratory | A_lab counts unique executed target runs by provider/method/configuration/specimen-load/result, including actual failures/blanks/repeats. For each component k retain all-provider gross B_k, disjoint direct T_jk for all runs and residual R_k=B_k-sum_all T_jk. Target X_k=sum_target T_jk+R_k*sum_target w_jk/sum_all w_jk, with only remaining resource-causal work in the driver; complete direct coverage is excluded and partial remaining work retained. Staff uses active person-time, instrument uses active/reserved instrument-time, room uses occupied/reserved m2*h and energy uses measured/calibrated device-load*time in separate pools. Complete lifetime capital/maintenance and setup/idle remain in the owning pool. At R_k=0 keep direct X without dividing by a residual driver; positive residual with zero/unknown driver is incomplete. Already residual/allocated sources are not subtracted or allocated twice. Sum X_k to X_lab; for A_lab>0, f_target=X_lab/A_lab and (A_lab/Q)*f_target=X_lab/Q once. All-matching B_cell/D_cell is diagnostic only and cannot replace target X or average directly traced heterogeneous runs. A_lab=0 with positive resources remains incomplete, never zero. Exported sample goods is not repurchased. Actual post-handover specimen gas/liquid/solid exchanges belong once to lab source; return residues retain prior treatment and need exact state identification. For a needed permeation/gas test use the fixed external-enclosure species balance J=integral(F_out*C_out-F_in*C_in)dt+DeltaS_external+J_sample-J_external_reaction-J_blank in kg, with calibrated F m3/s, C kg species/m3 and dt seconds. S_external is actual external gas, dynamic wall/line and condensate species stock outside the tested pack, not pack headspace/product inventory. J_sample is only sampled species mass not already measured in outlet; J_external_reaction is independently measured/bounded external apparatus generation minus destruction, excluding real product/pack exchange. J_blank uses the identical signed full balance for a matched no-source enclosure. Matrix-induced wall/line adsorption/re-release needs actual measurement/recovery bounds; fixed empty blank alone cannot justify zero dynamic stock. Unknown relevant terms remain incomplete. Fix nonoverlapping object/species/source-role/medium/native-state intervals before outcomes from calibrated response and recorded events. J is NET at that resolution: use resolved positive/negative uncertainty intervals separately; a bound crossing zero remains direction-unresolved, never mean-zero/clipped. Never cancel unlike keys/opposite periods or infer simultaneous gross via sign(J). Retain already independently identified directions without adding the same covered object-interval through J again. No apparatus validation is claimed here. Rate r=directional J/integral measured sample carcasskg*dt_h; apply only to matched non-test actual mass-time exposure, with observed mass/temperature/pack geometry histories and uncertainty. The empirical kg*h rate is admitted only with independently replicated matching initial state, film/seal/pack geometry and permeable-area-to-mass/fill, ventilation and state trajectory, demonstrating proportionality and its uncertainty over the actual exposure range; no universal carcass-mass rate is assumed. Unmatched geometry/kinetics requires direct observations or leaves uncovered exposure incomplete. Do not apply ambient rate to changed package atmosphere or infer chemical composition from total weight loss. Missing required resources, denominator, analyte identity or coverage is incomplete. | run_id; method_config_result; all_run_B_D; staff_time; instrument_lifetime; area_time; specimen_fate; calibrated_species_flux; external_wall_line_condensate_stocks; sampling_mass_not_outlet; external_reaction_species_mass; predefined_interval_keys; response_calibration; signed_net_bounds; independently_identified_directional_records; matched_exposure_proportionality; target_run_ids; direct_component_T; residual_component_R; remaining_driver_w; target_X_lab | A_lab; test_resources_per_Q | epa-product-chambers-1989 |
| c_balance | goods; waste rows | Maintain pack, carcass, free-purge, pad and each packaging material ledgers at their actual state. Within retail product pool: opening+original receipts+gross physical customer returns+transfer_in+measured external uptake = gross physical handovers+transfer_out+new waste+sample export+measured external release+closing. Gross handovers include later rejected/returned deliveries and differ from Q. Internal carcass-to-purge/pad moves cancel when combining the pack; no loss is created by separating components. Maintain waste stock separately: opening waste+new waste+receiver returns = outward waste handovers+closing waste plus actual measured exchanges; a receiver rejection is not new waste. At whole-boundary level cancel internal generation/transfer. Exported lab samples leave retail once; lab source owns subsequent exchanges and residues. Unknown residual is reported with uncertainty, not fitted to a gas, purge or disappearance. Keep headspace gas as its own measured inventory component; pack-to-carcass reconciliation excludes Z from carcass and retains gas within the whole pack until actual release/uptake. It is not purge or unexplained shrinkage. Whole-pack net mass constancy cannot demonstrate zero opposing species exchanges. | opening; receipt; return; gross_handover; transfers; samples; waste; actual_exchanges; closing; measured_headspace_gas | reconciled_native_ledgers |  |
| c_waste | all waste and treatment rows | W_i is actual new/generated carrier kg, not repeated movement total; A_treat,i,s is accepted carrier kg at each disjoint receiver stage. Keep stage, composition, moisture, accepted/rejected, storage and returned movement records. Treatment source f_s already owns its actual haul/processing/emissions; do not add haul again or multiply fate share into route-specific quantities twice. Packaged chicken waste includes its contained liquid and packaging once; independent leaked purge or outer cartons are not also included in that parent. Unknown receiver/route/source remains open. Nonzero resources with zero accepted kg require an explicit actual-work service instance, not a fabricated per-kg factor. | carrier; stage; W; accepted_kg; rejected_stock; source_B_D | W_i; A_treat_i_s |  |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| q_target_resources | payment | Completion requires c_target_resources I/F/J membership, direct-resource/physical-demand pairing, all-user component closure, actual target X and independently observed native A. Reject a provider B/D average used as target source; missing values or owner are unresolved, not zero. Source and field inventories must have disjoint component IDs for native, carried and zero-activity absolute paths. | Raw component meters/task logs; source versions; signed attribution and reconciliation; target/native/absolute path register |
| q_identity | retail | All concrete flow UUIDs are unbound. For every actual instance require official direct response plus receipt, matching byte hashes, UUID/status, official EN/ZH names, actual object/state/role/type/property/unit and elementary compartment. Historical Mass/unit-group evidence supports only reference measurement. A similar search hit, prior PCR or another agent conclusion is not identity binding. | Original response and receipt with applicability |
| q_complete | retail | Require all complete source vectors, physical and entitlement closure, all-beneficiary drivers, signed condition/absence evidence, calibrated raw readings, sampling representativeness and uncertainty. Unknown quantity/identity/fate is not zero, and below detection remains a bounded interval. Actual unlisted material, gas, liquid or processing activity requires exact supported source/card/protocol completion before use. No literature example moisture/temperature/yield/revenue allocation factor is a default or verified compliance limit. Enforce c_domain frame, same-gate nondestructive component measurement, retention linkage, noninterference, domain coverage and predeclared joint uncertainty before completing Q. | Signed traceability and missing-data register |
| q_alignment | retail | Compare complete bilingual cards, boundaries, native units, formulas, qualifiers, conditions and strength; inspect actual structured and guidance fields/links, not schema/fingerprint alone. Disclose source period/geography, sampled mass corrections, economic allocation departure/sensitivity and propagated uncertainty. Candidate/atomic/localized markers are not scientific, regulatory or publication approval. | Paired semantic and actual projection review |

## 9. Validation Rules

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| v_scope | retail | Enforce scope_gate, identity_function, c_cohort and actual cold/claim requirements. Shared CPC membership does not establish equivalence of carcass/cuts/frozen states or a regulatory permission. |  |
| v_method | retail | Check every native activity/unit/A/Q, matching source B/D, all allocation paths, wet component corrections, physical versus entitlement ledgers and resource ownership. Require q_identity/q_complete/q_alignment before a complete dataset; mathematical/schema checks are not scientific approval. |  |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | secondary_dataset |
| downstream_use | Unit retail source for matching g/channel after all completion conditions. |
| allowed_use | Lifecycle modelling with the declared goods-inclusive boundary and fixed methods. |
| excluded_use | No whole-leaf average, boneless-meat equivalence, brand/regulatory certification or LEAP compliance. |
| required_metadata | Actual g/species/meat-bird route/lot; carcass components, retained water and pack atmosphere/construction; actual net/tare/free-liquid basis; cold-chain logs; source B/D and allocations; owner/site/period; original/entitlement and claim clock; Q, uncertainty and unbound identities. Headspace gas mass and state; census gross versus probability-weighted retained-domain net estimate; final I/sample frame, nondestructive same-gate K, noninterference and joint covariance. |
| required_quality_disclosure | All identity/source/measurement gaps, proxy allocation departure and propagated uncertainty. |
| update_trigger | Changes to g/source/route/contract/method or late claims. |

## 11. Data Sources

| Source id | Type | Reference | Used for |
| --- | --- | --- | --- |
| un62423 | official_guidance | https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/62423 | Meat-group211 retail coverage; classification only, not actual sales or permission. |
| un624 | official_guidance | https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/624 | Market-stall channel inclusion, not whole-leaf product equivalence. |
| fao | handbook | FAO2016, Greenhouse gas emissions and fossil energy use from poultry supply chains, Version1, sections9.3.1–9.3.4 and Appendix1; https://www.fao.org/4/i6421e/i6421e.pdf | Production stages/cooutputs and direct subdivision/revenue approach. Farm/breeding economic proxy differs from preferred biophysical recommendation and is disclosed; example shares/cut-offs and compliance are not adopted. |
| water | official_guidance | USDA FSIS, Water in Meat and Poultry, revised May2011; https://www.govinfo.gov/content/pkg/GOVPUB-A110-PURL-gpo22025/pdf/GOVPUB-A110-PURL-gpo22025.pdf | Physical distinctions between tissue water, processing-retained water, purge, freezing and packaging. Historical percentages/temperatures/legal language are not defaults, current law or compliance limits. |
| epa-product-chambers-1989 | official_guidance | EPA/600/8-89/074, August1989; https://nepis.epa.gov/Exe/ZyPURL.cgi?Dockey=P1011ZEF.TXT | External product-chamber net balance, response, blank/recovery and wall sinks; candidate control-volume design only, not a validated chicken apparatus or proof of simultaneous gross directions. |
| statcan-domain-2004 | literature | Hidiroglou, M.A. and Patak, Z. (2004), Domain Estimation Using Linear Regression, Survey Methodology 30(1), 67-78, section 2 (p.68). https://www150.statcan.gc.ca/n1/pub/12-001-x/2004001/article/6995-eng.pdf | Inverse-inclusion-probability domain totals with membership indicator; the PCR derives the SRS finite-population variance and fixes application gates. Does not validate chicken measurement instruments, nondestructive feasibility or commercial noninterference. |
