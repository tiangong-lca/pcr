---
pcr_id: pcr.community-social-and-personal-services.other-services.other-beauty-treatment-services-n-e-c
language: en-US
status: candidate
sync_with: pcr.zh-CN.md
---

# Salon depilation of both lower legs with warmed soft wax and separate strips

## 1. Scope and Applicability

An in-salon provider performs standalone cosmetic depilation on both lower legs by applying electrically warmed soft wax to the skin and removing it with separately supplied, uncoated depilatory strips. This route excludes ready-made cold strips that are supplied pre-coated with wax. The service area extends from just below each knee to the ankle, excluding thighs and feet. Record the actual knee/ankle boundaries and any protected patches or areas agreed out of scope before treatment. The method is for an ordinary non-medical beauty service on intact skin and requires a completed bilateral service. It covers preparation, actual preheating and holding, handling of used wax and strips, agreed-area service completion and attributable hygiene/reset activities.

The UN notes expressly include depilation in 97290 and exclude medical treatment. Melatone's paid service menu distinguishes lower from upper half-leg waxing, warm wax removed with strips for areas such as legs, and hot wax removed without strips in different treatments. The same salon describes client-specific spatulas and cleaning/disinfection of metal tools. LYCON distinguishes soft wax applied warm and removed with a separate strip, with adjustable warming equipment. These sources establish an actual offered service and a compatible professional process. They do not establish the named salon's exact heater, wax, consumable amount or metered duty. Independent Ontario health-unit guidance distinguishes used wax from supply stock and documents separately discarded equipment and consumables, without setting a rule for this UK salon. [unsd-cpc-depilation, melatone-lower-leg, lycon-strip-protocol, healthunit-wax-handling]

Exclude a one-leg or appreciably incomplete service, anatomically different waxing sold in the same booking unless divided, hard peel-off wax, pre-coated cold strips, other home or salon depilation techniques, laser/electrical epilation, retail cosmetic sales, manicure/pedicure, massage and medical intervention. Treatment staff time, appointment fee, promised smoothness and interval before hair regrowth are separate from the environmental reference. Use stage records and actual product supplier, formulation and packaging boundaries. Do not turn an advertised appointment length, manufacturer procedure or device setting into a powered duration or material amount. [melatone-lower-leg, lycon-strip-protocol, pef-physical-allocation]

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.community-social-and-personal-services.other-services.other-beauty-treatment-services-n-e-c |
| classification_refs | CPC 3.0 97290 Other beauty treatment services n.e.c., narrower candidate scope |
| covered_products | Professional salon cosmetic depilation of the declared bilateral lower-leg area with electrically warmed soft wax and separate strips |
| excluded_products | Single-leg or incomplete treatment, inseparable full-leg or other site bundles, peel-off hard wax and pre-coated cold strips, non-wax/laser routes, home use, medical treatment and product retail |
| representative_product | One completed treatment of both lower legs with warmed soft wax and separate strips, with the agreed area checked and result confirmed |
| production_route | Prepare the agreed service and equipment, condition and maintain wax, apply warmed soft wax and remove it with separate strips on both lower legs, finish, clean, reconcile materials and transfer residuals |
| market_state | Verified completed cosmetic service for the agreed eligible lower-leg area on both legs, recorded as delivered |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Provide one confirmed completed depilation with warmed soft wax and separate strips on the declared bilateral knee-to-ankle lower-leg area |
| How much | One completed bilateral lower-leg visit |
| How well | Verify the agreed anatomical boundary and completed application of warmed soft wax and removal with separate strips on both lower legs, check the actual agreed area coverage and ordinary removal/finish result and confirm the provider's delivery with customer acknowledgement or equivalent verified completion. Any missed area within the agreed zone or early termination prevents completion. |
| How long or cycle | Start with attributable preparation and warming. Include actual treatment, closure of the agreed area, linked corrections, hygiene/reset and reconciliation of actual used materials and their handoff or stock at the study boundary. Use closed comparable operating intervals for allocations. |
| reference_flow_link | completed_bilateral_lower_leg_wax |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Completed salon depilation of both lower legs with warmed soft wax and separate strips |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | item |
| Required qualifiers | Salon and service responsibility, bilateral mapped lower-leg zone and agreed exceptions, wax type and verified supplier batch, actual warmer/power and stage windows, strip and tool material and use policy, applied/pre/post material scope, quality and finish evidence, cancellations and linked rework, hygiene/linen and residual destinations, coverage and comparability uncertainty |

