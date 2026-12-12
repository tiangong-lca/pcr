---
pcr_id: pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.mail-order-or-internet-retail-trade-services-of-household-appliances
language: en-US
status: candidate
sync_with: pcr.zh-CN.md
---

# Internet parcel retail of new stainless-steel detachable-base household electric kettles

## 1. Scope and Applicability

This candidate PCR defines an incremental Internet parcel-retail method for a reusable physical subclass of household electric kettles. Scope, configuration strata and fixed source/resource methods below determine eligibility. Manufacturer and merchant evidence supplies a named case, never class-wide numerical defaults or proof of actual future transactions.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.mail-order-or-internet-retail-trade-services-of-household-appliances |
| classification_refs | CPC 3.0 62344; narrower |
| covered_products | Incremental Internet parcel retail of a new complete mains-powered household water-boiling kettle with detachable powered base and principally stainless-steel water-containing vessel; exact scope applies |
| excluded_products | Glass/plastic/aluminium principal vessels, stovetop and immersion heaters, fixed-base kettles, beverage dispensers, commercial continuous-boil equipment, used/refurbished goods, separate components and store-only sale; unsupported foreground routes block completion |
| representative_product | Illustrative historical case only: Dualit Classic Kettle 72815 polished UK kit, nominal 1.7 L and 3 kW; not an eligibility brand or default BOM, mass, life, repair or compliance profile |
| production_route | Actual original material/component manufacture and original packing retained as original sources; receipt → digital commerce/payment → ambient manual custody/parcel preparation → courier physical release → contractual responsibility closure |
| market_state | New, complete, dry and unpowered at receipt and dispatch, unopened original retail pack; normal opening/use is downstream of qualified physical handover |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Completed incremental Internet parcel-retail delivery of one final configured eligible kettle kit |
| How much | One distinct final valid retained entitlement Q; conforming replacement fulfils once |
| How well | Exact final obligation configuration and all supplied original members; closed-pack QA, qualified physical handover and later entitlement recognition separately evidenced |
| How long or cycle | Prospectively frozen cohort; policy_clock determines actual contractual observation closure and known-claim resolution without extending physical stock custody |
| reference_flow_link | retail_completion |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Completed incremental Internet parcel retail of one configured stainless-steel detachable-base household kettle |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | Item(s) |
| Required qualifiers | Final entitlement/amendment configuration and original source/lot/member identities; stainless-steel grade and actual vessel construction/finish; capacity, rating, plug/voltage and controls; complete supplied BOM and original packing; actual supplier/manufacture geography and recycled-origin method; new/unopened QA and receipt/physical-release gates; cohort and actual policy clocks/known claims; every provider or responsible own-operation configuration/native A/D/X; all beneficiaries and S/F/T/O vectors; actual packing/carried/waste states and masses; complete resources/lifetime/custody/fates; calibration, uncertainty, unbound identity and blocking conditions |

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| service_count | retail_completion | Number of items | Item(s) | Reference amount is 1 Item(s) under entitlement_count, not appliances manufactured. |
| native_units | all inventory rows |  |  | Native units/denominators/actual amounts follow each card and physical_units; divide by Q once after attribution under normalize_once; no mass constraint is imposed on multi-unit rules. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Original supplier complete kit at merchant receiving gate; original raw-material/component/packaging and inbound source histories remain under source_origin and original_vectors |
| starting_condition_role | foreground_gate |
| product_classification_scope | Narrower Internet parcel-retail subclass of CPC62344 household-appliance group448 goods |
| recursive_input_rule | Internal transfers do not create retail output; complete original-source vectors follow original_vectors, with successful S coupled externally once |
| upstream_dataset_requirement | Same-original-configuration complete cradle-to-receiving sources under source_origin; complete configured service sources with original native D and independent native A |
| disclosure | Incremental boundary; successful-goods S external coupling; all original pending/failed/transferred members and retail histories retained |

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| scope | all inventory rows | Eligible goods are new mains household batch water-boiling kettles with detachable electrically connected base, resistance heating and a principally stainless-steel water-containing vessel. Plastic handle, lid parts, windows, seals, insulation, controls and actual integral heating components are permitted within the exact kit BOM. Include supplied base, cord/plug, lid, filter if supplied, instructions and every original packing member. No brand, capacity, power, finish, origin country or merchant is a sole eligibility condition. The Internet order is fulfilled as a parcel through ambient manual storage/preparation and evidenced road diesel panel-van segments; source or unsupported-route gaps block complete use under eligibility. | un-cpc62344 |
| gates | retail | Start at physical receipt of complete unopened original supplier packs; include storage, digital sale/payment/support, preparation, all delivery attempts and responsible returns. Verify new/dry/complete/unpowered state at receipt and dispatch through supplier pack evidence and closed-pack QA, without opening or boiling sale goods. Qualified handover matching the actual obligation ends merchant/carrier physical stock custody immediately; ordinary downstream opening, cord/base connection, use and packaging disposal need no retail inventory proof. Later policy_clock observation concerns entitlement recognition only. Actual responsible return re-enters only its real members at a real outer gate. |  |
| scope_exclusions | all inventory rows | Successful original manufacture/packing/inbound S is coupled externally once; retailer-responsible F is included under original_vectors. Exclude normal post-handover use, routine repair and end-of-life, physical-store sale, installation, commissioning and separately sold old-appliance takeback. Actual responsibility for original-delivery nonconformity and linked authorised preparation/printing/transport remains included regardless of payer or late claim. A genuinely separate post-use warranty/repair/takeback contract retains separate IDs and its allocated resources; it cannot erase original retail history. Dualit no-direct-takeback explanation is case evidence, never a class rule or legal opinion. Unknown causality/contract boundary blocks completion. | dualit-weee |
| eligibility | all inventory rows | Retain a complete service only when a real contracted package, or a documented responsible own operation, has the exact measurable native object/unit, configuration, period, independent A and complete verified component sources/resource/lifetime coverage under native_components. Contract is required only for contracted activity. No wage, fee, event count or model name substitutes. Powered handling, conditioning, different transport modes, packaging constructions, separated kit or waste members require exact atomic instances and a reviewed bilingual protocol extension before complete use. Preserve the observed quantities and liability meanwhile; no unsupported route is silently removed or filled with an analogous profile. |  |
| goods_custody | retail | For each original g, actual configuration i, source/lot s, state, member and custodian maintain G_close=G_open+I_new+R_external+T_in-H_external-T_out-K-L. Count and kg ledgers are separate. Warehouse/carrier custody cells are mutually exclusive; pair internal movement IDs and cancel internal transfers. K is actual removal from goods custody into the linked waste ledger and L is evidenced physical loss; neither cancels source/resource liability. H_external is actual qualified or nonqualified physical consumer release, separately flagged; only qualified releases can support Q. Physical handover ends G without waiting for policy_clock. R_external is actual outer re-entry, never new manufacture. Preserve refusal/damage/loss and responsibility evidence; a refund alone neither proves fate nor cancels a conforming retained entitlement. |  |
| original_vectors | failed_original | Keep original g/i/s identities immutable. For each original complete kit use disjoint scalar indicators s_g+f_g+t_g+o_g=1, distinct from its native resource vector U_g. Preserve every BOM and original-pack member and exact source_origin component. Reconcile U_g=S_g+F_g+T_g+O_g per native resource component, never add kg/kWh vectors as Item(s). S is the finally retained source vector coupled externally per Q once; F is irreversible retail-responsible loss/consumption included once; T transfers the exact vector to a named next owner with a signed allocation-history receipt, no credit; O retains pending responsibility and blocks complete use. A complete source and its components are exclusive representations. Partial members require exact independently supported component vectors and complete joint manufacture/original-packing reconciliation; mass or count fractions cannot split an unresolved joint U. If no separable joint source is evidenced, keep the full unresolved liability O; useful survivors and unknown fates cannot be declared entirely F or omitted. Restore prior source states on return before reassignment; all associated retail history remains with its declared unique owner. |  |
| ownership | all inventory rows | One source/member/event/stage resource extent has one owner. Service profiles may own energy, fuel, water, cleaning/hygiene, consumables, capital/building, maintenance and manual workplaces only with a complete auditable scope; included components are not added elsewhere. All target attempts, failed predecessors, rework, refusals and replacement resources stay attributable even when their final Q is zero. Amendments change only final entitlement E_e and final configuration h_e: dated old/new terms and customer acceptance must link every predecessor g/i/s and event to E_e, without renaming original materials or moving them to the final-product UUID. Resources already owned by this cohort do not transfer a second time; any real resource responsibility transfer has signed equal outgoing/incoming vector extents. Positive unresolved histories block completeness. |  |
| class_strata | all inventory rows | Record actual vessel steel grade, wall layers, finish/coating/plating, joining/forming route, plastic/electrical component BOM, resistance/control design, dimensions/capacity/rating, voltage/plug, packing and source/region/version as separate configuration strata. Original body, heating element, base, connector and controls remain one supplied complete kit when sold together; bare bodies, spare elements, standalone cords and service/repair sales are outside the reference object. Different strata are not functionally interchangeable. Dualit 72815 1.7 L/3 kW is one evidenced historical case; its published 1.61 kg, replacement-element claim, UK engineering, parts, terms or life do not establish any other member or an actual lot. No boiling-energy use-phase factor is part of this retail PCR. | dualit-product |
| source_origin | failed_original; printed_label; shipper; tape | Apply one declared recycled-content cut-off method to every complete kit and original/new packing member and resource-capital source. Primary inputs start with natural-resource extraction and include material production, steelmaking/rolling/forming/joining/finishing, electrical/plastic component production, assembly, source operation/capital, transport, losses and upstream waste treatment through the receiving gate. Recovered feed starts at the documented prior-holder waste-discard boundary: exclude prior useful-product manufacture/use, but include collection, sorting, transport, reprocessing and all losses/treatment from that boundary; never call recycled feed virgin or zero. Record feed grade/origin/mass/moisture and trace the boundary. Internal production scrap retains its incurred production burdens; recycle-loop processing is counted once without avoided-production credit. Require upstream process subdivision; remaining genuinely inseparable multi-product joint sources are inadmissible until a reviewed fixed allocation extension is supplied. Supplier-selectable economic/mass/substitution alternatives are not accepted. Verify source native D, all members, BOM and route/region/version; unknown feed history, omitted original packing or incompatible embedded recycling/allocation blocks complete use, including otherwise externally coupled S. |  |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| retail | Original receipt, entitlement and failed-source responsibility | required | Prove present/absent/unknown for each actual component; unknown blocks completion | incremental service | retail_completion |
| digital | Hosted commerce and payment native resource services | required | Prove present/absent/unknown for each actual component; unknown blocks completion | incremental service | retail_completion |
| office | Manual merchant and external support workplace | required | Prove present/absent/unknown for each actual component; unknown blocks completion | incremental service | retail_completion |
| warehouse | Ambient manual warehouse and parcel preparation space | required | Prove present/absent/unknown for each actual component; unknown blocks completion | incremental service | retail_completion |
| logistics | Actual road courier tours and reverse movements | required | Prove present/absent/unknown for each actual component; unknown blocks completion | incremental service | retail_completion |
| packing | New parcel packing and finished printing | required | Prove present/absent/unknown for each actual component; unknown blocks completion | incremental service | retail_completion |
| residual | Residual custody and receiver treatment | required | Prove present/absent/unknown for each actual component; unknown blocks completion | incremental service | retail_completion |

