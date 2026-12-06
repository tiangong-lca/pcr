---
pcr_id: pcr.business-and-production-services.manufacturing-services-on-physical-inputs-owned-by-others.soft-drink-manufacturing-services
language: en-US
status: candidate
sync_with: pcr.zh-CN.md
---

# Contract manufacture of carbonated soft drinks in finished PET bottles

## 1. Scope and Applicability

Use this PCR when a provider charges for blending a customer's ready-to-dose beverage ingredients, carbonating the blend, and filling and closing finished, externally made single-use PET bottles on one line. The customer owns the ingredients, primary packaging and resulting drink throughout the covered transformation. Confirm title and release terms from the actual contract and lot-level receipts and issues. A brand, invoice label or provider custody alone cannot establish ownership. Include the line's acceptance checks and attributable cleaning and losses through documented release and availability for customer pickup at the provider gate.

The route excludes bottling, capping or labelling an already manufactured drink as a standalone service, own-account beverage manufacture, still drinks, juice and nectar manufacture, bottled water, alcoholic beverages, onsite PET preform blow moulding, and container or syrup manufacture upstream of the starting condition. Exclude external freight, distribution, consumption and packaging end of life. This subset falls under CPC 3.0 subclass 88184 by the Division 88 fee and ownership condition. CPC 85400 covers packaging-only contracts and explicitly excludes packaging that includes conversion of customer-owned materials into a different product, including mixing water and concentrate into soft drinks.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.manufacturing-services-on-physical-inputs-owned-by-others.soft-drink-manufacturing-services |
| classification_refs | CPC 3.0 Soft drink manufacturing services, narrower route under subclass 88184 |
| covered_products | Toll conversion of customer-owned ready-to-dose ingredients into a nonalcoholic carbonated soft drink filled and closed in externally manufactured finished PET bottles |
| excluded_products | Packing-only services, own-account beverage goods, still drinks, juice and nectar, bottled water, alcoholic beverages, preform blowing and other container routes |
| representative_product | Contract carbonated soft drink manufacturing service measured by accepted net beverage volume |
| production_route | Receive and issue lots, blend ready-to-dose ingredients, carbonate the finished blend, prepare externally made bottles, fill, close, check and release, and account for line cleaning and residuals |
| market_state | Accepted, closed and lot-identified drink at the provider gate under customer title, with a separately documented manufacturing fee |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Perform fee-based blending, carbonation, filling, closure and release of a customer-owned carbonated soft drink in finished PET bottles |
| How much | Service for 1 m3 net liquid beverage accepted at the provider release gate, measured at the declared temperature and carbonation state |
| How well | Released lots satisfy the contract's formula and carbonation specification, fill and closure integrity criteria, and applicable site quality and hygiene release plan |
| How long or cycle | A matched site, line, recipe and package cohort over a stated reporting period with closed lot dispositions, including attributable startup, interruptions, failed runs, rework, changeovers, cleaning and closeout |
| reference_flow_link | `soft_drink_manufacturing_service` |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Contract carbonated soft drink manufacturing service in finished PET bottles |
| Reference flow property | Volume `93a60a56-a3c8-22da-a746-0800200c9a66` |
| Reference unit group | Units of volume `93a60a57-a3c8-12da-a746-0800200c9a66` |
| Reference unit | m3 |
| Required qualifiers | customer title for ingredients and primary packaging and drink; fee and gate terms; site and line and period; formula class and batch identifiers; carbonation target and measurement basis; finished PET container format and closure; release specifications and disposition; net accepted liquid quantity and its temperature and carbonation state and measurement method; attributable utility and cleaning boundaries and residual destinations |

Declare the qualifiers in foreground metadata or linked records. The liquid volume measures the completed service. The filled bottles that change custody are a physical transfer to their owner and do not create a second quantitative reference or an allocation credit.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| `reference_volume` | reference product | Volume `93a60a56-a3c8-22da-a746-0800200c9a66` | m3 | Use calibrated measurements of the liquid content of accepted, closed lots at a common declared temperature and carbonation basis. Exclude bottle and closure, headspace gas, nominal capacity, samples removed from sale, unreleased bottles and rejects. Convert litres to cubic metres by dividing by 1000. |
| `released_lot_volume` | accepted closed lots | Volume | m3 | Multiply reconciled accepted count in each represented lot stratum by a calibrated and documented mean net liquid volume from a representative fill measurement at the declared state. Sum the stratum results. When deriving volume from corrected net liquid mass, divide by the measured liquid density for the same formula, temperature and carbonation state in compatible units. Preserve tare and headspace corrections, sampling coverage and uncertainty. If a method alters the carbonation state, verify the conversion back to the declared state or report the resulting gap. Never substitute label volume or water density. |
| `matched_denominator` | all inventory rows | Volume | m3 | Divide row totals attributable to the matched cohort by its strictly positive accepted net beverage volume. For cohorts with no accepted volume, preserve failure loads and trace them to the same order or justified production pool before reporting; report a gap if attribution cannot be established. |
| `composition_basis` | syrup, dissolved carbon dioxide and cleaning chemicals | Mass | kg | Distinguish delivered product or solution mass from active ingredient mass. Retain actual concentration where used to derive an active amount. Track carbonation gas charged, retained and vented independently with a recorded balance and gas origin. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Released-for-use, customer-owned recipe ingredients and finished PET bottles with identified lots, plus the corresponding closures and any labels, received at the provider's line custody point |
| starting_condition_role | Custody transfer and opening condition for the provider's service inventory |
| product_classification_scope | Fee-based manufacture on customer-owned physical inputs with continued customer title to the drink and primary packages |
| recursive_input_rule | Track customer-owned inputs and actual physical return separately from the service exchange. Keep within-line blend transfers and authorized rework internal and prevent a recursive link to the service itself. |
| upstream_dataset_requirement | Link applicable supplies and residue treatment attributable to the provider. Give the customer measured quantities and ownership tags for ingredient and package upstream linkage once in a separate finished-drink model. |
| disclosure | Report site, line, custody and release gates, timing, empty-bottle sourcing, utility and treatment responsibilities, and the location of upstream burdens assigned to customer materials. |

