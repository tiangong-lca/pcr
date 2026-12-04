---
pcr_id: pcr.business-and-production-services.manufacturing-services-on-physical-inputs-owned-by-others.cocoa-chocolate-and-sugar-confectionery-manufacturing-services
language: en-US
status: candidate
sync_with: pcr.zh-CN.md
---

# Toll processing of customer-owned cocoa beans into unsweetened cocoa mass

## 1. Scope and Applicability

Use this PCR for a paid manufacturing service that converts another party's adequately dried whole cocoa beans into a separately traceable batch of unsweetened, non-alkalized, non-defatted cocoa mass (also called cocoa liquor, a non-alcoholic cocoa ingredient). The same customer holds title to the beans and the resulting cocoa mass continuously. Confirm an executed processing agreement and a separately identifiable service charge from an invoice or settlement record. The gate runs from intake into accepted processing custody to the first documented acceptance and net-weighed release to the customer or its designated carrier at the processor site. A supplier's advertised offer supports route plausibility; actual contract, lot, fee and release records establish eligibility.

Exclude cacao cultivation, harvesting, farm or origin fermentation and drying, toll remediation of inadequately dried beans, transport before receipt and after release, provider-owned manufacture or merchant sale, standalone testing or packaging, purchased nib or cocoa-mass feed, alkalization, pressing into cocoa butter or cake and further powder production, formulated dark chocolate and other chocolate or confectionery. Include in-process tests and the conditioning, holding and bulk containment needed to reach the accepted release gate.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.manufacturing-services-on-physical-inputs-owned-by-others.cocoa-chocolate-and-sugar-confectionery-manufacturing-services |
| classification_refs | CPC 3.0 88165, Cocoa, chocolate and sugar confectionery manufacturing services, narrower route under the Division 88 ownership and service-fee test. See the canonical classification mapping for the applicable acceptance decision. |
| covered_products | Paid service producing one customer-traceable lot of unsweetened, non-alkalized and non-defatted cocoa mass from that customer's eligible dried whole beans |
| excluded_products | Upstream cultivation and post-harvest conditioning, provider-owned goods, purchased nib processing, pressed cocoa products, formulated chocolate and standalone testing or packaging |
| representative_product | Toll cocoa-mass processing service quantified by net accepted cocoa mass at first release |
| production_route | Receipt and lot segregation, cleaning and recorded order of roasting and shell separation, nib grinding and any required refining, release testing, conditioning and net weighing |
| market_state | Separately charged processing service and customer-owned bulk cocoa mass in the documented liquid or solid release state |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Convert eligible customer-owned beans into traceable unsweetened cocoa mass meeting the customer's release specification |
| How much | Service for 1 kg net accepted cocoa mass as released |
| How well | Batch-specific acceptance of cocoa-only composition, reported native cocoa-butter fraction and basis, moisture, particle fineness with test method, and physical state at release |
| How long or cycle | A completed lot or matched completed release cohort, including its processing attempts, carried stock and support operations from intake to first accepted net-weighed release |
| reference_flow_link | `cocoa_toll_service` |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Toll conversion service for customer-owned cocoa beans into unsweetened cocoa mass |
| Reference flow property | Mass `93a60a56-a3c8-11da-a746-0800200b9a66` |
| Reference unit group | Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` |
| Reference unit | kg |
| Required qualifiers | processing site and dated cohort; owner and bean lot identifiers with origin and intake dryness acceptance; executed title and service fee evidence; production route and release lot identifier; cocoa-only composition and native cocoa-butter fraction with reporting basis; intake and release moisture with method and basis; release particle fineness with method and units; liquid or solid release state and weighing temperature when relevant; calibrated net weighing and first signed acceptance; rework and residual ownership and disposition |

The quantitative reference measures the service by mass of conforming goods. Record bean receipt and cocoa-mass return as physical custody exchanges. The cocoa-mass return carries the same accepted physical mass and opens no second reference or co-product allocation.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| `reference_mass` | Toll service | Mass `93a60a56-a3c8-11da-a746-0800200b9a66` | kg | Measure positive net as-released mass by calibrated transfer scale or traceable gross minus actual tare. Exclude the container, liner and pallet, unreleased product and repeat release entries. Preserve original weights, unit, scale and release event. |
| `mass_state_basis` | Beans, cocoa mass and cocoa residuals | Mass and mass fraction | kg and % by mass | Report each stock and transfer in its as-handled state and retain matrix, sampling, moisture method and wet or dry basis. Use comparable dry solids for a cocoa material reconciliation when moisture differs. The service denominator remains the as-released mass. |
| `energy_basis` | Electricity and thermal supply | Energy | kWh or MJ by carrier | Preserve original meter units and reconcile to invoices. Convert kWh to MJ only as a stated conversion of 3.6 MJ per kWh. Convert fuel volume using documented metering conditions and heating value for the actual fuel and state the value basis. For steam use metered net heat or matched mass and delivered-minus-return enthalpy. Keep electricity, purchased steam and combusted fuel separate. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Adequately dried whole cocoa beans accepted into processing custody at the declared site, with known customer ownership, intake condition and lot ID |
| starting_condition_role | Physical custody receipt of customer material for external processing |
| product_classification_scope | Fee-based conversion of the customer's existing beans to the customer's own cocoa mass through first accepted weighed release |
| recursive_input_rule | Preserve incoming beans and outgoing cocoa mass as customer material exchanges. Track recirculated nibs and mass by lot inside the service boundary and prevent a recursive service input. |
| upstream_dataset_requirement | Link provider electricity, purchased heat, fuel, water, bulk containment consumables and applicable residue treatment once. The customer goods system separately links bean production, prior fermentation and drying, and externally arranged transport once. |
| disclosure | Declare equipment and operation sequence, site gates, owner and fee evidence, lots and cohort cutoffs, energy sources, release state, stock, direct emissions, residual ownership and treatment, shared load mapping and exclusions. |

### Boundary Rules

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `boundary_custody` | Eligibility and release | Verify the executed charge for the conversion and continuous customer title to beans and finished mass. Match IDs through intake, production and first accepted weighed release. Keep the service amount and underlying goods transfers as separate exchanges. | `unsd-cpc3-2025`, `moka-origins-toll-grinding`, `cbi-cocoa-processing-2018` |
| `boundary_operations` | Covered cocoa line | Include on-site segregated holding, bean cleaning, roasting and shell separation in the order used, grinding and refining, release sampling, necessary conditioning and temporary holding, loading or bulk containment for first release, and attributable setup, shutdown and cleaning. Use the site route and releases as evidence for included activities. | `pronatec-cocoa-mass`, `codex-cxs141`, `jrc-fdm-bref-2019` |
| `boundary_external` | Excluded operations | Exclude beans' field/post-harvest preparation and pre-gate freight, later distribution and chocolate production, independent tests and packing services, and routes that buy or take ownership of the beans or sell their own mass. Link the customer's upstream bean and transport datasets through the goods system when modelling the full product. | `unsd-cpc3-2025`, `unsd-isic4-1073`, `cbi-cocoa-processing-2018` |
| `boundary_residuals` | Residuals and direct releases | At each actual exit, record ownership, quantity and fate of shell, fines, rejects, cleaning effluent and directly released pollutants where applicable. Distinguish off-site waste transfers from elementary emissions to the environment and attach the attributable treatment once. Attribute on-site combustion only to the site that actually burns the fuel. | `jrc-fdm-bref-2019` |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| `cocoa_conversion` | Custody receipt, bean conversion and accepted release | `required` | All covered lots from intake to first accepted release and their attributable processing attempts | Physical transfers, lot conversion, utilities and service performance | 1 kg reference flow |
| `line_support` | Line cleaning and wastewater handling | `required` | Cleaning and associated waste handling that serve the cohort. Document dry cleaning and whether wet work occurs. | Segregated support burdens and actual routes | 1 kg reference flow |

Collect actual applicable exchanges per accepted reference flow and document applicability for each conditional case. Add a separate atomic row for each observed exchange not listed here, such as a different fuel, cleaning agent or release container. Account for directly released substances by specific substance and compartment. Site measurement and documented actual fate are required because the available public sources establish neither comparable quantity ranges nor factors for this service. Keep interim holds, work in progress and internal rework in the lot ledger.

### Process: Custody receipt, bean conversion and accepted release (`cocoa_conversion`)

#### Inputs

##### Product flows

###### Customer-owned dried whole cocoa beans (`dried_cocoa_beans`)

Weigh the admitted bean lot in its actual intake state and match its custody and moisture record.

- Selected flow: Customer-owned dried whole cocoa beans
- Flow property / unit: Mass / kg
- Amount rule: Measured or documented cohort amount
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `moka-origins-toll-grinding`, `pronatec-cocoa-mass`

###### Low-voltage electricity for conversion (`conversion_electricity`)

Use measured or causally attributed low-voltage draw serving the recorded line. If the supply specification differs, select the appropriate distinct electricity exchange.

- Selected flow: Low-voltage electricity for conversion
- Flow property / unit: Energy / kWh
- Amount rule: Measured or documented cohort amount
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `jrc-fdm-bref-2019`

###### Natural gas supplied to site (`roaster_natural_gas`)

If site gas serves the cohort through a roaster, boiler or thermal oxidizer, account for the upstream supply of gas actually burned plus evidenced attributable non-combustion losses. Record the losses and their fate separately. Leave unused stock, returns and gas used by other customers outside this amount. Link supply once and account for the site's direct combustion separately. Purchased steam carries off-site generation through its supplier dataset, while site-generated steam is an internal transfer.

- Selected flow: Natural gas supplied to site
- Flow property / unit: Energy / MJ
- Amount rule: Divide the documented cohort gas supply energy in MJ by the matched positive net kg of accepted cocoa mass.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_gas_combustion`
- Sources: `jrc-fdm-bref-2019`, `ipcc-2006-stationary-combustion`