### Process: Original receipt, entitlement and failed-source responsibility (`retail`)

#### Inputs

##### Product flows

###### Complete factory-packed configured stainless-steel detachable-base household kettle (`failed_original`)

Only actual complete-original f_g kit counts with their exact same-configuration U_g under original_vectors and source_origin. S external coupling, T transfers and O blocking liabilities remain separate. Never replace a different failed predecessor by the final h_e source.

- Selected flow: Complete factory-packed configured stainless-steel detachable-base household kettle
- Flow property / unit: Number of items / Item(s)
- Amount rule: Measured attributed amount in Item(s) per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_original`
- Sources: dualit-product

#### Outputs

##### Product flows

###### Completed incremental Internet parcel retail of one configured stainless-steel detachable-base household kettle (`retail_completion`)

1 Item(s); Q is established by entitlement_count. This is a retail service, not appliance manufacture.

- Selected flow: Completed incremental Internet parcel retail of one configured stainless-steel detachable-base household kettle
- Flow property / unit: Number of items / Item(s)
- Amount rule: 1 Item(s)
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_entitlement`
- Sources: dualit-product; dualit-delivery

### Process: Hosted commerce and payment native resource services (`digital`)

#### Inputs

##### Product flows

###### Configured reserved x86 virtual computing capacity service (`virtual_compute`)

Use provider-metered reserved virtual cores × actual reservation hours; actual utilized core*h is a separate operating-component driver, not an additional copy of complete capacity service. Apply native_components and normalize_once.

- Selected flow: Configured reserved x86 virtual computing capacity service
- Flow property / unit: Reserved computation exposure / core*h
- Amount rule: Measured attributed amount in core*h per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_digital`
- Sources: 

###### Configured replicated block-storage capacity service (`block_storage`)

Use actual billed/provisioned replicated bytes × retained hours, with replication included exactly once; record physical replica factor and occupied bytes separately. Apply native_components and normalize_once.

- Selected flow: Configured replicated block-storage capacity service
- Flow property / unit: Storage exposure / byte*h
- Amount rule: Measured attributed amount in byte*h per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_digital`
- Sources: 

###### Configured reserved network bandwidth service (`network_capacity`)

Use independently metered reserved bit/s × reservation hours; reserved network standing components use this driver, never storage bytes or request counts. Apply native_components and normalize_once.

- Selected flow: Configured reserved network bandwidth service
- Flow property / unit: Bandwidth exposure / bit/s*h
- Amount rule: Measured attributed amount in bit/s*h per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_digital`
- Sources: 

###### Configured Internet packet data transfer service (`network_transfer`)

Use actual ingress/egress bytes at defined network gate / 1000000000; exclude standing components already owned by network_capacity. Retries and failed transfers remain. Apply native_components and normalize_once.

- Selected flow: Configured Internet packet data transfer service
- Flow property / unit: Data transferred / GB
- Amount rule: Measured attributed amount in GB per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_digital`
- Sources: 

### Process: Manual merchant and external support workplace (`office`)

#### Inputs

##### Product flows

###### Configured serviced retail-office workspace occupation (`office_space`)

Native activity A is actual surveyed workspace area*time under native_activity, for a contracted or responsible own workplace. Complete service owns its verified manual support, workstation, building operation/capital, cleaning/hygiene and maintenance once; person-task drivers allocate X independently under component_drivers.

- Selected flow: Configured serviced retail-office workspace occupation
- Flow property / unit: Area-time / m2*h
- Amount rule: Measured attributed amount in m2*h per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_office`
- Sources: 

### Process: Ambient manual warehouse and parcel preparation space (`warehouse`)

#### Inputs

##### Product flows

###### Configured ambient manual parcel-warehouse occupation (`warehouse_space`)

Native A is union measured usable storage/preparation volume*time under native_activity, including actual goods/returns/held-waste custody and standing reservations, ending stock exposure at physical release. Verified complete service owns manual handling/workplace, racking, bench, lights, instruments, hygiene/cleaning and operation/lifetime resources once. Unsupported powered handling/conditioning blocks complete use.

- Selected flow: Configured ambient manual parcel-warehouse occupation
- Flow property / unit: Volume-time / m3*h
- Amount rule: Measured attributed amount in m3*h per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_warehouse`
- Sources: 

