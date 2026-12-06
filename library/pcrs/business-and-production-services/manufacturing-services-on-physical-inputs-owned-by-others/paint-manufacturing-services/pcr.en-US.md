---
pcr_id: pcr.business-and-production-services.manufacturing-services-on-physical-inputs-owned-by-others.paint-manufacturing-services
language: en-US
status: candidate
content_maturity: authored_methodology
sync_with: pcr.zh-CN.md
---

# Toll manufacture of water-based acrylic interior wall paint

## 1. Scope and Applicability

This PCR covers independently charged batch manufacture of one specified grade of ordinary water-based acrylic interior wall paint from the customer's physical lots of prepared acrylic binder, pigment and other principal formulation inputs. The manufacturer takes custody for conversion. The customer retains title to the principal inputs, work in progress and finished bulk paint. The service starts with recorded intake for the order and ends at the first customer-authorized release of a conforming wet bulk batch with traceable net mass at the plant, before retail packing and dispatch. Document the separate conversion fee and the continuous title from intake to release. [unsd-cpc3-2025; csiro-apas-toll-2025]

CPC 3.0 subclass 88425 refers to the Division 88 ownership and fee criteria. ISIC Rev. 4 class 2022 corroborates the manufacturing activity. Own-account paint supply belongs to the paint goods category, CPC 35110. Applying paint to building surfaces belongs to CPC 54730. Treatment or coating of a customer-owned manufactured article is outside this PCR even when it is separately charged. Also exclude binder synthesis, pigment manufacture, separately commissioned formulation development or testing, filling-only work, retail packing, distribution and use, and solvent-based, aerosol, powder, exterior-only, industrial or special protective coatings. Use the order's actual paint grade, use declaration and safety documentation to establish scope. [unsd-cpc3-2025; unsd-isic4-paint; unsd-cpc3-painting]

