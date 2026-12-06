---
pcr_id: pcr.business-and-production-services.manufacturing-services-on-physical-inputs-owned-by-others.prepared-meals-and-dishes-manufacturing-services
language: en-US
status: candidate
sync_with: pcr.zh-CN.md
---

# Toll manufacture of jarred vegetable ratatouille

## 1. Scope and Applicability

This PCR covers a separately charged manufacturing service at a fixed food-processing site for one fully cooked, shelf-stable vegetable ratatouille specification packed in sealed glass jars. The principal provides physically traceable fresh vegetables and retains title to the principal vegetable inputs, work in progress and entire finished dish. The processor holds custody and returns the same segregated, lot-identified output to the principal. Verify the owner of each main vegetable, the treatment of processor-supplied minor ingredients and packaging, and the absence of processor title to the complete dish in the executed agreement. Link receipts, withdrawals, production records, release and handoff to the same lot. A booked material credit, a private label, custody or a quotation alone cannot demonstrate eligibility. Reconcile the actual conversion fee to the order, separating freight, raw-material sale and other unrelated charges. [unsd-cpc30-2025]; [bateleur-toll-canning]; [agreste-eapc-2021].

The finished dish combines at least two distinct main vegetables, beyond seasoning, and is manufactured for preserved resale or later use. CPC 3.0 goods subclass 21391 and ISIC Rev. 4 class 1075 establish the dish boundary. The eligible fee-based conversion is a narrower case of CPC 3.0 service subclass 88167 under Division 88. Exclude processor-owned finished goods, basic single-vegetable canning, mixed vegetables preserved without manufacture of a complete cooked dish, raw or fresh-only meal kits, vinegar-pickled vegetables, soup, sauce, dip, reheating only, independent packing, immediate catering, and freight after the release gate. Basic preservation of physical vegetables for a fee belongs to CPC 88130, and standalone soup, condiment or sauce manufacture may fall under 88169 when Division 88 applies. [unsd-cpc30-2025]; [unsd-isic4-1075].