Count one completed qualified bilateral service after the agreed areas on both legs were actually covered and its finish is recorded. Partial treatment, short-notice cancellation, no-show, appointment confirmation, payment, offer to return and unresolved result do not add output. A documented correction completing an initially unfinished treatment creates one output once the same engagement meets the gate. Additional passes within the same agreed appointment do not create further output. Attribute actual material losses and cleanup from genuine linked work under the closed operating cohort. Declare separate appointments and operator-defined boundaries without reporting personal data or inferring clinical efficacy.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| count_bilateral_completion | completed_bilateral_lower_leg_wax | Number of items | item | Count eligible completed bilateral service engagements, uniquely reconciled to the agreed area, actual stage and quality records. |
| measure_heater_and_support | warmer_grid, room_grid, hygiene_grid | Energy | kWh | Measure disjoint actual start-up, working, holding and end/cleanup electricity where applicable. Capture metered changes and actual asset/support boundaries. Appointment, setpoint, nameplate and clock time alone do not establish consumed energy. |
| track_supplied_wax_and_disposables | soft_strip_wax, cotton_waxing_strip, wooden_spatula, couch_paper, prewax_cleanser, postwax_oil | Mass | kg | Use actual product grade, supplier batch, container tare and net issues or measured unit weight. Keep dry input materials, retained fresh stock and used composite residues distinguishable. |
| track_cleaning_and_water | hygiene_water, hygiene_detergent, cleaning_wastewater, contracted_linen_wash | Volume or mass as listed | m3 or kg as listed | Track actual wash/cleaning tasks and source, dilution inputs, wastewater receiving route and towel trade basis. For contracted laundry use physically evidenced dry textile mass and actual provider boundary. |
| track_lifespan_and_residuals | wax_warmer_asset, used_wax_strips, used_spatula_waste, discarded_unapplied_wax, retired_warmer_waste | Mass or number of items as listed | kg or item as listed | Apply actual measured net and weighted waste or compatible item life duty. Record actual packaging and bundled waste provisions separately. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Defined salon with responsible provider, known route and equipment, agreed bilateral lower-leg zone, consumable/stock conditions and attached cleaning and waste responsibilities |
| starting_condition_role | Salon wax stock and equipment enable the service and carry their own verified inventory and lifecycle coverage. |
| product_classification_scope | Non-medical salon depilation of both lower legs, within the declared knee-to-ankle area, with warmed soft wax and separate strips |
| recursive_input_rule | Link actual supplied wax, substrates, cosmetics and hygiene products plus physically attributable utility, item share, laundry, wastewater and waste treatment once under documented recipient/operator roles. |
| upstream_dataset_requirement | Match actual formulated supplier product, packaging and unit, grid and metered tool duties, material grades, real cleaning scope, used residue composition and receiving route. |
| disclosure | Record scoped treatment areas and finish proof, actual supplier and quantities, warm/hold/cleanup and attributed common duties, affected other activities, clean/used material paths and measurement gaps. |

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| boundary_scope_completion | prepare_supply, wax_bilateral_area, completed_bilateral_lower_leg_wax | Only recognize actual completed agreed bilateral zone performed using warm soft wax and separate strips. Separate higher leg, feet, surface preparation for other services and supplier activity. Retain measured loads from failed, partial and linked corrective work without duplicated output. | unsd-cpc-depilation, melatone-lower-leg, lycon-strip-protocol |
| boundary_preheat_and_duty | prepare_supply, warmer_grid, wax_warmer_asset, room_grid | Include actual readiness and heating, holding, working and standby that physically serve the declared service. Split shared warming pot/chamber and rooms by direct meters, measured duty and all actually served uses. Keep wax from other treatments, utility scopes and equipment/service boundaries distinct. | lycon-strip-protocol, pef-physical-allocation |
| boundary_supply_and_client_residuals | wax_bilateral_area, soft_strip_wax, cotton_waxing_strip, prewax_cleanser, postwax_oil, used_wax_strips, discarded_unapplied_wax | Use named supplier and lot for actual stock, classify separately fresh unused, applied and discarded strip components, pots or packaging and used substrate/residue. Include preparation and finish products only if actually supplied. Keep returned untreated stock, discarded unapplied wax and wax already on used strips distinct. | melatone-lower-leg, lycon-strip-protocol, healthunit-wax-handling |
| boundary_hygiene_handoff | reset_and_clean, route_residuals, cleaning_wastewater, used_spatula_waste, contracted_linen_wash | Include actual on-site workstation and reusable item cleaning, or verified external laundry, up to equivalent hygiene and residual custody. Link true collection and treatment once. No default reuse, receiving classification or laundering process is assumed. | melatone-lower-leg, healthunit-wax-handling, pef-physical-allocation |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| `prepare_supply` | Prepare the bilateral service and condition wax | required | Define agreed knee-to-ankle scope, verify supplied stock and prepare actual heater and room duty. Record unused warm and shared periods. | service readiness and physical supply | per reference flow |
| `wax_bilateral_area` | Apply warmed soft wax and remove it with separate strips on both lower legs | required | Document the agreed areas on both legs, actual mode/materials and achieved delivery. Record refusals, partial work and corrections without extra output. | reference depilation service and direct material use | per reference flow |
| `reset_and_clean` | Reset and clean the station and actual reusable materials | required | Track actually performed cleaning and its water, electricity, cloth, product and wastewater boundaries. Separate bundled laundry and hygiene supply. | hygiene and ready-again operation | per reference flow |
| `route_residuals` | Reconcile residues and actual waste transfers | required | Reconcile usable, discarded and held inventory and actual receiving streams. Keep waste sorting, device replacement and unknown routes explicit. | material fate and custody | per reference flow |

The cards specify representative exchanges. Include each exchange when its stated conditions occur. Verify its actual supplier or recipient.

### Process: Prepare the bilateral service and condition wax (`prepare_supply`)

#### Inputs

##### Product flows

###### Delivered grid electricity for warming soft depilatory wax (`warmer_grid`)

Use actual metered warm-up, holding, working and loaded or unloaded standby relevant to the defined service. Avoid multiplying nominal power or salon menu duration to imply measured use. Separate proved rooms/suppliers and other trays or treatments.

- Selected flow: Delivered grid electricity for warming soft depilatory wax
- Flow property / unit: Energy / kWh
- Amount rule: Attributable quantity per reference flow from cp_warm_power.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_warm_power`
- Sources: `lycon-strip-protocol`; `pef-physical-allocation`

###### Delivered grid electricity for attributable waxing room functions (`room_grid`)

Meter actual disjoint lighting, supplied controlled environment and service support if used. Exclude warmer/hygiene branches already counted and allocate documented shared demand only among actual beneficiaries.

- Selected flow: Delivered grid electricity for attributable waxing room functions
- Flow property / unit: Energy / kWh
- Amount rule: Attributable quantity per reference flow from cp_room_power.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_room_power`
- Sources: `pef-physical-allocation`

###### Electric thermostatically controlled salon wax warmer (`wax_warmer_asset`)