CSIRO APAS distinguishes customer-supplied materials in toll manufacture from manufacturer-sourced materials in contract manufacture. Acryloc discloses water-based interior paint manufacturing, an acrylic interior wall paint product and a separate toll manufacturing offer. APV confirms customer-supplied materials in its contract manufacturing practice. EMCO's public terms describe receipt and return of customer-supplied or owned material and in-process stock, while their ordinary delivery provisions can transfer title. These sources establish the product and commercial route. An individual eligible order requires its own fee, title, batch and acceptance evidence. [csiro-apas-toll-2025; acryloc-manufacturing; acryloc-interior-paint; apv-customer-stock; emco-toll-terms-2025]

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.manufacturing-services-on-physical-inputs-owned-by-others.paint-manufacturing-services |
| classification_refs | CPC 3.0 88425, narrower coverage of Paint manufacturing services. See the canonical mapping for acceptance. |
| covered_products | Fee-based conversion of customer-owned prepared acrylic binder, pigment and other principal materials to one specified grade of ordinary water-based acrylic interior wall paint. |
| excluded_products | Own-account sale, binder synthesis, pigment manufacture, separate development or testing, filling-only work, retail packing, distribution, applied coatings and other paint types. |
| representative_product | One contracted grade of interior acrylic wall paint released as a wet bulk liquid under a declared grade revision and customer-authorized lot release. |
| production_route | Material intake and identity checks, batch issue, dispersion and blending of prepared inputs, conditional finishing and internal rework, quality inspection and first conforming bulk release. Attribute setup, changeover, cleaning and residual handling to their actual batches. |
| market_state | Completed paid conversion service before dispatch, with accepted bulk paint available to its owner at the plant. |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Complete the contracted manufacture of ordinary water-based acrylic interior wall paint on customer-owned prepared physical inputs. |
| How much | Service for 1 kg net wet paint in the declared grade at first authorized conforming bulk release. |
| How well | Meet the order's approved grade revision and documented release criteria. Retain applicable test methods, conditions, limits and actual results for the agreed checks, such as appearance, viscosity, density or nonvolatile content where required. Record the approving role and release timestamp. |
| How long or cycle | From intake for the order to first conforming plant release of the matched batches. Attribute related cleaning and residuals to their causal events even when handoff evidence arrives later. |
| reference_flow_link | paint_toll_service |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Toll manufacturing service for accepted water-based acrylic interior wall paint |
| Reference flow property | Mass `93a60a56-a3c8-11da-a746-0800200b9a66` |
| Reference unit group | Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` |
| Reference unit | kg |
| Required qualifiers | order and separate service fee; principal input identities and lots; continuous customer title; plant and line; grade and revision; first release test methods and limits; actual results and authorization; unique batches and portions; verified net wet mass and tare records; matched batch cohort and stock period; rework links; cleaning and waste fates; scope of direct releases |

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| accepted_wet_mass | paint_toll_service; accepted_paint_return | Mass `93a60a56-a3c8-11da-a746-0800200b9a66` | kg | Determine Q as total net wet mass of unique first accepted portions. Use a calibrated net reading or paired gross and actual tare readings for the same vessel configuration. Exclude the vessel, held and rejected portions and duplicate authorizations. Keep the as-released water in the wet paint basis. |
| wet_material_basis | material stock, inputs and residuals | Mass `93a60a56-a3c8-11da-a746-0800200b9a66` | kg | Preserve each actual as-received or as-transferred mass and state. Where a non-reference liquid is only metered by volume, retain the measured volume and use a documented representative density at the measurement state when needed for mass closure. Nonvolatile measurements may support a separate check with an explicit test basis. |
| electricity_basis | grid_electricity | Energy | kWh or MJ | Use interval energy readings or documented integrated observations. Keep native units and meter boundaries. Convert 1 kWh to 3.6 MJ once when the target dataset requires it. |
| matched_basis | all inventory rows | Declared exchange property | row unit | Match attributable quantities to the same site, grade, revision and release cohort. Divide each numerator by positive Q once. Throughput, ingredient intake, dry solids, nominal container volume and invoice quantity use distinct bases. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Identified physical customer-owned prepared acrylic binder, pigment and other principal inputs in recorded plant custody for the grade and order. |
| starting_condition_role | foreground_boundary |
| product_classification_scope | Narrower CPC 3.0 paint manufacturing service on the customer's physical inputs, limited to ordinary water-based acrylic interior wall paint released in bulk. |
| recursive_input_rule | Record internal approved rework in the lot and movement ledger and attribute previously incurred work once. A recovered portion from another period carries its source quantities and burdens. An independently produced input uses a verified upstream inventory outside the service unit. |
| upstream_dataset_requirement | Keep physical customer transfers visible. In a combined paint product model, link each externally manufactured input once and add the service's actual resource, control and residual burdens once. Preserve separately linked waste treatment and operator supply data. |
| disclosure | Document the intake and authorized release events, ownership and order charge, specification revision, site and assigned equipment, stock matching, rework, incremental cleaning and actual residual fate. |

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| b_title_and_intake | paint_toll_batch | Verify customer title before intake, during conversion and at release for the principal materials and paint. Match the separately payable conversion service to those same lots. Include receipt checks, in-plant handling and batch preparation. | unsd-cpc3-2025; csiro-apas-toll-2025; emco-toll-terms-2025 |
| b_first_accepted_bulk | paint_toll_batch; paint_toll_service; accepted_paint_return | Include attributable dispersion, blending, any recorded finishing, testing and in-boundary rework through the first measured and authorized conforming bulk release. End regular conversion at the bulk gate. Link downstream packing and distribution to separate activities where required by the product study. | unsd-cpc3-2025; unsd-isic4-paint; acryloc-interior-paint; epa-paint-formulating |
| b_residual_routes | paint_toll_batch | Trace line clearing, spills, routine or changeover cleaning and their residues to the actual causal order or shared campaign. Separate recirculation, collected residue, waste transfer to treatment and direct post-control emission to its receiving compartment. Include attributable onsite treatment where performed. Retain later evidence of offsite handoff with the originating event. | epa-paint-formulating; eu-env-footprint-2021 |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| paint_toll_batch | Toll batch conversion and bulk release | required | One matched site, grade and revision with intake, material, operation, first release, utilities, cleaning and residual evidence. | foreground | paint_toll_service |

### Process: Toll batch conversion and bulk release (`paint_toll_batch`)

Record each actual input, transfer, managed residual and direct environmental emission as a distinct exchange. The conditional cards describe individual possible identities. Use a card only for a matching observed flow and add one atomic exchange for each other actual compound, material, supply or release. Keep operator-supplied aids separate from customer-owned inputs. Use verified absence, uncertain quantity and unresolved fate as distinct states. Record the appropriate flow type and compartment for each evidenced direct emission, with the underlying measurement or incident method. Keep a measured transfer to a sewer or receiver separate from direct emission to the environment.

#### Inputs

##### Product flows

###### Prepared waterborne acrylic polymer dispersion (`acrylic_dispersion_in`)

Use the actual as-supplied dispersion grade and origin lot. Reconcile the whole wet mass and keep the supplier evidence and customer ownership record with the external intake.

- Selected flow: Prepared waterborne acrylic polymer dispersion
- Flow property / unit: Mass / kg
- Amount rule: Attributable measured exchange I_i / Q for the matched release cohort
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: csiro-apas-toll-2025; acryloc-interior-paint

###### Titanium dioxide pigment (`titanium_dioxide_in`)

Use this exchange only if the actual order identifies titanium dioxide pigment. A supplied preparation with another identity requires its own flow. Record measured as-supplied material and verify customer ownership.

- Selected flow: Titanium dioxide pigment
- Flow property / unit: Mass / kg
- Amount rule: Attributable measured exchange I_i / Q for the matched release cohort
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: csiro-apas-toll-2025; epa-paint-formulating

###### Dry ground calcium carbonate paint extender (`ground_calcium_carbonate_extender_in`)

Use where a separately supplied dry ground calcium carbonate grade is actually specified and weighed into the approved water-based acrylic batch. Verify actual dry state, product grade and lot. An aqueous slurry or formulated premix uses its own product identity, with carrier water and mineral recorded as constituents of the same supply.

- Selected flow: Dry ground calcium carbonate paint extender
- Flow property / unit: Mass / kg
- Amount rule: Attributable measured mass I_i / Q for the matched release cohort.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol: `cp_paint_additive_mass`
- Sources: omya-paint-carbonate, dow-flat-acrylic-formulation

###### Eastman Texanol ester alcohol coalescent (`eastman_texanol_coalescent_in`)

Use when the approved batch actually uses separately supplied Eastman Texanol ester alcohol, verified by supplier product label, SDS, lot and net issue. Use the measured as-supplied product mass. A coalescent already contained in the supplied acrylic dispersion or another premix remains a constituent of that material.

- Selected flow: Eastman Texanol ester alcohol coalescent
- Flow property / unit: Mass / kg
- Amount rule: Attributable measured mass I_i / Q for the matched release cohort.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol: `cp_paint_additive_mass`
- Sources: eastman-texanol-tds, dow-flat-acrylic-formulation

###### Dow OROTAN 731DP dispersant (`dow_orotan_731dp_dispersant_in`)

Use only for actual separately supplied, measured OROTAN 731DP used in the approved water-based acrylic batch. Preserve the supplier lot and as-supplied formulation basis. Keep a premix constituent on the premix account, and record a different dispersant only on a row for that verified supplier identity.

- Selected flow: Dow OROTAN 731DP dispersant
- Flow property / unit: Mass / kg
- Amount rule: Attributable measured mass I_i / Q for the matched release cohort.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol: `cp_paint_additive_mass`
- Sources: dow-orotan-731dp, dow-flat-acrylic-formulation

###### Mains water for batch incorporation (`mains_batch_water`)

Use where mains water is actually incorporated and metered or weighed by batch. Distinguish its source, ownership and mass from water arriving in purchased dispersions and from the cleaning circuit.

- Selected flow: Mains water for batch incorporation
- Flow property / unit: Mass / kg
- Amount rule: Attributable measured exchange I_i / Q for the matched release cohort
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: epa-paint-formulating

###### Grid electricity (`grid_electricity`)

Record the verified supply voltage and actual metered energy attributable to the line and its setup, testing, rework, cleaning or treatment. Where grid voltage differs across supplies, record distinct flows rather than mixing supply identities.

- Selected flow: Grid electricity
- Flow property / unit: Energy / kWh
- Amount rule: Attributable measured exchange I_i / Q for the matched release cohort
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: epa-paint-formulating; eu-env-footprint-2021

###### Mains water drawn for equipment washing (`mains_rinse_water`)

Apply to measured external mains water used for cleaning. Use intake once and trace internally reused rinse water by actual movements. Separate a non-mains intake by its verified identity.

- Selected flow: Mains water drawn for equipment washing
- Flow property / unit: Volume / m3
- Amount rule: Attributable measured exchange I_i / Q for the matched release cohort
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: epa-paint-formulating

#### Outputs

##### Product flows

###### Toll manufacturing service for accepted water-based acrylic interior wall paint (`paint_toll_service`)

Record the contracted service as the quantitative reference for accepted bulk mass equivalent. Exclude the service entry from the physical mass balance.

- Selected flow: Toll manufacturing service for accepted water-based acrylic interior wall paint
- Flow property / unit: Mass / kg
- Amount rule: 1 kg
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: unsd-cpc3-2025; csiro-apas-toll-2025

###### Accepted bulk water-based acrylic interior wall paint (`accepted_paint_return`)

Record physically released wet paint ready for return to the customer who already owns it. Retain its batch genealogy and net accepted state in the material account.

- Selected flow: Accepted bulk water-based acrylic interior wall paint
- Flow property / unit: Mass / kg
- Amount rule: Physical accepted net wet mass Q / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: unsd-cpc3-2025; acryloc-interior-paint

###### Prepared waterborne acrylic polymer dispersion (`unused_acrylic_dispersion_return`)

Use for an actual external return of an unused customer-owned dispersion by lot. Treat material held onsite as stock. Give each other material physically returned an individually identified exchange.

- Selected flow: Prepared waterborne acrylic polymer dispersion
- Flow property / unit: Mass / kg
- Amount rule: Attributable measured exchange I_i / Q for the matched release cohort
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: emco-toll-terms-2025; eu-env-footprint-2021

###### Nonconforming bulk water-based acrylic interior wall paint (`offspec_paint_return`)

Use only for a documented external return as customer material, with owner and purpose both confirmed. Exclude the returned nonconforming mass from Q. Link internally transferred material through stock and record discarded paint by its actual waste fate.

- Selected flow: Nonconforming bulk water-based acrylic interior wall paint
- Flow property / unit: Mass / kg
- Amount rule: Attributable measured exchange I_i / Q for the matched release cohort
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: emco-toll-terms-2025; eu-env-footprint-2021

##### Waste flows

###### Water-based acrylic interior wall paint residue for treatment (`paint_residue_waste`)

Use for segregated wet paint residue actually consigned as waste. Retain origin, net mass, waste designation and recipient. Record retained quality samples and material cleared for reuse by observed transfer instead.

- Selected flow: Water-based acrylic interior wall paint residue for treatment
- Flow property / unit: Mass / kg
- Amount rule: Attributable measured exchange I_i / Q for the matched release cohort
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: epa-paint-formulating; eu-env-footprint-2021

###### Acrylic paint equipment washwater sent to treatment (`rinsewater_offsite`)

Record the net volume actually transferred through the first external waste or sewer treatment interface, with destination and observed stream identity. Distinguish materially different untreated and treated streams. Keep water internally reused or retained in the onsite ledger.

- Selected flow: Acrylic paint equipment washwater sent to treatment
- Flow property / unit: Volume / m3
- Amount rule: Attributable measured exchange I_i / Q for the matched release cohort
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: epa-paint-formulating; eu-env-footprint-2021

###### Separately captured calcium carbonate extender waste (`captured_carbonate_extender_waste`)

Use for actual captured dry carbonate extender fines that remain identifiable and are separately weighed and transferred as waste. Keep recovered reusable material in stock and account for mixed captured dust, paint sludge or other combined wastes by their actual identities. Discarded solids do not determine the air release.

- Selected flow: Separately captured calcium carbonate extender waste
- Flow property / unit: Mass / kg
- Amount rule: Attributable measured mass I_i / Q for the matched release cohort.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol: `cp_paint_additive_mass`
- Sources: epa-paint-manufacturing-eiip, omya-paint-carbonate

###### Sludge from onsite acrylic paint washwater treatment (`paint_washwater_sludge`)

Use where recorded onsite washwater treatment creates this residual and the sludge is transferred as waste. Record its measured condition and destination. Reconcile treated water and sludge in the corresponding onsite flow records.

- Selected flow: Sludge from onsite acrylic paint washwater treatment
- Flow property / unit: Mass / kg
- Amount rule: Attributable measured exchange I_i / Q for the matched release cohort
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: epa-paint-formulating; eu-env-footprint-2021

##### Elementary flows

###### Titanium dioxide particulate emitted to air (`titanium_dioxide_air`)

Use when a suitable site test supports independent identification and quantification of titanium dioxide particulate actually crossing to outside air, after control where present. Keep any captured material and separately measured total particulate traceable. An unclosed balance or titanium content alone does not establish a titanium dioxide release or its size fraction.

- Selected flow: Titanium dioxide particulate emitted to air
- Flow property / unit: Mass / kg
- Amount rule: Attributable measured exchange I_i / Q for the matched release cohort
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol: `cp_paint_air_release`
- Sources: epa-paint-formulating; eu-env-footprint-2021

###### Calcium carbonate particulate from paint charging to air (`calcium_carbonate_extender_to_air`)

Use when measured outlet particulate from actual use of dry calcium carbonate is chemically identified and quantified on the relevant post-control exterior-air basis. Keep captured material, measured bulk particulate and actual fractions distinguishable in the ledger. Use a particle-size basis only when established by the outlet test.

- Selected flow: Calcium carbonate particulate from paint charging to air
- Flow property / unit: Mass / kg
- Amount rule: Attributable measured mass I_i / Q for the matched release cohort.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol: `cp_paint_air_release`
- Sources: omya-paint-carbonate, us-epa-filterable-pm-method-5

###### Texanol ester alcohol compound to air (`texanol_ester_alcohol_to_air`)

Use only for actual quantified release of the ester alcohol represented by CAS 25265-77-4 from matched in-boundary work. Confirm the analytical identity, covered forms and sampling suitability under actual conditions. An ingredient mass, SDS, formulation fraction or total VOC measurement is insufficient to specify or quantify this release.

- Selected flow: Texanol ester alcohol compound to air
- Flow property / unit: Mass / kg
- Amount rule: Attributable measured mass I_i / Q for the matched release cohort.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol: `cp_paint_air_release`
- Sources: eastman-texanol-tds, eastman-texanol-cas, epa-paint-manufacturing-eiip

## 7. Allocation and Co-product Handling

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| a_direct_shared | Resources and shared treatment or cleanup | Assign direct readings and actual cleanup to the responsible batch or order. Use measured branch demand or substantiated physical load and duty for jointly used equipment and measure shared water and treatment on an attributable volume, load or event basis suited to the actual mechanism. Reconcile the shares to the same meter or mass total, identify idle and nonproduction periods and document uncertainty and sensitivity. | epa-paint-formulating; eu-env-footprint-2021 |
| a_stock_rework | Campaigns, rework and failed batches | Match rework authorization and movement from donor to recipient. Carry the associated burden once, add the new processing burden and cancel internal movement in the external balance. Assign failed batch work and residuals to the causal order, keeping held stock burdens with the stock and carrying traceable portions across periods. When a matched cohort has zero accepted mass, record its incurred burdens and retain the causal link without calculating a per-kg result. | eu-env-footprint-2021 |
| a_title_fate | Conversion service, customer material and waste | Record the accepted paint and other customer material returns as custody transfers with actual mass. Assign the conversion burdens to the service. Maintain the returned paint as the physical output in the combined customer product account, with a single linkage to the service and each upstream material. Where an independently useful co-product is documented, subdivide first and justify any necessary allocation by causal relationship. Model residual treatment by observed fate and substantiate any separately claimed recovery benefit. | unsd-cpc3-2025; csiro-apas-toll-2025; emco-toll-terms-2025; eu-env-footprint-2021 |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

Join the standalone site ledgers on facility, line, order, grade revision, batch, linked portion or movement, and relevant interval. Maintain a reviewable link to protected material and quantity records through stable identifiers.

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_order_title | paint_toll_batch | Service charge and physical title | Order and custody register | site, order, fee line, parties and title terms, grade revision, principal items, supplier lots, intake and release references | Verify signed terms and separately identified service fee against the receipt, issue, work-in-progress and release records for the same contract | record | each order and ownership or custody event | intake through first conforming release and recorded transfers | named site and order | Join fee, title and lot events by unique order and material key and retain all custody changes | executed terms or order and fee evidence with a reviewable material trail |
| cp_release_mass | paint_toll_batch | Accepted net wet bulk paint Q | Batch release and weighing register | batch and portion, approved revision, required quality methods and limits, actual results, approver, release time, calibration and scale IDs, gross, matched tare or measured net | Match the calibrated scale or vessel record for each portion to its first authorized conforming release and verify parent and split portion references | kg | each weighed portion and release | first release of the matched cohort with links to holds, retries and prior periods | named site and bulk release point | Sum the net wet masses of uniquely accepted physical portions | calibration, raw weighing, quality record, authorization and duplicate check |
| cp_material | paint_toll_batch | External inputs, stock, returns and internal rework | Material movement and stock ledger | flow identity, supplier lot, owner, batch, net mass and state, stock location, opening and closing stock, parent and destination, authorization and rejected quantity | Reconcile calibrated intake, issue, return and stock records. Record authorized donor and recipient movements with linked batch keys and actual measured quantities | kg | each movement and stock cut | matched batches with opening and closing inventory and traceable cross-period movements | in-scope storage, line and transfer points | Reconcile per material and lot, cancelling internal movements in external totals and carrying tracked stock between periods | source and receiver trace, scale data, stocktake and stock burden register |
| cp_power | paint_toll_batch | Conversion and ancillary electricity | Meter and operation register | meter, unit, timestamp, interval energy or load trace, state, order, shared branch and users, meter checks and gaps | Match calibrated submeters or documented load observations to the operating log. Subdivide shared demand using synchronized physical measures | kWh or MJ | per recorded interval and state | matched operations including setup, testing, rework and cleaning | supply meter, line and attributable common plant | Sum direct and shared cohort energy, reconciling to the supply meter including excluded or idle loads | calibration, meter resets, overlap and complete interval checks |
| cp_water_cleaning | paint_toll_batch | Added water, rinse intake and onsite treatment resources | Water, cleanup and treatment register | supply and meter, batches and cleaning events, use point, timestamps, external intake, internal reuse, held liquid, outflow, treatment loads and supplies | Cross-check intake meters or separately weighed volumes against distinct batch and rinse records. Trace measured recirculation, attributable treatment and actual outlet routing | recorded mass, volume or resource unit | each issue, rinse, meter interval and treatment event | matched production and cleaning, including related after-release residual handling | line, cleanup, internal treatment and first physical outlet | Sum external input by identity and purpose without overlap. Attribute shared utilities and treatment using substantiated loads | meter checks, cleanup logs, water routing and treatment operating evidence |
| cp_paint_additive_mass | paint_toll_batch | Separate actual additive issues and measured captured carbonate | Approved recipe, supplier and stock records, calibrated mass and actual fate | Batch and approved revision, product state, supplier and lot, title, measured net issue or return, recovered and held mass, captured-only fraction and actual waste receipt | Reconcile separately issued as-supplied mass and usable returns to actual batch use and closing stock. Confirm a captured waste by measurement and first receiver. Keep embedded premix constituents and reused solids in their respective formulation and stock accounts. | kg | Each issue, capture, return, stock check and final material handoff | Matched first accepted batch and associated material fate window | Raw material stock, batch station, collection and documented first recipient | per 1 kg reference flow | Approved exact formulation, calibrated weights and tare, supplier lot and fate evidence |
| cp_paint_air_release | paint_toll_batch | Actual dry-charge particles and identified process chemicals reaching air | Batch and extraction logs, source-test report and capture measurements | Batch and approved recipe revision, material label and SDS, actual dry charging, vessel state or exposed transfer, source and atmosphere exit, capture and control state, control or bypass interval, measured species, phase or size fraction, concentration, matched gas volume and gas basis, detection limits and recovered mass | Match the actual charging, mixing, tinting or transfer state to its exit. Use a suitable outlet or fugitive method and independently confirm the identified substance and fraction. Retain captured mass, actual transfer and reuse separately. Keep total readings as evidence only where individual compound identity remains unresolved. | kg, mg/m3, gas m3, h | Each applicable source, representative mode, test and matched interval | Accepted paint batch cohort and attributable startup, cleanup or rework within the declared gate | Converter boundary, actual source and air outlet, and captured material stock point | per 1 kg reference flow | Recipe and lot coverage, actual control and flow match, valid species and fraction test, detection limits and custody |
| cp_paint_direct_water | paint_toll_batch | Actual direct water discharge distinct from transferred washwater | On-site treatment, outlet meter and laboratory records | Treatment boundary, source batches and other co-users, water reuse and stock, actual outlet and receiving compartment, discharge volume and interval, analytical substance, phase or fraction, original unit and assay basis, detection limits, off-site treatment receiver | Use compatible representative sample and actual external discharge volume for each eligible substance. Reconcile mixed flows with evidenced site source allocation and measured treatment, and retain separate sludge, washwater transfer and reusable liquid records. | kg, mg/L, m3 | Each actual discharge and matching sample interval or event | Matched cleaning and treatment contributing to the same accepted production cohort | Actual in-boundary receiving-water outlet and separate technosphere handoff points | per 1 kg reference flow | Verified sample and outlet, compatible measured quantity, analyte support, assignment and fate |
| cp_fate | paint_toll_batch | Returns, waste and direct releases | Residual, incident and destination ledger | origin, flow, mass or volume, condition, contained and released portions, recipient or compartment, treatment route, measured concentrations where relevant, sampling basis, uncertainties | Trace each event to stock, actual transfer receipt or measured incident and outlet record. Use compatible time and volume when calculating an observed substance load | kg or m3 | each transfer, treatment, discharge or incident | all attributable events, retaining source-batch links for later handoff | process, storage, capture, onsite treatment and first outside destination | Sum by identity and actual fate, avoiding duplication among captured, internally recovered, transferred and emitted material | calibrated weighing or volume, manifests, site measurements and recipient evidence |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| calc_release_q | paint_toll_service; accepted_paint_return | Q = sum of unique first-authorized conforming net wet bulk paint portions, measured directly or by matched gross less tare in kg. Exclude unresolved, held or rejected portions and duplicate releases. Require positive Q for normalization. | cp_order_title; cp_release_mass | Accepted net wet mass Q | unsd-cpc3-2025; csiro-apas-toll-2025 |
| calc_wet_closure | Physical paint and plant material accounts | Compare external inputs plus opening stock with accepted paint, other outgoing material, managed residuals, evidenced releases and closing stock on compatible wet bases. Close cleaning water and treatment streams with measured storage, reuse and outputs within their declared circuit. Cancel internal movements and count water in the correct measured stream. Document the remaining difference and uncertainty as unresolved where its fate has no evidence. | cp_material; cp_release_mass; cp_water_cleaning; cp_fate | Reconciled physical quantities and disclosed unexplained difference | epa-paint-formulating; eu-env-footprint-2021 |
| calc_shared_load | grid_electricity; shared cleaning or treatment | Add separately metered batch loads and the attributable shares of each shared interval. Check that the shares including excluded users and idle loads reconcile to the observed total on the same basis. Carry existing stock burdens by traceable movement and assign newly incurred work once. | cp_order_title; cp_material; cp_power; cp_water_cleaning; cp_fate | Attributable quantities by order and release cohort | eu-env-footprint-2021 |
| calc_paint_air_release | titanium_dioxide_air, calcium_carbonate_extender_to_air, texanol_ester_alcohol_to_air and each other supported identified air release | Use a directly measured mass or sum independently identified concentration in mg/m3 times actual discharged m3 over matched operating periods and compatible gas conditions. Multiply by 10^-6 to obtain kg. Confirm the appropriate specific chemical or particulate method for the actual phase and sensitivity. Use post-control or independently measured diffuse release. Keep recovered or captured mass, bulk measurements and overlapping constituent results traceable without modeling the same mass twice. No input-split assumption or total VOC result can provide a named emitted amount. Divide the matched quantity by positive Q. | cp_paint_air_release, cp_material, cp_fate, calc_release_q | kg of separately identified released substance per reference flow | epa-paint-manufacturing-eiip, us-epa-filterable-pm-method-5 |
| calc_paint_direct_water | Actual supported direct water constituents | For each actual water crossing use measured substance mass or sum representative outlet concentration times actual discharge volume over compatible intervals. For mg/L and m3 use 10^-3 kg per product of the recorded units. Preserve the analytical and compartment basis. Report external wastewater treatment transfers, treatment sludge and reuse on their own evidence. Assign only the evidenced batch share and divide by positive Q. | cp_paint_direct_water, cp_water_cleaning, cp_fate, calc_release_q | kg of each evidenced discharged substance per reference flow | epa-paint-formulating, eu-env-footprint-2021 |
| calc_per_kg | all inventory rows | Divide the attributable quantity I_i for each exchange by the same positive release mass Q. The accepted physical return is Q / Q and the corresponding reference service is 1 kg. Exclude the service entry from physical balances. Maintain the native units of each numerator and disclose any measured conversion basis. | cp_release_mass; cp_material; cp_power; cp_water_cleaning; cp_fate | Each exchange per 1 kg reference flow | unsd-cpc3-2025; eu-env-footprint-2021 |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_contract | Eligibility, custody and lot trace | Demonstrate the separate fee and continuous customer title to identified principal materials and output. Match conversion to the declared grade, revision, line and site. | executed terms, fee record, receipt, stock records and first authorized release |
| dq_release | Accepted reference quantity | Confirm unique accepted portion keys and net wet mass in kg, with traceable scale state and actual acceptance. Resolve split lots, repeat authorizations and unmatched tare before assigning Q. | release sign-off, measured quality records, eligible portion register and calibration |
| dq_closed_ledger | Physical material and cleanup | Check opening and closing stock, failed and reworked batches, external supply, water reuse and the actual fate of residuals. Investigate discrepancies against measurement and stock uncertainty. | linked batch and movement records, meter reconciliation, residual records and uncertainty assessment |
| dq_exchange_support | Native identity and evidence coverage | Verify the actual service flow and compatible native mass property and unit, each material or energy flow identity and each waste or emission type, quantity and destination. Quantify coverage and gaps and retain controlled reviewer access. Mark unresolved site data explicitly. | native flow records, observed measurements and coverage and provenance registers |

## 9. Validation Rules

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| v_toll_scope | order, title and manufacturing boundary | Check the separate conversion fee, identifiable customer-owned physical inputs, and customer title throughout to the approved bulk output. Reject merchant supply, supplier-owned principal feed, blending after the release gate, applied paint or a different coating grade or route. | unsd-cpc3-2025; unsd-isic4-paint; csiro-apas-toll-2025; emco-toll-terms-2025 |
| v_release_basis | paint_toll_service; accepted_paint_return | Check the unique 1 kg service reference and reconcile the positive denominator to matched first conforming releases on measured net wet basis. Flag repeats, unmatched tare, rejected or held portions, inconsistent scope and missing actual acceptance evidence. | unsd-cpc3-2025; eu-env-footprint-2021 |
| v_material_and_fate | material, water and residual accounts | Verify closed scope and time for each material and cleaning balance and retain rework links, recorded uncertainty and actual fate. Distinguish direct releases from managed residuals. Report material missing evidence or a quantity or fate with unresolved attribution as a gap. | epa-paint-formulating; eu-env-footprint-2021 |
| v_paint_formulation_and_release | Actual additive inputs, atmosphere and water fates | Verify actual separately issued formulation inputs, retained constituents and first accepted wet mass. Match any release to the declared stage, real environmental crossing and independently quantified analyte and measured fraction, including control or treatment status. Keep captured and recirculated materials, sludge and wastewater transfers distinct from water or air release. Preserve measurement gaps and unresolved fractions explicitly. | dow-flat-acrylic-formulation, epa-paint-manufacturing-eiip, epa-paint-formulating |
| v_shared_and_native | utilities and exchange identity | Verify physical allocation, coverage and no duplicated background or treatment linking. Require verified compatible native flow, property and unit identities before claiming usable native input, and check that each applicable exchange uses the matched denominator. | eu-env-footprint-2021 |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Candidate gate-to-gate description for converting customer inputs into one accepted grade of bulk wet paint on a site-specific fee basis, per kg of net accepted paint. |
| downstream_use | Link the verified service to the same customer and grade, maintaining separate physical custody flows and complete single-counted material and conversion burdens in the customer product system. |
| allowed_use | Matching contract, site, grade, revision, compatible production route, release state and reporting cohort supported by actual measured foreground evidence. |
| excluded_use | Merchant paint sales, other coatings, product certification, application and lifetime comparisons, environmental release permissions and generic plant or national average inputs. |
| required_metadata | Title and charge records, batch and release genealogy, meter and mass basis, linked cross-period stock, acceptance evidence, shared allocation, waste fate and exchange identities. |
| required_quality_disclosure | Missing site quantities and uncertain fate, measured coverage and allocation sensitivity, measurement uncertainty, native flow identity gaps and confidentiality constraints on traceability. Public evidence supplies context without transferable quantities or ranges. |
| update_trigger | Change to customer material or ownership, grade revision, acceptance or weighing basis, site, conversion route, meter or water boundaries, residual destination or native flow binding. |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-2025 | official_guidance | [UN Statistics Division, CPC 3.0 Explanatory Notes, 30 June 2025, pp. 473 and 478](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf) | Division 88 outsourced manufacturing ownership and fee conditions and subclass 88425. |
| unsd-isic4-paint | official_guidance | [UN Statistics Division, ISIC Rev. 4 class 2022](https://unstats.un.org/unsd/classifications/Econ/Detail/EN/27/2022) | Paint manufacturing activity and distinction from upstream pigment manufacture. |
| unsd-cpc3-painting | official_guidance | [UN Statistics Division, CPC 3.0 subclass 54730](https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/54730) | Separate building painting and application services. |
| csiro-apas-toll-2025 | official_guidance | [CSIRO APAS, AP-D001 V19, 21 July 2025, p. 2](https://vs.csiro.au/apas/wp-content/uploads/sites/2/2021/04/AP-D001-V19.pdf) | Toll manufacture with physical materials from the customer for a fee, distinguished from manufacturer-sourced materials. |
| acryloc-manufacturing | literature | [Acryloc, Company Profile](https://acryloc.com.au/about-us/) | Actual water-based interior coatings production and a separate commercial toll manufacture offer. |
| acryloc-interior-paint | literature | [Acryloc, House Paints, Interior Wall Paints](https://acryloc.com.au/house-paints/) | Acrylic interior wall paint as a commercial product family. |
| apv-customer-stock | literature | [APV Engineered Coatings, FAQs, contract manufacturing](https://www.apvcoatings.com/faqs/) | Commercial customer-supplied physical raw material practice for coatings. |
| emco-toll-terms-2025 | literature | [EMCO and EMCO-Inortech Terms and Conditions, rev. 22 January 2025, clauses 4, 8(a) and 8(f)](https://www.emcochem.com/wp-content/uploads/2024/04/EMCO-and-EMCO-Inortech-TCs-of-Sale-English-and-French-eff.-04.02.2024.pdf) | Public mixed commercial terms for customer-supplied material and return of owned material or work in progress, and a separate delivery title provision. |
| omya-paint-carbonate | literature | [Omya, Opacity Toolkit, p. 6, mineral solutions](https://www.omya.com/content/dam/omya/global/global/language-masters/en/files/products-and-solutions/building-and-construction/OMYA_Opacity_toolkit_brochure_11_2025_EN_Digital.pdf.coredownload.pdf#page=6) | Supplier technical evidence of dry ground calcium carbonate and distinct slurry products for water-based interior paint. |
| dow-flat-acrylic-formulation | literature | [Dow, PRIMAL AC-261AN acrylic emulsion, Rev. 2, F-261AN-15 flat white starting formulation, p. 1](https://fr.scribd.com/document/952599784/883-00281-01-Primal-Ac-261an-Dcm-Apr-Fx-Flat-White-Paint-en-1) | Manufacturer-authored example documents ground calcium carbonate, Texanol and OROTAN 731DP in a water-based acrylic paint starting formulation. Use actual job records for material and quantity selection. |
| dow-orotan-731dp | literature | [Dow, OROTAN 731DP product description](https://www.dow.com/en-us/pdp.orotan-731dp-dispersant.136898z.html) | Manufacturer identifies the actual dispersant product and its chemical class. |
| eastman-texanol-tds | literature | [Eastman, Texanol Ester Alcohol technical data sheet](https://productcatalog.eastman.com/tds/ProdDatasheet.aspx?product=71000148) | Manufacturer confirms the coalescent product and its use in interior latex paints, with physical properties relevant to test suitability. |
| eastman-texanol-cas | literature | [Eastman, Texanol ester alcohol identity, Table 3, p. 4](https://www.eastman.com/content/dam/eastman/corporate/en/literature/a/agc18279.pdf#page=4) | Manufacturer maps the product name to CAS 25265-77-4. The other uses and regulatory context are irrelevant to the paint route. |
| epa-paint-manufacturing-eiip | official_guidance | [US EPA, EIIP, Chapter 8, §§2.2 and 4.4, surface evaporation and coating manufacturing sources](https://19january2021snapshot.epa.gov/sites/static/files/2015-08/documents/ii08_feb2005.pdf#page=50) | Supports separately identified process and actual chemical conditions for mixing and exposed transfer pathways. Solvent examples do not establish this service's releases. |
| us-epa-filterable-pm-method-5 | official_guidance | [US EPA, Method 5, §§1–2](https://www.epa.gov/sites/default/files/2021-05/documents/method_5_-_2020_12_07_0.pdf) | Example of a measured filterable outlet fraction. The actual chemical species requires separate characterization. |
| epa-paint-formulating | official_guidance | [US EPA, Paint Formulating Effluent Guidelines, industry description](https://www.epa.gov/eg/paint-formulating-effluent-guidelines) | Water-based batch manufacture, cleaning and distinction between direct and indirect discharge routes. |
| eu-env-footprint-2021 | method_factor | [European Commission Recommendation (EU) 2021/2279, Annex I, sections 4.5 and 4.6](https://eur-lex.europa.eu/eli/reco/2021/2279/2021-12-30/eng) | General inventory quality, subdivision and physical allocation principles. |