### Boundary Rules

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `boundary_title` | contract eligibility | Verify title to all recipe material and primary packages before use and continuity of title through release. Include externally made bottles; a plant that blows preforms for this cohort is outside the route. A packaging-only order that receives a finished drink is classified separately from conversion. | `unsd-cpc-3-2025`, `ec-jrc-food-emas-2018` |
| `boundary_line` | provider foreground | Include the scoped receipt and staging, blending, carbonation, any attributable cooling and compressed-air demand, bottle preparation, filling, capping, labelling where used, verification, release and short in-facility staging to release. Include starts, idle time attributable to the run, failures and cleaning. Treat line-internal circulations as internal and account once for each external utility supply. | `ec-jrc-food-emas-2018`, `ec-jrc-fdm-bref-2019` |
| `boundary_upstream` | provider supplies and customer material | Account for provider-purchased utilities, cleaning agents, actual ancillary materials and attributable third-party treatment. Record actual supplier and quantity for customer ingredients and finished packages at custody and reconcile physical return. Retain the owner-side upstream material and primary-packaging inventory where it can be linked once in a finished-goods model; state any gap. Keep external transport and downstream activity outside this service dataset. | `unsd-cpc-3-2025`, `ec-jrc-food-emas-2018` |
| `boundary_outlets` | gas, rejects and wastewater | Trace product, opening and closing hold-up, vented gas, rejects, rinser wastewater and cleaning streams to their documented fates. If streams combine, retain identifiable branch quantities where measured, then account for the combined outlet and treatment once. A transfer to sewer or treatment is distinct from a direct environmental discharge. | `ec-jrc-food-emas-2018`, `ec-jrc-fdm-bref-2019` |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| `blend_fill_release` | Custody, blending, carbonation, filling and release | `required` | Every scoped order on the assigned line | Material conversion, finished-bottle filling, verification and service gate | 1 m3 reference flow |
| `line_cleaning` | Attributable line cleaning and effluent handling | `required` | All recorded cycles and wet-cleaning tasks serving the cohort | Cleaning-in-place (CIP), cleaning supplies and the documented effluent route | 1 m3 reference flow |

The cards identify individual exchanges. Add a separate actual flow for each material, utility, residue or emission absent from the cards. Optional exchanges require evidence of use and actual identity. Retain evidence of non-occurrence separately from a missing observation. Do not treat a separate measurement of an internal stream as an additional external exchange.

### Process: Custody, blending, carbonation, filling and release (`blend_fill_release`)

#### Inputs

##### Product flows

###### Municipal drinking water (`ingredient_water`)

Measure ready-to-dose municipal water issued under the customer's title at the contract interface. Use a dedicated meter or reconciled tank issue, independent of rinse and cleaning water. Use the actual source identity if another eligible drinking-water source is documented.

- Selected flow: Municipal drinking water
- Flow property / unit: Volume / m3
- Amount rule: Attributable cohort total divided by accepted net beverage volume
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 m3 reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `unsd-cpc-3-2025`, `ec-jrc-food-emas-2018`, `ec-jrc-fdm-bref-2019`

###### Formulated liquid soft drink syrup (`recipe_syrup`)

Use lot actuals from calibrated weigh or issue records for the customer's ready-to-dose syrup. If the recipe calls for separate ingredients, identify and record each actual ingredient independently; do not expand the syrup into its upstream recipe within the provider exchange.

- Selected flow: Formulated liquid soft drink syrup
- Flow property / unit: Mass / kg
- Amount rule: Attributable cohort total divided by accepted net beverage volume
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 m3 reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `unsd-cpc-3-2025`, `ec-jrc-food-emas-2018`, `ec-jrc-fdm-bref-2019`

###### Food-grade carbon dioxide (`carbonation_co2`)

Measure food-grade CO2 issued to the line under the customer's title from flow or stock records and retain its origin. Reconcile gas charged to product, vent and stock change; gas purchased as a product and any air emission are distinct exchanges.

- Selected flow: Food-grade carbon dioxide
- Flow property / unit: Mass / kg
- Amount rule: Attributable cohort total divided by accepted net beverage volume
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 m3 reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `unsd-cpc-3-2025`, `ec-jrc-food-emas-2018`, `ec-jrc-fdm-bref-2019`