### Process: Actual road courier tours and reverse movements (`logistics`)

#### Inputs

##### Product flows

###### Configured road diesel panel-van parcel-courier operation (`courier_van`)

Only evidenced road diesel panel-van segments of the actual courier contract; use courier_components. Includes outbound/failed delivery/redelivery/return and attributable empty operation, depot, vehicle lifetime, driver/maintenance workplace and fuel upstream, never add their included components again.

- Selected flow: Configured road diesel panel-van parcel-courier operation
- Flow property / unit: Vehicle distance / vehicle*km
- Amount rule: Measured attributed amount in vehicle*km per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_courier`
- Sources: dualit-delivery

### Process: New parcel packing and finished printing (`packing`)

#### Inputs

##### Product flows

###### Finished printed direct-thermal paper parcel label with acrylic adhesive and silicone-coated paper release liner (`printed_label`)

Use accepted complete label-assembly as-received net kg, including liner, under physical_units. The source coefficient includes manufacture/printing and only its pre-acceptance rejects/treatment under label_ownership; post-acceptance discard/treatment belongs exclusively to the foreground. One closed article; no duplicate substrate, adhesive or printing exchange.

- Selected flow: Finished printed direct-thermal paper parcel label with acrylic adhesive and silicone-coated paper release liner
- Flow property / unit: Mass / kg
- Amount rule: Measured attributed amount in kg per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_print`
- Sources: 

###### Unprinted corrugated fibreboard shipping carton (`shipper`)

Use actual new added/replacement empty carton as-received net kg under physical_units; existing original/reused carton has no second manufacture. Apply packaging_share.

- Selected flow: Unprinted corrugated fibreboard shipping carton
- Flow property / unit: Mass / kg
- Amount rule: Measured attributed amount in kg per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_packing`
- Sources: 

###### Biaxially oriented polypropylene packing tape with acrylic adhesive (`tape`)

Use new complete coated tape as-received net kg under physical_units: weigh cut tape before application, with its separately measured rejects/offcuts and retained stock. Roll mass differences are stock reconciliation only. Apply packaging_share and do not add adhesive separately.

- Selected flow: Biaxially oriented polypropylene packing tape with acrylic adhesive
- Flow property / unit: Mass / kg
- Amount rule: Measured attributed amount in kg per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_packing`
- Sources: 

### Process: Residual custody and receiver treatment (`residual`)

#### Inputs

##### Product flows

###### Receiver treatment of peeled silicone-coated paper label liner (`treat_liner`)

Actual accepted kg of waste_liner under residual_balance; actual receiver configuration/treatment profiles must retain sorting, rejects, secondary residues and their final fates, transport and all operating/capital resources. No dispatched-mass proxy or default recovery credit.

- Selected flow: Receiver treatment of peeled silicone-coated paper label liner
- Flow property / unit: Mass accepted for treatment / kg
- Amount rule: Measured attributed amount in kg per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_label_waste`
- Sources: 

###### Receiver treatment of rejected unused complete direct-thermal label assembly (`treat_label`)

Actual accepted kg of waste_label under residual_balance; actual receiver configuration/treatment profiles must retain sorting, rejects, secondary residues and their final fates, transport and all operating/capital resources. No dispatched-mass proxy or default recovery credit.

- Selected flow: Receiver treatment of rejected unused complete direct-thermal label assembly
- Flow property / unit: Mass accepted for treatment / kg
- Amount rule: Measured attributed amount in kg per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_label_waste`
- Sources: 

###### Receiver treatment of corrugated carton with attached used label and tape (`treat_carton`)

Actual accepted kg of waste_carton under residual_balance; actual receiver configuration/treatment profiles must retain sorting, rejects, secondary residues and their final fates, transport and all operating/capital resources. No dispatched-mass proxy or default recovery credit.

- Selected flow: Receiver treatment of corrugated carton with attached used label and tape
- Flow property / unit: Mass accepted for treatment / kg
- Amount rule: Measured attributed amount in kg per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_carton_waste`
- Sources: 

###### Receiver treatment of whole factory-packed configured stainless-steel household kettle consignment (`treat_kettle`)

Actual accepted kg of waste_kettle under residual_balance; actual receiver configuration/treatment profiles must retain sorting, rejects, secondary residues and their final fates, transport and all operating/capital resources. No dispatched-mass proxy or default recovery credit.

- Selected flow: Receiver treatment of whole factory-packed configured stainless-steel household kettle consignment
- Flow property / unit: Mass accepted for treatment / kg
- Amount rule: Measured attributed amount in kg per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_kettle_waste`
- Sources: 

#### Outputs

##### Waste flows

###### Peeled silicone-coated paper label release liner (`waste_liner`)

Actually peeled liner only; excludes liner still in a whole rejected unused label. Apply residual_balance and normalize_once.

- Selected flow: Peeled silicone-coated paper label release liner
- Flow property / unit: Mass / kg
- Amount rule: Measured attributed amount in kg per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_label_waste`
- Sources: 

###### Rejected unused complete direct-thermal paper label assembly (`waste_label`)

Actual post-acceptance complete unused rejected label, adhesive and attached liner as one source member; no duplicate waste_liner. Printing-source pre-acceptance rejects remain inside that complete source and are not a second foreground waste here. Apply residual_balance and normalize_once.

- Selected flow: Rejected unused complete direct-thermal paper label assembly
- Flow property / unit: Mass / kg
- Amount rule: Measured attributed amount in kg per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_label_waste`
- Sources: 

###### Discarded corrugated fibreboard carton carrying attached used label and packing tape (`waste_carton`)

Weigh actual carrier with attached label/tape; exclude separately peeled liner and original packing still owned by waste_kettle. Detached used label/tape is outside this fixed carrier and needs an exact card before completeness. Apply residual_balance and normalize_once.

- Selected flow: Discarded corrugated fibreboard carton carrying attached used label and packing tape
- Flow property / unit: Mass / kg
- Amount rule: Measured attributed amount in kg per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_carton_waste`
- Sources: 

###### Discarded whole factory-packed configured stainless-steel household kettle consignment (`waste_kettle`)

Actual first-discarded whole original kit with its original packing is one exclusive carrier under residual_balance. Exclude separately inventoried added carton, peeled liner and any already removed member. Actual original configuration is retained independently of final h_e; opened/partial/dismantled states require exact member instances and original_vectors closure, never an assumed whole kit.

- Selected flow: Discarded whole factory-packed configured stainless-steel household kettle consignment
- Flow property / unit: Mass / kg
- Amount rule: Measured attributed amount in kg per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_kettle_waste`
- Sources: 