Le Bateleur lists ratatouille, owner-supplied vegetables, a processing quotation and return of the producer’s own lot-marked jars for independent resale. The French Agreste survey distinguishes supplied materials, remunerated subcontracting and marketed production. These sources support the service route. Study applicability and quantities depend on the actual contract, custody ledger, fee and accepted release evidence. [bateleur-toll-canning]; [agreste-eapc-2021]; [laforet-grower-processing].

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | `pcr.business-and-production-services.manufacturing-services-on-physical-inputs-owned-by-others.prepared-meals-and-dishes-manufacturing-services` |
| classification_refs | See the manifest and canonical classification mapping for the reviewed relation. |
| covered_products | Toll manufacture of one fully cooked, shelf-stable vegetable ratatouille in sealed glass jars from traceable principal-owned vegetables. |
| excluded_products | Processor-owned goods, simple vegetable conservation, uncooked kits, soup, sauce, dip, reheating, standalone packing, immediate catering and post-gate freight. |
| representative_product | One cooked, combined vegetable ratatouille specification with at least two distinct main vegetables, accepted already preserved and sealed. |
| production_route | Fixed-site manufacture from segregated raw-vegetable intake through preparation, cooking and combination, preservation, primary packing and accepted release. |
| market_state | Completed service at first accepted factory release, with the principal holding title to the complete matched lot. |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Completion of toll manufacture of a matched lot of one shelf-stable vegetable ratatouille specification in sealed glass jars. |
| How much | Service for 1 kg net accepted finished ratatouille at first factory release. |
| How well | Meets the documented dish, seal, condition and lot acceptance criteria listed in the order, with title and release evidence. |
| How long or cycle | One matched order cohort from intake to first qualified release, with attributable closure of its stock, rework and residual records. |
| reference_flow_link | `ratatouille_service` |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Toll manufacture service for jarred vegetable ratatouille |
| Reference flow property | Mass `93a60a56-a3c8-11da-a746-0800200b9a66` |
| Reference unit group | Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` |
| Reference unit | kg |
| Required qualifiers | site and country; order and run cohort; dish and preservation form; principal and material titles; fee evidence; intake and output lot links; authority and date and ID of first accepted factory release; linked return evidence; tare and net mass and uncertainty; residual coverage and allocation basis |

Net mass includes all food in the accepted sealed jars. Deduct container, closure, label and any other nonfood tare in the measured gross weight. Report the finished dish once in the physical custody ledger. That ledger movement carries no second reference flow or share of service allocation. The two native mass identifiers support the measurement basis. A compatible native manufacturing-service product flow requires separate verification.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| `net_accepted_mass` | Reference product | Mass `93a60a56-a3c8-11da-a746-0800200b9a66` | kg | Use net accepted food mass in the matched lot, calculated from calibrated gross measurements minus documented packaging tare. Keep rejected, held, diverted and unreleased jars out of accepted mass. |
| `tare_by_class` | Gross measurements with container tare | Mass | kg | Measure tare by matched jar and closure class, including labels or outer packaging only if present in the gross measurement. Record the tare sample, scale and uncertainty. Reconcile counted accepted jars by packaging class and sum their measured net mass. |
| `meter_units` | Metered utility quantities | Energy | kWh or MJ | Keep original meter units and reading interval. Where needed report electricity in MJ using 1 kWh = 3.6 MJ, with one quantity carried to the inventory. |
| `water_basis` | Water and wastewater ledger | Volume or mass | m3 or kg | Retain meter basis and units. Use a documented density at the measured condition where converting volume to mass for a balance. Distinguish total supply, water retained in food, reuse, discharge, stock change and water leaving as vapour only when supported. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Identified principal-owned fresh vegetables enter segregated custody at the contracted plant under one order and a separately identified conversion charge. |
| starting_condition_role | Record net materials received as physical custody entries with continuous external title. Keep timing, quantities and stock changes separate from measured consumption. |
| product_classification_scope | Narrower preserved prepared-dish toll manufacture on inputs and output owned by another unit. The physical dish is a vegetable-based prepared dish. |
| recursive_input_rule | Keep matched internal transfers and allowed same-cohort rework in the foreground without a second input or product link. Resolve any separate external operation once at its own boundary and require review before circular or repeated service linking. |
| upstream_dataset_requirement | Identify quantities, source and condition of the actual principal vegetables, separately supplied inputs, packaging, utilities and treatment. Link compatible background supply once, documenting which upstream burdens the service package contains. |
| disclosure | Report the factory gate, accepted cohort, fee and title coverage, site burdens, excluded downstream logistics, remaining stocks, uncertainty and measured or unresolved fates. |

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `eligible_title_fee` | Every modeled order | Require executed processing terms and a conversion charge, evidence for continuous principal title to the main inputs and finished output, traceable receipt and consumption, and authenticated first accepted factory release for the same order. Record subsequent return only as evidence linking the released lot to the principal. Reject mixed, substituted or unidentified principal material cohorts and hold ambiguous output title. | unsd-cpc30-2025; bateleur-toll-canning; agreste-eapc-2021 |
| `physical_process_gate` | Manufacturing foreground | Include attributable receipt, preparation, cooking and combination, preservation, jars and closures, inspection, gate handling, setup, cleanup, cooling, failed attempts and authorized same-cohort rework. End physical inventory at accepted factory release. Link attributable external treatment once and keep post-gate storage, delivery, use and product disposal outside the process. | bateleur-toll-canning; eu-jrc-fdm-2019 |
| `material_and_burdens` | Principal materials and product study link | Record gross receipt net of tare, transfers to production, opening and closing stock and unused returns separately. Include actual vegetable consumption and loss in any linked cradle-to-gate dish study once. Record minor ingredients and packaging from the actual material ledger, irrespective of who supplies them. | agreste-eapc-2021; eu-jrc-fdm-2019 |
| `residual_fates` | Water, rejects and residuals | Keep food preparation residues, failed dish, packaging rejects and discharged wastewater identifiable by fate. Record measured drain and solids transfers, offsite treatment or documented onsite releases at the correct link. Disclose uncertain water and evaporation balances explicitly. Treat circulation and same-cohort recovery as internal. | eu-jrc-fdm-2019 |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| `canning_order` | One ratatouille toll manufacturing order cohort | `required` | Qualifying segregated order from owned-material receipt to first accepted factory release | Fixed-site manufacturing service | 1 kg net accepted dish service at the factory gate |

### Process: One ratatouille toll manufacturing order cohort (`canning_order`)

The cards show individual exchanges that may occur. Verify each against lot records. Add other actual identifiable ingredients, packaging articles, utilities, cleaning products, residuals or elementary releases as separate dataset exchanges with corresponding evidence. Do not infer use or default quantities from the card list. Record stock, internal recirculation and same-cohort rework in the balance. Use measured data for each exchange and normalize to the same accepted net food mass.

#### Inputs

##### Product flows

###### Fresh tomato (`tomato_input`)

The tomato entry identifies the principal’s physical starting material rather than a volumetric or monetary credit.

- Selected flow: Fresh tomato
- Flow property / unit: Mass / kg
- Amount rule: Use net mass issued from the origin-labelled principal lot, with unused stock and returns in the custody ledger.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per 1 kg reference flow
- Basis kind: `reference_flow`
- Evidence kind: `method_formula`
- Sources: bateleur-toll-canning

###### Fresh aubergine (`aubergine_input`)

Trace peel and trim separately when reconciling the net aubergine issued.

- Selected flow: Fresh aubergine
- Flow property / unit: Mass / kg
- Amount rule: Where documented, use the net mass issued from the identified principal lot.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per 1 kg reference flow
- Basis kind: `reference_flow`
- Evidence kind: `method_formula`
- Sources: bateleur-toll-canning

###### Fresh courgette (`courgette_input`)

Bind only the courgette traceable to the manufacturing order and reconcile transfers from storage.

- Selected flow: Fresh courgette
- Flow property / unit: Mass / kg
- Amount rule: Where documented, use the net mass issued from the identified principal lot.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per 1 kg reference flow
- Basis kind: `reference_flow`
- Evidence kind: `method_formula`
- Sources: bateleur-toll-canning

###### Fresh sweet pepper (`pepper_input`)

Keep sweet pepper distinct from seasonings and dried pepper inputs in the lot register.

- Selected flow: Fresh sweet pepper
- Flow property / unit: Mass / kg
- Amount rule: Where documented, use the net mass issued from the identified principal lot.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per 1 kg reference flow
- Basis kind: `reference_flow`
- Evidence kind: `method_formula`
- Sources: bateleur-toll-canning

###### Fresh bulb onion (`onion_input`)

Reconcile any bulb onion held in stock separately from the stock issued into the order.

- Selected flow: Fresh bulb onion
- Flow property / unit: Mass / kg
- Amount rule: Where documented, use the net mass issued from the identified principal lot.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per 1 kg reference flow
- Basis kind: `reference_flow`
- Evidence kind: `method_formula`
- Sources: bateleur-toll-canning

###### Food-grade olive oil (`olive_oil_input`)

Distinguish this food input from nonfood oils or other oils recorded on the actual order.

- Selected flow: Food-grade olive oil
- Flow property / unit: Mass / kg
- Amount rule: Use weighed net issue if recorded for the modeled lot. Keep any other named oil in its own exchange.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per 1 kg reference flow
- Basis kind: `reference_flow`
- Evidence kind: `method_formula`
- Sources: bateleur-toll-canning

###### Food-grade sodium chloride (`salt_input`)

Include independently issued food salt only where recorded as a separate material.

- Selected flow: Food-grade sodium chloride
- Flow property / unit: Mass / kg
- Amount rule: Use weighed net issue where recorded. Keep other recorded minor food components separate.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per 1 kg reference flow
- Basis kind: `reference_flow`
- Evidence kind: `method_formula`
- Sources: bateleur-toll-canning

###### Empty glass food jar (`glass_jar_input`)

The primary container contributes packaging burden, while its mass is deducted from gross output.

- Selected flow: Empty glass food jar
- Flow property / unit: Mass / kg
- Amount rule: Record jar mass consumed, including attributable breakage, using verified issue and return quantities and matched article tare.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per 1 kg reference flow
- Basis kind: `reference_flow`
- Evidence kind: `method_formula`
- Sources: bateleur-toll-canning

###### Steel food-jar closure (`steel_closure_input`)

The closure is a distinct packaging article even when the supplier invoices it with the glass jar.

- Selected flow: Steel food-jar closure
- Flow property / unit: Mass / kg
- Amount rule: Apply only to documented steel closures. Use verified issue, unused return and measured closure mass. A different closure material requires its own exchange.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per 1 kg reference flow
- Basis kind: `reference_flow`
- Evidence kind: `method_formula`
- Sources: bateleur-toll-canning

###### Paper jar label (`paper_label_input`)

Include the label with packaging use and subtract its mass from output only where present in the measured gross.

- Selected flow: Paper jar label
- Flow property / unit: Mass / kg
- Amount rule: Include where verified paper stock crosses the gate as consumed labels and use the matched stock mass.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per 1 kg reference flow
- Basis kind: `reference_flow`
- Evidence kind: `method_formula`
- Sources: bateleur-toll-canning

###### Municipal tap water (`municipal_water_input`)

Keep water entering from the external network distinct from internal recovery and from wastewater.

- Selected flow: Municipal tap water
- Flow property / unit: Volume / m3
- Amount rule: Use attributable metered intake only for this supply type. Record the separation of food-contact, cleaning, and cooling uses where measured, with no second intake for recirculating water.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per 1 kg reference flow
- Basis kind: `reference_flow`
- Evidence kind: `method_formula`
- Sources: eu-jrc-fdm-2019

###### Purchased grid electricity (`grid_electricity_input`)

Count the appropriate imports once, including the verified attributable electrical support loads.

- Selected flow: Purchased grid electricity
- Flow property / unit: Energy / kWh
- Amount rule: Use the attributable imported electricity. Reconcile production, thermal equipment and auxiliaries to mutually exclusive site draw shares.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per 1 kg reference flow
- Basis kind: `reference_flow`
- Evidence kind: `method_formula`
- Sources: eu-jrc-fdm-2019

###### Natural gas at plant inlet (`natural_gas_input`)

This entry covers actual gas supplied at the site inlet. Reconcile attributable burn and documented nonburn losses and fate under calc_process_gas_supply and assign supported combustion emissions separately.

- Selected flow: Natural gas at plant inlet
- Flow property / unit: Volume / m3
- Amount rule: Include when imported for attributable on-site thermal supply. Retain the supplier-meter volume basis and condition, including any documented conversion used by the site.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per 1 kg reference flow
- Basis kind: `reference_flow`
- Evidence kind: `method_formula`
- Sources: eu-jrc-fdm-2019

###### Purchased process steam (`steam_input`)

Record external steam delivery and describe metering and applicable return arrangements when evidenced.

- Selected flow: Purchased process steam
- Flow property / unit: Energy / MJ
- Amount rule: Include delivered heat as steam only where purchased and allocated at the site boundary. Internally generated steam belongs to its generating inputs and is not purchased steam.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per 1 kg reference flow
- Basis kind: `reference_flow`
- Evidence kind: `method_formula`
- Sources: eu-jrc-fdm-2019

###### Sodium hydroxide cleaning solution (`sodium_hydroxide_input`)

Use issue records for this identified site auxiliary, with returns and stock differences reconciled.

- Selected flow: Sodium hydroxide cleaning solution
- Flow property / unit: Mass / kg
- Amount rule: Include only the actual net issue of this purchased cleaning solution where evidenced. Record its documented product identity and mass basis without deriving its composition from assumed use.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per 1 kg reference flow
- Basis kind: `reference_flow`
- Evidence kind: `method_formula`
- Sources: eu-jrc-fdm-2019

#### Outputs

##### Product flows

###### Toll manufacture service for jarred vegetable ratatouille (`ratatouille_service`)

The manufacturing exchange represents a delivered service quantified by the food, excluding packaging mass.

- Selected flow: Toll manufacture service for jarred vegetable ratatouille
- Flow property / unit: Mass / kg
- Amount rule: 1 kg
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per 1 kg reference flow
- Basis kind: `reference_flow`
- Evidence kind: `method_formula`
- Sources: bateleur-toll-canning; agreste-eapc-2021

##### Waste flows

###### Source-separated raw vegetable trim (`vegetable_preparation_residue`)

Document the separated stream and actual receiving operation before choosing a treatment link.

- Selected flow: Source-separated raw vegetable trim
- Flow property / unit: Mass / kg
- Amount rule: Use the measured mass removed from raw vegetable preparation and identified destination. Keep it distinct from rejected cooked dish.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per 1 kg reference flow
- Basis kind: `reference_flow`
- Evidence kind: `method_formula`
- Sources: eu-jrc-fdm-2019

###### Rejected cooked ratatouille waste (`cooked_dish_reject`)

Record only the rejected food removed from the manufacturing cohort, separate from its packaging.

- Selected flow: Rejected cooked ratatouille waste
- Flow property / unit: Mass / kg
- Amount rule: Record separately weighed net cooked food sent to waste, with external or onsite fate identified. Keep authorized same-cohort rework internal.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per 1 kg reference flow
- Basis kind: `reference_flow`
- Evidence kind: `method_formula`
- Sources: eu-jrc-fdm-2019

###### Broken glass jar scrap (`glass_scrap`)

Separate broken or rejected glass from closures, paper and food residues before reporting its fate.

- Selected flow: Broken glass jar scrap
- Flow property / unit: Mass / kg
- Amount rule: Record actual weighed segregated jar glass sent to its identified recovery or treatment destination.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per 1 kg reference flow
- Basis kind: `reference_flow`
- Evidence kind: `method_formula`
- Sources: eu-jrc-fdm-2019

###### Discarded steel jar closure (`steel_closure_scrap`)

Document the actual receipt of the segregated steel stream at the next treatment boundary.

- Selected flow: Discarded steel jar closure
- Flow property / unit: Mass / kg
- Amount rule: Use measured segregated scrap mass and documented receiving route for this material only.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per 1 kg reference flow
- Basis kind: `reference_flow`
- Evidence kind: `method_formula`
- Sources: eu-jrc-fdm-2019

###### Discarded paper jar label (`paper_label_scrap`)

Report this stream only where the packaging ledger or waste record identifies a paper label stream.

- Selected flow: Discarded paper jar label
- Flow property / unit: Mass / kg
- Amount rule: Use measured segregated label scrap mass where demonstrated and preserve the actual route.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per 1 kg reference flow
- Basis kind: `reference_flow`
- Evidence kind: `method_formula`
- Sources: eu-jrc-fdm-2019

###### Food-processing wastewater to treatment (`process_wastewater`)

Identify the receiving treatment plant or facility outlet and retain a confirmed measurement basis.

- Selected flow: Food-processing wastewater to treatment
- Flow property / unit: Volume / m3
- Amount rule: Record the attributable volume sent to the identified receiving treatment process. A direct environmental release requires separate verified elementary flows with receiving compartments.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per 1 kg reference flow
- Basis kind: `reference_flow`
- Evidence kind: `method_formula`
- Sources: eu-jrc-fdm-2019

##### Elementary flows

###### Carbon dioxide, fossil, to air (`fossil_carbon_dioxide`)

Bind the air compartment and inventory evidence for each attributable fossil source. Verify equipment, carbon origin and any common-outlet coverage under calc_process_gas_release.

- Selected flow: Carbon dioxide, fossil, to air
- Flow property / unit: Mass / kg
- Amount rule: Include actual attributable on-site fossil combustion emissions only. Use site measurement or an independently traceable applicable emission calculation. Exclude upstream combustion embedded in purchased utility supply.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per 1 kg reference flow
- Basis kind: `reference_flow`
- Evidence kind: `method_formula`
- Sources: eu-jrc-fdm-2019

###### Methane from onsite process gas firing (`gas_methane_to_air`)

Use measured or source-matched exhaust from actual firing. Track evidenced losses of unburned gas and their fate separately.

- Selected flow: Methane to air
- Flow property / unit: Mass / kg
- Amount rule: Divide the net released mass in kg by the matched cohort's positive first-accepted net food mass.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_actual_process_gas`
- Sources: `epa-ap42-natural-gas-combustion`

