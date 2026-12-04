---
schema_version: 1
pcr_id: pcr.business-and-production-services.manufacturing-services-on-physical-inputs-owned-by-others.wine-manufacturing-services
language: en-US
status: candidate
content_maturity: authored_methodology
translation_status: canonical
sync_with: pcr.zh-CN.md
---

# Toll winemaking from fresh white wine grapes to first bulk tank release

## 1. Scope and Applicability

This method covers a commercial winemaking fee for converting fresh white wine grapes into still bulk white wine. The customer holds title to both the input grapes and the resulting wine throughout the job. The winery accepts the grapes into custody at its crush pad, presses the grapes before juice fermentation, and performs the cellar work specified for the first authorized and accepted bulk release in tank. Release is a signed change in lot status and availability to the customer. The tank can remain at the winery, and subsequent storage or transport is a separate activity.

CPC Division 88 requires another party to own the inputs and the manufactured output. The provider earns a service fee. The Sonoma County Winegrowers assessment procedure describes a title-retaining custom crush arrangement. Mazza's fee schedules show separate commercial charges for white crush and press, winemaking, storage and bottling. TTB guidance identifies the regulated producer's responsibilities, and its permits training also describes a custom crush arrangement where the winery holds title to wine until tax payment or removal. A custom crush label, permit, invoice or custody document alone cannot establish ownership. Check the executed agreement, title clauses, applicable records and release terms for the actual lot. A winery-held title to the wine at first tank release disqualifies the lot. These sources establish different aspects of the route and do not document one common transaction.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.manufacturing-services-on-physical-inputs-owned-by-others.wine-manufacturing-services |
| classification_refs | CPC 3.0 88182, Wine manufacturing services, narrower. UNSD explanatory notes (pp. 473, 475) |
| covered_products | Fee-based conversion of customer-owned fresh white wine grapes to customer-owned still bulk white wine, ending at first accepted tank release |
| excluded_products | Own-account wine goods (CPC 24212 for the corresponding still grape wine), self-operated or bare equipment rental (CPC 7312 for relevant machinery without operator), crush-only work, supplied juice or must, red, rosé, sparkling, aromatized or fortified routes, malt and malt liquor services (88183), distilled beverage services (88181), and separately commissioned bottling-only services (85400) |
| representative_product | Completed winemaking service for still bulk white wine recorded as accepted and available in a designated release tank |
| production_route | Crush-pad acceptance, pressing, juice fermentation, contracted pre-release cellar operations, and first acceptance in tank |
| market_state | Still bulk white wine in identified tank at the measured release condition, before separately commissioned aging, storage, bottling or dispatch |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Complete the contracted white-grape conversion service through first accepted release in tank |
| How much | Service delivering 1 m3 of net accepted still bulk white wine |
| How well | The wine meets the signed lot-specific acceptance criteria for the declared still bulk white wine at tank release |
| How long or cycle | One matched set of lots followed from accepted grape receipt through first accepted release, with opening and closing stocks reconciled |
| reference_flow_link | completed_white_wine_service |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Toll winemaking service for first accepted still bulk white wine |
| Reference flow property | Volume `93a60a56-a3c8-22da-a746-0800200c9a66` |
| Reference unit group | Units of volume `93a60a57-a3c8-12da-a746-0800200c9a66` |
| Reference unit | m3 |
| Required qualifiers | Winery and geography, customer title to grapes and wine, fee and scope, cultivar or declared lot blend and vintage, batch and tank genealogy, first release time and acceptance evidence, still and bulk state, actual release temperature and volume basis, measured alcohol content and contracted quality criteria, excluded post-release operations, waste and co-product destinations |