## 7. Allocation and Co-product Handling

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| native_components | all inventory rows | For each exact service/source k first derive native activity A_kt from raw unique activities with native_activity, independent of resource/lifetime allocation. Retain original source resource vector B_k and its independently measured native denominator D_k; restore z_k to B_k=z_k*D_k before combining. Separately derive target resource component X_ktc using fixed component_drivers/courier_components/production_components/treatment_components and all beneficiaries at every provider/component layer. Mark each component gross_total, verified_residual or already_target_attributed. From gross subtract all beneficiaries disjoint measured direct parts once; X_tc=direct_tc+residual_c*(driver_tc/sum_all_driver_c). Verified residual is not subtracted again; already-target amounts are neither deducted nor allocated again. Reconcile every X component in its original unit to B. Only after A and X close derive f_ktc=X_ktc/A_kt and n_kt=A_kt/Q, with f*n=X_ktc/Q; retain original D and source coefficient B/D separately. Never apply a lifetime fraction or unrelated resource share to A, pool unlike configurations or substitute Q for A/D. Positive resources with zero/unknown A, D or resource-driver denominator block complete use, retaining idle/failure liabilities. |  |
| component_drivers | digital; office; warehouse | Fix resource drivers by component: compute dynamic electricity/cooling by utilized physical-equivalent core*h; standing compute by reserved physical-equivalent core*h, with evidenced virtual/physical capacity mapping, no assumed 1:1. Storage dynamic work uses actual physical read/write bytes; standing storage uses provisioned physical replicated byte*h, without counting replication twice. Network transmission uses actual bytes, standing network uses reserved bit/s*h. Site building operation and routine hygiene/cleaning use actual area*time; warehouse goods/returns/held-waste storage uses occupied m3*h, aisles/common packing area allocated by exclusive work-area m2*h then surveyed height. Manual support/handling resources use unique observed person-task minutes, retaining failed/rework/idle rosters; person-time is never copied to asset-time. Include every payment authorisation/capture/settlement/cancellation/reversal/refund/failure/dispute actually occurring. Standing idle resources use documented reserved capacity*time of every beneficiary, without adding reservation+task+idle twice. Asset manufacture/maintenance/end-of-life use actual matched target lifetime capacity exposure/(available service-equivalent capacity*actual available lifetime); retain unused/unreserved capacity with a signed owner and full lifetime reconciliation. Building capital and operation are different components. Warranty is not lifetime; unknown real life/capacity, plant mass, cleaning resources or beneficiaries blocks completion. |  |
| courier_components | courier_van | For every actual van/leg keep odometer/GPS km and time, actual carried kg/usable packed m3, usable vehicle mass/volume capacities, all parcels and stop/failed/empty logs. After all beneficiaries direct components, loaded traction residual uses L_j=sum_carried_legs(max(m_j/C_mass,v_j/C_volume)*leg_km). Allocate linked empty reposition/return traction by the same full-tour L_j/sum_all_L; unknown or zero positive tour driver blocks use. Stop/idling/lift/delivery-exception and driver-workplace resources use observed all-beneficiary stop/service person minutes. Depot storage uses parcel m3*h, active handling uses observed task minutes, routine depot hygiene/building operation uses actual allocated m2*h; For each actual matched van, fleet capital uses target vehicle*h/(available matched vehicle count*actual available lifetime h): assign loaded hours by the same full-tour L shares, directly assigned hours first, and linked empty hours by those shares once; reserved idle hours follow signed all-beneficiary reserved vehicle*h. Depot storage capital uses target reserved/occupied m3*h/(available usable m3*actual available lifetime h); depot work-area/building capital uses corresponding m2*h/(usable m2*actual available lifetime h). Retain unreserved unused capacity with its signed owner, never substitute warranty or person time. Vehicle-distance-related maintenance uses actual all-beneficiary vehicle*km; actual component replacements and removed-part treatment remain once in the source life profile. Fuel upstream, maintenance, cleaning and removed/replaced parts remain in the correct actual component/stage once. Record original native D in vehicle*km; derive independent A under native_activity, never allocate all components by parcel mass or multiply full-treatment/full-tour resources at every reshipment. |  |
| packaging_share | shipper; tape; printed_label | For each mixed parcel first record measured contents masses including every kettle/accessory pack and promotional gift, then directly assigned new packaging mass. Allocate only common packaging k by share_j=(contents_mass_j+direct_pack_mass_j)/sum_all(contents_mass+direct_pack_mass); no common-pack mass appears on its own driver. Rejects and preparation for failed/return parcels remain in the responsible entitlement. Reused original packing has no second manufacture; transport uses actual post-preparation carried mass/volume, not factory specifications. A changed construction requires a specific atomic card, not selection among material families. |  |
| label_ownership | printed_label; waste_liner; waste_label; waste_carton | Fix one finished-source acceptance gate for each label member: externally printed labels pass documented merchant receiving QC; onsite/customer-authorised labels pass the first documented legibility/construction QC at printer output before parcel preparation. Record member_ID, gate/time, inspector and accepted/rejected result. The source owns substrate, adhesive, liner and actual printing resources through this gate, including only pre-acceptance conversion rejects and their complete treatment. The same accepted member retains that new-manufacture/printing source once; subsequent rejects, peeled liner and carrier treatment belong only to their corresponding foreground waste/treatment rows and never also to the supplier coefficient. Export every same-source beneficiary component before another gross allocation and apply native_components at every printing layer; positive print resources with zero accepted-output denominator remain pending. The complete printer capital source includes its original installed printhead once over the actual commissioning-to-retirement life. Additional replacement printheads require dated serial/component replacement records and their actual manufacture/removed-part treatment once within the same life profile; omit any replacement extent already in that complete profile and never count the original head as a second capital asset. Stock members are exclusive: whole unused post-acceptance reject includes its liner; peeled liner is separate; applied label/remaining adhesive follows its actual carton and has no separate waste row. Accepted full-assembly manufacture mass includes liner; post-peeling courier payload excludes it. Authorised return preparation/printing is new activity once, while existing label/packing reuse has no second manufacture. Different construction or detached used label requires an extension. |  |
| native_activity | all inventory rows | For original-kit and new packing/printing source profiles, independently measure A as accepted complete same-configuration kits in Item(s), or accepted same-state complete label/carton/tape net kg at the fixed source gate; retain each original lot and accepted-output denominator D, with production_components resource attribution independent. Do not apply service f*n to waste-generation bookkeeping or the reference output. Native service A is the attributable same-unit activity only: compute reserved virtual core*h, storage provisioned replicated byte*h, network reserved bit/s*h, transfer actual bytes/1000000000, office surveyed m2*h, warehouse surveyed m3*h, courier vehicle*km and treatment actual accepted kg at its declared stage. Keep unique event/person/asset/spatial-capacity-cell IDs and half-open [start,end) intervals. Union overlapping reservations and their occupied/idle subsets; add only truly unreserved occupancy. For shared native capacity use directly assigned cells first, then remaining reservation exposure by the signed all-beneficiary reservation entitlements; genuinely unreserved shared occupancy follows measured occupied capacity*time. Courier native vehicle*km is direct parcel-only km plus residual tour km times the all-beneficiary full-tour load-exposure share fixed in courier_components, including linked empty legs once. Resources have their own drivers and do not determine A. No measured native hour/kg/distance is represented as Item(s). |  |
| production_components | failed_original; printed_label; shipper; tape | Preserve the exact complete single-output source profile and its original accepted-output D; source_origin prohibits unresolved multi-product joint production. At each source operation subtract all beneficiaries disjoint directly metered resources once. Attribute remaining homogeneous same-configuration material/conversion resources by measured gross input throughput linked to the actual accepted-output lots, retaining their pre-acceptance rejects; a failed lot remains linked to its responsible owner, never disappears for lack of accepted output. Printer active feed/motor resources use actual web-travel metres, thermal-head resources use actual activated dot counts, and standing printer resources use union reserved printer*h; observed task person*min owns manual workplaces, while cleaning/building operation uses actual m2*h. General production machinery dynamic residual uses actual active machine*h for the matched same-route batch, standing resources use union reserved machine*h. Machine and replacement-part manufacture/maintenance/end-of-life use (target_reserved_union_machine_h+target_unreserved_active_machine_h)/(available_matched_machine_count*actual_available_lifetime_h); unreserved unused capacity has a signed owner. Do not use person time as machine time or warranty as life. Direct metering takes priority over residual drivers, never both; missing resource separation, driver, source scope or positive-resource zero A/D/driver blocks complete use. Actual unknown quantities can be collected later; these methods are fixed. |  |
| treatment_components | treat_liner; treat_label; treat_carton; treat_kettle | For every real same-state treatment stage retain native receiver-accepted kg A separately from original source B/D and actual resource X. Subdivide actual stages and directly meter all-beneficiary resource extents first. Shared active machinery residual uses observed active machine*h for the actual treatment batches; batch material/reagent/water use is assigned by independently weighed same-state processed carrier kg, with no pooling of unlike states/routes. Standing resources use union reserved machine*h; manual workplace resources use unique person-task minutes; sanitation/building operation uses actual m2*h. Machinery/parts capital, maintenance and end-of-life use (target_reserved_union_machine_h+target_unreserved_active_machine_h)/(available_matched_machine_count*actual_available_lifetime_h); unused capacity keeps its signed owner. Apply courier_components only to actual eligible diesel-van transport segments, with one stage owner; any other mode requires a reviewed exact extension. Treat rejects only to the extent processing actually occurred; mere reception, rejection or reshipment is not a full-treatment event. Complete nonoverlapping stage profiles are exclusive with their component representation. Positive unknown resources or zero/unknown A, D or physical-driver denominators block complete use. |  |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_entitlement | retail | retail_completion | foreground_record | E_e; dated amendments and h_e; original g/i/s and all predecessor/member IDs; actual new-state QA; receipt/dispatch/qualified physical handover; policy triggers/durations/units/calendars/timezones/cutoffs; known claims; refusals/returns/replacements/refunds; closure/version and Q | Capture immutable order/WMS/customer-support/carrier events per entitlement, verify original pack and final configuration independently, and compute policy_clock and entitlement_count from the actual applicable terms, not a merchant case default. Reconcile physical stock exit separately from final recognition. Apply collection_common, native_components and normalize_once where applicable. Aggregation method: per reference flow; preserve raw native quantities and divide Q once. | Item(s) | Every event and final/version closure | Frozen cohort plus each source full supply and asset-life periods; quiet/idle/failure/return intervals included | Actual merchant/carrier/customer responsible outer gates | per reference flow | Dated terms/acceptance; raw event exports; QA/handovers; known-claim and signed stock reconciliation |
| cp_original | retail | failed_original | foreground_record | g/i/s; complete actual member/BOM/packing ledger; grade/route/geography; primary/recovered feed origin and discard gate; source model/version/hash; original native D and resource B; manufacturing/packing/inbound extents; s_g/f_g/t_g/o_g; S/F/T/O; dates/causes/continuing owners; source batch/gross same-configuration throughput; active/reserved machine*h; all-source beneficiary and capital-life records | Obtain supplier complete same-original-configuration cradle-to-receiving LCI and material/source records. Inspect source_origin method and every original packing member; restore B from original D and reconcile original_vectors independently of final h_e. Keep kit counts and native component vectors separate; partial or joint-source gaps stay O. Published specifications do not establish measured mass, BOM, origin or LCI. Apply collection_common, native_components and normalize_once where applicable. Aggregation method: per reference flow; preserve raw native quantities and divide Q once. Apply production_components and normalize_once including signed unused-stock ownership. | Item(s); native source component units | Each source receipt/member transition and cohort close | Frozen cohort plus each source full supply and asset-life periods; quiet/idle/failure/return intervals included | Every actual original supplier and inbound/continuing owner | per reference flow | Actual supplier production/feed/source scope and native D; full BOM/packing, signed stock/vector and cause/owner evidence |
| cp_digital | digital | virtual_compute; block_storage; network_capacity; network_transfer | foreground_record | provider/contract or own-operation owner; configuration/region/source version/hash; events/asset/cell IDs; half-open intervals; raw reserved/used virtual and physical-equivalent core*h; logical/physical replica byte*h and read/write bytes; reserved bit/s*h and actual ingress/egress bytes; original D/B; independent A; X per component; every beneficiary/direct/residual/idle/lifetime owner | Export raw native metering at every hosting/payment/network tier. Reconcile all transaction operations, failures, retries, idle/reserved periods and human support; apply native_activity separately from component_drivers. Independently verify complete electricity/cooling/network/plant/building/maintenance resource profiles and virtual/physical and replica mappings; human task workplaces belong to cp_office only when not already owned by the profile. Apply collection_common, native_components and normalize_once where applicable. Aggregation method: per reference flow; preserve raw native quantities and divide Q once. | core*h; byte*h; bit/s*h; GB | Every meter interval/event; whole-period reconciliation | Frozen cohort plus each source full supply and asset-life periods; quiet/idle/failure/return intervals included | Every actual tier and all tenants/customers | per reference flow | Raw provider meters/actual contracts or own scope; complete source/D/B/A/X mapping and lifetime records |
| cp_office | office | office_space | foreground_record | actual owner/contract if external; site/workstation/BOM; surveyed m2 and capacity cells; persons/tasks and start/end; occupied/reserved/idle interval union; roster; source D/B; native A; component X; task/standing/lifetime all-beneficiary drivers; water/hygiene/cleaning/IT/building/capital scopes | Survey workspace and record union area*time independently of observed unique person-task minutes. Reconcile rosters and native_activity, then component_drivers for manual merchant/payment/customer-support and included provider/manual duties. Inspect actual complete workplace operation/life resources and exclusive ownership, retaining idle activity; no wage or API-request proxy. Apply collection_common, native_components and normalize_once where applicable. Aggregation method: per reference flow; preserve raw native quantities and divide Q once. | m2*h; person*min | Each task/reservation/cell change and meter period | Frozen cohort plus each source full supply and asset-life periods; quiet/idle/failure/return intervals included | All responsible merchant and external manual workplaces | per reference flow | Area survey; raw time/roster; full resource/life scope and independent A/X reconciliation |
| cp_warehouse | warehouse | warehouse_space | foreground_record | actual owner/contract; site/plant/geometry and capacity-cell IDs; stock/member/parcel/custodian; receipt/release/return times; occupied/reserved/idle m3*h union; packing/aisle m2*h and height; person-task minutes; source D/B; A/X; hygiene/cleaning/resources/assets/life and all beneficiaries | Survey usable floor/height and inspect plant, manual handling, cleaning and operation/lifetime records. Log every spatial/custody change and all goods/returns/held waste; physical consumer release ends stock exposure. Apply native_activity union and component_drivers independently; powered handling/conditioning or missing source scope blocks complete use under eligibility. Apply collection_common, native_components and normalize_once where applicable. Aggregation method: per reference flow; preserve raw native quantities and divide Q once. | m3*h; m2*h; person*min | Every cell/stock/task change; all meter periods | Frozen cohort plus each source full supply and asset-life periods; quiet/idle/failure/return intervals included | Merchant stock/packing/held waste; courier depots exclusively cp_courier | per reference flow | Survey/WMS/custody logs; complete plant/cleaning/source/lifetime records; all-beneficiary native/resource reconciliation |
| cp_courier | logistics | courier_van | foreground_record | actual provider/contract/vehicle/configuration; all tour/leg/parcel/member IDs; GPS/odometer and intervals; calibrated carried kg/m3 and vehicle capacities; load exposures and empty linkage; stop/task/person times; depot/fleet components and life; source B/D and independent A/X; all beneficiaries; van loaded/empty/reserved idle vehicle*h; available matched fleet counts and full actual lifetime; depot usable m2/m3 | Obtain actual raw carrier/subcontractor load/leg/stop exports and complete component profiles, not a merchant promise. Measure actual prepared payload after peeled-liner removal and include actual retained water/attached members where present. Derive native A by native_activity and all component X by courier_components. Link authorised customer returns and waste transport to one stage owner, recording every failed/empty movement once. Apply collection_common, native_components and normalize_once where applicable. Aggregation method: per reference flow; preserve raw native quantities and divide Q once. | vehicle*km; kg; m3; person*min | Each leg/load/stop/empty event and provider period | Frozen cohort plus each source full supply and asset-life periods; quiet/idle/failure/return intervals included | All actual carrier/subcontractor tiers and all load beneficiaries | per reference flow | Raw manifests/GPS/metered payload; full source D/B and A/X/resource/lifetime reconciliation |
| cp_print | packing | printed_label | foreground_record | printer/provider/contract; construction/BOM; lot/member/job_ID; acceptance gate/time/inspector/result; incoming and accepted as-received net assembly kg; pre-acceptance reject/treatment IDs; post-acceptance foreground waste/treatment IDs; temperature/RH; receipt/opening/weighing times; sealed/storage state; no conditioning declaration; gross/tray tare/net kg; source reference mass state and D; original printer/head BOM and commissioning/retirement; dated replacement-head serial/event/source scope; print resources/consumables; all beneficiaries; direct/residual owner; customer print authorisation; actual web-travel m and activated thermal-dot counts; active/reserved printer*h and all-beneficiary idle roster; source-gate unused/member stock owners | Verify actual BOM/sample and the label_ownership acceptance gate for every member, with external merchant-receiving QC or onsite/customer first printer-output QC before packing. Weigh the accepted complete assembly with liner under physical_units, record actual temperature/RH and gross/tray-tare/net mass without deliberate conditioning, and match the source native D to that accepted as-received state. Trace pre-gate rejects and treatment only inside the source; trace post-gate waste/treatment only to foreground members. Audit printer life/BOM and dated replacement-head records so original head and already included replacement extents are not duplicated; retain their resources once in the source. Apply packaging_share and independent all-beneficiary source/profile reconciliation. Aggregation method: per reference flow; complete attributed accepted-assembly manufacture/print vector / Q; post-gate treatment remains only in foreground Apply collection_common and source_origin; retain original B/D and independently derived native A and stage X under native_components. Enforce residual_balance actual newly arising generation and exclusive stage treatment. Apply production_components and normalize_once including signed unused-stock ownership. | kg; native print components | Each lot/job/reject; whole period | Prospectively fixed whole cohort and complete source supply periods; includes standing and failure/return histories | All merchant/outsourced/authorised return printing | per reference flow | Actual member gate/QC receipts; as-received gross/tare/net and temperature/RH log; same-state source D; original/replacement capital-scope audit; exclusive pre/post-gate reject/treatment reconciliation |
| cp_packing | packing | shipper; tape | foreground_record | material/supplier/construction; lot/member_ID; receipt/opening/weighing times; actual temperature/RH; sealed/storage state; no conditioning declaration; gross/tray tare/as-received net kg; matched source reference mass state and D; opening/new/reused/closing mass; cut/applied/reject/offcut mass; roll/core stock reconciliation; measured content/direct/common pack mass; parcel/gift/entitlement IDs; customer return preparation; source batch/gross same-configuration throughput; active/reserved machine*h; source-gate unused/member stock and signed continuing owners | Inspect actual carton/tape construction and weigh each new empty carton and cut complete coated tape before application on a calibrated scale with separately measured tray tare, without drying/wetting/conditioning. Record actual temperature/RH, exposure times and storage state under physical_units; use only a directly measured matching as-received source reference/D. Separately weigh offcuts/rejects/held stock; roll/core mass differences reconcile stock only. Measure mixed-parcel contents and direct packaging before common allocation; preserve manufacture, reuse and authorised customer preparation ownership under packaging_share. Counts do not default to kg. Aggregation method: per reference flow; target new actual as-received net mass after packaging_share / Q Apply collection_common and source_origin; retain original B/D and independently derived native A and stage X under native_components. Enforce residual_balance actual newly arising generation and exclusive stage treatment. Apply production_components and normalize_once including signed unused-stock ownership. | kg | Every preparation/return event; stock close | Prospectively fixed whole cohort and complete source supply periods; includes standing and failure/return histories | Merchant and authorised customer/third-party return preparation | per reference flow | BOM/construction; calibrated gross/tray-tare/net measurements and actual temperature/RH; matching-state source D; signed stock/parcel ownership |
| cp_label_waste | residual | waste_liner; waste_label; treat_liner; treat_label | foreground_record | source/member/consignment_ID; actual peeled liner or exclusive whole unused label member; label source-acceptance gate/member if applicable; opening/new/reentry/transfers/closing stocks; actual generation as-discarded net kg and separate receiver-accepted net kg; moisture/state/attachments; scale/gross/tare; matched treatment reference state/D; receiver/treatment/configuration/stage; next-stage residues/fates; transport/operating/lifetime vectors B/D; newly arising generation discard gate; parent/child mass changes; every actual treatment-stage A/X/D and rejection/reshipment history; stage active/reserved machine*h; same-state processed kg and batch doses; task person*min; sanitation m2*h; available machines and lifetime; all-beneficiary idle owners | At each custody gate weigh the exact actual member and tare under physical_units, proving attached/separated membership and exclusive ownership. Record generation as-discarded net kg and receiver-accepted net kg separately, including actual moisture/state; never substitute manufacture-reference kg. For label members enforce label_ownership: source pre-acceptance conversion rejects/treatment stay inside that source and only post-acceptance members enter these foreground rows. Match dispatch to actual receiver acceptance/return receipts; verify same-state treatment reference/D, complete downstream profile and all subfraction final fates. Record cause, liability and partial/held stocks with residual_balance; unknown receiver/mass/fate blocks completion. Aggregation method: per reference flow; keep gross generation/hold/transfer separate, treatment accepted kg only / Q Apply collection_common and source_origin; retain original B/D and independently derived native A and stage X under native_components. Enforce residual_balance actual newly arising generation and exclusive stage treatment. Apply treatment_components at each actual stage. | kg | Every generation/transfer/acceptance; period and final closure | Prospectively fixed whole cohort and complete source supply periods; includes standing and failure/return histories | All responsible custodians and actual treatment tiers | per reference flow | Member/BOM/photos; source-acceptance evidence for label members; actual waste/treatment-state calibrated gross/tare/net kg; paired custody receipts; independent final-treatment/matching-reference audit |
| cp_carton_waste | residual | waste_carton; treat_carton | foreground_record | source/member/consignment_ID; actual carton carrier with attached used label/tape; label source-acceptance gate/member if applicable; opening/new/reentry/transfers/closing stocks; actual generation as-discarded net kg and separate receiver-accepted net kg; moisture/state/attachments; scale/gross/tare; matched treatment reference state/D; receiver/treatment/configuration/stage; next-stage residues/fates; transport/operating/lifetime vectors B/D; newly arising generation discard gate; parent/child mass changes; every actual treatment-stage A/X/D and rejection/reshipment history; stage active/reserved machine*h; same-state processed kg and batch doses; task person*min; sanitation m2*h; available machines and lifetime; all-beneficiary idle owners | At each custody gate weigh the exact actual member and tare under physical_units, proving attached/separated membership and exclusive ownership. Record generation as-discarded net kg and receiver-accepted net kg separately, including actual moisture/state; never substitute manufacture-reference kg. For label members enforce label_ownership: source pre-acceptance conversion rejects/treatment stay inside that source and only post-acceptance members enter these foreground rows. Match dispatch to actual receiver acceptance/return receipts; verify same-state treatment reference/D, complete downstream profile and all subfraction final fates. Record cause, liability and partial/held stocks with residual_balance; unknown receiver/mass/fate blocks completion. Aggregation method: per reference flow; keep gross generation/hold/transfer separate, treatment accepted kg only / Q Apply collection_common and source_origin; retain original B/D and independently derived native A and stage X under native_components. Enforce residual_balance actual newly arising generation and exclusive stage treatment. Apply treatment_components at each actual stage. | kg | Every generation/transfer/acceptance; period and final closure | Prospectively fixed whole cohort and complete source supply periods; includes standing and failure/return histories | All responsible custodians and actual treatment tiers | per reference flow | Member/BOM/photos; source-acceptance evidence for label members; actual waste/treatment-state calibrated gross/tare/net kg; paired custody receipts; independent final-treatment/matching-reference audit |
| cp_kettle_waste | residual | waste_kettle; treat_kettle | foreground_record | source/member/consignment_ID; actual closed complete factory-packed kettle consignment; label source-acceptance gate/member if applicable; opening/new/reentry/transfers/closing stocks; actual generation as-discarded net kg and separate receiver-accepted net kg; moisture/state/attachments; scale/gross/tare; matched treatment reference state/D; receiver/treatment/configuration/stage; next-stage residues/fates; transport/operating/lifetime vectors B/D; newly arising generation discard gate; parent/child mass changes; every actual treatment-stage A/X/D and rejection/reshipment history; stage active/reserved machine*h; same-state processed kg and batch doses; task person*min; sanitation m2*h; available machines and lifetime; all-beneficiary idle owners | At each custody gate weigh the exact actual member and tare under physical_units, proving attached/separated membership and exclusive ownership. Record generation as-discarded net kg and receiver-accepted net kg separately, including actual moisture/state; never substitute manufacture-reference kg. For label members enforce label_ownership: source pre-acceptance conversion rejects/treatment stay inside that source and only post-acceptance members enter these foreground rows. Match dispatch to actual receiver acceptance/return receipts; verify same-state treatment reference/D, complete downstream profile and all subfraction final fates. Record cause, liability and partial/held stocks with residual_balance; unknown receiver/mass/fate blocks completion. Aggregation method: per reference flow; keep gross generation/hold/transfer separate, treatment accepted kg only / Q Apply collection_common and source_origin; retain original B/D and independently derived native A and stage X under native_components. Enforce residual_balance actual newly arising generation and exclusive stage treatment. Apply treatment_components at each actual stage. | kg | Every generation/transfer/acceptance; period and final closure | Prospectively fixed whole cohort and complete source supply periods; includes standing and failure/return histories | All responsible custodians and actual treatment tiers | per reference flow | Member/BOM/photos; source-acceptance evidence for label members; actual waste/treatment-state calibrated gross/tare/net kg; paired custody receipts; independent final-treatment/matching-reference audit |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| entitlement_count | retail_completion | Q=count(distinct final E_e whose actually accepted configuration h_e is conforming and retained after policy_clock closure). Preserve original g/i/s and all predecessor events separately. One conforming retained replacement can fulfil E_e once; dispatches, repeated replacements and refunds are not extra output. Revoke earlier confirmation before the same original satisfies a later entitlement. A genuine amended h_e requires dated old/new obligations and customer acceptance; unlike original sources do not change identity. Sum all original attributable numerators, including positive-resource zero-output strata, then divide by total Q once. Q=0 retains all liabilities and produces no normalized result. | entitlement_ID; cp_entitlement | Q |  |
| normalize_once | all inventory rows | For a native service row n_k=A_kt/Q under native_activity; its independently derived source components use f_ktc=X_ktc/A_kt under native_components. Other physical member amounts are their reconciled attributed native quantities/Q. For accepted new label/carton/tape sources, count each member once at its first actual installation or irreversible post-acceptance retail-responsible reject/loss, using its source-gate as-received mass under physical_units. Reuse creates no new manufacture. Reconcile accepted-member opening+new receipts+outer returns+internal in=installed+new irreversible rejects/losses+closing unused+outer/internal out in separate source-gate mass and actual-state custody ledgers. Unused closing stock and transfers keep signed continuing source/resource owners; unknown ownership stays O and blocks complete use, rather than being expensed or dropped. Actual waste generation and treatment kg remain separate. Original failed kits use only actual f_g counts with exact matched complete U_g, never add U as Item(s). retail_completion=Q/Q=1 Item(s). Sum all original attributable native numerators, including zero-output strata; one final Q normalization, no positive-Q-only mean and no generic coefficient across configurations. | A_kt; X_ktc; Q | normalized_inventory |  |
| residual_balance | residual | Use actual new-generation method only: every waste output is newly arising generation G_new of its exclusive physical carrier at the documented discard gate, not dispatch/acceptance, re-entry or reshipment. The waste output records physical generation only; pair its exact member and stage with the sole treatment-service owner and never charge an additional automatic disposal route for the same processing. Keep separate signed carrier kg state W_close=W_open+G_new+R_external+T_in-H_external-T_out; receiver rejects return the same origin, not new waste. Parent-to-child separation has paired IDs/masses: subtract the real child from the parent and enter only that child, never repeat original generation; require exact atomic child card/identity/profile before complete use. At each real treatment stage independently measure receiver-accepted native A kg and actual stage X; include only the processing actually performed and follow every reject/secondary residue to its next declared stage. A complete multistage source is used once with verified nonoverlapping stages, never a full-treatment factor per shipment or rejection. Preserve held/in-transit states, final fates, responsibility and all handling/transport/operating/capital resources with one Q. Unknown mass/fate or positive X with zero A/D blocks complete use; no avoided-production credit. | cp_label_waste; cp_carton_waste; cp_kettle_waste | treatment_hold_vectors |  |
| physical_units | all inventory rows | Use calibrated actual mass/dimensions/time for the same member and gate. For printed_label, shipper and tape fix the basis as as-received net kg of the complete article: no drying, wetting or deliberate conditioning; retain actual temperature/RH, receipt/opening/weighing times and storage/sealed state. Weigh promptly after exposure on a calibrated scale using a separately weighed clean support-tray tare at the same observation conditions; exclude transport wraps, roll cores and tools, but retain the label liner and integral adhesive. Match the source native reference/denominator to the same complete-article as-received state and recorded temperature/RH/moisture conditions. This PCR admits no default dry-to-wet or moisture conversion: incompatible source bases remain unavailable until a directly measured matching-basis profile is obtained; any alternative measured matrix-specific conversion requires an explicitly reviewed protocol extension before use, never assumed zero moisture. Waste outputs use actual as-discarded net kg at generation, and treatment uses separately weighed receiver-accepted net kg at its gate, with actual state/moisture/attachments/tare recorded; neither is substituted by original packaging manufacture kg. kg=measured g/1000; GB=bytes/1000000000; kWh*3.6=MJ for source electricity; hours=recorded seconds/3600. Survey actual geometry for area/volume; catalogue weight, kettle wattage and money are not activity. Propagate actual calibration, state and measurement uncertainty through conversions and allocation. | raw_measurements | native_quantities |  |
| policy_clock | retail_completion | For each actual sale/territory/terms version enumerate all applicable original-fulfilment return, nonconformity, claim and correction windows. Record each trigger event, duration and unit, inclusive/exclusive endpoint, calendar/working-day definition, holiday calendar/timezone and actual notification/receipt timestamps. Compute every cutoff from those actual fields and use the latest applicable cutoff; close only after that instant and resolution of every known linked claim, refusal, replacement and actual responsible return. Freeze dated evidence and closure decision. No 14-day, month, warranty or other merchant number is a class default. Missing/contradictory/unbounded applicable rules block completion until evidenced resolution. Late relevant events reopen the same cohort and version-correct Q and all numerators; normal qualified handover still ends stock custody immediately. | actual_policy_windows; known_claims; actual_events | cohort_close |  |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| identity_completion | all inventory rows | Every selected identity remains a candidate until local original official direct-response, receipt and SHA-256 identify the exact English/Chinese name, status, Product/Waste type, property/unit and compartment against this single card. Count support is historical and does not identify a service or product. No invented UUID or search hit may fill an identity gap. | Exact official original/receipt/hash and per-row decision |
| completeness | all inventory rows | Use a present/absent/unknown register for every card, process and support component, with physical walkdown, supplier/service records, actual event evidence and whole-period meter/profile coverage. Only proven absence permits not_applicable. Unknown/positive missing identity, source, denominator, quantity, ownership or fate blocks a complete usable result; retain raw quantities, pending liabilities, uncertainty and extension conditions. In particular require the documented label acceptance gate and mutually exclusive pre/post-gate reject/treatment ownership, the original/replacement printer-head life-scope audit, and physical_units mass-state/temperature/RH/tare evidence with a matching source native denominator; missing or incompatible evidence blocks completion, never zero moisture or a second treatment allocation. No source-derived default inventory range or cutoff is supplied. | Signed scope/absence matrix; source/member/period reconciliation; label QC-gate and reject/treatment ownership evidence; printer/head capital scope; matched mass-basis/calibration records; open-item register |
| temporal_quality | all inventory rows | Prospectively freeze cohort dates and physical gates, provider profile periods/geography/configuration and correction policy. Cover quiet, closed, standing and peak periods as well as failures/returns; late known events require reopening the same cohort. Keep actual accuracy/calibration, sampling coverage and propagated uncertainty; missing periods are not zero and incompatible source periods cannot be silently substituted. | Dated protocol/version; calibration and coverage records; correction history and uncertainty file |
| collection_common | all inventory rows | Every protocol is mandatory per actual unique instance. Record responsible owner, actual supplier/provider and contract only where contracted, original object/configuration/lot/source version/hash, event/member/asset/capacity-cell IDs, half-open timestamps and calendar/timezone, raw meter/unit/gate/state, calibration/tare/uncertainty and every same-source beneficiary. Collect at each event/change and reconcile every source full supply/asset-life period to the frozen cohort; retain quiet/idle/failure/return histories. Keep gross/direct/residual/target markers, independent A, original D/B and component X, signed stock/transfers, manufacturing/printing/handling/treatment stages and exclusive resource ownership. Site walkdown plus actual purchase/operation/meter records prove present/absent/unknown for each card and component; only evidenced absence permits not_applicable. Missing/unknown positive amount, identity, denominator, state, responsibility or fate remains a blocking open liability, never zero or an average. Retain all exact qualifiers in dataset/process notes and their source links; checks must compare these notes to the raw evidence. | Raw calibrated instance/period records; all-beneficiary/native/resource reconciliation and signed absence/open-liability register |