Use actual installed warmer type, accessory/inserts and evidenced service life where the identified equipment matches. Attribute all comparable lifetime duty. Do not identify the operator's equipment solely from a supplier instruction.

- Selected flow: Electric thermostatically controlled salon wax warmer
- Flow property / unit: Number of items / item
- Amount rule: Attributable quantity per reference flow from cp_warmer_asset.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_warmer_asset`
- Sources: `lycon-strip-protocol`; `pef-physical-allocation`

###### Supplied formulated warm soft strip depilatory wax (`soft_strip_wax`)

Match actual wax product, region and batch using supplier identity and formulation where available. Weigh opening and closing clean stock, actual replenishment and net use separately from container. Separate purchased package supply if absent from the linked product dataset. Ingredient proportions must come from actual supplier evidence.

- Selected flow: Supplied formulated warm soft strip depilatory wax
- Flow property / unit: Mass / kg
- Amount rule: Attributable quantity per reference flow from cp_wax.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_wax`
- Sources: `lycon-strip-protocol`; `lycon-strip-product-summary`

##### Waste flows

Add each actual measured exchange in this group as its own flow.

##### Elementary flows

Add each actual measured exchange in this group as its own flow.

#### Outputs

##### Product flows

Add each actual measured exchange in this group as its own flow.

##### Waste flows

Add each actual measured exchange in this group as its own flow.

##### Elementary flows

Add each actual measured exchange in this group as its own flow.

### Process: Apply warmed soft wax and remove it with separate strips on both lower legs (`wax_bilateral_area`)

#### Inputs

##### Product flows

###### Disposable cotton muslin wax-removal strip (`cotton_waxing_strip`)

Use only if cotton muslin provenance is confirmed. Measure dry substrate net issued, unused or discarded quantity and linked treatment stage. A strip used multiple times for one client is tracked as one issued substrate. Other woven, nonwoven or paper types each have a separate actual flow.

- Selected flow: Disposable cotton muslin wax-removal strip
- Flow property / unit: Mass / kg
- Amount rule: Attributable quantity per reference flow from cp_strips.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_strips`
- Sources: `lycon-strip-protocol`

###### Single-use wooden wax applicator supplied for salon treatment (`wooden_spatula`)

Use actual wooden disposable pieces and measured net issued mass. Track clean returns and any rejects or different tool types. For actual reusable metal tools separate cleaning and supported asset life, without a disposable count for them.

- Selected flow: Single-use wooden wax applicator supplied for salon treatment
- Flow property / unit: Mass / kg
- Amount rule: Attributable quantity per reference flow from cp_spatula.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_spatula`
- Sources: `melatone-lower-leg`; `healthunit-wax-handling`

###### Disposable paper couch liner for the scoped waxing visit (`couch_paper`)

Apply only when actual paper liner was issued under documented hygiene scope. Weigh net fresh issue and remove leftover roll. Reusable textile covers require a separate physical product/cleaning row where material.

- Selected flow: Disposable paper couch liner for the scoped waxing visit
- Flow property / unit: Mass / kg
- Amount rule: Attributable quantity per reference flow from cp_liner.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_liner`

###### Water-based pre-wax skin cleanser supplied for bilateral waxing (`prewax_cleanser`)

Use net actual product mass when identified as the documented water-based preparation and actually used. Record package/formulation coverage and do not apply this row to a different skin preparation product.

- Selected flow: Water-based pre-wax skin cleanser supplied for bilateral waxing
- Flow property / unit: Mass / kg
- Amount rule: Attributable quantity per reference flow from cp_pre.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_pre`
- Sources: `lycon-strip-protocol`

###### Post-wax cosmetic finishing oil supplied for the treatment (`postwax_oil`)

Apply only when actual cosmetic finishing oil was supplied within the service. Record net dispensed and unused/mixed residue route. Do not conflate other emulsions, aftercare retail products or unperformed steps with actual oil.

- Selected flow: Post-wax cosmetic finishing oil supplied for the treatment
- Flow property / unit: Mass / kg
- Amount rule: Attributable quantity per reference flow from cp_post.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_post`
- Sources: `lycon-strip-protocol`

##### Waste flows

Add each actual measured exchange in this group as its own flow.

##### Elementary flows

Add each actual measured exchange in this group as its own flow.

#### Outputs

##### Product flows

###### Completed salon depilation of both lower legs with warmed soft wax and separate strips (`completed_bilateral_lower_leg_wax`)

Deliver both agreed lower legs with warm soft wax and separate strips and document completed coverage and finish. Count independently of the approved booking or fee. Partial or canceled work stays separate until actually completed and confirmed if resumed.

- Selected flow: Completed salon depilation of both lower legs with warmed soft wax and separate strips
- Flow property / unit: Number of items / item
- Amount rule: 1 item
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_completion`
- Sources: `unsd-cpc-depilation`; `melatone-lower-leg`; `lycon-strip-protocol`

##### Waste flows

Add each actual measured exchange in this group as its own flow.

##### Elementary flows

Add each actual measured exchange in this group as its own flow.

### Process: Reset and clean the station and actual reusable materials (`reset_and_clean`)

#### Inputs

##### Product flows

###### Delivered grid electricity for disjoint salon hygiene and reset duty (`hygiene_grid`)

Measure actual disjoint power for necessary tool and room reset, small appliances or electric hot-water duty in scope. Prevent duplicate room, warmer or contracted laundry power. Meter heat and other carriers separately if supplied.