###### Nitrous oxide from onsite process gas firing (`gas_nitrous_oxide_to_air`)

Use representative measured N2O or a factor matched to actual device, duty and control. Keep this species distinct from NOx.

- Selected flow: Nitrous oxide to air
- Flow property / unit: Mass / kg
- Amount rule: Divide the net released mass in kg by the matched cohort's positive first-accepted net food mass.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_actual_process_gas`
- Sources: `epa-ap42-natural-gas-combustion`

###### Carbon monoxide from onsite process gas firing (`gas_carbon_monoxide_to_air`)

Include material actual burner release where representative outlet measurements or a compatible factor establish it. Keep cooking and combustion measurements distinct before checking outlet overlap.

- Selected flow: Carbon monoxide to air
- Flow property / unit: Mass / kg
- Amount rule: Divide the net released mass in kg by the matched cohort's positive first-accepted net food mass.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_actual_process_gas`
- Sources: `epa-ap42-natural-gas-combustion`

###### Nitrogen oxides from onsite process gas firing (`gas_nox_to_air`)

Include material actual burner releases with a verified NO2 reporting basis and actual device and control fit.

- Selected flow: Nitrogen oxides as nitrogen dioxide to air
- Flow property / unit: Mass / kg
- Amount rule: Divide the net released mass in kg by the matched cohort's positive first-accepted net food mass.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_actual_process_gas`
- Sources: `epa-ap42-natural-gas-combustion`