## 9. Validation Rules

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| validate_scope | all inventory rows | Verify scope/class_strata with actual original and final configuration/BOM/steel/route/channel evidence. Every Required qualifier must be retained cumulatively in dataset and process notes with raw evidence links under collection_common; compare notes and actual values to source/structured/guidance. The historical named case is neither a class-wide source nor evidence of a qualifying transaction. |  |
| validate_counts | retail_completion; failed_original | Recompute policy_clock, entitlement_count and goods_custody independently. Verify immutable original g/i/s versus actual final/amended E/h, original scalar flags versus per-component U=S+F+T+O, exact matched source coefficients and unique external S coupling. Allow conforming retained replacement once; retain zero-output strata, all failed/late/transfer histories and partial-source blocking conditions. Complete use requires Q>0 and no unresolved positive O or missing members. |  |
| validate_attribution | all inventory rows | Recompute native_activity A independently of each native_components X and original B/D. Verify all beneficiaries/direct/residual/idle layers, half-open unions, component-specific operation/reservation/lifetime drivers and dimensionless capital parentheses. Test positive standing/failure resources with zero events/A/D/driver and zero-output strata; unresolved positive liabilities prevent complete use. Verify source_origin for every original kit, packing, material and resource-capital source, including recovered-feed boundary and upstream processing; no undocumented allocation/recycling profile is accepted. |  |
| validate_members | packing; residual | Reconcile packaging_share and label_ownership to actual assembly/transport/waste member masses, and residual_balance through receiver final fates. Verify each label acceptance gate/member: pre-gate conversion reject/treatment belongs only to the source coefficient, and post-gate waste/treatment only to its foreground carrier/receiver. Reconcile original printer/head BOM and actual replacement events over commissioning-to-retirement life without duplicate capital or already included spares. Recompute accepted as-received label/carton/tape net kg from actual gross/tray tare and temperature/RH/state records under physical_units; match each source native reference/denominator. Separately verify as-discarded generation and receiver-accepted treatment kg; reject incompatible mass bases without the required reviewed extension, never default water content. Manufactured liner cannot travel after peeling; attached label/tape remains with its actual carton and is never a second waste. Verify complete documented configured profiles and the actual contract where externally contracted, plus eligibility, before treating any service as bounded. Verify residual_balance newly arising generation carrier amounts, signed parent/child and receiver-rejection/reshipment states, and actual treatment-stage A/X profiles with one Q; no complete-treatment factor per logistics event. Check actual carried mass after liner removal separately from manufactured assembly mass. |  |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | incremental retail module |
| downstream_use | secondary_dataset; background_dataset |
| allowed_use | Eligible configured class/route instances only after every method/identity/source condition closes; couple exact successful original S and downstream use/end-of-life externally |
| excluded_use | Complete appliance lifecycle footprint, all household appliances, whole CPC62344 industry representation, functional equivalence across configurations, scientific approval or actual-provider proof |
| required_metadata | Final entitlement/amendment configuration and original source/lot/member identities; stainless-steel grade and actual vessel construction/finish; capacity, rating, plug/voltage and controls; complete supplied BOM and original packing; actual supplier/manufacture geography and recycled-origin method; new/unopened QA and receipt/physical-release gates; cohort and actual policy clocks/known claims; every provider or responsible own-operation configuration/native A/D/X; all beneficiaries and S/F/T/O vectors; actual packing/carried/waste states and masses; complete resources/lifetime/custody/fates; calibration, uncertainty, unbound identity and blocking conditions |
| required_quality_disclosure | Original/final configurations and all resource/source vectors and native A/D/X; all beneficiaries, gates, origin/recycling/allocation, actual treatment, uncertainty and zero-output strata; every incomplete condition explicitly blocks complete use |
| update_trigger | Changed configuration/BOM/grade/feed/route/terms/provider/native method or late relevant event requires same-cohort version correction and reviewed applicable extension |

## 11. Data Sources

| Source id | Type | Reference | Used for |
| --- | --- | --- | --- |
| un-cpc62344 | official_guidance | https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/62344 | Official hierarchy/group448 domestic-appliance note; narrower applicability, not measurement or LCA rules |
| dualit-product | standard | https://www.dualit.com/products/classic-kettle | Manufacturer formal specification, historical 2026-11-24 snapshot: one 72815 polished UK kettle case and advertised components/features; no category default mass/BOM/production country/life/repair/compliance or supplier LCI |
| dualit-delivery | standard | https://www.dualit.com/pages/delivery-returns | Merchant formal rules, historical 2026-11-24 snapshot: actual stated electrical-item courier and return case; no actual provider/mode/event evidence, class-wide policy clock or legal-compliance determination |
| dualit-weee | extension_guidance | https://www.dualit.com/pages/weee-policy | Merchant technical recycling explanation, historical 2026-11-24 snapshot: separate public facilities and no direct takeback case, not a class rule or actual coupled treatment |