###### Finished single-use PET bottle (`pet_bottle`)

Use issued customer bottle counts by SKU reconciled to stocks, returns and defects, and calibrated component mass by bottle lot. The provider receives externally made bottles.

- Selected flow: Finished single-use PET bottle
- Flow property / unit: Mass / kg
- Amount rule: Attributable cohort total divided by accepted net beverage volume
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 m3 reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `unsd-cpc-3-2025`, `ec-jrc-food-emas-2018`, `ec-jrc-fdm-bref-2019`

###### HDPE screw cap (`hdpe_closure`)

Use verified closure specification and issue counts with measured cap mass. Record a distinct component identity if another actual material is used.

- Selected flow: HDPE screw cap
- Flow property / unit: Mass / kg
- Amount rule: Attributable cohort total divided by accepted net beverage volume
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 m3 reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `unsd-cpc-3-2025`, `ec-jrc-food-emas-2018`, `ec-jrc-fdm-bref-2019`

###### Polypropylene label (`polypropylene_label`)

Include when the line applies this label. Measure issue less documented stock return, and use a representative measured label mass for counts. Declare other actual labelling materials separately.

- Selected flow: Polypropylene label
- Flow property / unit: Mass / kg
- Amount rule: Attributable cohort total divided by accepted net beverage volume
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 m3 reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `unsd-cpc-3-2025`, `ec-jrc-food-emas-2018`, `ec-jrc-fdm-bref-2019`

###### Treated supply water for bottle rinsing (`bottle_rinse_water`)

Use measured fresh bottle rinser input if the line uses a wet rinse. Track reused water internally and meter freshwater separately from ingredient and CIP water.

- Selected flow: Treated supply water for bottle rinsing
- Flow property / unit: Volume / m3
- Amount rule: Attributable cohort total divided by accepted net beverage volume
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 m3 reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `ec-jrc-food-emas-2018`, `ec-jrc-fdm-bref-2019`

###### Low-voltage electricity (`line_electricity`)

Use line and auxiliary metering for blending, carbonation, filling and release. Include onsite chiller and compressor electricity where attributable and exclude it from separately purchased air or cooling burdens. Replace the supply identity if site evidence shows a different voltage.

- Selected flow: Low-voltage electricity
- Flow property / unit: Energy / kWh
- Amount rule: Attributable cohort total divided by accepted net beverage volume
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 m3 reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `ec-jrc-food-emas-2018`, `ec-jrc-fdm-bref-2019`

###### Purchased compressed air (`purchased_compressed_air`)

Include only for externally supplied air. Record consumption at declared pressure and temperature and the measured equivalent on a common supplier basis before aggregation. Track onsite compression using its actual inputs.

- Selected flow: Purchased compressed air
- Flow property / unit: Volume / m3
- Amount rule: Attributable cohort total divided by accepted net beverage volume
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 m3 reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `ec-jrc-food-emas-2018`, `ec-jrc-fdm-bref-2019`

###### Purchased cooling energy (`purchased_cooling`)

Include only for externally delivered cooling. Use a supplier heat meter or an independently reconciled delivery calculation and record the metering interface, without duplicating onsite electricity.

- Selected flow: Purchased cooling energy
- Flow property / unit: Energy / MJ
- Amount rule: Attributable cohort total divided by accepted net beverage volume
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 m3 reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `ec-jrc-food-emas-2018`, `ec-jrc-fdm-bref-2019`

#### Outputs

##### Product flows

###### Contract carbonated soft drink manufacturing service in finished PET bottles (`soft_drink_manufacturing_service`)

The sole quantitative reference is the service for the declared accepted net volume.