## 7. Allocation and Co-product Handling

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `direct_then_shared` | Shared utilities and cleanup | Prefer direct lot or campaign metering and subdivide distinct load and cleaning pools. For each remaining shared pool, use a measured causal driver over every job served during the same period. Suitable drivers include attributable thermal duty for a common heat pool, metered equipment electricity or load-weighted run time for shared electric equipment, and measured cleaning-water volume or cleaning time for comparable cleaning events. Preserve the full pool, total driver, covered cohort and rationale. Use neither sales value nor the manufacturing fee as a utility driver. | eu-jrc-fdm-2019 |
| `disjoint_energy_pools` | Electricity, delivered heat, fuel and cooling | Reconcile submeter shares to plant imports. A submetered cooking or cooling load already in purchased electricity is a share of the same import. Attribute heating fuel and purchased steam to separate imports. Treat on-site steam and recovered heat as internal transfers with their generating inputs allocated once. For shared cooling or heat support, disclose the assigned meter and driver separately. Hold allocation when the pools overlap or the driver has no supporting observations. | eu-jrc-fdm-2019 |
| `failed_work_and_fates` | Unsuccessful work, recoveries and additional outputs | Assign supported setup and failed-attempt inputs and treatment burdens to the eligible order that incurred them. A corrected jar earns accepted mass only at its first authorized conforming release. Document rejection, approved internal rework and treatment fate without separate output credit. Any independently verified valuable co-output needs an explicit ownership, function and allocation decision before association with the service. The returned dish represents physical custody of the service outcome and carries no coproduct allocation. | bateleur-toll-canning; eu-jrc-fdm-2019 |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `cp_order_title` | `canning_order` | Eligibility and custody | Contract, invoice and lot ledger | order and processor ID; actual ingredient owners; custody or ownership clauses for work in progress and output; separate service fee; intake lots; finished lot; release and return IDs | Compare the executed job schedule, conversion invoice, intake, run and return records. Check the rights of both parties and record any eligible ancillary materials separately. | record | per order | Receipt through release and linked return | Named contracted plant | Join one principal and product specification to the exact source and release lots. | Signed agreement, fee reconciliation, receipt and lot genealogy |
| `cp_net_release` | `canning_order` | Accepted output | Acceptance, calibrated scale, packaging tare and release logs | ID; authorization; date; lot; gross mass; packaging class and tare; accepted and rejected jars; correction links | Track each jar or traceable release group to an accepted order lot. Record actual tare, original unit, scale and any documented sampling uncertainty. | kg | per lot | First authorized accepted release | Factory gate | Deduplicate releases, use accepted gross and matching tare, and reconcile accepted jar counts. | Signed release and calibration and tare records |
| `cp_food_stock` | `canning_order` | Food intake and disposition | Batch issues, receipts, stock and dispositions | actual individual ingredient net weights; opening and closing stock; stock IDs; returns; cooking water retained; trim; failed output; rework links and recipients | Reconcile actual receipts, start-of-run issues, internal rework, food leaving the cohort and held stock separately by identity. | kg | per lot and period close | Receipt through reconciliation after release | Segregated production and stock areas | Separate food balance from packaging ledger and track material inputs to all started attempts. | Signed stock checks, calibrated scale, disposition or transfer records |
| `cp_packaging` | `canning_order` | Primary package | Stock, issue and reject ledger | material; article class; tare and counted pieces; beginning and ending stock; returns; rejects; receiving fate | Match packaging article and tare to accepted and rejected batches, and record actual empty spares separately. | kg | per lot and period close | Issue through reconciliation | Production and packing site | Reconcile each article separately and include attributable losses with recorded mass and fate. | Stock sheet, calibrated tare and waste transfer records |
| `cp_metering` | `canning_order` | Utilities and shared pools | Original meter export, equipment and cleanup log | meter ID; source; interval; opening and closing readings; unit; linked operations, shared services and all jobs; driver readings | Match inlet and submeter positions, thermal loads, cooling and electrical uses, and allocate comparable cleaning by measured drivers. | native meter unit | by meter interval and run | Same cohort and shared meter period | Metered facility boundary or documented shared service area | Retain direct readings, allocate remaining disjoint pools and reconcile to parent totals. | Site meter diagram, bills, allocation driver and calibration |
| `cp_fates` | `canning_order` | Water and residual destinations | Meter records, treatment receipts and transfer manifests | inlet and outlet source and quantity; reuse, retained water, loss; named waste stream; receiving site and process; receiving environmental compartment; measured data source | Match the source, meter and fate for each separately identified flow and reconcile with stock and disposition records. | kg or m3 | per event or matched meter interval | Run, cleanup and associated disposal | Site gate and evidenced treatment interfaces | Apply the same covered cohort and avoid adding internal transfers, treated outflows or offsite emissions twice. | Discharge and transfer records, treatment receipt, stated gaps |
| cp_actual_process_gas | canning_order | Actual gas supply, firing and emissions | Supply, meter, equipment and order logs, outlet monitoring or factor record | fuel grade, composition and carbon origin, device and outlet, heat role and cohort, reference gas volume or heating value, actual firing and duty, controls, nonburn fate, species and coverage or factor | Separate direct onsite heat, onsite steam generation and purchased heat. Reconcile burn and nonburn fates by device and interval and match release evidence. | Documented m³ or MJ and released kg | Actual operating and monitoring intervals | Matched accepted cohort, including attributable rework and carryover | Actual heating device and final outlet | per 1 kg reference flow | Gas and firing records, outlet and meter coverage, representative measured release or compatible factor |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `calc_net_food` | Accepted sealed output | M = sum of accepted gross mass minus matching packaging tare. Require M > 0 and deduplicate first release using the lot and release identifier. | Accepted release IDs; calibrated gross weights; measured tare by article class | Accepted net food mass M in kg for the cohort | bateleur-toll-canning |
| `calc_normalize` | Verified foreground exchanges | Report q / M per 1 kg reference flow, where q is the attributable exchange quantity in its documented numerator unit and M is the net accepted output of the same source cohort. | Matched source quantities including failed attempts; disjoint pool shares; accepted output M | One amount per matched exchange per 1 kg reference flow | eu-jrc-fdm-2019 |
| `calc_stock_closure` | Food and packaging | For each identified stock, reconcile opening stock plus receipts against closing stock, net issues and unused outward returns. For manufacture, reconcile net food issues plus separately evidenced water entering the food-side account and opening work in progress against accepted and otherwise released food, held closing work in progress, weighed residues and verified outgoing food-side water or vapour. Separate wash and cooling circuits that do not enter that account. Track each release fate and internal rework once. | Origin-labelled food lots; stock changes; net issues; accepted and other dispositions; independently evidenced water and vapour; losses | Separate stock and wet mass balances and uncertainty, with unexplained residual reported independently | eu-jrc-fdm-2019 |
| `calc_shared_pools` | Shared site meters | For each remaining disjoint shared pool multiply its measured total by job driver divided by the sum of measured drivers for all jobs served. Add separately metered quantities once, on a matched time basis. | Metered total; exclusive direct observations; all contemporaneous driver readings; cohort window; meter boundaries | Attributable actual utility or cleaning pool quantity with evidence | eu-jrc-fdm-2019 |
| calc_process_gas_supply | natural_gas_input; steam_input | On common conditions reconcile opening stock and receipts with actual burn, nonburn paths, other use, returns and ending stock by device. Use burner readings as burned fuel only during evidenced firing with downstream purge, bypass, return and other nonburn fates resolved. Include actual burn and documented attributable losses in gas supply and trace loss fate. Distinguish onsite direct heat and onsite steam generation from purchased steam. Keep onsite steam internal. Attribute under calc_shared_pools. | cp_actual_process_gas; cp_metering; calc_shared_pools | Attributable gas supply volume and actual burn by device | epa-ap42-natural-gas-combustion; eu-jrc-fdm-2019 |
| calc_process_gas_release | Species from actual gas firing | Prefer representative measured mass by species, outlet and interval, or integrate concentration and flow at compatible volume conditions, wet or dry basis and any oxygen correction. For uncovered burning multiply actual fuel burned by the factor applicable to fuel, equipment, duty and controls. Convert to the required standard volume or higher/lower heating value and retain uncertainty. Verify fossil carbon origin and record other evidenced fractions separately. Count common-outlet species once. Use supply-only natural gas background when onsite exhaust is inventoried separately, and keep combustion covered by purchased steam separate. Exclude nonburn losses from combustion estimates. Normalize through calc_normalize with positive M. | cp_actual_process_gas; calc_process_gas_supply; calc_net_food | Attributable kg by actual outlet and substance | epa-ap42-natural-gas-combustion; eu-jrc-fdm-2019 |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| `dq_route_title` | Eligibility and representativeness | Independently verify same-order principal ownership of physical main materials, work in progress and complete finished dish and the separately charged conversion. Match physical lots without substitution. | Executed contract, conversion invoice, receipts, genealogy, authorized release and returned-lot evidence |
| `dq_balance` | Cohort, tare and attribution | Document measurement uncertainty, period, original unit, calibration, tare variation and material-balance residual. Establish the site-specific closure basis before evaluating the residual. A stock or meter difference alone cannot fill an unmeasured exchange. | Scale and meter evidence, stock adjustment ledger, reconciled cohorts and recorded losses |
| `dq_gaps` | Resource and residual coverage | Distinguish measured, calculated, genuinely absent and unresolved exchanges. List material gaps, basis and coverage separately. Public capability, published fees and sector references supply no measurements, universal site range or evidence of the study release. | Period and facility provenance, individual flow and fate records, allocation notes, explicit gap register |