- Selected flow: Delivered grid electricity for disjoint salon hygiene and reset duty
- Flow property / unit: Energy / kWh
- Amount rule: Attributable quantity per reference flow from cp_hygiene_power.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_hygiene_power`
- Sources: `melatone-lower-leg`; `healthunit-wax-handling`

###### Mains water used for waxing station and tool hygiene (`hygiene_water`)

Use actual net mains water from appropriate cleaning, hand and tool uses at the foreground gate. Separate supplies already included in contracted laundry and housekeeping scope. Record actual reuse and storage without counting it as new water.

- Selected flow: Mains water used for waxing station and tool hygiene
- Flow property / unit: Volume / m3
- Amount rule: Attributable quantity per reference flow from cp_water.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_water`
- Sources: `melatone-lower-leg`; `healthunit-wax-handling`

###### Detergent supplied for reusable waxing tool and station cleaning (`hygiene_detergent`)

Use actual formulated cleaning detergent and net stock loss, with measured dilution where useful. Distinguish actual separately used disinfectant, solvent or cosmetic process products. Count dilution water once and document removal or treatment.

- Selected flow: Detergent supplied for reusable waxing tool and station cleaning
- Flow property / unit: Mass / kg
- Amount rule: Attributable quantity per reference flow from cp_detergent.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_detergent`
- Sources: `melatone-lower-leg`; `healthunit-wax-handling`

###### Contracted aqueous laundering of salon treatment linen on a dry mass basis (`contracted_linen_wash`)

Use when actual operator sends reusable treatment linen to a verified provider and dry mass records are compatible. Where on-site washing is modeled specify its own distinct water, product, energy, devices and output. Do not reuse the provider's included processing obligations.

- Selected flow: Contracted aqueous laundering of salon treatment linen on a dry mass basis
- Flow property / unit: Mass / kg
- Amount rule: Attributable quantity per reference flow from cp_linen.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_linen`
- Sources: `healthunit-wax-handling`; `pef-physical-allocation`

##### Waste flows

Add each actual measured exchange in this group as its own flow.

##### Elementary flows

Add each actual measured exchange in this group as its own flow.

#### Outputs

##### Product flows

Add each actual measured exchange in this group as its own flow.

##### Waste flows

###### Salon equipment and fixture washing wastewater transferred to sanitary sewer (`cleaning_wastewater`)

Use only for measured or reconciled actual sanitary sewer discharge. Separate non-sewer liquid stock, specifically collected wax/cleaning residues and actual constituents or other destination where confirmed. Sewer quantity is not automatically equal to supply.

- Selected flow: Salon equipment and fixture washing wastewater transferred to sanitary sewer
- Flow property / unit: Volume / m3
- Amount rule: Attributable quantity per reference flow from cp_wastewater.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_wastewater`
- Sources: `healthunit-wax-handling`; `pef-physical-allocation`

##### Elementary flows

Add each actual measured exchange in this group as its own flow.

### Process: Reconcile residues and actual waste transfers (`route_residuals`)

#### Inputs

##### Product flows

Add each actual measured exchange in this group as its own flow.

##### Waste flows

Add each actual measured exchange in this group as its own flow.

##### Elementary flows

Add each actual measured exchange in this group as its own flow.

#### Outputs

##### Product flows

Add each actual measured exchange in this group as its own flow.

##### Waste flows

###### Used waxing strips with attached wax and hair transferred as salon waste (`used_wax_strips`)

Measure actual net composite stream, recording collected lots, wetness, hair and wax inclusion and destination. Never add attached wax or strips as separate whole outgoing quantities already present. If actually received with other solids, use the true mixed stream once.

- Selected flow: Used waxing strips with attached wax and hair transferred as salon waste
- Flow property / unit: Mass / kg
- Amount rule: Attributable quantity per reference flow from cp_strip_waste.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_strip_waste`
- Sources: `lycon-strip-protocol`; `healthunit-wax-handling`

###### Separately collected used wooden waxing applicators (`used_spatula_waste`)

Include when actual physical separate collection, net mass and verified receiving route match. Otherwise record the mixed outbound stream once. Attached wax is already part of the measured material.

- Selected flow: Separately collected used wooden waxing applicators
- Flow property / unit: Mass / kg
- Amount rule: Attributable quantity per reference flow from cp_spat_waste.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_spat_waste`
- Sources: `healthunit-wax-handling`

###### Separately collected discarded unapplied soft depilatory wax (`discarded_unapplied_wax`)

Use only actual separately discarded pot or prep residue with assigned stock, tared quantity and receiving destination. Keep reusable untouched stock within inventory. Contacted wax or material already measured on strips is not this separate stream.

- Selected flow: Separately collected discarded unapplied soft depilatory wax
- Flow property / unit: Mass / kg
- Amount rule: Attributable quantity per reference flow from cp_wax_waste.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_wax_waste`
- Sources: `healthunit-wax-handling`

###### Salon electric wax warmer transferred to verified electronic waste treatment (`retired_warmer_waste`)

Use if actual retired item and recipient are verified and treatment is outside linked equipment inventory. Allocate same life share when supported. Repair, resale and reuse have separate routes and no assumed material credit.