- Selected flow: Contract carbonated soft drink manufacturing service in finished PET bottles
- Flow property / unit: Volume / m3
- Amount rule: 1 m3
- Value mode: Fixed value (`fixed_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 m3 reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `unsd-cpc-3-2025`, `ec-jrc-food-emas-2018`, `ec-jrc-fdm-bref-2019`

###### Released carbonated soft drink in sealed PET bottles (`bottled_drink_custody_return`)

Record the physical return under customer title with accepted package counts and separate component quantities attached to the same lot. The exchange amount is net liquid volume; its accompanying package records do not create additional packaged-product exchanges.

- Selected flow: Released carbonated soft drink in sealed PET bottles
- Flow property / unit: Volume / m3
- Amount rule: Attributable cohort total divided by accepted net beverage volume
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 m3 reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `unsd-cpc-3-2025`, `ec-jrc-food-emas-2018`, `ec-jrc-fdm-bref-2019`

###### Unused finished single-use PET bottle (`unused_pet_bottle_return`)

When unused bottles physically return to customer custody, record them from a signed return and actual count with matched component mass. Reconcile other unused material returns as individual transfers when they occur.

- Selected flow: Unused finished single-use PET bottle
- Flow property / unit: Mass / kg
- Amount rule: Attributable cohort total divided by accepted net beverage volume
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 m3 reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `unsd-cpc-3-2025`, `ec-jrc-food-emas-2018`, `ec-jrc-fdm-bref-2019`

##### Waste flows

###### Discarded off-specification carbonated soft drink (`discarded_beverage`)

Use measured net liquid from a segregated disposal transfer after rework decisions. If routed to wastewater, account at the actual outlet and retain the line loss as an internal record.

- Selected flow: Discarded off-specification carbonated soft drink
- Flow property / unit: Mass / kg
- Amount rule: Attributable cohort total divided by accepted net beverage volume
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 m3 reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `ec-jrc-food-emas-2018`, `ec-jrc-fdm-bref-2019`

###### Discarded PET bottle (`discarded_pet_bottle`)

Measure dry, separated bottle rejects sent to a documented receiver. If a filled reject is treated intact, identify the actual composite disposal flow and keep measured liquid and components in the balance without booking them again as outputs.

- Selected flow: Discarded PET bottle
- Flow property / unit: Mass / kg
- Amount rule: Attributable cohort total divided by accepted net beverage volume
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 m3 reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `ec-jrc-food-emas-2018`, `ec-jrc-fdm-bref-2019`

###### Discarded HDPE screw cap (`discarded_hdpe_closure`)

Measure separate discarded HDPE caps using waste weighing or count and measured component mass. Preserve actual fate and exclude any caps already included in an intact reject flow.

- Selected flow: Discarded HDPE screw cap
- Flow property / unit: Mass / kg
- Amount rule: Attributable cohort total divided by accepted net beverage volume
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 m3 reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `ec-jrc-food-emas-2018`, `ec-jrc-fdm-bref-2019`

###### Discarded polypropylene bottle labels (`discarded_pp_labels`)

Record identified polypropylene labels separately dispatched for waste treatment, including verified loose setup or cut rejects. Track retained, reused or returned material separately. Keep labels on intact rejects in their existing disposition.

- Selected flow: Discarded polypropylene bottle labels
- Flow property / unit: Mass / kg
- Amount rule: Divide attributable net kg by positive accepted net beverage volume for the matched cohort.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 m3 reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `label_discard_records`
- Sources: `lebal-beverage-opp-labeling`

###### Bottle-rinse wastewater for treatment (`bottle_rinse_effluent`)

Record the volume and receiver where discharged separately; when combined, preserve the branch evidence and book only the final treatment transfer.

- Selected flow: Bottle-rinse wastewater for treatment
- Flow property / unit: Volume / m3
- Amount rule: Attributable cohort total divided by accepted net beverage volume
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 m3 reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `ec-jrc-food-emas-2018`, `ec-jrc-fdm-bref-2019`

##### Elementary flows

###### Carbon dioxide to air from beverage carbonation (`vented_co2`)

Record evidenced purges and other direct releases from the line using measured or reconciled gas balances with origin and uncertainty. Exclude CO2 retained in product or contained in other documented outgoing streams. Do not convert an unresolved balance difference to a confirmed release.

- Selected flow: Carbon dioxide to air from beverage carbonation
- Flow property / unit: Mass / kg
- Amount rule: Attributable cohort total divided by accepted net beverage volume
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 m3 reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `ec-jrc-food-emas-2018`, `ec-jrc-fdm-bref-2019`

### Process: Attributable line cleaning and effluent handling (`line_cleaning`)

#### Inputs

##### Product flows

###### Supply water for CIP makeup (`cip_makeup_water`)

Use fresh water entering the scoped CIP circuits, measured at the intake or by accounted cycle totals. Do not add recirculated solution to freshwater intake.

- Selected flow: Supply water for CIP makeup
- Flow property / unit: Volume / m3
- Amount rule: Attributable cohort total divided by accepted net beverage volume
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 m3 reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `ec-jrc-food-emas-2018`, `ec-jrc-fdm-bref-2019`

###### Aqueous sodium hydroxide cleaning solution (`cip_caustic`)

When used, retain the actual solution issue quantity and concentration. Include fresh replenishment and do not repeat the reused charge at each circulation.

- Selected flow: Aqueous sodium hydroxide cleaning solution
- Flow property / unit: Mass / kg
- Amount rule: Attributable cohort total divided by accepted net beverage volume
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 m3 reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `ec-jrc-food-emas-2018`, `ec-jrc-fdm-bref-2019`

###### Peracetic acid disinfectant solution (`cip_peracetic`)

If used, retain the delivered formulation, its dose and active concentration. Record the actual separate chemical identity if the plant uses another disinfectant instead.

- Selected flow: Peracetic acid disinfectant solution
- Flow property / unit: Mass / kg
- Amount rule: Attributable cohort total divided by accepted net beverage volume
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 m3 reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `ec-jrc-food-emas-2018`, `ec-jrc-fdm-bref-2019`

###### Low-voltage electricity (`cip_electricity`)

Use pump, controls and electric heating attributable to the cleaning cycle when metered or equivalently evidenced. Remove duplication if the line meter already covers cleaning.

- Selected flow: Low-voltage electricity
- Flow property / unit: Energy / kWh
- Amount rule: Attributable cohort total divided by accepted net beverage volume
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 m3 reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `ec-jrc-food-emas-2018`, `ec-jrc-fdm-bref-2019`

###### Delivered steam for CIP heating (`cip_delivered_steam`)

Include externally delivered steam when used. Record actual delivered energy from metering or documented steam and condensate conditions. For actual onsite gas heat use cip_gas_supply_balance and retain internally generated steam as an internal transfer.

- Selected flow: Delivered steam for CIP heating
- Flow property / unit: Energy / MJ
- Amount rule: Attributable cohort total divided by accepted net beverage volume
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 m3 reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `ec-jrc-food-emas-2018`, `ec-jrc-fdm-bref-2019`

###### Pipeline natural gas for onsite CIP heat (`cip_pipeline_natural_gas`)

Include when actual pipeline gas supplies in-scope CIP heat, directly or through onsite steam. Include documented attributable nonburn losses in supply. Verify the actual device, gas grade and heating-value basis.

- Selected flow: Pipeline natural gas
- Flow property / unit: Energy / MJ
- Amount rule: Divide attributable gas supply MJ by positive accepted net beverage volume for the matched cohort.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 m3 reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cip_actual_gas_firing`
- Sources: `epa-ap42-natural-gas-combustion`; `ec-jrc-fdm-bref-2019`

#### Outputs

##### Waste flows

###### Soft-drink-rich first-rinse wastewater for treatment (`product_rich_first_rinse`)

Measure separately routed first rinse at its transfer, including matched flow evidence and destination. If it joins the CIP outlet, retain it as a branch record and book the combined stream once.

- Selected flow: Soft-drink-rich first-rinse wastewater for treatment
- Flow property / unit: Volume / m3
- Amount rule: Attributable cohort total divided by accepted net beverage volume
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 m3 reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `ec-jrc-food-emas-2018`, `ec-jrc-fdm-bref-2019`

###### Spent CIP wastewater for treatment (`cip_effluent`)

Use the actual measured discharge to sewer or treatment with its routing and measured characteristics. Document any combined inlet streams; do not book them twice. For any direct final environmental discharge, add the verified individual environmental releases at the actual outlet.

- Selected flow: Spent CIP wastewater for treatment
- Flow property / unit: Volume / m3
- Amount rule: Attributable cohort total divided by accepted net beverage volume
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 m3 reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `ec-jrc-food-emas-2018`, `ec-jrc-fdm-bref-2019`

##### Elementary flows

###### Fossil carbon dioxide from onsite CIP gas firing (`cip_gas_fossil_co2`)

Use actual monitored or source-matched combustion emissions with evidenced fossil origin. Keep carbonation releases in the separate gas account.

- Selected flow: Fossil carbon dioxide to air
- Flow property / unit: Mass / kg
- Amount rule: Divide attributable net kg by positive accepted net beverage volume for the matched cohort.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 m3 reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cip_actual_gas_firing`
- Sources: `epa-ap42-natural-gas-combustion`

###### Methane from onsite CIP gas firing (`cip_gas_methane`)

Use actual firing exhaust measurements or a compatible source factor. Track evidenced unburned gas losses and fate separately.

- Selected flow: Methane to air
- Flow property / unit: Mass / kg
- Amount rule: Divide attributable net kg by positive accepted net beverage volume for the matched cohort.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 m3 reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cip_actual_gas_firing`
- Sources: `epa-ap42-natural-gas-combustion`

###### Nitrous oxide from onsite CIP gas firing (`cip_gas_nitrous_oxide`)

Use actual representative N2O measurement or a factor matched to the device, fuel, duty and controls. Keep this species separate from nitrogen oxides.

- Selected flow: Nitrous oxide to air
- Flow property / unit: Mass / kg
- Amount rule: Divide attributable net kg by positive accepted net beverage volume for the matched cohort.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 m3 reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cip_actual_gas_firing`
- Sources: `epa-ap42-natural-gas-combustion`

## 7. Allocation and Co-product Handling

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `allocate_meter_first` | shared line, cooling and compressed air | Prefer physical subdivision and attributable submeter readings or measured batch demand. Reconcile shared meter totals before allocating the balance using a documented causal driver, such as measured load and runtime for a shared electrical circuit or delivered air volume on a consistent pressure basis for compressed air. Include attributable starts and stoppages. If a fallback uses occupied line time, establish comparable loads, disclose the bound and test sensitivity. | `ec-jrc-food-emas-2018`, `ec-jrc-fdm-bref-2019` |
| `allocate_cleaning` | shared CIP and changeovers | Assign dedicated cycles directly. For a shared cycle split actual stage utilities by documented circuit service and measured evidence of attributable cleaning demand. Include order-specific changeovers based on the actual trigger. Reconcile assigned totals and leave unsupported contributions visible as gaps. | `ec-jrc-food-emas-2018`, `ec-jrc-fdm-bref-2019` |
| `allocate_rework` | rework and failed lots | Keep same-cohort rework internal and count final accepted volume once. Track original material, added utility and residual exit. Record cross-cohort rework explicitly as a measured internal transfer with a single burden assignment; identify and investigate unreconciled transfers. Include failed lot processing and attributed treatment in the covered service numerator. | `ec-jrc-food-emas-2018`, `ec-jrc-fdm-bref-2019` |
| `allocate_residuals` | customer goods, rejects and recycling | Recognize one service reference. Return of customer-owned drink or unused material does not earn a co-product credit. Treat documented discard or recycling as its actual waste route without an automatic substitution credit. If a genuinely marketed secondary product is documented, disclose it and require a separately justified multifunctionality method before comparison. Do not allocate by beverage sales price or contract fee. | `unsd-cpc-3-2025`, `ec-jrc-fdm-bref-2019` |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

Maintain these standalone ledgers for the same cohort. Attach original records or traceable record keys, capture frequency and calibration status, and retain measured and estimated quantities with separate provenance. The ledger keys index foreground evidence.

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `release_and_custody` | `blend_fill_release` | Service reference and customer material custody | Contract, lot custody, quality release and fill measurement records | Signed contract and fee terms, material and packaging ownership, incoming and issued lot keys, package format, final QA release status and date, accepted count, sample plan, calibrated net fill, volume basis and uncertainty, and, when applicable, net liquid mass, tare, headspace correction and matched liquid density. | Link contract and custody records to signed QA release by order and lot. Sample net fill with calibrated equipment on the declared temperature and carbonation basis. | Accepted bottle count and m3 net liquid. Retain raw fill and, where applicable, mass and density units. | Each order, lot and disposition, with fill measurements according to the lot sampling plan | Stated reporting period for the matched cohort, from receipt through final disposition | Declared provider, line, custody point and release gate | Reconcile bottle counts to signed release and sum measured accepted net volume by lot stratum on the common declared basis. Retain held, sample, reject and rework dispositions separately. | Signed contract and release, traceable lot keys, sampling plan, instrument calibration and fill measurement uncertainty |
| `material_balance` | `blend_fill_release` | Ingredients, packaging, carbonation gas, returns and rework | Formula, issue, stock, return, reject and rework records | Formula identifier, ingredient masses or traceable volumes, gas delivered and inventoried, packaging issued, PET bottle and closure counts, labels used, opening and closing stocks, return tickets, reject quantities and measured rework transfers. | Match issues, returns and measured transfers to the ingredient or component and batch. Track CO2 from receipt and inventory through use and documented fate. | kg or m3 as applicable for measured material quantity, kg CO2, and component counts where recorded | Each issued recipe or packaging lot and each charge, return or exit | Matched cohort, including opening and closing stocks for the reporting period | Declared provider and assigned line, including customer material stock and issue records | Reconcile quantities by ingredient or packaging component and batch. Retain a separate CO2 balance showing gas in product, vent, inventory and unresolved remainder. | Traceable formula and inventory records, return tickets, reject and rework measurements, and documented balance differences |
| `utilities_and_cleaning` | `line_cleaning` | Line and cleaning utilities, cleaning supplies and effluent routing | Line, chiller, compressor, water and CIP logs | Timestamped line, chiller and compressor readings, meter bounds, energy carrier and units, run and idle times, water circuit totals, CIP cycle and phases, fresh water, reuse, each chemical's supply identity, solution mass and active concentration, and effluent routing. | Take time-linked readings at the identified meters and record supplies, reuse and routing by water circuit and CIP stage. Record purchased or internally generated utility supply. | m3 water or compressed air, kWh electricity, MJ cooling or steam, kg cleaning solution, and recorded concentration and time units | Each line shift, cleaning cycle and attributable shared utility period | Matched reporting period covering operation, attributable idle time and cleaning | Assigned line and cleaning circuits, with attributable shared utility meters and physical meter bounds | Separate ingredient, rinser and CIP water. Reconcile submeters to parent meters, assign shared quantities on the documented attribution basis, and account for purchased and internally generated utilities once. | Timestamped readings, meter bounds and calibration, CIP stage records, chemical supply identity and submeter reconciliation |
| `residue_and_release` | `line_cleaning` | Rejects, wastewater transfers and measured releases from the production line and cleaning circuits | Reject and transfer logs, outlet metering and discharge or vent evidence | Root lot and reason, separated beverage and packaging weights, destination and treatment evidence, measurement and composition of product-rich first rinse, later CIP effluent and rinser drainage, sewer or outfall metering, and actual discharge analyses or vent evidence. | Trace each reject or transfer to its originating lot and documented destination. Tag branches, measure the outlet and retain analyses or vent evidence for actual releases. | kg for weighed residues and vented CO2, m3 for wastewater, and reported concentration units for analyses | Each reject event or transfer and each monitored outfall measurement | Matched reporting interval for the cohort and its attributable transfers and releases | Declared line and cleaning circuits through their documented sewer, treatment, outfall or vent interfaces | Reconcile labelled branches to the final outlet for mixed streams and count the combined outlet once. Keep measured release linked to its documented destination. | Lot and reason records, weights and meter readings, destination and treatment records, and matching analyses or vent evidence |
| label_discard_records | blend_fill_release | Separately discarded polypropylene labels | Specification, issue, weighing and receiving records | label lot and verified substrate, issues, fitted use, returns, stock, attachment to whole rejects, separate waste, receiver and date, distinct core or liner | Reconcile and weigh net labels or use a matched lot count and measured unit mass. Verify discard state and handoff. | kg or verified count and unit mass | Each issue, return and dispatch | Accepted cohort and carryover | Labelling operation, stores and waste exit | per 1 m3 reference flow | Lot, material specification, net mass and actual fate |
| cip_actual_gas_firing | line_cleaning | Actual CIP gas supply, firing and release | Supply, meter, equipment and CIP logs and measured release or factor documentation | heating device and outlet, gas grade, composition and carbon origin, meter conditions and heating basis, active firing, duty, controls, nonburn fates, CIP cohort and coverage, measured species or factor class | Reconcile heat attribution, actual burn and nonburn fates. Separate onsite and purchased steam and match actual release evidence. | MJ or documented reference m³ and kg emitted | Each actual operating and monitoring interval | Matched production, CIP and traceable carryover | Actual heat equipment and outlet serving CIP | per 1 m3 reference flow | Supply and firing, meter and coverage evidence and applicable measurements or factors |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `accepted_volume_total` | accepted liquid denominator | Sum accepted bottle counts by lot stratum multiplied by their representative calibrated net liquid fill on a common declared temperature and carbonation basis; convert to m3. Where net fill derives from mass, use matching liquid density and retain measurement and sampling uncertainty. | accepted bottle counts; measured mean liquid fill; declared temperature and carbonation state; matched density where needed | accepted net beverage volume in m3 | `ec-jrc-food-emas-2018`, `ec-jrc-fdm-bref-2019`, `nist-hb133-2026` |
| `service_intensity` | all inventory rows | For each exchange divide its attributable cohort amount by the strictly positive accepted net beverage volume in m3, after lot reconciliation and any supported sharing of measured utility or cleanout. Keep each exchange's numerator unit. | attributable exchange totals; accepted net beverage volume in m3 | exchange amount per 1 m3 reference flow | `ec-jrc-food-emas-2018`, `ec-jrc-fdm-bref-2019` |
| `effluent_load` | measured direct discharge | Derive a constituent mass only when a representative concentration and a matching measured discharge volume support it. Preserve time matching, units, destination and the uncertainty of the concentration and flow measurements. | discharge volume; representative constituent concentration; routing and measurement evidence | constituent mass at the documented outlet | `ec-jrc-fdm-bref-2019` |
| label_waste_fate | discarded_pp_labels | Reconcile matched label issues to fitted use, returns, ending stock, separately discarded labels and labels attached to whole rejects. For separate physical dispatch use measured net mass or verified lot count times measured net unit mass, excluding distinct cores and liners. Keep the measured whole-reject treatment amount intact when its labels already follow that route. Normalize under service_intensity by positive accepted net beverage volume for the same cohort. | label_discard_records; material_balance; residue_and_release | Net kg of polypropylene labels separately sent to waste treatment | lebal-beverage-opp-labeling; ec-jrc-fdm-bref-2019 |
| cip_gas_supply_balance | cip_pipeline_natural_gas; cip_delivered_steam | Reconcile opening amounts and receipts with actual burn, other uses, documented nonburn losses, returns and ending amounts on a common basis by device. Use equipment readings as burn only during evidenced firing with downstream purge, bypass, return and other nonburn paths reconciled. Supply covers attributable burn and documented attributable losses. Trace loss fates separately. Keep purchased heat at its external interface and site steam internal. | cip_actual_gas_firing; utilities_and_cleaning | Attributable gas supply MJ and actual firing activity by device and interval | epa-ap42-natural-gas-combustion; ec-jrc-fdm-bref-2019 |
| cip_combustion_load | Actual onsite CIP heat combustion releases | Prefer representative measured species mass by outlet and period, or integrate compatible concentration and flow on the same reference, wet or dry and applicable oxygen bases. For uncovered actual combustion multiply burned fuel by a factor matching device, fuel, load and controls. Align gas standard volume or heating value and count covered species at common outlets once. Use a supply-only background when recording direct onsite firing. Keep purchased heat coverage and carbonation vents separate. Report uncertainty and gaps and normalize under service_intensity. | cip_actual_gas_firing; cip_gas_supply_balance; residue_and_release | Attributable released kg by species and outlet | epa-ap42-natural-gas-combustion; ec-jrc-fdm-bref-2019 |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| `cohort_traceability` | all accepted and rejected lots | Match title, facility, line, recipe, bottle format, release and inventories. Flag unsettled product dispositions and exclude their volume from the denominator until resolved. Preserve failures and cleaning in the relevant burden ledger. | Contract, release ledger, measurement time stamps, returns and stock reconciliation |
| `meter_and_balance` | all major measured totals | Show completeness by period, meter coverage, sampling uncertainty, instrument calibration, allocation reconciliation and the unexplained balance. Report the site's documented acceptance thresholds, missing data and substituted measurements with tested sensitivity. | Meter checks, calibration certificates, stock and custody reconciliation, quality files |
| `quantitative_limits` | utility, CIP, reject, yield and emissions assumptions | Use matched site evidence. The integrated plant results in the references combine technologies and may combine soft drinks and juice, water uses, throughput denominators or discharge routes. They provide monitoring context only. No transferable route-specific ranges, recipe, tolerance, or default value is established. | Scope comparison to JRC reports and recorded primary measurements |

## 9. Validation Rules

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `validate_title_and_route` | declared eligibility | Reject as out of scope when the provider owns the recipe ingredients, primary packaging or finished drink during covered transformation, the customer sends an already manufactured drink for packing only, or the assigned line blows preforms for the cohort. Flag missing title, receipt or release evidence for review. | `unsd-cpc-3-2025`, `ec-jrc-food-emas-2018` |
| `validate_reference_cohort` | service reference | Require one service reference and a positive accepted net liquid quantity in m3 with matching cohort, release, declared state, measured fill and uncertainty. Reject a denominator derived solely from nominal volume, cumulative line throughput or invoice quantity. Trace the physical custody return independently. | `unsd-cpc-3-2025`, `ec-jrc-food-emas-2018`, `nist-hb133-2026` |
| `validate_balances` | materials, loads and outlet | Reconcile accepted volume, material and packaging stocks, losses, utilities and each relevant destination. A missing meter, imbalanced rework, unsupported gas release, duplicated effluent branch or missing routing requires documented resolution or incomplete scope. Confirm scaling uses the single matched denominator. | `ec-jrc-food-emas-2018`, `ec-jrc-fdm-bref-2019` |
| `validate_identity_and_quality` | dataset release | Verify native flow identity and property/unit compatibility for each linked exchange, provider and owner background boundaries, data quality and representativeness. Document unmeasured or excluded checks. Do not derive a beverage product profile, a treatment performance claim or hygiene compliance from this service PCR alone. | `unsd-cpc-3-2025`, `ec-jrc-food-emas-2018`, `ec-jrc-fdm-bref-2019` |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | `secondary_dataset` for a specific provider service after evidence review |
| downstream_use | Link once for contracted manufacturing conversion within the owner's separately modelled beverage system |
| allowed_use | Matched line and reporting period, ready-to-dose recipe class, finished PET bottle format, positive accepted volume basis and declared service gate |
| excluded_use | Finished beverage footprint, generic PET conversion factor, provider-owned beverage production, packing-only activity, bulk and returnable bottle routes, or use and disposal |
| required_metadata | Ownership and fee terms; facility and geography; period, line and package specification; quality and release conditions; net volume basis; flows and source allocation; waste and discharge routes; customer material links and review provenance |
| required_quality_disclosure | Coverage, accepted measurement uncertainty, reconciliation of rejects and failed runs, allocation sensitivity, background exclusions, residual data gaps and separate scientific review state |
| update_trigger | Contract or title change, new formulation class or container route, changed quality gate or reference measurement, new meter coverage, material change in utilities, cleaning, treatment or outlet |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc-3-2025 | official_guidance | [United Nations Statistics Division, Central Product Classification Version 3.0 Explanatory Notes, 30 June 2025](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf), PDF pp. 450, 473 and 475, subclass 85400, Division 88 and subclass 88184. | Ownership and fee conditions, soft drink service classification and the express packing-only distinction. |
| ec-jrc-food-emas-2018 | official_guidance | [European Commission Joint Research Centre, Best Environmental Management Practice for the Food and Beverage Manufacturing Sector, JRC113418, 2018](https://publications.jrc.ec.europa.eu/repository/handle/JRC113418), sections 3.5 and 6.1–6.4, especially Figure 6.1, Table 6.1 and section 6.4.1. | Blending and carbonation, purchased finished PET bottle preparation and filling, environmental pressures and monitoring for cleaning, water, energy, compressed air and waste. |
| lebal-beverage-opp-labeling | literature | [LEBAL, round-bottle OPP/BOPP roll-fed labeller, selection and specifications](https://lebal.com.tw/en/products/roll-fed-800r-round-bottle-labeler/) | Applicable material and equipment options for some PET carbonated beverage bottles. Verify actual job material, discards and fate. |
| epa-ap42-natural-gas-combustion | official_guidance | [US EPA AP-42 §1.4, Natural Gas Combustion](https://www.epa.gov/sites/default/files/2020-09/documents/1.4_natural_gas_combustion.pdf), §1.4.3 and Tables 1.4-1 and 1.4-2 | Stationary species and factor selection. Match actual CIP equipment, duty and controls. |
| ec-jrc-fdm-bref-2019 | official_guidance | [European Commission Joint Research Centre, Best Available Techniques Reference Document for the Food, Drink and Milk Industries, JRC118627, 2019](https://publications.jrc.ec.europa.eu/repository/handle/JRC118627), sections 2.1.3.1–2.1.3.2, 2.2.3 and 13.2–13.4. | Water and CIP stream separation, blending and carbonation technologies, integrated site evidence limitations, utility and wastewater monitoring, and separation of residues. |
| nist-hb133-2026 | handbook | [National Institute of Standards and Technology, Handbook 133, Checking the Net Contents of Packaged Goods, 2026 edition](https://doi.org/10.6028/NIST.HB.133-2026), sections 3.1–3.3. | Sampling, tare, temperature and density principles for packaged net content. The PCR requires evidence for the declared carbonated liquid state and assigns no legal label tolerance. |