## 9. Validation Rules

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `validate_eligibility` | Scope and contract | Require one predeclared fully cooked, preserved, sealed ratatouille specification with at least two distinct main vegetables and a documented nonprocessor owner of traceable main inputs, work in progress and entire finished lot. Require the matched invoice, segregated principal intake and authorized first release. Reject processor-owned goods, substitution and incompatible product or processing scope. Mark unresolved title, fee or missing release evidence as inconclusive and stop applicability approval. | unsd-cpc30-2025; unsd-isic4-1075; bateleur-toll-canning |
| `validate_denominator` | Reference flow and lot ledger | Verify the sole accepted service reference is positive net kg with measured tare and a unique lot release. Reconcile original and corrected releases, held or rejected quantities, returned stock and authorized rework. Reject a nominal pack weight or gross mass used as the denominator without corresponding measurements. | bateleur-toll-canning |
| `validate_exchange_basis` | Inventory and allocation | Check common cohort, net food denominator, meter coverage and units, and reconciliation of utility partitions and material stock. Require separate measured or supported quantities and identified fates for distinct exchanges. Mark unresolved material residuals or unsupported shared drivers as inconclusive. | eu-jrc-fdm-2019 |
| `validate_dataset_links` | Linking and validation coverage | A native service or exchange UUID requires a verified identity, compatible property and unit basis. Confirm case-specific background links and list checks performed, skipped checks, findings and coverage. Confirm no double counting of the food supply, physically returned product, internal energy or separately modeled treatment. | unsd-cpc30-2025; eu-jrc-fdm-2019 |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Site-specific gate-to-gate foreground manufacturing service with a matched physical lot ledger. |
| downstream_use | Link once to compatible upstream material and utility burdens and attributable residual treatment in a declared wider product study. |
| allowed_use | One contract, declared dish specification, site, time window and verified accepted release cohort. |
| excluded_use | Generic product footprint, processor-owned goods pricing, culinary or food-safety instructions, nutritional claims, and downstream storage, distribution, reheating or use assumptions. |
| required_metadata | Scope, principal and ownership evidence, fee, site and period, input and first release IDs, dish and packaging form, gross and tare evidence, accepted net kg, coverage and disposition. |
| required_quality_disclosure | Original units and conversion, mass and meter reconciliation, uncertainty, allocation drivers, positive and unresolved identities, treatment coverage and data gaps. |
| update_trigger | Change in material or title arrangement, dish specification or preservation form, packaging, gate acceptance, utility configuration, treatment fate or evidence completeness. |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc30-2025 | official_guidance | [UNSD CPC 3.0 Explanatory Notes, pp. 83, 473–475](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf) | Distinguishes owner-material services and goods, vegetable prepared dishes, preservation and adjacent services. |
| unsd-isic4-1075 | official_guidance | [UNSD ISIC Rev. 4, class 1075, p. 92](https://digitallibrary.un.org/record/641645/files/ISIC_Rev_4.pdf?register_download=0) | Preserved cooked dishes with two distinct main ingredients and the immediate consumption exclusion. |
| bateleur-toll-canning | handbook | [Le Bateleur, Travail à façon](https://www.le-bateleur.org/nos-services/travail-a-facon) | First-party vegetable ratatouille route, supplied raw inputs, separately quoted service, return of lot-marked jars and customer commercialization. |
| laforet-grower-processing | handbook | [Conserverie de la Forêt, Transformation à façon](https://conserveriedelaforet.com/offre-maraichers/) | Independent primary provider offer for conversion of growers’ own vegetables and return of finished jars. |
| agreste-eapc-2021 | official_guidance | [Agreste EAPC 2021 IAA questionnaire, p. 2](https://agreste.agriculture.gouv.fr/agreste-web/download/methode/S-EAPC-2021/EAPC_2021_questionnaire_20220201.pdf#page=2) | Definition of physically supplied raw materials and separate remuneration in subcontract manufacture. |
| epa-ap42-natural-gas-combustion | official_guidance | [US EPA AP-42 §1.4, Natural Gas Combustion](https://www.epa.gov/sites/default/files/2020-09/documents/1.4_natural_gas_combustion.pdf), §1.4.3 and Tables 1.4-1 and 1.4-2 | Stationary combustion species and factor bases. Applicability depends on actual heat equipment, duty and controls. |
| eu-jrc-fdm-2019 | official_guidance | [European Commission JRC, Food, Drink and Milk Industries BREF, 2019](https://eippcb.jrc.ec.europa.eu/reference/food-drink-and-milk-industries) | Food manufacture resource accounting, separate energy and water systems and waste and wastewater inventory context. |