- Selected flow: Salon electric wax warmer transferred to verified electronic waste treatment
- Flow property / unit: Mass / kg
- Amount rule: Attributable quantity per reference flow from cp_warmer_waste.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_warmer_waste`
- Sources: `pef-physical-allocation`

##### Elementary flows

Add each actual measured exchange in this group as its own flow.

## 7. Allocation and Multifunctionality

| rule_id | Applies to | Rule | Evidence | source_ids |
| --- | --- | --- | --- | --- |
| subdivide_salon_services | prepare_supply, wax_bilateral_area, reset_and_clean, route_residuals | Directly separate actual bilateral lower-leg resources from other leg zones, peel-off wax and unrelated salon services by batch, task, meter, room or separated stock. Include common and bundled support only on a verified physical boundary. Charge direct product or supplier coverage only once. | Actual service menus and tasks, assigned device/room supply, disjoint stock and provider scopes | melatone-lower-leg, lycon-strip-protocol, pef-physical-allocation |
| allocate_warmup_and_supported_duty | warmer_grid, room_grid, hygiene_grid, wax_warmer_asset | Direct meter and dedicated work have priority. Partition common warm-up and holding by validated relevant thermal demand and actual batch duty, such as measured heated load and chamber time where comparable and supported by observed power draw. Split room and hygiene use by matched fixture/task duty with all users included. Keep real closed-hours readiness only for beneficiaries it supports. Avoid using visits or fee to approximate electricity without documented equivalent physical cause. | Warm-up, hold, operating and reset measurements, chamber duty logs, physical shared circuits and all-user comparability | lycon-strip-protocol, pef-physical-allocation |
| allocate_product_and_cleaning | soft_strip_wax, cotton_waxing_strip, wooden_spatula, prewax_cleanser, postwax_oil, couch_paper, hygiene_water, hygiene_detergent, contracted_linen_wash, cleaning_wastewater | Use actual issued and directly used materials first, with same-customer repeated use of a strip linked to one actual strip. Shared stock uses reconciled net issue, documented prep and cleaning batches or measured equivalent duty. Any separate laundry scope, residue mass and water treatment must use actual responsibility. | Supplier receipts and actual product formulation, stock and towel issue/return, applied amounts and water/wash provider measures | melatone-lower-leg, lycon-strip-protocol, lycon-strip-product-summary, healthunit-wax-handling, pef-physical-allocation |
| allocate_aborted_and_changed_jobs | prepare_supply, wax_bilateral_area, completed_bilateral_lower_leg_wax, route_residuals | Include actual directly linked repeat and rejected work and ordinary batch losses for the matched closed comparable service. Cancelled and open work has zero qualifying output until a delivered result meets the gate. Keep independent cancelled activity and other services traceable without allocating it wholesale to successful visits. Reused preparation may shift only when the physical linkage is verified. | Preparation and cancellation records, rework linkage, completion and physical stock evidence | melatone-lower-leg, pef-physical-allocation |
| allocate_warmer_lifetime_and_treatment | wax_warmer_asset, retired_warmer_waste | Apply the actual eligible duty over supported comparable full-life duty for the asset and matched retirement where attributable. Reconcile replacement parts, reusable accessories, and verified actual refurbishing/disposal or supplier scope to the same asset coverage. | Technical life and wear logs, asset docs/parts and receiving scope | lycon-strip-protocol, pef-physical-allocation |

## 8. Foreground Data Collection, Calculation, and Quality Rules

Maintain a non-identifying engagement and service-area record linked to actual device, supplier batch, hygiene, materials and receiving/logistical responsibilities. Reconcile actual quantities and statuses on matched periods and distinguish observed absence, out-of-scope and unknown activity. Record room, heater and actual route comparability separately from the booked time.

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `cp_warm_power` | `prepare_supply` | Delivered grid electricity for warming soft depilatory wax | Wax heater plug meter and cycle log | Warmer or chamber ID, meter scope, kWh readings, actual cold-start, loaded hold, active/idle, other treatments | Measure heater from actual switch-on through shutdown. Subdivide disjoint branches first, then test mode and actual sustained duty attribution. Appointment duration or nameplate does not replace measurement. | kWh | Per measured mode or cycle | Prep, working time and actual attributable end/hold | Dedicated device or declared comparable chamber/submeter | per reference flow | Verified kWh, meter calibration, actual and all-user boundary |
| `cp_room_power` | `prepare_supply` | Delivered grid electricity for attributable waxing room functions | Room circuit scope log | Meter and connected fixtures/zone, total kWh period, actual tasks and service IDs | Subdivide own and shared room operations by physically supported allocated duty. Remove warmer/cleaning branches and included independent supply. | kWh | Per operating period | Use and attributable readiness and reset | Identified salon room and nearby shared boundaries | per reference flow | Meter coverage, all-user scope and compatible rationale |
| `cp_warmer_asset` | `prepare_supply` | Electric thermostatically controlled salon wax warmer | Heater identification and lifecycle record | Item key and model, chamber accessories, accumulated use or service life and actual eligible intervals | Trace actual unit and supported full lifetime duty, including non-wax or other wax routes. Allocate corresponding standby by actual support, and account for bundled parts once. | item | Per identifiable asset and period or documented replacement | Actual served work over verified service life | Wax preparation equipment boundary | per reference flow | Supply record, verified life or bounded proxy and repair/retire scope |
| `cp_wax` | `prepare_supply` | Supplied formulated warm soft strip depilatory wax | Batch weigh-out and supplier record | Product code, batch and supplier, actual packaging/tare, opening clean stock, refill, transfer, end stock and apportioning ID | Weigh net actual wax and compatible containers, account inventory with physical preparation/application and separately sourced rejects. Use supplier form only for the actual supplied formulation. | kg | Per replenishment, issued batch or service change | Preparations, selected service and cleanup closeout | Verified supplier lots and actual salon warmer/dispense route | per reference flow | Matched tare, product documentation and no fixture/packaging double count |
| `cp_strips` | `wax_bilateral_area` | Disposable cotton muslin wax-removal strip | Disposable substrate issue ledger | Fibre grade, issued strip count, dry tare/weight, remaining unused/returned, service and composite waste linkage | Weigh or convert actual issue with independently verified dry unit weight. Distinguish new piece issue from repeated application during the same service. | kg | By job and dry supplied batch | Actual issue, use and comparable net stock | Salon use of actual cotton muslin only | per reference flow | Product identity, stock flow and consistent dry tare |
| `cp_spatula` | `wax_bilateral_area` | Single-use wooden wax applicator supplied for salon treatment | Applicator issue and material record | Actual material, issued count with tare, retained and discarded units, disposable/reusable boundary | Measure actual dry mass of issued wooden pieces and stock discrepancy. Keep reused system and attached wax measured only where it really appears. | kg | By service issue and collection record | Actual qualified and linked incomplete work | Disposable clean stock and used route | per reference flow | Material/dry mass and field use checked |
| `cp_liner` | `wax_bilateral_area` | Disposable paper couch liner for the scoped waxing visit | Couch liner stock and issue record | Actual paper roll or sheets, issue/unused stock and actual gram basis, mixed disposal | Weigh net dry consumed issue and remove remaining usable stock. Record if a reusable cover or purchased bundle replaces this row. | kg | Per supplied issue or day | Actual setup through reset for covered visits | Actual client couch scope | per reference flow | Stock, commodity and waste inclusion evidence |
| `cp_pre` | `wax_bilateral_area` | Water-based pre-wax skin cleanser supplied for bilateral waxing | Pre-wax preparation product record | Formulated SKU and supply source, container/dispense mass and unused returned material | Use actual net consumed water-based cleanser, verified package coverage and independent materials. Exclude complimentary products intended for home sale/use. | kg | By treatment and product batch | Actual attributable preparation | Verified product and mapped stage | per reference flow | Source and net usage match |
| `cp_post` | `wax_bilateral_area` | Post-wax cosmetic finishing oil supplied for the treatment | Finishing oil supply and issue log | Product formulation/lot, actual net use, consumed/residual quantities and package role | Weigh actual dispensed oil and reserve removed/returned stock as evidenced. Distinguish post-wax oil from wipes and other independent beauty services. | kg | By actual issue per treatment | Agreed-area finish and closing | Actual supplied finishing oil | per reference flow | Supplier label, tare/stock and individual duty |
| `cp_completion` | `wax_bilateral_area` | Completed salon depilation of both lower legs with warmed soft wax and separate strips | Agreed area and actual completion record | Visit key, mapped left and right areas/exclusions, method, actual stage completion and approved result/correction | Check both lower legs under the same engagement and record provider and user acceptance or equivalent confirmation. Reconcile canceled, incomplete and linked rework without duplicate output. | item | Per appointment and closure | Actual preparation to completed service and retained linked corrections | Agreed bilateral knee-to-ankle lower leg boundary | per reference flow | Qualified area, scope and delivery matched without personal data disclosure |
| `cp_hygiene_power` | `reset_and_clean` | Delivered grid electricity for disjoint salon hygiene and reset duty | Reset and sanitation power log | Disjoint kWh/circuit, load modes, actual devices and use boundaries, other and supplier scopes | Measure attributable available or active operation under physical scope, cross-check duplicated room/heater and laundry service use. | kWh | Per actual cleanup period and meter interval | Attributed station and tool hygiene through closure | Direct locality and equipment responsibility | per reference flow | Calibrated reading and all supported shared/owned duties |
| `cp_water` | `reset_and_clean` | Mains water used for waxing station and tool hygiene | Water sources and outlet responsibility log | Source and measured net supply, stage fixture and activity, actual water stock and other flows | Measure actual water used in hand/tool reset and cleaning as applicable. Separate facility and contracted service quantities and actual retained/recovered amounts. | m3 | By meter or task-period check | Actual operator hygiene duty and preparations/resets | Disjoint mains supply point and activity | per reference flow | Meter and receiving scope, actual dilution/return checked |
| `cp_detergent` | `reset_and_clean` | Detergent supplied for reusable waxing tool and station cleaning | Hygiene product stock record | Product and grade/active type, dry or as-supplied stock, net used and dilution, supplier scope | Reconcile actual issued detergent to use, segregating disinfectants/solvents and diluted water without overlap. Link true affected surfaces and residual disposal. | kg | Per issue and kit of consumables | Actual tool and station hygiene | Verified hygiene product applied within the declared service | per reference flow | Known product, net basis and environmentally relevant receiving route |
| `cp_linen` | `reset_and_clean` | Contracted aqueous laundering of salon treatment linen on a dry mass basis | External laundry scope and weight ticket | Supplier contract, actual linen type, dry mass, location, signed handoff and included transport/processes | Use actual accepted treatment linen dry-equivalent mass and declared wash boundary. Check separate internal onsite washes or other product streams. | kg | Per accepted laundry transfer or order | Matched waxing preparation and reset allocation period | Actual linked external aqueous laundry service | per reference flow | Receiving identity, supported dry basis and no additional identical laundry utilities |
| `cp_wastewater` | `reset_and_clean` | Salon equipment and fixture washing wastewater transferred to sanitary sewer | Actual wash-liquid and sewer receipt record | Liquid source and actual drain/destination identity, measured net m3 and stock/reuse, separate cleaning chemicals where relevant | Reconcile observed discharge and stock/use, with actual measured receiving/wastewater treatment. Never use a universal supply ratio or drain all wax residuals by assumption. | m3 | Per drain or actual reconciled interval | Comparable actual washing through collected transfer | Declared wastewater outlet and actual recipient | per reference flow | Reconciled measured or documented outlet and compatible treatment scope |
| `cp_strip_waste` | `route_residuals` | Used waxing strips with attached wax and hair transferred as salon waste | Composite strip waste and actual handoff record | Collected substrate, wax/hair combination and wetness, gross/tare/recipient, stock or rejection | Weigh net composite waste and match actual collection stream and handling. Record separately components by stock balance without duplicating outbound waste. | kg | Per bag or weighed receiving batch | Covered actual service and residual transfer or retained stock | Scoped salon and named waste custody boundary | per reference flow | Tare/wet basis, actual receiving evidence and disjoint streams |
| `cp_spat_waste` | `route_residuals` | Separately collected used wooden waxing applicators | Separated applicator mass and transfer record | Actual material, tared used mass and waste sorting, attached wax and receipt | Record distinct stream only when actual receiving was separate. Reconcile within mixed waste otherwise and preserve measured composition evidence. | kg | By actual transfer with site stock | Actual scope through responsible receiving boundary | Actual distinct used wooden waste stream if present | per reference flow | Actual receiving and exclusive mass check |
| `cp_wax_waste` | `route_residuals` | Separately collected discarded unapplied soft depilatory wax | Discarded wax stock and actual outlet record | Product lot, tared unapplied collected quantity, reuse condition, process origin and receiving | Separate verified feedstock stock from actual disposed amount. Exclude already measured attached wax and already transferred or settled quantities. | kg | By stock removal followed by actual custody | Preparation/warm-up to assigned residue and final outlet | Actual unapplied wax residue stream, not hypothetical | per reference flow | Inventory match, tared actual separate mass and verified recipient |
| `cp_warmer_waste` | `route_residuals` | Salon electric wax warmer transferred to verified electronic waste treatment | Retired device scope, weight and handler ticket | Asset identity, actual retired mass, handled parts, material stream and supported life share | Verify actual disaggregated retirement link and scope, keep refurbishing or another life separate, match applicable equipment-use life share. | kg | At each actual equipment transfer | From actual retired unit to verified receiver | Responsible recipient with documented scope | per reference flow | Recipient and achieved duty linked without double count |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| count_valid_bilateral_visits | completed_bilateral_lower_leg_wax | Let N equal the integer count of uniquely completed eligible bilateral engagements in the reconciled cohort. Require covered left and right areas and verified result/acceptance. One planned appointment cannot supply an output if required work remains incomplete. A completed correction to the same service adds only one entry. N must be positive. | Mapped agreed areas, delivery and repeat evidence, actual closed-cohort record | N completed visits or no normalized result | unsd-cpc-depilation, melatone-lower-leg, lycon-strip-protocol |
| normalize_closed_bilateral_service | all inventory rows | Divide the total directly attributed and documented allocated quantity of each physical exchange by N. Include necessary readiness, ordinary matched failures and actual reset or end disposition work. Keep unresolved records and independent cancelled activity separately tracked. No per-visit result when N is zero or inadequate. | Verified attributed amounts, hygiene and failure attribution, measured N and matched closed period | Actual quantity per completed bilateral service | pef-physical-allocation |
| reconcile_device_phase_energy | warmer_grid, room_grid, hygiene_grid | Subtract known direct loads and independently assigned loads from each matched physical measured total. Multiply common remainder by the eligible physical driver over the actual positive all-user total driver on a compatible unit. Preserve measured cold start, active intermittent heating, holding/idle and hygiene readings first. Do not equate clock time with full-power duty or use a generic site overhead. | Actual circuit readings, power and duration by operating mode, verified shared and direct duty/driver histories | Reconciled physical kWh by disjoint phase and covered operation | lycon-strip-protocol, pef-physical-allocation |
| balance_wax_and_solid_residual | soft_strip_wax, cotton_waxing_strip, wooden_spatula, couch_paper, prewax_cleanser, postwax_oil, used_wax_strips, used_spatula_waste, discarded_unapplied_wax | Reconcile opening stock plus actual addition with closing usable inventory, net applied or issued products, actual spill/reject and other transfers. Identify where applied wax was retained on strips or tools, collected separately for disposal after use, remained on substrate or has an unresolved fate. Report actual tared waste streams on declared dry/wet basis including attached wax and hair once. Measure unapplied discard separately only if it leaves as a separate stream. No mass may be assigned two destinations. | Supplier lot and formulation, material issuance/returns, tare and measured masses, occurrence and actual receiving/held stock | Net fresh use plus distinct verified disjoint waste and uncertainty | lycon-strip-product-summary, lycon-strip-protocol, healthunit-wax-handling, pef-physical-allocation |
| reconcile_wash_work | hygiene_water, hygiene_detergent, contracted_linen_wash, cleaning_wastewater | Match actual source and stock of water and detergents, hygiene duty and full purchased laundry physical scope. Reconcile net supply, retained/reused amount and measured wastewater and other actual outlets, leaving any unresolved residual identified. Use actual dry mass of independently sent and received textiles on the provider's basis. Link the actual receiving treatment once. | Cleaning activity, supplies and outlet, returned cloth and supplied laundry coverage, custody | Net hygiene amounts, distinct actual outsourced laundering and receiving streams | healthunit-wax-handling, pef-physical-allocation |
| calculate_asset_and_retirement_share | wax_warmer_asset, retired_warmer_waste | Assign actual eligible comparable warmed/standby duty divided by the identified equipment's positive whole-life duty on the same basis. Multiply the one item and non-overlapping allocable actual retirement burden by this share, then divide by N. Inspect ownership and covered replacement parts, lifespan, retirement/reuse and supplier overlap. | Full-life operating logs, actual equipment bill and component list, verified waste/treatment, eligible duty and N | Normalized tangible asset share and documented actual disposal if separate | lycon-strip-protocol, pef-physical-allocation |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| quality_area_delivery | agreed area and fulfilled service | Trace both lower-leg areas and limitations, matched product and completed outcome. Retain qualifying visits, same-service corrections, canceled and partial work evidence. Stable non-identifying keys are sufficient for reporting. | Salon scope and service logs, actual completion and review |
| quality_heating_and_use | measured equipment and share | Keep power/energy distinct, identify load states and affected trays, actual device and accepted allocation basis, timestamp and other treatments. Do not represent a dose, rate or quality criterion inferred from marketing. | Verified meter and device records, shared scope and actual operating modes |
| quality_materials | supplied items and consumables | Record exact actual supplier/product batches, waste grade/input and mass basis, label formulation where accessible, component packaging boundaries and true issues/returns. Unknown product composition stays explicitly unresolved. | Receipts and supplier disclosures, nominal stock versus tared measured data, composition or product records |
| quality_hygiene_and_fate | actual cleaning, waste or wastewater | Document actual procedure scope, held waste, net masses/volumes, material type, collection path, receiving responsibility and provider overlap. Keep confirmed zero and missing expressly distinct. | Task records, measurement and receiving/custody evidence, outsourced cleaning boundary |

## 9. Validation Rules

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| verify_scope_and_finish | prepare_supply, wax_bilateral_area, completed_bilateral_lower_leg_wax | Verify selected bilateral lower-leg area, warm soft wax and distinct removable strips, completed work and actual delivery. Reject client self-service, independent medical and other body services, cancellations, one-leg or incomplete appointments. Invoice and booking logs alone do not establish delivery. | unsd-cpc-depilation, melatone-lower-leg, lycon-strip-protocol |
| verify_readiness_and_meter | warmer_grid, room_grid, hygiene_grid, wax_warmer_asset | Require actual heater preparation and holding periods, justified direct and common duty, full-user and positive lifecycle denominators. Reject nominal power, menu time or advertised performance as actual electrical quantity. Check matched fixtures and removed duplicate supplier components. | lycon-strip-protocol, pef-physical-allocation |
| verify_product_and_waste | soft_strip_wax, cotton_waxing_strip, wooden_spatula, used_wax_strips, used_spatula_waste, discarded_unapplied_wax, route_residuals | Verify actual supplier identity and net stock and route. Confirm clean stock and used wax/strip/hair measurement boundaries, classified destinations and appropriately matched wet tare where present. Composite streams may not add separate whole strip, wax and spatula outputs that are already included. A supplier name, policy, and public examples do not prove actual local fate. | lycon-strip-product-summary, lycon-strip-protocol, healthunit-wax-handling, pef-physical-allocation |
| verify_cleanup_boundary | reset_and_clean, contracted_linen_wash, cleaning_wastewater, retired_warmer_waste | Check hygiene/utility scope, disjoint actual wash and retirement responsible parties, their physical quantities and separate verified transfer. Require actual destination, held stock or unresolved disposition. | melatone-lower-leg, healthunit-wax-handling, pef-physical-allocation |
| verify_comparable_use | results | Compare only compatible treated areas, wax mode, criteria, cohorts, warm-up/holding, supplier product, conditions, cleaning and actual waste boundaries. Disclose service and coverage limits, physical full-life and common equipment use, and uncertainty. | melatone-lower-leg, lycon-strip-protocol, pef-physical-allocation |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Foreground professional cosmetic depilation of both lower legs with warmed soft wax and separate strips, including attributable preparation and cleanup |
| downstream_use | Use the explicitly traced treatment contribution for comparable salon services with verified actual materials, supply and closure |
| allowed_use | Verified, comparable completed bilateral lower-leg area, warmed soft wax and separate-strip route and physical resource boundaries |
| excluded_use | Medical, client home use, different depilation techniques, other body area or generic appointment, cosmetic performance or regrowth comparison |
| required_metadata | Declared bilateral zone, operator, wax and substrate identities, measured phases, associated tasks and reception, actual waste/outlet or missing information |
| required_quality_disclosure | Formulation and inventory scope, unsupported numbers, direct and shared energy, asset time, closure status and actual/unknown hygiene and material fate |
| update_trigger | Material service area, completion criterion, heater or wax/strips, hygiene and waste destination or better coverage changes |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc-depilation | official_guidance | United Nations Statistics Division, CPC 3.0 Explanatory Notes, 30 June 2025, PDF p. 532 (97220, 97230 and 97290). https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf | Explicit depilation and exclusion of medical treatment, distinguish neighbouring beauty and well-being scopes. |
| melatone-lower-leg | literature | Melatone Salon, “Waxing in Battersea”, half legs, warm or hot wax and hygiene paragraphs. https://www.melatonesalon.co.uk/waxing/ | Actual salon offer includes lower/upper half leg and use of warmed wax removed with separate strips on legs. No sold-service counts or actual heater/consumable amounts. |
| lycon-strip-protocol | handbook | LYCON, “LYCON Waxing Protocol”, wax route and steps 1 and 4. https://lyconusa.com/hardversusstripwax-2/ | Manufacturer distinguishes adjustable electric wax conditioning, separate strip substrate and hard peel-off. No fixed rates, settings, clinical or outcome claims. |
| lycon-strip-product-summary | handbook | LYCON, “LYCON Hot & Strip Wax Product Summary”, PDF p. 1, first product row, LYCOtec White Strip Wax. https://lyconusa.com/wp-content/uploads/2020/08/HotStrip-Wax.pdf | Actual named product and disclosed ingredient examples. No percentage, full formulation, exact salon supply or service consumption inferred. |
| healthunit-wax-handling | official_guidance | Middlesex-London Health Unit, “Waxing/Hair Removal”, PDF p. 1, Protect Your Clients. https://www.healthunit.com/wp-content/uploads/2025/10/waxing.pdf | Operator factsheet supporting differentiation of fresh/handled wax, consumables and work. It is not evidence of UK law, this salon's quantities or actual local receiving treatment. |
| pef-physical-allocation | method_factor | European Commission Recommendation (EU) 2021/2279 corrected consolidated text, Annex I §4.5, PDF pp. 87–88. https://eur-lex.europa.eu/legal-content/EN/TXT/PDF/?uri=CELEX:02021H2279-20211230 | Prefer subdivision and documented physical matching of shared preparation or fixed assets. |