The service uses accepted wine volume as its measure. The separately recorded physical wine is the same customer material after conversion. Use the material record in the customer balance and join the service burden once in any downstream wine inventory.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| release_volume | reference flow | Volume | m3 | Measure net accepted liquid with a calibrated meter or calibrated tank gauge and tank chart at the first release. Record actual liquid temperature, timestamp, instrument, reading basis, and exclusion of lees, headspace, held or rejected liquid and unrelated stock. |
| volume_basis | accepted wine | Volume | m3 | Retain raw units and the actual measurement condition. Convert litres with 1 L = 0.001 m3. Aggregate across temperature conditions only after a documented correction to one stated basis supported by the actual wine and measured temperatures, or keep separate reporting strata. |
| normalization | all exchanges | Exchange-specific property | Exchange-specific unit | Divide each attributable cohort exchange by the same strictly positive net accepted release volume in m3. Maintain numerator units. Record received grapes in net kg and retain the wet or dry basis and any measured conversion for residuals. If converting between liquid mass and volume for reconciliation, use measured lot- and temperature-specific density. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Fresh white wine grapes accepted into processor custody at a documented crush-pad receipt. The agreement and lot ledger show customer title to the grapes and resulting wine. |
| starting_condition_role | Customer-owned physical input commissioned for conversion |
| product_classification_scope | Fee-based white wine manufacturing subset under CPC 3.0 88182, ending at first accepted tank release. |
| recursive_input_rule | Trace juice and wine movements within the job as internal transfers. Bought-in must, bought-in wine and already processed lots cannot establish the fresh-grape starting condition. Opening work in process from the same traceable job retains its prior recorded service burdens once. |
| upstream_dataset_requirement | Show the supplied grapes in the custody ledger, and disclose the vineyard and inbound freight datasets or gaps for wider wine studies. Connect utility and material supply and waste treatment to the documented provider or destination. Link site or third-party wastewater treatment once, including attributable treatment operations and final discharges when a wider model includes them. |
| disclosure | Declare measured receipt and release, site and vintage, accepted wine specification, title evidence, unit and temperature basis, applicable cellar operations, links and excluded stages, wastewater path, and evidence gaps. |

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| boundary_title_and_fee | qualifying jobs | Verify fee-based conversion, provider operation, and customer title to grapes and wine continuously through first accepted release. Document production or compliance roles independently. Separate provider-owned wine and customer-operated equipment leases. | `unsd-cpc-3-0-explanatory-notes-2025`, `us-ttb-wine-application`, `us-ttb-wine-permits-2025`, `sonoma-winegrowers-custom-crush`, `mazza-custom-crush-fees-2025` |
| boundary_operations | service foreground | Include accepted intake, crush and press before alcoholic fermentation, wine transfers, settling and racking plus other evidenced finishing needed for first release, along with directly attributable cooling, pumps, cleaning, waste handling and rework. End at signed first acceptance in tank. Place separately commissioned aging, post-release storage, bottling, and dispatch beyond this gate. | `mazza-custom-crush-fees-2025`, `mazza-bottling-fees-2025`, `us-epa-wine-ap42-background`, `lbnl-best-winery-2005` |
| boundary_water | process drainage | Measure process wastewater at its transfer to separately modeled treatment or at the documented final outlet of this foreground. Distinguish sewer, hauled treatment, site-controlled treatment, recirculation and direct discharge. Keep sanitary, unrelated wash and clean stormwater streams separate where possible and document any inseparable share. Link on-site and off-site treatment as applicable. A sewer or treatment transfer is a technosphere waste flow. Add only evidenced, constituent-specific elementary emissions at the actual environmental outlet and account for treatment once. | `ca-water-board-winery-order`, `wa-ecology-winery-permit`, `awri-yarra-yering-wastewater-2025` |
| boundary_exclusions | wider wine inventory | Model vineyard production and inbound freight before receipt, and post-release logistics, aging, packaging, consumption and end of life in their respective processes when required by study scope. Keep the supplied grape burden and the service burden traceable to one attribution each. | `unsd-cpc-3-0-explanatory-notes-2025`, `mazza-custom-crush-fees-2025` |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| toll_white_winemaking | White grape toll winemaking through first tank release | required | Documented customer title and paid conversion spanning crush-pad receipt to signed first tank release | One integrated service process with receipt and press, juice fermentation, pre-release cellar work and cleaning duties tagged in the ledger | completed_white_wine_service |

### Process: White grape toll winemaking through first tank release (`toll_white_winemaking`)

Preserve all actual stage, lot, tank and exchange IDs even when producing one aggregate unit process. Internally transferred juice, wine and recovered material stay in the genealogy until they cross the foreground boundary. Add observed fuels, purchased heat, water sources, additives, cleaning products, refrigerants, filter aids, solid residues and emissions as separate actual exchanges. A service-fee tier or a listed candidate is insufficient evidence that a flow occurs. Use an evidenced absence, a separately flagged estimate, or a disclosed data gap as appropriate. No transferable yield, consumption, loss, emission or recovery range is established for this scope.

#### Inputs

##### Product flows

###### Fresh white wine grapes (`white_grapes_in`)

Record accepted net fruit at the crush pad from the weigh ticket, with source lot, vintage and container tare. Keep custody and title records linked to that fruit.

- Selected flow: Fresh white wine grapes
- Flow property / unit: Mass / kg
- Amount rule: Attributable measured or documented derived quantity for the matched cohort.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 m3 reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `us-epa-wine-ap42-background`

###### Grid electricity (`grid_electricity_in`)

Include attributable intake, pressing, pumping, cooling and cleaning electricity. Use submeter readings or reconcile the documented physical share to the site meter.

- Selected flow: Grid electricity
- Flow property / unit: Energy / kWh
- Amount rule: Attributable measured or documented derived quantity for the matched cohort.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 m3 reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `lbnl-best-winery-2005`

###### Municipal potable wash water (`municipal_wash_water_in`)

Include supplied municipal water used for equipment and area cleaning where applicable. Use metered fresh make-up only and record other water supplies as separate actual flows.

- Selected flow: Municipal potable wash water
- Flow property / unit: Volume / m3
- Amount rule: Attributable measured or documented derived quantity for the matched cohort.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 m3 reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `awri-yarra-yering-wastewater-2025`, `ca-water-board-winery-order`

###### Pipeline natural gas (`natural_gas_in`)

Record the attributable metered in-boundary gas supply as gas actually fired plus documented attributable unburned supply losses once at the supply interface. Reconcile out-of-cohort use, unused stock or transfer and meter-to-equipment quantities. Retain actual fuel origin, volume conditions and heating-value basis. Use a supply-only background link for separately modeled on-site exhaust and loss. Reconcile any purchased-heat or broader dataset's included stages before modeling additional flows. Attribute only the gas-fired hot-water equipment actually serving the covered cellar work.

- Selected flow: Pipeline natural gas
- Flow property / unit: Energy / MJ
- Amount rule: Attributable documented supply energy (MJ) divided by matched first accepted net release volume (m3).
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 m3 reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `lbnl-best-winery-2005`, `epa-ap42-natural-gas-2026`

###### Active dry wine yeast (`dry_wine_yeast_in`)

Use the actual issued mass if the winery adds an active dry culture. Retain the product specification and batch issue record.

- Selected flow: Active dry wine yeast
- Flow property / unit: Mass / kg
- Amount rule: Attributable measured or documented derived quantity for the matched cohort.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 m3 reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `us-epa-wine-ap42-background`

###### Aqueous sodium hydroxide cleaning solution (`sodium_hydroxide_solution_in`)

Apply only to actual sodium hydroxide solution purchases. Record delivered solution mass attributed to the job from issue records, including strength and returns. Keep other cleaning products separate.

- Selected flow: Aqueous sodium hydroxide cleaning solution
- Flow property / unit: Mass / kg
- Amount rule: Attributable measured or documented derived quantity for the matched cohort.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 m3 reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `wineaustralia-ryecroft-caustic`