###### Purchased process steam (`supplied_steam`)

When used, record purchased steam serving the cohort from documented net energy delivered. Site-produced steam is an internal transfer.

- Selected flow: Purchased process steam
- Flow property / unit: Energy / MJ
- Amount rule: Measured or documented cohort amount
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `jrc-fdm-bref-2019`

###### Polyethylene bulk container liner (`bulk_pe_liner`)

If this material is used for the first release, record the measured or evidenced issued mass separately from container tare. Use a separate specific row where the actual material differs.

- Selected flow: Polyethylene bulk container liner
- Flow property / unit: Mass / kg
- Amount rule: Measured or documented cohort amount
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `jrc-fdm-bref-2019`

#### Outputs

##### Product flows

###### Toll conversion service for customer-owned cocoa beans into unsweetened cocoa mass (`cocoa_toll_service`)

Count the agreed transformation at the first documented accepted net-weighed release. This is the single quantitative reference.

- Selected flow: Toll conversion service for customer-owned cocoa beans into unsweetened cocoa mass
- Flow property / unit: Mass / kg
- Amount rule: 1 kg
- Value mode: Fixed reference (`fixed_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `unsd-cpc3-2025`, `moka-origins-toll-grinding`, `pronatec-cocoa-mass`

###### Customer-owned unsweetened unpressed cocoa mass (`returned_cocoa_mass`)

Record the same accepted net quantity as a physical return under continuous customer title, without a second reference or ordinary joint-product credit.

- Selected flow: Customer-owned unsweetened unpressed cocoa mass
- Flow property / unit: Mass / kg
- Amount rule: Measured or documented cohort amount
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `codex-cxs141`, `pronatec-cocoa-mass`

###### Separated cocoa bean shell accepted as a useful output (`useful_cocoa_shell`)

Use only for a separately weighed shell transfer with documented owner and positively evidenced useful destination. Use the waste route for documented discards.

- Selected flow: Separated cocoa bean shell accepted as a useful output
- Flow property / unit: Mass / kg
- Amount rule: Measured or documented cohort amount
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `jrc-fdm-bref-2019`

###### Recovered cocoa nib fines accepted as a useful output (`useful_cocoa_fines`)

Use only for separately identified nib fines that exit for a documented useful destination. Keep internal rework in stock records and document ownership at separation and transfer.

- Selected flow: Recovered cocoa nib fines accepted as a useful output
- Flow property / unit: Mass / kg
- Amount rule: Measured or documented cohort amount
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `jrc-fdm-bref-2019`

##### Waste flows

###### Discarded cocoa bean shell (`discarded_cocoa_shell`)

Weigh shells sent for waste management and document ownership, receiving entity and ultimate treatment. Separate waste shell from any useful shell transfers.

- Selected flow: Discarded cocoa bean shell
- Flow property / unit: Mass / kg
- Amount rule: Measured or documented cohort amount
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `jrc-fdm-bref-2019`

###### Discarded cocoa nib fines (`discarded_cocoa_fines`)

Measure nib fines sent to waste treatment. Keep their quantity, owner and treatment distinct from shell waste, saleable fines and internal rework.

- Selected flow: Discarded cocoa nib fines
- Flow property / unit: Mass / kg
- Amount rule: Measured or documented cohort amount
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `jrc-fdm-bref-2019`

###### Discarded off-specification cocoa mass (`discarded_offspec_mass`)

Record nonconforming cocoa mass routed to treatment at terminal exit. Track retained mass, samples and all rejects and rework in the lot ledger. Add the specific physical exchange if unprocessed rejected beans leave custody.

- Selected flow: Discarded off-specification cocoa mass
- Flow property / unit: Mass / kg
- Amount rule: Measured or documented cohort amount
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `jrc-fdm-bref-2019`, `pronatec-cocoa-mass`

##### Elementary flows

###### Fossil carbon dioxide to air (`onsite_fossil_co2`)

Quantify CO₂ from the fossil-carbon fraction of gas burned by installed stationary equipment that serves the cohort. A mixed roaster or oxidizer stack may also carry cocoa-derived CO₂. Use an evidenced carbon-origin split before assigning the mixed outlet result to this fossil flow.

- Selected flow: Fossil carbon dioxide to air
- Flow property / unit: Mass / kg
- Amount rule: Divide the fossil share of emitted CO₂ in kg by the matched positive net kg of accepted cocoa mass.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_gas_combustion`
- Sources: `ipcc-2006-stationary-combustion`, `epa-ap42-natural-gas-combustion`

###### Biogenic carbon dioxide to air (`onsite_biogenic_co2`)

Use for combustion CO₂ only if the delivered fuel's biogenic carbon fraction is physically evidenced. Record that fraction separately from fossil CO₂. For a mixed outlet with evidenced cocoa-derived CO₂, identify its process contribution separately before combining non-overlapping masses in the matching elementary flow.

- Selected flow: Biogenic carbon dioxide to air
- Flow property / unit: Mass / kg
- Amount rule: Divide the independently supported biogenic share of emitted CO₂ in kg by the matched positive net kg of accepted cocoa mass.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_direct_release`
- Sources: `ipcc-2006-stationary-combustion`, `pa-dep-blommer-cocoa-roast-ract`

###### Methane to air (`onsite_combustion_methane`)

Quantify methane in actual exhaust from installed gas combustion, including attributable startup and shutdown where relevant. Track separately any methane in documented on-site gas leakage or unburned purges released to air, using the measured loss and the gas composition. Check each outlet and interval for overlap before reporting both contributions under the appropriate native methane identity.

- Selected flow: Methane to air
- Flow property / unit: Mass / kg
- Amount rule: Divide attributed methane mass measured or calculated for the applicable source in kg by the matched positive net kg of accepted cocoa mass.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_gas_combustion`
- Sources: `ipcc-2006-stationary-combustion`, `epa-ap42-natural-gas-combustion`

###### Nitrous oxide to air (`onsite_combustion_nitrous_oxide`)

Quantify nitrous oxide from actual stationary gas combustion. Match any factor to the installed equipment and controls, including burner design and relevant duty. Record the species mass in kg.

- Selected flow: Nitrous oxide to air
- Flow property / unit: Mass / kg
- Amount rule: Divide attributed nitrous oxide mass in kg by the matched positive net kg of accepted cocoa mass.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_gas_combustion`
- Sources: `ipcc-2006-stationary-combustion`, `epa-ap42-natural-gas-combustion`

###### Carbon monoxide to air (`onsite_carbon_monoxide`)

When material, quantify carbon monoxide using representative outlet monitoring or a compatible factor for the combustion equipment, control configuration and actual duty. Include a separately supported roast contribution only if the chosen mass basis leaves it uncovered.

- Selected flow: Carbon monoxide to air
- Flow property / unit: Mass / kg
- Amount rule: Divide attributed carbon monoxide mass in kg by the matched positive net kg of accepted cocoa mass.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_direct_release`
- Sources: `epa-ap42-natural-gas-combustion`

###### Nitric oxide to air (`onsite_nitric_oxide`)

Report nitric oxide when material and supported by actual outlet speciation or a transferable species-specific factor for the installed source. A total NOₓ result expressed as NO₂ equivalent provides no nitric oxide mass by itself.

- Selected flow: Nitric oxide to air
- Flow property / unit: Mass / kg
- Amount rule: Divide attributed mass of nitric oxide in kg by the matched positive net kg of accepted cocoa mass.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_direct_release`
- Sources: `epa-ap42-natural-gas-combustion`

###### Nitrogen dioxide to air (`onsite_nitrogen_dioxide`)

Report nitrogen dioxide when material and supported by actual outlet speciation or a transferable species-specific factor for the installed source. Retain any separate total NOₓ result as supporting evidence without converting it to this species mass.

- Selected flow: Nitrogen dioxide to air
- Flow property / unit: Mass / kg
- Amount rule: Divide attributed mass of nitrogen dioxide in kg by the matched positive net kg of accepted cocoa mass.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_direct_release`
- Sources: `epa-ap42-natural-gas-combustion`

###### Acetic acid to air (`roast_acetic_acid`)

Cocoa heating can release acetic acid. Use a representative acetic-acid result from the actual discharge downstream of controls, including any separately documented bypass, or a compound-specific factor demonstrably compatible with that roast configuration and outlet. Bean acid content, pre-control observations and total volatile organic compounds (VOC) provide no acetic acid discharge mass.

- Selected flow: Acetic acid to air
- Flow property / unit: Mass / kg
- Amount rule: Divide attributed mass of acetic acid emitted in kg by the matched positive net kg of accepted cocoa mass.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_direct_release`
- Sources: `pa-dep-blommer-cocoa-roast-ract`

###### Particulate matter with aerodynamic diameter at most 10 µm released to air (`process_pm10`)

Record this size fraction from representative monitoring or a compatible calculation at the actual outlet. Include any material combustion contribution only on a common particle-size and filterable or condensable basis. For a combined outlet measured as PM₁₀, use its measured mass once or sum only demonstrated non-overlapping contributions. Collected dust remains a physical residue.

- Selected flow: Particulate matter with aerodynamic diameter at most 10 µm released to air
- Flow property / unit: Mass / kg
- Amount rule: Divide the supported, non-overlapping PM₁₀ mass in kg by the matched positive net kg of accepted cocoa mass.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_direct_release`
- Sources: `jrc-fdm-bref-2019`, `epa-ap42-natural-gas-combustion`

### Process: Line cleaning and wastewater handling (`line_support`)

#### Inputs

##### Product flows

###### Low-voltage electricity for line cleaning (`cleaning_electricity`)

Take the separately measured or apportioned draw of cleanup equipment serving the cohort. Exclude electricity already assigned to conversion or treatment.

- Selected flow: Low-voltage electricity for line cleaning
- Flow property / unit: Energy / kWh
- Amount rule: Measured or documented cohort amount
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `jrc-fdm-bref-2019`

###### Treated municipal supply water (`cleaning_water`)

If municipal water is used for wet cleaning, record metered or attributable intake. Record any different actual supply as its own atomic flow.

- Selected flow: Treated municipal supply water
- Flow property / unit: Volume / m3
- Amount rule: Measured or documented cohort amount
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `jrc-fdm-bref-2019`

#### Outputs

##### Waste flows

###### Cocoa-line cleaning wastewater transferred for treatment (`cleaning_wastewater`)

When a collected stream crosses the treatment boundary, document measured or defensibly determined volume and receiving wastewater treatment. For on-site treatment, model the actual linked treatment and direct discharge separately.

- Selected flow: Cocoa-line cleaning wastewater transferred for treatment
- Flow property / unit: Volume / m3
- Amount rule: Measured or documented cohort amount
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `jrc-fdm-bref-2019`

## 7. Allocation and Co-product Handling

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `allocation_subdivision` | Dedicated and shared operation | Subdivide by site, meter, line and lot first. Allocate an indivisible shared load using a documented causal driver such as run time weighted by measured load or measured utility duty, with all jobs using that load represented. Allocate cohort support once. Reconcile shares to the parent meter and report a sensitivity check if the driver materially affects results. | `jrc-fdm-bref-2019` |
| `allocation_service_transfer` | Service and returned goods | Assign attributable provider burdens to the service. Record customer bean and cocoa-mass custody quantities separately so the customer's product model can compose bean production and purchased service once. Exclude the cocoa mass's market value and the processing fee as allocation drivers for the physical service/material pair. | `unsd-cpc3-2025`, `moka-origins-toll-grinding` |
| `allocation_rework` | Holds, rejects and rework | Assign attempted processing, testing, transport within the site and residue treatment to the originating jobs. Retain rework in the same lot genealogy, carry its mass and attributable burdens through stock cutoffs, and count released mass once. Attribute permanently failed lots to the supported campaign only when their causal link is documented. A stand-alone zero-acceptance cohort has no normalizable service output. | |
| `allocation_residuals` | Separated shells and fines | A residual's transfer to an owner or handler supplies custody evidence. Require documented useful output specification, actual destination and either verified acceptance as a useful product or another observed use before treating it as a joint product. Apply subdivision first, then an evidenced physical or other causal relationship for genuine joint production, disclose residual treatment and test sensitivity to alternatives. No default substitution or avoided-product credit applies. | `jrc-fdm-bref-2019` |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_custody | cocoa_conversion | Customer beans and candidate service | Executed order, fee and intake ledger | site, customer, contract ID, bean lot, origin, title clause, moisture, receipt event and time, gross, tare, net, service charge and settlement ID | Cross-check order, settlement record and custody transfer against batch issue documents | kg, currency | Each intake and charge or correction | From first intake through settlement for each matched cohort | Declared processor site and same customer for each lot | Sum unique physical receipt events by lot. Verify the charged service separately. | Executed contract, actual fee record, lot receipt and calibrated scale record |
| cp_release | cocoa_conversion | Accepted cocoa mass and service denominator | QA release and weigh docket | lot genealogy, composition and cocoa-butter basis, moisture and method, fineness and method, physical state, temperature as applicable, gross and tare or net transfer, event time, acceptance status and approver | Match signed or auditable electronic first acceptance with calibrated net transfer by batch and sublot | kg, % by mass, specification test unit, °C as applicable | Each candidate release and reversal | Cohort's lot intake through uniquely accepted release events, including later records needed to close the cohort | Processor gate | Sum positive net accepted releases once after netting corrections. | Scale calibration, sample lineage, specification, test results and signed release with change history |
| cp_stock | cocoa_conversion | Cocoa material and burden carry | Batch and inventory ledger | lot, timestamp, cutoff, opening and closing mass by material state, intake, transfers, rework, reject, measured moisture, processing time and linked burdens | Trace lots through equipment logs, stock counts and split or merge records | kg, % by mass, h | Each material movement and cohort cutoff | Covers inventory at both cutoffs and the same intake-to-release cohort | Same custody and production perimeter | Reconcile material and burdens by lot. Deduplicate internal transfers and retain carry across adjacent periods. | Inventory counts and mass-method basis, genealogy and meter-to-run crosswalk |
| cp_utilities | cocoa_conversion | Energy by carrier | Meter, operating log, fuel or heat invoice | meter ID, carrier, interval, start and end readings, units, run and lot IDs, conditioning and idle times, heating value or steam enthalpy, shared users and their driver values | Reconcile dedicated meters to site supply and separate metered or apportioned shared loads by carrier and stage | kWh, MJ and invoice units | Each run and utility interval | Same cohort and attributable startup, shutdown and hold windows, including prior carried work | Production equipment and shared services used by the line | Sum by actual carrier and allocate shared loads using the documented causal driver. | Meter calibration, supplier invoice, heat conversion evidence and reconciled share ledger |
| cp_support | line_support | Cleaning supplies and effluent | Cleaning log, utility record and wastewater transfer or discharge record | cleaning cycle, lot link, meter IDs and readings, water source, electrical load, specific cleaning agent and amount, effluent volume or mass, route and treatment custody, verified discharge species and compartment when applicable | Join each dry or wet cycle to beneficiaries and reconcile metering and treatment records | kWh, m3, kg | Per cycle and effluent transfer or measurement interval | Attributable setup, changeover, shutdown and treatment for the same cohort | Processing line and identified treatment boundary | Aggregate by cycle, actual substance and destination. Assign only the attributable support load. | Sanitation record, readings and actual manifests or discharge monitoring |
| cp_residuals | cocoa_conversion | Separated shells, fines and off-specification materials | Weigh ticket, disposition register and waste or product receipt | parent lot, separate material identity, wet or dry basis, moisture, mass, owner, first transfer, carrier, receiving entity, end destination and reason for classification | Weigh segregated material and match retained stock, internal rework or external routing to signed disposition evidence | kg and % by mass | Each segregation or transfer | Same cohort, including retained residual stock at both cutoffs | Site separation and verified downstream receiver | Group by material, lot and fate. Distinguish retained stock from transfers and count a terminal transfer once. | Calibrated weights, contracts, transfer receipts and downstream disposition evidence |
| cp_gas_combustion | cocoa_conversion | Actual stationary gas supply, firing and losses | Burner meter and operating log, fuel specification, invoice, loss and outlet records | burner and outlet ID, direct or indirect firing, boiler or oxidizer service, controls including bypass, fuel grade and composition, carbon origin, meter ID, meter location and interval, evidenced active firing time or state, downstream unburned purge, fuel bypass and unused return quantities and destinations, volume temperature and pressure or energy basis, higher or lower heating value, stock and transfers where applicable, burned quantity, evidenced loss quantity and fate, lot and run IDs, shared-service driver | Reconcile supply to evidenced active firing and actual losses for the matched cohort. Match meter intervals to burner operating records and verify downstream gas paths. Compare site monitoring to applicable stationary factors by unit, fuel, technology, duty and control. Track service allocations between users and map gas-fired equipment to its actual exhaust outlets. | MJ, standard m3, kg by substance | Each meter interval and associated operating state | Same processing cohort including attributable startup, idle, shutdown and prior carried work | Installed gas-fired roaster, boiler or oxidizer serving the line | per 1 kg reference flow | Calibrated readings, fuel assay or supplier specification, loss documentation, run crosswalk, matched factor and monitoring evidence |
| cp_direct_release | cocoa_conversion | Actual air releases from cocoa processing and installed combustion | Outlet monitoring, control and activity logs, site-specific emission estimate | species, compartment, source and outlet ID, roast or firing phase, roast feed and duty, control or bypass state, wet or dry and reference flow conditions, species mass or concentration and flow, representativeness, interval, factor basis and uncertainty | Match each outlet and operating period to its serving operations and cohort. Identify combined, separate, controlled and bypass vents. Retain sample methods and both overlapping and separate coverage so each emitted mass can be counted once. | kg by substance and compartment, compatible mass concentration and exhaust flow | Each monitored or modeled operating interval | All attributable states and durations for the same cohort | Actual final outlets and documented bypasses serving the line | per 1 kg reference flow | Outlet map, representative species monitoring or applicable factors, calibration, control data and lot crosswalk |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| calc_accepted_mass | Service denominator | For a gross reading subtract measured tare in matching units. Sum the positive as-released net masses for unique accepted events, using corrected records where an acceptance entry was reversed or replaced. | cp_release | Total positive net accepted cocoa mass in kg | pronatec-cocoa-mass |
| calc_cohort_stock | Material and attributable burden | Opening stock plus admitted beans equals closing stock plus physical accepted release, non-service exits and documented mass losses on a common mass basis. Document processing moisture loss separately from cocoa solids and from sanitation water. Compare dry solids using wet mass times one minus the wet-basis moisture fraction where the records support that conversion. Track differences against a documented uncertainty allowance and investigate unexplained differences. Reconcile prior and current attributable burdens into released, closed-failure and carried-stock totals. | cp_custody; cp_stock; cp_release; cp_residuals; cp_utilities; cp_support; cp_direct_release | Matched stock and movement reconciliation with carried burdens and balance reconciliation | jrc-fdm-bref-2019 |
| calc_shared_load | Shared utilities or cleaning | Multiply the measured shared total by the target cohort's driver divided by the total driver for all supported jobs in the same interval. Preserve both driver quantities and confirm allocated shares sum to the measured total. | cp_utilities; cp_support; cp_stock | Attributed quantities by carrier, substance or support flow | jrc-fdm-bref-2019 |
| calc_gas_supply | Attributed gas energy and fuel burned | Use burner-meter quantities as burned gas only for intervals with evidenced active firing and after reconciling downstream unburned paths. Exclude metered gas purged without combustion, diverted through a fuel bypass, returned unused or otherwise unburned. If direct metering cannot isolate firing, use a documented fuel reconciliation on a consistent quantity basis. Add relevant opening stock to receipts and subtract closing stock, unused returns, unrelated uses and all other separately evidenced unburned diversions and losses to establish the burned amount. For supply add documented attributable non-combustion losses to the burned amount and resolve each loss fate separately. Convert gas mass or standard volume using the actual compatible heating value and reference conditions. Investigate unexplained meter differences. | cp_gas_combustion; cp_utilities; cp_stock | Separately tracked gas energy for supply and combustion, with documented loss and fate | ipcc-2006-stationary-combustion; jrc-fdm-bref-2019 |
| calc_stationary_release | Installed gas combustion and separate gas losses | Use representative species-resolved discharged mass or multiply actually burned fuel by a compatible stationary emission factor for the fuel grade, combustion equipment, operating duty and controls. Match mass, standard volume, or energy units and the higher or lower heating-value basis. For example, MJ burned times kg species per MJ gives kg species. Split CO₂ by supported carbon origin. For a documented unburned loss to air, use the lost gas mass times the measured or documented gas constituent mass fraction. Apply the actual service share for each interval before normalizing. | cp_gas_combustion; cp_direct_release; cp_release | Attributed mass in kg by substance and source, with unburned losses distinct | ipcc-2006-stationary-combustion; epa-ap42-natural-gas-combustion |
| calc_outlet_release | Roast and combustion outlet reconciliation | For each species, outlet and operating interval, use measured discharge mass or integrate representative concentration times corresponding exhaust flow over the actual duration, using consistent dry or wet and temperature/pressure conditions and converting to kg. Alternatively multiply actual relevant activity by a compatible species-specific factor for the final outlet and control state. At a common outlet use one representative measured species total within its covered fraction and time, or sum independently supported non-overlapping contributions. Count an evidenced bypass or uncovered interval once. Do not add modeled burner or cocoa-process mass to a total already covering that contribution. Use calc_shared_load for attributable shared intervals and retain the split if different native identity or carbon origin is required. Leave unresolved species, origin or quantity as an evidence gap. | cp_direct_release; cp_gas_combustion; cp_utilities; cp_release | Non-overlapping species masses in kg assigned to the accepted cohort | pa-dep-blommer-cocoa-roast-ract; epa-ap42-natural-gas-combustion |
| calc_normalize | Reference-flow inventory | Divide each verified cohort exchange total by the matched positive net accepted cocoa mass in kg. Use the burden of earlier stock when it is released and carry quantities and burden associated with future releases forward. Apply equivalent accounting to any documented allocation of genuine joint outputs. | cp_release; cp_stock; cp_utilities; cp_support; cp_residuals; cp_direct_release; cp_gas_combustion; cp_custody | Inventory per 1 kg reference flow | |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_title_trace | Permitted contract | Show customer title for input beans and released cocoa mass without an intervening transfer of title to the processor. Tie an actual service charge to the executed processing terms and show the lot chain through first release. | Executed agreement, invoice or settlement, intake and release linkage |
| dq_release_spec | Eligible source and output | Record evidence that the incoming beans were already sufficiently dried under the intake specification and that released material meets the applicable customer specification and site food-compliance controls. Retain test methods, results, physical state and acceptance, plus disposition of nonconforming lots. | Intake checks, controlled spec and batch QA decision with lot test results |
| dq_completeness | Cohort inventory | Show a calibrated positive net release mass, reconciled stocks and burden coverage with evidence for estimates or gaps, actual transport or treatment boundary, and individual reporting of relevant directly released substances. Treat missing traceable activity evidence as unresolved. | Scale records, inventory and meter logs, operating/treatment records and completeness statement |
| dq_residual_fate | Shells, fines and rejects | Disclose who owns each material on separation, who takes custody and the documented end destination. Keep wastewater separate and require evidence before treating any residual stream as useful output. | Lot disposition register, receiving records and treatment or recovery documentation |

## 9. Validation Rules

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `validate_scope` | Contract and goods identity | Require verified customer ownership before and throughout processing and after release, a genuine service fee, dried whole-bean input and a traceable cocoa-only mass release inside the stated route. Route merchant cocoa mass, pressed cocoa products and formulated dark chocolate elsewhere. | `unsd-cpc3-2025`, `codex-cxs141`, `moka-origins-toll-grinding`, `pronatec-cocoa-mass` |
| `validate_reference` | Denominator and qualifiers | Require exactly one service reference of 1 kg net accepted cocoa mass and at least one supported, positive net release for the cohort. Check net weights against unique acceptance, test, composition, moisture, fineness and state records. Reject denominator sums that include unaccepted mass, rework counted twice or packaging tare. | `pronatec-cocoa-mass` |
| `validate_cohort` | Material and utility reconciliation | Check matching beneficiary lots and temporal cutoffs for numerator and denominator. Reconcile opening and closing stock, reasoned treatment of failures, material and utility records and shared shares. An unsubstantiated zero or out-of-cohort utility total leaves coverage incomplete. | `jrc-fdm-bref-2019` |
| `validate_routing` | Outgoing custody and environmental flows | Check separate owners and destinations for shells and fines, signed transfers and actual treatments. Check any direct emissions at the discharge point and reject double counting of service and cocoa mass burdens, internal rework or duplicate residue transfer and treatment. | `unsd-cpc3-2025`, `jrc-fdm-bref-2019` |
| `validate_air_inventory` | Gas supply, combustion and roast releases | Verify actual gas burned against active firing and downstream gas path records. Account separately for attributable non-combustion losses. Require the fuel and outlet coverage claimed for each species, including operating state and any carbon-origin split. Check that an aggregate mixed-outlet measurement and its source components do not overlap in the inventory and that VOC totals are not reported as named species. Document a verified all-electric or externally supplied heat configuration where gas combustion is inapplicable. Missing source data is unresolved. | `ipcc-2006-stationary-combustion`, `epa-ap42-natural-gas-combustion`, `pa-dep-blommer-cocoa-roast-ract` |
| `validate_claims` | Dataset interpretation | Bind site criteria and test methods to the actual qualified lot. The reported LCA inventory and these checks provide no independent food compliance determination. Disclose evidence gaps, uncertainty, comparisons constrained by product state and sources of non-comparability. | `codex-cxs141`, `pronatec-cocoa-mass` |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | secondary_dataset once qualified for a comparable gate-to-gate processing service |
| downstream_use | Link as toll conversion in a customer cocoa mass life cycle alongside the bean supply and the customer's separate logistics |
| allowed_use | Match eligible bean input, documented title and fee, process equipment and thermal supply, reported release form and quality basis, site context and study boundary |
| excluded_use | Merchant cocoa goods proxy, full cocoa mass life cycle, cocoa-derived product substitution, generic chocolate processing or proof of food compliance |
| required_metadata | Site and period, contract scope, underlying ownership and release qualifiers, lot boundary and stock treatment, equipment, suppliers, utility allocation and residual fates |
| required_quality_disclosure | Completeness by exchange and route, missing activity and identity evidence, measured versus allocated utilities, repair or correction history, data uncertainty and exclusions |
| update_trigger | Change to title or service terms, incoming material eligibility, release specification or condition, line or energy supply, meter or stock accounting, or residual ownership or fate |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-2025 | official_guidance | [UNSD CPC Version 3.0 Explanatory Notes, 30 June 2025](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf), pp. 473–474 | Division 88 tests for physical input and output ownership and service fee, and subclass 88165 scope |
| unsd-isic4-1073 | official_guidance | [UNSD ISIC Revision 4 class 1073](https://unstats.un.org/unsd/classifications/Econ/Detail/EN/27/1073) | Related cocoa, chocolate and confectionery manufacturing activities for the wider class |
| moka-origins-toll-grinding | extension_guidance | [Moka Origins, Chocolate and Coffee Contract Manufacturing Services](https://mokaorigins.com/pages/manufacturing-services), Toll Grinding | First-party evidence that the provider offers conversion of customer-owned ingredients to cocoa mass, separately from provider-sourced production |
| pronatec-cocoa-mass | extension_guidance | [PRONATEC, Organic cocoa mass](https://pronatec.com/en/cocoa-processing/organic-cocoa-mass/), Tolling and specification testing | First-party evidence of processing customers' own beans, traceable batch production and release based on product specification, and solid or liquid delivery states |
| cbi-cocoa-processing-2018 | official_guidance | [CBI, A guide to product development for cocoa exporters, 27 June 2018](https://www.cbi.eu/market-information/cocoa-cocoa-products/joint-product-development) | Context for external processing fees and differentiation of origin preparation from manufacturing |
| codex-cxs141 | standard | [Codex Alimentarius CXS 141-1983, amended 2025](https://www.fao.org/fao-who-codexalimentarius/sh-proxy/ro/?lnk=1&url=https%253A%252F%252Fworkspace.fao.org%252Fsites%252Fcodex%252FStandards%252FCXS%2B141-1983%252FCXS_141e.pdf), sections 1–2 | Terminology and distinction between cocoa mass from nibs and fat-removed cocoa cake. Covered scope is limited to its stated single-ingredient route. |
| jrc-fdm-bref-2019 | official_guidance | [European Commission JRC, Best Available Techniques Reference Document for the Food, Drink and Milk Industries, 2019](https://bureau-industrial-transformation.jrc.ec.europa.eu/reference/food-drink-and-milk-industries), JRC118627 | Sector-wide methods for identifying and monitoring utilities, material losses, waste and treatment. Site records determine cocoa-service quantities. |
| epa-ap42-natural-gas-combustion | official_guidance | [US EPA AP-42, Natural Gas Combustion, October 2026](<https://www.epa.gov/sites/default/files/2020-09/documents/1.4_natural_gas_combustion.pdf>), §§ 1.4.2–1.4.4, Tables 1.4-1 and 1.4-2 | Stationary boiler and furnace emissions, control and activity basis. Apply factors only where equipment, gas and operating conditions are compatible with the actual source. The NOₓ factors alone cannot resolve NO and NO₂. |
| ipcc-2006-stationary-combustion | official_guidance | [IPCC 2006 Guidelines, Volume 2, Chapter 2, Stationary Combustion](<https://archive.ipcc-nggip.iges.or.jp/public/2006gl/pdf/2_Volume2/V2_2_Ch2_Stationary_Combustion.pdf>), §§ 2.3.1.1–2.3.1.3 and 2.3.3.4 | Verified fuel burned times a compatible factor and carbon-origin accounting for blended fuels. No site quantity or transferred default factor. |
| pa-dep-blommer-cocoa-roast-ract | official_guidance | [Pennsylvania DEP, Blommer Chocolate Greenville Plant RACT III review](<https://files.dep.state.pa.us/Air/AirQuality/AQPortalFiles/Permits/RACT/RACT%20II%20is%20RACT%20III/Blommer%20Chocolate%20Co%20Greenville%20Plant/RACT%202%20equals%20R3%20Review%20memo%20Blommer%208.1.2023%20%28updated%29%20JR.pdf#page=13>), process-related VOC discussion and historical stack testing for source 109 | Identifies acetic acid among cocoa volatiles, process release during heating and testing for aggregate VOC. The other plant's monitoring and permit calculations provide no site-specific acetic acid quantity. |