###### Food-grade sulfur dioxide (`sulfur_dioxide_in`)

Record only actual sulfur dioxide issued directly, with physical form and mass confirmed by supply and dosing records. A sulfite salt or mixed preparation requires its own flow and composition.

- Selected flow: Food-grade sulfur dioxide
- Flow property / unit: Mass / kg
- Amount rule: Attributable measured or documented derived quantity for the matched cohort.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 m3 reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `us-epa-wine-ap42-background`

#### Outputs

##### Product flows

###### Toll winemaking service for first accepted still bulk white wine (`completed_white_wine_service`)

This is the commissioned service output measured by net accepted wine volume at the lot's first authorized tank release.

- Selected flow: Toll winemaking service for first accepted still bulk white wine
- Flow property / unit: Volume / m3
- Amount rule: 1 m3.
- Value mode: Fixed reference quantity (`fixed_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 m3 reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `unsd-cpc-3-0-explanatory-notes-2025`, `sonoma-winegrowers-custom-crush`, `mazza-custom-crush-fees-2025`

###### Accepted still bulk white wine (`accepted_white_wine_custody_out`)

Record the physical customer-owned liquid made available at first tank release, with the same net volume, actual temperature and acceptance record that support the service measure. Retain this material transfer as separately traceable custody information and join the service burden only once.

- Selected flow: Accepted still bulk white wine
- Flow property / unit: Volume / m3
- Amount rule: Attributable measured or documented derived quantity for the matched cohort.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 m3 reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `unsd-cpc-3-0-explanatory-notes-2025`, `sonoma-winegrowers-custom-crush`

###### Returned off-specification still bulk white wine (`offspec_white_wine_custody_out`)

Include only when off-specification wine is verifiably returned as customer material for a documented non-waste destination. Exclude this amount from accepted release, even when the return remains chargeable.

- Selected flow: Returned off-specification still bulk white wine
- Flow property / unit: Volume / m3
- Amount rule: Attributable measured or documented derived quantity for the matched cohort.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 m3 reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `sonoma-winegrowers-custom-crush`, `mazza-custom-crush-fees-2025`

###### Accepted wet white grape pomace coproduct (`pomace_coproduct_out`)

Use when an identified receiver accepts a separately measured wet pressing residue for a specified product use and documents its status. Keep the accepted portion separate from that discarded.

- Selected flow: Accepted wet white grape pomace coproduct
- Flow property / unit: Mass / kg
- Amount rule: Attributable measured or documented derived quantity for the matched cohort.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 m3 reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `ca-water-board-winery-order`, `oiv-viti-641-2020`

###### Accepted wet white wine fermentation lees coproduct (`lees_coproduct_out`)

Use only for separately measured wet racking lees with evidenced product status and receiver acceptance. Record retained wine and moisture basis and keep clarified juice solids separate.

- Selected flow: Accepted wet white wine fermentation lees coproduct
- Flow property / unit: Mass / kg
- Amount rule: Attributable measured or documented derived quantity for the matched cohort.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 m3 reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `ca-water-board-winery-order`, `oiv-viti-641-2020`

##### Waste flows

###### Discarded wet white grape pomace (`pomace_waste_out`)

Record the net wet mass of separately discarded skins, seeds and retained pulp constituting the press-cake material. Link its actual disposal or waste-treatment destination.

- Selected flow: Discarded wet white grape pomace
- Flow property / unit: Mass / kg
- Amount rule: Attributable measured or documented derived quantity for the matched cohort.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 m3 reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `us-epa-wine-ap42-background`, `ca-water-board-winery-order`

###### Discarded wet white wine fermentation lees (`lees_waste_out`)

Record segregated wet fermentation sediment removed in racking and sent for waste management. Keep wine entrained in the sediment in the same measured residual. When it instead enters the process drain, record it there without duplicating the mass as separately collected waste.

- Selected flow: Discarded wet white wine fermentation lees
- Flow property / unit: Mass / kg
- Amount rule: Attributable measured or documented derived quantity for the matched cohort.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 m3 reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `ca-water-board-winery-order`, `wa-ecology-winery-permit`, `awri-yarra-yering-wastewater-2025`

###### Discarded off-specification bulk white wine (`wine_reject_waste_out`)

Record the measured liquid reject sent separately for waste management. Wine drained into the process wastewater path is tracked as an incident and included in the wastewater ledger without a second disposal flow.

- Selected flow: Discarded off-specification bulk white wine
- Flow property / unit: Volume / m3
- Amount rule: Attributable measured or documented derived quantity for the matched cohort.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 m3 reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `ca-water-board-winery-order`, `wa-ecology-winery-permit`

###### Untreated winery process wastewater to treatment (`winery_wastewater_out`)

For the waste transfer, use attributable drain or tank measurements and actual recipient records. Record lees entrained in a drain here and avoid a second solid waste transfer. Represent treatment outlet emissions separately at their actual environmental boundary.

- Selected flow: Untreated winery process wastewater to treatment
- Flow property / unit: Volume / m3
- Amount rule: Attributable measured or documented derived quantity for the matched cohort.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 m3 reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `ca-water-board-winery-order`, `wa-ecology-winery-permit`, `awri-yarra-yering-wastewater-2025`

##### Elementary flows

###### Biogenic carbon dioxide to air (`fermentation_biogenic_co2_air`)

Quantify actual vented fermentation-derived CO₂ using representative measured gas observations or a supported lot-specific balance. Separate biogenic origin, retained and captured fractions, and any separately evidenced combustion emissions.

- Selected flow: Biogenic carbon dioxide to air
- Flow property / unit: Mass / kg
- Amount rule: Attributable measured or documented derived quantity for the matched cohort.
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 m3 reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `us-epa-wine-ap42-background`, `grape-must-fermentation-gas-2023`

###### Ethanol to air (`fermentation_ethanol_air`)

Use specific vent data or a route-matched documented estimate for actual pre-release ethanol emissions after any control. Preserve the activity and capture evidence. Total volatile organic compounds and liquid alcohol content cannot establish emitted ethanol mass.

- Selected flow: Ethanol to air
- Flow property / unit: Mass / kg
- Amount rule: Attributable measured or documented derived quantity for the matched cohort.
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 m3 reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `us-epa-wine-ap42-background`

###### Fossil carbon dioxide to air (`gas_combustion_fossil_co2_air`)

Report the carbon dioxide attributable to independently supported fossil carbon in gas actually fired by the covered equipment. Match the measurement or fuel-carbon basis and oxidation to the actual source. Retain any physically evidenced biogenic share separately.

- Selected flow: Fossil carbon dioxide to air
- Flow property / unit: Mass / kg
- Amount rule: Attributable outlet species mass (kg) divided by matched first accepted net release volume (m3).
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 m3 reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `epa-ap42-natural-gas-2026`, `ipcc-gas-stationary-carbon`

###### Biogenic combustion carbon dioxide to air (`gas_combustion_biogenic_co2_air`)

Use only where physical supply evidence identifies biogenic carbon in the actual covered gas. Separate its combustion carbon dioxide from fossil combustion and process emissions. A contractual claim alone supplies no physical fuel share.

- Selected flow: Biogenic combustion carbon dioxide to air
- Flow property / unit: Mass / kg
- Amount rule: Attributable outlet species mass (kg) divided by matched first accepted net release volume (m3).
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 m3 reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `epa-ap42-natural-gas-2026`, `ipcc-gas-stationary-carbon`

###### Combustion methane to air (`gas_combustion_ch4_air`)

Use actual post-control methane in the operating equipment exhaust or an independently applicable fired-activity factor for the same gas and combustion duty. Separate gas-side leaks and vents using their own evidence.

- Selected flow: Combustion methane to air
- Flow property / unit: Mass / kg
- Amount rule: Attributable outlet species mass (kg) divided by matched first accepted net release volume (m3).
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 m3 reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `epa-ap42-natural-gas-2026`

###### Combustion nitrous oxide to air (`gas_combustion_n2o_air`)

Use actual exhaust nitrous oxide or a supported emission factor matching the installed burner and its documented controls and duty. Match gas and emission units and retain uncertainty.

- Selected flow: Combustion nitrous oxide to air
- Flow property / unit: Mass / kg
- Amount rule: Attributable outlet species mass (kg) divided by matched first accepted net release volume (m3).
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 m3 reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `epa-ap42-natural-gas-2026`

###### Combustion carbon monoxide to air (`gas_combustion_co_air`)

Use measured post-control carbon monoxide or a supported factor for the actual equipment and firing condition. Keep operating states that differ from the measurement or factor coverage explicit.

- Selected flow: Combustion carbon monoxide to air
- Flow property / unit: Mass / kg
- Amount rule: Attributable outlet species mass (kg) divided by matched first accepted net release volume (m3).
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 m3 reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `epa-ap42-natural-gas-2026`

###### Combustion nitrogen oxides as NO₂ to air (`gas_combustion_nox_air`)

Use measured outlet NOx or a factor matched to size, firing, applicable burner controls and reported NO₂-equivalent mass. If the native model uses a compatible NOx aggregate, report the same supported quantity once.

- Selected flow: Combustion nitrogen oxides as NO₂ to air
- Flow property / unit: Mass / kg
- Amount rule: Attributable outlet species mass (kg) divided by matched first accepted net release volume (m3).
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 m3 reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `epa-ap42-natural-gas-2026`

###### Unburned gas methane to air (`gas_unburned_ch4_air`)

Include actual methane released from a gas-side leak or vent inside the declared boundary only where source evidence establishes the release and mass. Use measured methane or measured released gas with its verified methane content and compatible conditions. Recovered, transferred or subsequently fired gas is excluded from this released mass.

- Selected flow: Unburned gas methane to air
- Flow property / unit: Mass / kg
- Amount rule: Attributable outlet species mass (kg) divided by matched first accepted net release volume (m3).
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 m3 reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `epa-ap42-natural-gas-2026`

###### Sulfur dioxide to air from pre-fermentation addition (`sulfiting_so2_air`)

Use for site-evidenced SO₂ emitted to outdoor air when the identified sulfur dioxide product is added to grapes, juice or must before fermentation within the covered job. Quantify escaped SO₂ after capture or treatment, using measured outlet or valid source-specific evidence. Keep retained, captured and transferred fates separate and identify any common physical outlet with other processes.

- Selected flow: Sulfur dioxide to air from pre-fermentation addition
- Flow property / unit: Mass / kg
- Amount rule: Attributable outlet species mass (kg) divided by matched first accepted net release volume (m3).
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 m3 reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `us-epa-wine-ap42-background`

## 7. Allocation and Co-product Handling

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| allocation_direct | lot and site-specific exchanges | Assign dedicated electricity, supplies, emissions and wastes to their source lots. For jointly metered duties, subdivide by calibrated measurements where feasible. Otherwise use a measured physical driver for the relevant duty, such as press runtime and measured load, cooling duty, or cleaning-cycle use. Reconcile the allocated shares to the meter or purchase total, with unrelated lots and idle loads accounted for, and disclose residual uncertainty. | `lbnl-best-winery-2005`, `oiv-viti-641-2020` |
| allocation_custody | customer grapes and released wine | Keep the physical wine transfer and service delivery linked to one acceptance. Include burdens from failed portions, rework and losses attributable to the qualifying jobs. Assign the accepted wine and its service no second independent share for the same delivery. | `unsd-cpc-3-0-explanatory-notes-2025`, `sonoma-winegrowers-custom-crush` |
| allocation_residuals | pressing pomace and fermentation lees | Determine product or waste status from actual condition, transfer, receiver purpose and acceptance, and applicable responsibilities. Split documented fractions by destination. Include treatment for waste flows. For genuine co-products, subdivide dedicated operations first, then disclose a supported causal allocation of joint burdens. If no defensible causal relationship is available, document the selected study rule and a sensitivity analysis; show unresolved shares explicitly. Avoid recovery, substitution or zero-burden claims based only on material labels, mass or haulage. | `ca-water-board-winery-order`, `wa-ecology-winery-permit`, `oiv-viti-641-2020` |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_contract_lots | toll_white_winemaking | Title and lot genealogy | Executed job agreement and chain of custody | job and customer ID, fee scope, grape and wine title at each transfer, incoming lot, process and tank IDs, vintage, site and event timestamps | Join title clauses, weighbridge receipts, transfers and signed release or non-release records by job and lot | event | Every contract and event | Each cohort from receipt through disposition or reconciled stock | Contracted processor and customer material | Resolve one continuous documented title chain and unique job-lot/tank lineage | Executed agreement, signed receipts, lot genealogy and exceptions |
| cp_grape_receipt | toll_white_winemaking | Fresh grapes accepted | Weighbridge ticket and crush-pad receipt | job, source lot, cultivar, vintage, truck/bin and scale IDs, gross, tare, refused quantity, time | Reconcile calibrated weighbridge net fruit weight with accepted intake; log refusals separately | kg | Every delivery | All included receipt events | Crush pad | Sum only accepted net grape mass by lot; retain rejected or returned material dispositions | Weighbridge calibration, weigh tickets and acceptance record |
| cp_release | toll_white_winemaking | First net accepted liquid | Tank log and signed acceptance | lot and tank ID, unique release ID, time, actual liquid temperature, calibrated gross liquid reading, exclusions, original units, approved conversion, product specification and acceptance report | Measure with calibrated flowmeter or tank gauge and chart. Check nonreleasable tank heels, lees, holds and unrelated lots against the readings and record any correction method | m3 | Every first release or accepted partial release | All matched release events | Accepted customer wine in identified tank | Sum mutually exclusive first accepted portions within stated matched temperature basis | Release signature, lab results, validation of gauge and tank chart or meter calibration, raw temperature and stock reconciliation |
| cp_cellar_stock | toll_white_winemaking | Stock, rework and rejection | Tank movement, inventory and incident records | start and end inventory, lot split or merge, transfer source and destination, volume, temperature, density if needed, reason, acceptance state, return or disposal | Reconcile dated tank readings and paired moves, log documented spill, sampling, rework events, residuals and off-spec disposition | m3 or kg | Every move or incident and both stock cutoffs | Receipt to first gate for matched lots, including inputs carried from earlier period | Process tanks, cellar, actual returns and waste transfers | Pair internal movements and carry unmatched opening or closing stock to the identified lot | Stock reports, tank gauge records, incident report and disposition receipts |
| cp_utilities | toll_white_winemaking | Electricity, fuel and supplied water | Meters and equipment or cleaning logs | meter and job IDs, readings, unit, time, stage, duty, unassigned and unrelated shares, gas heating value basis where relevant | Sum dedicated meters or use an evidenced physical driver reconciled to site total and stages | kWh, MJ, m3 | Meter interval or batch and invoice reconciliation each reporting period | Include dated charging, crushing, chilling and pre-release cellar/cleaning activity for matched cohort | Provider's units and utility service points | Attribute each supply separately and divide its cohort quantity by the common accepted release volume | Meter calibration, utility invoices, duty and allocation records |
| cp_materials | toll_white_winemaking | Each identifiable input addition | Stock card, job issue, supplier specification | material ID and composition, lot, quantity, units, concentration or moisture, date, stage, job, returns | Use verified issue weights and supplier composition; reconcile inventory changes and returns | kg or flow-specific unit | Every issue or return | Entire matched cohort | Materials store and dispensing point | Sum net consumption of each actual material separately and divide by common accepted release volume | Stock entries, issue logs and technical sheets |
| cp_residuals | toll_white_winemaking | Pomace, lees and rejected liquid by actual fate | Scales, tank readings and destination evidence | lot, source stage, stream identity, mass or volume, wet basis and moisture when needed, destination, transfer time, classification and receiver acceptance | Weigh net segregated residuals or use calibrated tank liquid measurement; verify hauled, returned, drain-bound, and accepted co-product portions | kg or m3 | Each removal, transfer or fate change | Actual residuals caused by this cohort | Crush pad, cellar, loading point and actual recipient | Sum each mutually exclusive flow and fate and divide by common accepted release volume | Weigh ticket, receiver receipt, drain records and verified specification where relevant |
| cp_wastewater | toll_white_winemaking | Wastewater transfer and actual outlet | Flow measurements, stage logs, manifests and lab observations | drain and job or assigned share, interval, volume, separately identified liquid residues, treatment, reuse or discharge, outlet, matched concentration, detection limits | Meter or reconcile tank transfers against drain logs, verify actual route with permits and recipient evidence, and pair discharge samples with their measured outlet volume | m3, mg/L for sampled species | Meter interval or transfer; matched sampling as required for actual outlet | All attributable washing and discharge including high-use vintage intervals | Winery process drainage and relevant treatment or final outlet | Sum each actual recipient pathway separately and tally only matched measured constituent loads at real environmental outlets | Calibration, signed transfers or sewer records, route records and lab evidence |
| cp_stationary_gas | toll_white_winemaking | Stationary gas supply, firing and distinct outlet or loss | Meter and burner log, supplier and stack or incident records | Supply and burner IDs, fuel origin and composition, standard volume and conditions or heating value basis, start/stop, operating state, pilot and restart, controlled outlet and units, measured or estimated factor-compatible duty, gas-side loss and actual fate, external heat coverage | Join readings and incidents to actual covered operation and beneficiary intervals. Identify the supported exhausted or released mass by source and species and retain calibration, sampling and factor applicability evidence. | MJ on declared basis or standard m3, kg emitted | Per firing, meter interval, test or incident | Covered lot and all loads sharing the same period | Actual in-boundary gas use and verified air release points | Assign direct measurements first. Reconcile residual physical allocations and quantities represented by external supply. | Supplier specification, meter conditions, source tests or compatible factor, incident and release evidence |
| cp_sulfiting_air | toll_white_winemaking | Pre-fermentation sulfiting sulfur dioxide air release | Product, event, monitoring and control records | Grape/juice or must lot and job ID, pre-fermentation addition event, actual product and added amount, transfer mode, vent or fugitive point, controls, measured outlet SO₂ mass or concentration and matched gas volume, operating conditions and detection limit, bound/dissolved or held/recovered and treated fates where measured | Match weighed issue to event and plant logs. Trace occupancy and releases to the actual source and outdoor-air interface. Align gas concentration and volume conditions and measurement window. Retain validated evidence for any open handling release and for included controls. | kg SO₂ with actual concentrations, gas volume and original basis retained | Each covered addition and actual outlet measurement interval | Same in-scope job, production and source operating window | Pre-fermentation handling points and their actual control/outlet | Sum distinct attributable outlet intervals and disjoint measured fugitive contributions once; assign shared vent fraction by verified source evidence | Supplier and issue records, monitoring or validated source method, actual capture and treatment evidence |
| cp_fermentation_air | toll_white_winemaking | Biogenic carbon dioxide and ethanol air releases | Vent observations or validated site-specific estimates | actual tank batch and interval, vent mass or flow and species concentration, units and gas conditions, route, temperature, relevant sugar and activity data, capture or retention evidence | Use calibrated vent observations with matched gas volumes, or use a justified route-specific model with actual batch records. Document carbon origin, measurement boundary and controls | kg, gas volume or concentration in original units | Each representative fermentation interval and event for captures or controls | Full fermentation and attributable pre-release air emissions for cohort | Tank vent or actual air emission point, with controlled and fugitive routes identified | Sum by species and actual emitted compartment, keep retained and captured quantities separate, then divide by matched release volume | Instrument QA or model and applicability record, original batch data, uncertainty and control logs |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| calc_net_release | completed_white_wine_service and accepted_white_wine_custody_out | Sum measured net liquid amounts for unique signed first release portions in the matched cohort at the declared comparable basis. Deduct measured nonreleasable heel or unrelated or held material only where still present in the gross reading. Preserve measured temperature and any documented correction. Require a strictly positive total. Count any accepted quantity once even if moved or dispatched later. | cp_release, cp_contract_lots, cp_cellar_stock | Common net accepted release volume in m3 | `sonoma-winegrowers-custom-crush`, `mazza-custom-crush-fees-2025` |
| calc_cohort | inventory and stock reconciliation | For each lot trace receipt, opening stock, process moves, additions and losses to unique accepted release, other external fates and closing stock. Pair internal moves and distinguish fermentation transformations from missing transfer amounts. Carry recorded burdens with work in process and include linked pre-release rework and rejected fractions once. Treat an all-failed cohort as zero accepted service and document actual burdens separately with no per-unit result. | cp_grape_receipt, cp_release, cp_cellar_stock, cp_residuals | Matched material, stock and burden ledger with explained discrepancies | `us-epa-wine-ap42-background`, `oiv-viti-641-2020` |
| calc_exchange_intensity | all inventory rows | Divide the attributable matched-cohort total for each exchange by common net release volume in m3, preserving the exchange numerator unit. Calculate shared duty shares separately from each calibrated total and include or explain the difference. Use no aggregate of lot-level ratios with different denominators. | cp_release, cp_utilities, cp_materials, cp_residuals, cp_wastewater, cp_fermentation_air | Separate attributable amounts per 1 m3 reference flow | `lbnl-best-winery-2005`, `oiv-viti-641-2020` |
| calc_stationary_gas | Metered supply, actual stationary firing and gas-side loss | Reconcile attributed supply to gas actually fired, documented unburned loss and other recorded fates and stocks. Resolve or disclose the remaining difference. Exclude unburned losses from the combustion activity. For each fired source and operating interval, use supported post-control species mass or multiply matched gas actually fired by an applicable equipment, fuel, firing and control factor. Match standard gas volume and its temperature/pressure or match energy and heating value basis before converting to kg. Attribute directly where possible, then use reconciled measured physical duty across all served loads. Split combustion CO₂ using the evidenced fossil and biogenic fuel carbon. Record supported gas-side air loss by separate source evidence, using its measured methane mass or compatible gas quantity and composition. Reconcile purchased heat or combustion-inclusive background coverage so each represented source is counted once. Record unresolved species quantities or fates as incomplete. Use the existing normalization rule once on the resulting matched totals. | cp_stationary_gas, applicable outlet, custody and activity evidence | Attributed MJ of supply and kg of independently identified species by source and fate before normalization | `epa-ap42-natural-gas-2026`, `ipcc-gas-stationary-carbon` |
| calc_outlet_load | each evidenced environmental discharge constituent | Multiply each matched constituent concentration in mg/L by measured corresponding direct outlet volume in m3 and divide by 1,000 to obtain kg for the interval. Sum matched intervals and preserve gaps and detection limits. Apply no direct load to a transfer to treatment. | cp_wastewater, cp_release | Constituent-specific discharge quantity within the declared foreground boundary | `ca-water-board-winery-order`, `wa-ecology-winery-permit` |
| calc_sulfiting_air | Outdoor-air SO₂ from documented pre-fermentation addition | Use measured actual post-control SO₂ mass or integrate its measured concentration and gas volume on the same wet or dry basis and at compatible temperature and pressure. With mg/m3 and matching m3, divide their product by 1,000,000 to obtain kg per interval. For a source without a measured outlet, use only a validated matching fugitive or source-specific estimate that represents actual escaped mass and documented capture. The mass supplied or retained in liquid does not establish air loss. Reconcile actual capture and documented other fates and report missing source coverage. Sum eligible disjoint releases per matched lot before applying the existing first-release intensity rule once. | cp_sulfiting_air, cp_materials and cp_release | Actual SO₂ kg released from covered addition before normalization, with source coverage and fates | `us-epa-wine-ap42-background` |
| calc_vent_species | each evidenced fermentation air emission | Integrate species concentration on the compatible gas-volume basis by interval or quantify using the documented applicable lot model. Report actual emitted species mass at the outlet; use a documented mass balance for any retained or captured share deducted from an upstream measurement. Keep biogenic carbon origin, ethanol and other species distinct. | cp_fermentation_air, cp_release | Separate emitted kg by species and air compartment before normalization | `us-epa-wine-ap42-background`, `grape-must-fermentation-gas-2023` |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_title_release | cohort eligibility | Tie title and the fee scope to each grape/wine lot and signed first tank release, including first partial acceptance where documented. | Executed service contract, chain of custody and signed release and lab records |
| dq_matched_cohort | release normalization | Align numerator events and stock carryovers with the matched release cohort. Explain scale and volume reconciliation tolerances from instrument uncertainty and investigate unexplained differences. | Raw dated gauges and measures, calibration records, stock balance and exception log |
| dq_material_fate | residuals and wastewater | Check separate measurements and mutually exclusive actual fates including any drained or internally reused fractions and actual recipient status. | Weigh tickets, reuse or sewer records, treatment invoices, facility permits, acceptance receipts and lab records |
| dq_air_evidence | direct air | Document coverage, vent conditions, modeled or measured basis, uncertainty, control and capture where observed. Identify unquantified sources as missing evidence. | Source records, sampling/model scope, calibration and batch-linked control logs |
| dq_release_limits | reuse boundary | Disclose vintage and site representativeness, stage exclusions, unresolved actual quantities and identities, and differences between absence and missing observation. | Dataset metadata, quality report, inventory ledger and evidence register |

## 9. Validation Rules

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| validate_eligibility | title and conversion work | Require verified continuous customer title to grapes and wine, a conversion fee, fresh white grapes at intake, provider-led juice fermentation and first accepted still bulk white wine in tank before separately commissioned downstream stages. Check production responsibilities independently. | `unsd-cpc-3-0-explanatory-notes-2025`, `sonoma-winegrowers-custom-crush`, `us-ttb-wine-permits-2025` |
| validate_reference | service denominator | Require one reference product, strictly positive first net accepted volume, actual measurement temperature and stated volume basis, calibrated readings, unique release linkage, still bulk state and signed specification. Reject assumed yield, chargeable or nominal tank volume, duplicate rereleases, and incompatible temperature aggregation. | `mazza-custom-crush-fees-2025`, `oiv-viti-641-2020` |
| validate_reconcile | matched lots and stage records | Require receipt and release genealogy, attributable utilities and additives, linked opening/closing stock and transfers, explicit rework and rejected fates, each distinct flow and numerator unit, and traceable shared duty balance. Reject quantified waste or co-product totals assembled from the same material fraction twice. | `lbnl-best-winery-2005`, `oiv-viti-641-2020`, `ca-water-board-winery-order` |
| validate_stationary_gas | Stationary gas supplies, outlets and results | Check that the supplied and fired quantities reconcile, actual equipment and controls are documented, factor basis matches the measured activity, known releases and other fates remain disjoint, and supplier overlap is resolved. Keep any material unsupported source or amount explicitly unresolved. Do not reuse aggregate exhaust measures as known species mass. | `epa-ap42-natural-gas-2026`, `ipcc-gas-stationary-carbon` |
| validate_sulfiting_air | Sulfiting release and independent sources | Verify actual sulfur dioxide addition within the same job and evidence of emitted SO₂ mass, controls, timing and measured or supported source coverage. Reconcile known retained, captured and transferred fates without treating unaccounted amounts as air releases. Document missing discharge or unresolved source attribution. For a shared vent count only verified attributable mass once across process and fuel sources. | `us-epa-wine-ap42-background` |
| validate_emissions | water pathway and fermentation | Require documented collector, treatment and outlet pathway, and attributable mass or volume basis. Require compatible vent evidence or justified models for separately reported air constituents. Reject technosphere transfers as elementary discharges, unsupported zero releases and inferred recovery credits. | `ca-water-board-winery-order`, `wa-ecology-winery-permit`, `us-epa-wine-ap42-background` |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | secondary_dataset |
| downstream_use | In a compatible wine inventory, connect the declared service at the first bulk tank release and reconcile the customer material once. |
| allowed_use | Site- and vintage-representative comparisons or modelling of matched paid custom white wine conversion of customer-owned fresh grapes into still bulk white wine through first tank release. |
| excluded_use | Market-ready winery goods, cradle-to-bottle or product labeling claims, sparkling or other routes, winery-operated own-account wine, bottling-only, bare equipment rental and unsupported assumptions of waste reuse or avoided products. |
| required_metadata | PCR ID, site and geography, campaign, route, release and title evidence, accepted net volume and actual temperature/basis, lot scope and acceptance, matched inventory units, treatment links, co-product fate and allocations. |
| required_quality_disclosure | Vintage and technology representativeness, meter coverage and calibration, stock and losses, plant shares, estimate methods and limitations, confirmed absences, unknown quantities/identities, treatment/outlet and co-product evidence. |
| update_trigger | Change in title structure or gate, fruit or wine scope, site, production campaign, major equipment or supplies, measurement basis, waste and air pathways, or materially improved evidence. |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| `unsd-cpc-3-0-explanatory-notes-2025` | official_guidance | [UNSD CPC 3.0 Explanatory Notes, 30 June 2025](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf), pp. 473 and 475. See also 24212, 7312 and 85400. | Official wine manufacturing service scope, third-party title, fee basis and exclusions |
| `us-ttb-wine-application` | official_guidance | [TTB, The Federal Application Process for the Wine Industry, Custom Crush Operations](https://www.ttb.gov/regulated-commodities/beverage-alcohol/wine/federal-application-process) | Winery production and regulatory responsibility, and the distinction from a tenant winery producing for its own account |
| `us-ttb-wine-permits-2025` | official_guidance | [TTB, Wine Boot Camp Basics: Permits, Custom Crush Arrangement](https://www.ttb.gov/system/files/2025-03/Permits__wine_bootcamp.pdf) | Contrasting winery-title arrangement requiring lot-level title verification |
| `sonoma-winegrowers-custom-crush` | extension_guidance | [Sonoma County Winegrowers, Custom Crush Facilities, assessment collection procedure](https://sonomawinegrape.org/marketplace/custom-crush-facilities/) | Industry commission example expressly retaining the customer's title to fruit and resulting product |
| `mazza-custom-crush-fees-2025` | dataset | [Mazza, Custom Crush and Winemaking 2025 Rates](https://enjoymazza.com/wp-content/uploads/2025/05/Custom-Crush-and-Winemaking-Fees.pdf) | Fee-based white crush and press, winemaking with fermentation and racking, and distinct bulk storage |
| `mazza-bottling-fees-2025` | dataset | [Mazza, Custom Winemaking and Bottling 2025 Fees](https://enjoymazza.com/wp-content/uploads/2025/05/Custom-Winemaking-and-Bottling-Fees-2025.pdf) | Separately charged bottling and its own wine-readiness gate |
| `us-epa-wine-ap42-background` | literature | [U.S. EPA, Emission Factor Documentation for AP-42 Section 9.12.2, Wines and Brandy, 1995](https://www.epa.gov/sites/default/files/2020-10/documents/b9s12-2.pdf), process and emissions chapters; §§2.2.1.5 and 2.3 (PDF pp. 16 and 22) | Juice fermentation route, pressing, cooling, racking, source tests and ethanol/CO₂ emission determinants; potential SO₂ release from actual pre-fermentation sulfiting and its separate source from fermentation |
| `lbnl-best-winery-2005` | handbook | [Galitsky et al., BEST Winery Guidebook, LBNL/PUB-3184, 2005](https://escholarship.org/uc/item/7qb4h9g0) | Production stage decomposition and utility duties including refrigeration, pumping, hot water and cleaning |
| `ca-water-board-winery-order` | standard | [California State Water Resources Control Board, Order WQ 2021-0002-DWQ](https://water.waterboards.ca.gov/board_decisions/adopted_orders/water_quality/2022/wqo2021-0002-dwq.pdf), Findings and Attachment G | Process water and separate solids definitions, metering and waste-specific destinations |
| `wa-ecology-winery-permit` | official_guidance | [Washington Department of Ecology, Winery permit and FAQ](https://ecology.wa.gov/regulations-permits/permits-certifications/winery-permit) | Distinct treatment/destination paths, equipment wash-water and solids that may enter drains |
| `awri-yarra-yering-wastewater-2025` | extension_guidance | [AWRI and Yarra Yering, Overcoming water and wastewater challenges](https://sustainablewinegrowing.com.au/wp-content/uploads/2025/06/SWA_CaseStudy_Yarra-Yering_V2.pdf) | Actual winery cleaning, solids separation and wash-water fate example |
| `wineaustralia-ryecroft-caustic` | extension_guidance | [Wine Australia, Caustic Recovery, Ryecroft Winery case study](https://www.wineaustralia.com/getmedia/9780ab94-40fb-41ba-b5bd-d0f2eb0081e1/Caustic-re-use-%E2%80%93-transportable-container.pdf) | Actual differentiated caustic cleaning and racked lees destination evidence |
| `grape-must-fermentation-gas-2023` | literature | [Capture of Fermentation Gas from Fermentation of Grape Must, 2023](https://pmc.ncbi.nlm.nih.gov/articles/PMC9914771/) | Measured fermentation gas and distinct capture conditions, used to distinguish generation and actual release |
| `oiv-viti-641-2020` | official_guidance | [OIV-VITI 641-2020, Guide for the implementation of principles of sustainable vitiviniculture](https://www.oiv.int/standards/oiv-guide-for-the-implementation-of-principles-of-sustainable-vitiviniculture-) | Wine environmental monitoring and separation of resources, by-products, waste and wastewater |
| epa-ap42-natural-gas-2026 | official_guidance | [US EPA, AP-42 §1.4, Natural Gas Combustion, §§1.4.1–1.4.4 and Tables 1.4-1/2 (October 2026 correction)](https://gaftp.epa.gov/ap42/ch01/s04/final/c1s4_10_2026.pdf) | Nominates stationary equipment, control and fired-volume applicability for CO₂, CH₄, N₂O, CO and NOx as NO₂. Validate each site match and reporting basis. |
| ipcc-gas-stationary-carbon | official_guidance | [IPCC 2019 Refinement, Vol. 2, Ch. 2, §2.3.3.4](https://efdb.ipcc-nggip.iges.or.jp/public/2019rf/pdf/2_Volume2/19R_V2_2_Ch02_Stationary_Combustion.pdf#page=4) | Separate fossil and biogenic combustion CO₂ on the actual physical fuel carbon basis. |
