---
pcr_id: pcr.community-social-and-personal-services.sewage-and-waste-collection-treatment-and-disposal-and-other-environmen-da21c207.ship-breaking-and-other-dismantling-of-wrecks-services
language: en-US
status: candidate
sync_with: pcr.zh-CN.md
---

# Land-based dismantling of surrendered fiberglass recreational vessels

## 1. Scope and Applicability

This PCR models the paid service of dismantling an authorized, already surrendered recreational vessel with a conventional glass-fiber-reinforced polymer (GFRP) hull and separating its materials at a land-based facility. The customer may be the boat owner or a program paying on the owner's behalf. The service starts with documented site acceptance and ends when the provider's closeout is accepted and the first authorized receiver has signed for each separated stream. It measures the service provider's actual operations, the custody and mass of vessel material, and the observed route of each stream.

CPC 3.0 subclass 94312 includes ship-breaking and dismantling of wrecks to separate recoverable materials. It excludes dismantling to obtain items for sale, which is classified under the relevant wholesale or retail subclass. The restriction to paid, land-based service on surrendered fiberglass recreational vessels is narrower than the subclass [unsd-cpc30-2025]. South Carolina's Invitation for Bid 5400026443 establishes distinct lots for staging, land transport, dismantling and material separation, and separate fiberglass processing. The award notice identifies the dismantling lot and contract, and the state later documented completed work in 2024. The state reported metal recycling and landfilling of fiberglass hull material after its planned fiberglass route proved infeasible. Those outcomes establish a real service and a reason to record actual fates. The pilot totals cover multiple vessels and standalone motors and cannot supply a per-vessel inventory [sc-dhec-vtip-bid-2024; sc-dhec-vtip-award-2024; scdes-vtip-outcomes; noaa-rimta-vessel-materials].

Apply this route only when the order and documented starting condition separate it from vessel collection, other service contracts and recovery of named reusable articles for resale. Record the actual authorization, custody and material status as foreground evidence.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.community-social-and-personal-services.sewage-and-waste-collection-treatment-and-disposal-and-other-environmen-da21c207.ship-breaking-and-other-dismantling-of-wrecks-services |
| classification_refs | CPC 3.0 94312, narrower |
| covered_products | Land-based fee dismantling and material separation for one approved, surrendered conventional GFRP-hull recreational vessel |
| excluded_products | In-water salvage and sinking, pre-acceptance collection and transport, independent staging or preconditioning, standalone engine or trailer dismantling, downstream facility operations, dismantling for resale of reusable articles, and other hull materials or commercial ship classes |
| representative_product | Completed dismantling service for one accepted conventional GFRP-hull recreational boat with declared hull size class and components |
| production_route | Authorized land-site acceptance, provider dismantling and material separation, documented first receiver transfer for each stream and accepted closeout |
| market_state | Service delivered under an order to the commissioning customer or program |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Deliver land-based dismantling and material separation for one authorized surrendered conventional GFRP-hull recreational vessel. |
| How much | One accepted and completed vessel item. The count derives from its unique registered vessel identifier tied to one closed service order. |
| How well | Match surrender and authorization to the vessel, verify completed dismantling and closeout, and reconcile component fate, measured stream masses and the first authorized receiver's receipts. |
| How long or cycle | One service cycle from the dated land-site acceptance through the final documented stream handoff and accepted service closeout. Both must be complete. |
| reference_flow_link | `reference_product` |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Land-based dismantling service for a surrendered fiberglass recreational vessel |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | item |
| Required qualifiers | service order and pseudonymized vessel key traceable to registration; hull material and build, length overall and hull size class; vessel class and recorded acceptance condition; included components and pre-acceptance exclusions; named site and reporting period; authorized surrender and signed acceptance and custody changes; closeout evidence; measured net stream masses with vessel or qualifying cohort linkage and first receiver receipts; realized route and destination for each component and material stream |

Declare these qualifiers in foreground package metadata, process notes, the reference flow comment or another auditable field. Maintain the source identifier linkage in controlled foreground records so that public metadata can protect the owner.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| completed_vessel_item | reference product | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` | item | Count one distinct registered vessel only after its order has an accepted closeout and every in-scope stream has a first-receiver record. Repeat work and split loads retain the same vessel key. |
| vessel_and_stream_mass | surrender transfer and material outputs | Mass | kg | Use measured net intake mass and measured net mass per stream in the same boundary. Record scale, gross, tare, time and vessel or cohort key. Document moisture or other changes relevant to reconciliation. Convert recorded volume to mass only with traceable stream-specific density and stated conditions. |
| energy_quantity | purchased electricity and on-site fuel | Energy or volume as recorded for the individual input | kWh for grid electricity, L for diesel | Use event-window meter readings or supported job-level consumption records. Preserve the quantity and unit of each energy carrier separately. If reported in MJ, convert electrical kWh with 3.6 MJ/kWh and avoid duplicate energy entries. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | One authorized and already surrendered end-of-life recreational vessel with conventional GFRP hull, physically accepted at the land site with documented vessel identity, net mass, custody and retained components. |
| starting_condition_role | Customer article entering as a recorded waste transfer and the object of the paid service. Ownership or custody changes follow the surrender and service documents. |
| product_classification_scope | Narrower scope of CPC 3.0 94312 for land-based dismantling and material separation of the defined vessel. |
| recursive_input_rule | Record the accepted vessel once at intake with prior activities disclosed. Do not link it back to the dismantling service or add a second whole-vessel manufacturing or use burden at this gate. |
| upstream_dataset_requirement | Use actual foreground purchases and appropriate upstream datasets for consumed onsite inputs. If the study extends to manufacture, vessel use, pre-acceptance transport, or separately commissioned preparation, represent them in separate verified modules with explicit interface and duplicate-burden checks. |
| disclosure | Report legal custody and physical handoff, what was already removed, onboard components, any ancillary site activity, attributable transfer logistics, verified first receivers and the separate downstream system. |

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| custody_perimeter | provider-responsible movements | The physical perimeter and contracted responsibility must both be documented. For each stream, follow custody to the first authorized external receiver. Include provider-responsible, in-contract movement to that handoff when supported by measured job or cohort records. If a separate receiver or carrier takes custody at the site gate, end the service at that documented handoff and record onward movement separately. | sc-dhec-vtip-bid-2024, sc-dhec-vtip-award-2024, noaa-rimta-vessel-materials |
| accept_authorized_vessel | service start | Require a surrender record, rights or authorization for the identified vessel, its acceptance date at the dismantling site, recorded custody and a baseline component inventory. Treat earlier pickup, towing, staging, and separately sold abatement or preconditioning as distinct services. Disclose what was absent at acceptance and the supporting record. | sc-dhec-vtip-bid-2024, sc-dhec-vtip-award-2024, noaa-rimta-vessel-materials |
| include_site_work | in-scope operations | Include measured onsite activity attributable to dismantling, separation, integrated handling, incident response or repeat work when recorded for the same order, and closeout. Include separately identified onsite service residuals and direct releases when supported. Preserve in-contract handoff activity separately from dismantling in the activity ledger. | sc-dhec-vtip-bid-2024, noaa-rimta-vessel-materials |
| first_receiver_gate | material handoff | Use the dated acceptance receipt, stream identity, measured mass and authorized recipient to close each transfer. An authorization or destination proposal alone does not prove an actual transfer or final treatment. Link further treatment or transport only in separate downstream models with explicit interface and verified evidence. | sc-dhec-vtip-bid-2024, scdes-vtip-outcomes |
| separate_other_services | scope exclusions | Exclude independent transport, abatement, preparation or facility operation contracts, mere storage, marine recovery, sinking, and wreck dismantling to obtain items for retail or wholesale sale. Do not use this PCR to supply a proxy for any such service. | unsd-cpc30-2025, sc-dhec-vtip-bid-2024, sc-dhec-vtip-award-2024 |
| separate_vessel_residues_and_power | vessel-origin fluids, site machinery and carrier | Count only vessel fluids present at documented site acceptance and removed under the same dismantling scope. Record distinct retained tank, engine oil and bilge streams where individually managed. Separately account for onsite machinery fuel and any required first-handoff movement from purchased carriers. Use supply-only fuel with directly modelled operations; remove a site or contractor activity from separate modelling only to the extent a full-use provider inventory actually includes it. Exclude voyage, towing, separately performed preparation and downstream processing. | noaa-rimta-vessel-materials, basel-ship-dismantling-technical, epa-mobile-ghg |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| vessel_dismantling | Accepted land-based vessel dismantling | required | Authorized GFRP recreational vessel accepted and fully closed with documented stream handoffs | foreground service process | reference_product |

Document separate cost, work and custody records for the initial acceptance, onsite dismantling/separation, and each first handoff. The exchange cards below name distinct foreground flows of this route. For each additional actual consumed material, exchange from in-contract handoff, component stream, or elementary release, record its own specific identity, quantity, unit and applicability as a separate flow. Record an absence as supported non-applicability only after checking the order and site records. Unknown measurements are missing data. Separate species, material classes and destinations in the evidence ledger, even when a vehicle carries several streams.

### Process: Accepted land-based vessel dismantling (`vessel_dismantling`)

#### Inputs

##### Product flows

###### Purchased grid electricity (`grid_electricity`)

Record measured purchased electricity attributable to this order or the matched equipment accounting window.

- Selected flow: Purchased grid electricity
- Flow property / unit: Energy / kWh
- Amount rule: Record measured purchased electricity attributable to this order or the matched equipment accounting window. Apply the per-completed-item rule to evidence-backed quantities.
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol:
- Sources: `sc-dhec-vtip-bid-2024`

###### Diesel fuel supplied to onsite equipment (`equipment_diesel`)

Record only supplied diesel attributable to actual in-scope equipment and use compatible supply-only background. Verify grade and stock-adjusted quantity independently of combustion and vessel fuel removal.

- Selected flow: Diesel fuel supplied to onsite equipment
- Flow property / unit: Volume / L
- Amount rule: Reconciled attributable onsite diesel supply in L divided by N.
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol: `cp_dismantling_engines`
- Sources: `epa-mobile-ghg`, `epa-stationary-ghg`

###### Polypropylene oil sorbent pad for dismantling cleanup (`polypropylene_oil_cleanup_pad`)

Use only for actual separately recorded oil-sorbent pads with verified polypropylene composition and issue for this in-scope job. Record clean dry net mass and close unused returns or stock. Record other actual supplies individually.

- Selected flow: Polypropylene oil sorbent pad for dismantling cleanup
- Flow property / unit: Mass / kg
- Amount rule: Attributed stock-adjusted dry supplied pad mass divided by N.
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol: `cp_vessel_removed_fluids`
- Sources: `epa-sorbent-guidance-2024`; `noaa-rimta-vessel-materials`

###### Contracted road freight service for first-receiver handoff (`purchased_outbound_haul`)

Use documented payload and loaded distance only for a third-party shipment attributable to the provider's in-scope handoff. Record vehicle, actual route and empty travel separately for coverage.

- Selected flow: Contracted road freight service for first-receiver handoff
- Flow property / unit: Mass-distance / t·km
- Amount rule: Use documented payload and loaded distance only for a third-party shipment attributable to the provider's in-scope handoff. Record vehicle, actual route and empty travel separately for coverage. Apply the per-completed-item rule to evidence-backed quantities.
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol:
- Sources: `sc-dhec-vtip-bid-2024`, `sc-dhec-vtip-award-2024`, `noaa-rimta-vessel-materials`

##### Waste flows

###### Surrendered conventional GFRP-hull recreational vessel (`surrendered_vessel`)

Record the measured net intake mass of the authorized article and its included components once. Exclude the trailer and anything removed before acceptance.

- Selected flow: Surrendered conventional GFRP-hull recreational vessel
- Flow property / unit: Mass / kg
- Amount rule: Record the measured net intake mass of the authorized article and its included components once. Exclude the trailer and anything removed before acceptance. Apply the per-completed-item rule to evidence-backed quantities.
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol:
- Sources: `unsd-cpc30-2025`, `sc-dhec-vtip-bid-2024`, `noaa-rimta-vessel-materials`

#### Outputs

##### Product flows

###### Land-based dismantling service for a surrendered fiberglass recreational vessel (`reference_product`)

A completed and accepted service order earns one vessel item after all first-receiver handoffs.

- Selected flow: Land-based dismantling service for a surrendered fiberglass recreational vessel
- Flow property / unit: Number of items / item
- Amount rule: 1 item
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol:
- Sources: `unsd-cpc30-2025`, `sc-dhec-vtip-bid-2024`, `sc-dhec-vtip-award-2024`, `scdes-vtip-outcomes`

##### Waste flows

###### Separated GFRP hull material classified as waste (`gfrp_hull_waste`)

Record net measured mass and the signed first-receiver transfer. Report landfill or any different ultimate fate only with actual fate evidence.

- Selected flow: Separated GFRP hull material classified as waste
- Flow property / unit: Mass / kg
- Amount rule: Record net measured mass and the signed first-receiver transfer. Report landfill or any different ultimate fate only with actual fate evidence. Apply the per-completed-item rule to evidence-backed quantities.
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol:
- Sources: `sc-dhec-vtip-bid-2024`, `scdes-vtip-outcomes`, `noaa-rimta-vessel-materials`

###### Separated carbon steel scrap classified as waste (`carbon_steel_scrap`)

Record measured net mass on a receipt identifying carbon steel. Use this row only for a verified material grade and waste status. The pilot's aggregate metal total cannot establish a composition.

- Selected flow: Separated carbon steel scrap classified as waste
- Flow property / unit: Mass / kg
- Amount rule: Record measured net mass on a receipt identifying carbon steel. Use this row only for a verified material grade and waste status. The pilot's aggregate metal total cannot establish a composition. Apply the per-completed-item rule to evidence-backed quantities.
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol:
- Sources: `sc-dhec-vtip-bid-2024`, `scdes-vtip-outcomes`, `noaa-rimta-vessel-materials`

###### Separated aluminum alloy scrap classified as waste (`aluminum_scrap`)

Record net measured mass only when the aluminum alloy stream and waste status are confirmed and traced to the actual receiver.

- Selected flow: Separated aluminum alloy scrap classified as waste
- Flow property / unit: Mass / kg
- Amount rule: Record net measured mass only when the aluminum alloy stream and waste status are confirmed and traced to the actual receiver. Apply the per-completed-item rule to evidence-backed quantities.
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol:
- Sources: `sc-dhec-vtip-bid-2024`, `scdes-vtip-outcomes`, `noaa-rimta-vessel-materials`

###### Waste engine lubricating oil from the accepted vessel (`spent_engine_oil`)

Where present at acceptance, record measured net mass and the actual stream-specific custody receipt. Do not infer this quantity from aggregate fuel and oil figures.

- Selected flow: Waste engine lubricating oil from the accepted vessel
- Flow property / unit: Mass / kg
- Amount rule: Where present at acceptance, record measured net mass and the actual stream-specific custody receipt. Do not infer this quantity from aggregate fuel and oil figures. Apply the per-completed-item rule to evidence-backed quantities.
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol:
- Sources: `sc-dhec-vtip-bid-2024`, `scdes-vtip-outcomes`

###### Spent lead-acid starter battery from the accepted vessel (`lead_acid_battery`)

When the chemistry and stream status are documented, record the measured net mass and trace the separate receiver receipt.

- Selected flow: Spent lead-acid starter battery from the accepted vessel
- Flow property / unit: Mass / kg
- Amount rule: When the chemistry and stream status are documented, record the measured net mass and trace the separate receiver receipt. Apply the per-completed-item rule to evidence-backed quantities.
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol:
- Sources: `sc-dhec-vtip-bid-2024`, `noaa-rimta-vessel-materials`

###### Waste residual marine diesel from the accepted vessel (`waste_residual_vessel_diesel`)

Use only for residual tank or fuel-line diesel accepted as part of the vessel, separated onsite under the dismantling order and transferred to a documented receiver as a distinct waste. Verify the actual grade or identity and net liquid mass. Another fuel grade requires its actual compatible identity. Keep operator fuel, spent lubricating oil and oily bilge distinct.

- Selected flow: Waste residual marine diesel from the accepted vessel
- Flow property / unit: Mass / kg
- Amount rule: Attributable net mass actually transferred for the completed cohort divided by N.
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol: `cp_vessel_removed_fluids`
- Sources: `noaa-rimta-vessel-materials`; `basel-ship-dismantling-technical`

###### Waste oily bilge water from the accepted vessel (`waste_oily_bilge_water`)

Use only for an independently identified oily bilge water stream actually captured and sent to the first authorized receiver. Confirm material condition from the actual records. A documented combined pump-out is one waste exchange of its actual composition and net mass. Record added wash liquid separately in the physical balance; neither water nor oil is counted again as a separate transfer from the same mixture.

- Selected flow: Waste oily bilge water from the accepted vessel
- Flow property / unit: Mass / kg
- Amount rule: Attributable net mass actually transferred for the completed cohort divided by N.
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol: `cp_vessel_removed_fluids`
- Sources: `noaa-rimta-vessel-materials`; `basel-ship-dismantling-technical`

###### Oil-contaminated polypropylene sorbent pad waste (`waste_oily_polypropylene_pad`)

Use for separately managed waste pads from recorded dismantling or attributable cleanup. Weigh net wet transferred material and verify the actual first receiver; subtract container tare and keep separately recovered free liquid and retained waste stock distinct. Combined pad and other waste is a single actual material flow.

- Selected flow: Oil-contaminated polypropylene sorbent pad waste
- Flow property / unit: Mass / kg
- Amount rule: Attributable net mass actually transferred for the completed cohort divided by N.
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol: `cp_vessel_removed_fluids`
- Sources: `epa-sorbent-guidance-2024`; `noaa-rimta-vessel-materials`

###### Separately transferred dry GFRP hull fines waste (`captured_gfrp_hull_fines_waste`)

Use for separately captured dry hull-cutting fines actually transferred as a distinct waste. Verify material origin, measured net weight and actual receiving route. If mixed inseparably with general hull material, abrasive or filter material, account for the actual combined handoff once and use independently verified component quantities only for vessel closure.

- Selected flow: Separately transferred dry GFRP hull fines waste
- Flow property / unit: Mass / kg
- Amount rule: Attributable net mass actually transferred for the completed cohort divided by N.
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol: `cp_dismantling_particles`
- Sources: `noaa-rimta-vessel-materials`; `niosh-monark-composite-dust`

##### Elementary flows

###### Fossil carbon dioxide released to air by onsite diesel equipment (`fossil_carbon_dioxide`)

Report qualified fossil CO2 from actual onsite machinery combustion with matched exhaust or fuel-origin and net burn evidence. Preserve method and air compartment, and disclose unresolved values.

- Selected flow: Fossil carbon dioxide released to air by onsite diesel equipment
- Flow property / unit: Mass / kg
- Amount rule: Attributed fossil carbon dioxide actually emitted from qualified onsite machinery, in kg divided by N.
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol: `cp_dismantling_engines`
- Sources: `epa-mobile-ghg`, `epa-stationary-ghg`, `ipcc-mobile-combustion-2006`

###### Biogenic carbon dioxide from onsite dismantling equipment exhaust to air (`dismantling_exhaust_biogenic_co2`)

Use for the evidenced biogenic exhaust fraction only. Require the actual fuel blend and documented biogenic carbon basis. Balance fossil and biogenic fractions to the same total CO2 using disjoint carbon amounts.

- Selected flow: Biogenic carbon dioxide to air
- Flow property / unit: Mass / kg
- Amount rule: Attributable emitted mass divided by the verified completed vessel count N.
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol: `cp_dismantling_engines`
- Sources: `epa-mobile-ghg`; `ipcc-mobile-combustion-2006`

###### Methane from onsite dismantling equipment exhaust to air (`dismantling_exhaust_ch4`)

Use source-specific CH4 measurement or an activity and factor matched to the actual engine, fuel and operating mode. Keep exhaust distinct from any noncombustion release.

- Selected flow: Methane to air
- Flow property / unit: Mass / kg
- Amount rule: Attributable emitted mass divided by the verified completed vessel count N.
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol: `cp_dismantling_engines`
- Sources: `epa-mobile-ghg`; `ipcc-mobile-combustion-2006`

###### Nitrous oxide from onsite dismantling equipment exhaust to air (`dismantling_exhaust_n2o`)

Use source-specific N2O measurements or a method compatible with the actual nonroad or stationary unit and fuel. The EPA nonroad compression-ignition factors cited for local pollutants do not establish N2O. Keep an uncovered amount unresolved.

- Selected flow: Nitrous oxide to air
- Flow property / unit: Mass / kg
- Amount rule: Attributable emitted mass divided by the verified completed vessel count N.
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol: `cp_dismantling_engines`
- Sources: `epa-mobile-ghg`; `ipcc-mobile-combustion-2006`

###### Carbon monoxide from onsite dismantling equipment exhaust to air (`dismantling_exhaust_co`)

Use pollutant-specific exhaust evidence covering the actual engine controls, cold or warm state, and load. Keep measurements of other CO sources separate.

- Selected flow: Carbon monoxide to air
- Flow property / unit: Mass / kg
- Amount rule: Attributable emitted mass divided by the verified completed vessel count N.
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol: `cp_dismantling_engines`
- Sources: `epa-nonroad-ci-exhaust`

###### Nitrogen oxides expressed as nitrogen dioxide from onsite dismantling equipment exhaust to air (`dismantling_exhaust_nox`)

Use only for an aggregate exhaust result with a documented compatible NO2-equivalent mass basis. Do not substitute it for released NO2 alone, or sum it with NO or NO2 amounts covering the same exhaust. Where reporting individual species, use measured or validated separate species and disjoint coverage.

- Selected flow: Nitrogen oxides expressed as nitrogen dioxide to air
- Flow property / unit: Mass / kg
- Amount rule: Attributable emitted mass divided by the verified completed vessel count N.
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol: `cp_dismantling_engines`
- Sources: `epa-nonroad-ci-exhaust`

###### Sulfur dioxide from onsite dismantling equipment exhaust to air (`dismantling_exhaust_so2`)

Use measured SO2 or a matched method with the actual fuel sulfur and documented sulfur conversion and control coverage. A fuel purchase or limit does not establish SO2 released.

- Selected flow: Sulfur dioxide to air
- Flow property / unit: Mass / kg
- Amount rule: Attributable emitted mass divided by the verified completed vessel count N.
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol: `cp_dismantling_engines`
- Sources: `epa-nonroad-ci-exhaust`

###### Exhaust particulate matter no larger than 2.5 micrometres from onsite dismantling equipment exhaust to air (`dismantling_exhaust_pm25`)

Use only the measured or modeled exhaust PM2.5 fraction on the method's compatible aerodynamic cut and filterable or condensable basis. Record aftertreatment and regeneration where relevant. Exclude abrasion and resuspension. Do not sum overlapping particle size fractions or count separately reported constituents twice.

- Selected flow: Exhaust particulate matter no larger than 2.5 micrometres to air
- Flow property / unit: Mass / kg
- Amount rule: Attributable emitted mass divided by the verified completed vessel count N.
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol: `cp_dismantling_engines`
- Sources: `epa-nonroad-ci-exhaust`

###### Identified glass-fiber-reinforced hull particulate to air (`gfrp_hull_particulate_air`)

Use for verified GFRP hull particulate from qualifying dry cutting or breakup that crosses an actual environmental-air interface, after any controls in use. Require an independently verified size and material fraction compatible with the chosen elementary exchange. Keep capture, recirculated indoor dust, other compositions and nested size fractions disjoint. Do not infer release, fiber size or chemical composition from the whole hull, an occupational measurement or a collected waste mass.

- Selected flow: Identified glass-fiber-reinforced hull particulate to air
- Flow property / unit: Mass / kg
- Amount rule: Attributable identified material-specific particulate mass actually released to environmental air divided by N.
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol: `cp_dismantling_particles`
- Sources: `noaa-rimta-vessel-materials`; `niosh-monark-composite-dust`

## 7. Allocation and Co-product Handling

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| direct_job_assignment | measured provider operations | Assign direct consumption, releases, transfers and repeat-work records to the originating work order. Use the same eligible site, evidence window, hull class and realized route for the numerator and denominator of any cohort value. Keep rejected, incomplete, unrelated and separately paid work identifiable and reconcile their resource use separately. | sc-dhec-vtip-bid-2024, scdes-vtip-outcomes |
| shared_resource_driver | shared site intervals and handoff records | Resolve the meter or consignment to the same documented activities before calculating a per-item result. Use directly measured subperiods first. For an irreducibly shared equipment interval, use documented attributable active equipment time for the same equipment and operating mode only if it represents consumption and includes all users of that interval. For an inseparable mixed material load with unknown vessel attribution or mixed fate, obtain vessel or eligible-cohort weights and receiver records from the original evidence or withhold the per-item dataset. Do not allocate a broken group by vessel count, revenue, hull length, or an assumed split. | sc-dhec-vtip-bid-2024, scdes-vtip-outcomes |
| retain_no_substitution | recovered material and residual outputs | Keep paid dismantling as the sole reference output. Record separated scrap or residual streams with measured mass, status, custody and fate. Do not model them as additional dismantling services or award avoided virgin production or treatment credits. If separately contracted product recovery is present, isolate that activity with its own data or reject comparability. | unsd-cpc30-2025, scdes-vtip-outcomes, noaa-rimta-vessel-materials |
| disclose_downstream_allocation | linked downstream studies | The allocation rules cover a service dataset ending at first transfer. A broader study that models downstream recovery separately must document its own treatment and allocation choices and preserve the service inventory without crediting a planned outlet. | scdes-vtip-outcomes, noaa-rimta-vessel-materials |

## 8. Foreground Data Collection, Calculation, and Quality Rules

Standalone protocols capture field records and establish traceability. Exchange-level links require verified native flow identities and compatible units. Keep the acceptance and fate ledgers even when a native exchange link is unavailable.

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_vessel_order | vessel_dismantling | authorized acceptance, retained components and completed item | controlled order and closeout record | vessel key and registration linkage, surrender and scope ID, authorizer, intake and custody timestamps, length overall, hull build and size class, retained and previously removed components, closeout signoff | Match surrender, registered vessel, site acceptance, component baseline and closure to one order. Track any reopening against the original order. | item | each acceptance, custody event, and closure | from documented acceptance to signed closure and last receiver confirmation | designated land site and accepted receiver interface | One row per unique registered vessel with complete closeout and handoff. Preserve open or rejected orders in a separate status column. | authorization, receiving record, closeout signoff and duplicate-identifier review |
| cp_vessel_mass | vessel_dismantling | input material custody and net mass | calibrated scale intake record | vessel key, lot ID, intake condition, time, instrument ID, scale resolution, gross and tare, net mass, excluded trailer, mass uncertainty | Match calibrated-scale gross and tare records for the same measurement condition and document included components. | kg | each vessel at acceptance | intake timestamp matched to the order | land-site acceptance gate | Sum net measured intake only over the same eligible vessels as the output ledger. | scale tickets, calibration status, tare check and acceptance match |
| cp_job_activity | vessel_dismantling | electricity, onsite diesel, direct environmental releases and rework | meter, operation and activity record | order or pool key, site and equipment ID, meter endpoints, metered electricity, identified diesel volume, device state and active time, ancillary material identity, issued and returned mass, mass attributable to the work order, release measurement or activity data and emission method, unit, time, reason for repeated work | Reconcile interval meters, dispensing and material-issue records with operation logs, invoices and attribution. Record each energy carrier, each material used or added and each measured or calculated release separately. | kWh, L or kg by record | each metered interval, fuel charge, material issuance, release event or rework | matching service window including repeated work and excluded work sharing a pool | provider site and in-contract operations for which the provider records direct use | Preserve direct job quantities. Reconcile shared pools before dividing any supported cohort total by the completed vessel count. | original meter data, equipment, consumption and material-issue logs, allocation fractions, method and applicable direct-release evidence |
| cp_first_transfer | vessel_dismantling | weighed component and material fate by receiver | scale ticket, custody record and receiver receipt | stream and component ID, vessel or cohort and consignment IDs, actual material class and waste or product status, date, gross and tare, net mass, recipient and authorization, custody signature, declared route, actual acceptance and verified downstream disposition if known | Join measured rows to signed first-receiver receipts using shipment and stream IDs. Review component ledger against every transfer. Keep proposed and realized routes separate. | kg | every separated stream and transfer, including rejection or redelivery | separation through final signed handoff with later evidence dated separately | provider site through first authorized receiver | Sum actual accepted masses for the same stream, vessel or justified cohort and route. Preserve rejected loads and link any final transfer without double counting. | scale and calibration record, authorized receiver receipt, signed custody record, actual fate documentation when available |
| cp_provider_handoff | vessel_dismantling | contracted transfer movement | dispatch and activity record | order and load IDs, stream, responsibility, equipment, measured payload, origin and gate, loaded distance, empty travel and coverage, activity date, delivery receipt | Match work order, dispatch and receipt to the first documented handoff. Identify own fuel records separately from purchased carrier activity. | kg, km, t·km or L by record | each in-contract shipment | acceptance through first authorized receiver transfer | contracted site gate to receiver gate or other documented first handoff | Use only attributable in-scope activity. Do not count carrier fuel again if it is already included in the external transport dataset. | billing scope, trip records, payload ticket, vehicle and receiver evidence |
| cp_vessel_removed_fluids | vessel_dismantling | Accepted vessel fluids, cleanup supplies and actual first handoffs | Intake condition, tank/bilge, material issue and custody ledger | vessel/order, source tank or bilge, accepted versus already removed, grade evidence, source and recipient volumes and mass, density where needed, container tare, separately issued pad or other supply, reused stock, actual mixed and distinct wastes, and environmental pathway or unresolved balance | Match recorded residual material to accepted inventory and measured onsite removal. Record actual first receiver and net mass. Do not recreate discrete outputs from a mixed pump-out, or use contained volume or a sheen alone as an environmental release. | kg net by material; L or m3 for retained, with supported density where used | each onboard check, fluid or pad movement, issue, stock cutoff and handoff | accepted order through its first receiver, including traced carryover | provider site, onboard sources and actual first recipient | per reference flow | source identification, measured or supported quantity, compositions, tare, receiver, uncertainties |
| cp_dismantling_engines | vessel_dismantling | Attributable machinery fuel and exhaust | Equipment activity, fuel stocks and site exhaust | order and pool, equipment and engine IDs, actual category, model year or technology tier, rating and load, grade, biofraction and sulfur, duty, starts, idle and active work, control and regeneration status, meter basis and return, actual burns, stock changes and evidenced nonburn losses, gas measurements and emitting compartment, provider coverage | Distinguish onsite mobile nonroad equipment, independently powered pumps or verified stationary equipment. Classify separately and match actual duty and verified factor or direct measurement. Divide shared activity using measured mode-specific work or time when comparable. Reconcile vehicle/carrier sources separately from site equipment. | L or kg fuel, h, verified work units, emitted kg by pollutant | each identifiable work, fuel or measurement interval | same accepted order and attributable onsite work including rework | actual facility equipment and environmental outlet | per reference flow | meter and grade records, source tests or factor applicability and boundary, overlap check and uncertainty |
| cp_dismantling_particles | vessel_dismantling | GFRP fines and actual ambient particle releases | Cutting/breakup, capture, monitoring and waste records | accepted hull ID and composition, process and intervals, control and outdoor outlet, PM fraction, sample method and verified GFRP coverage, concentration and matched gas volume, capture or recirculation, dry net captured mass and receiving record | Distinguish cutting or crushing operations and actual emitted particle fraction. Use compatible measurements at the environmental boundary and match shared collection and outlet coverage and route. Describe any unverified composition or discharge. | kg or mass concentration and compatible volume | each monitored operation and first waste handoff | matching completed order and closure inventory | source, retained capture, environmental interface and recipient | per reference flow | primary process and sampling evidence, calibrated measurements, separate fates and documented fraction basis |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| eligible_count | reference_product | N is the count of distinct vessel keys satisfying both accepted closeout and documented first receipt for each stream within the defined eligible cohort. For a single qualifying service N = 1. Keep incomplete, reopened and excluded jobs outside the denominator with their own activity records. | cp_vessel_order, cp_first_transfer | eligible completed vessel count N | sc-dhec-vtip-bid-2024, scdes-vtip-outcomes |
| accountable_provider_activity | provider inventory | Use measured order activity first. For a shared equipment interval with the same verified operating mode, assign interval total multiplied by attributable active time divided by total active time across all actual users. Require a closed pool and comparable usage. Preserve carrier service separately from provider fuel. | cp_vessel_order, cp_job_activity, cp_provider_handoff | measured or evidence-attributed exchange quantities by work order | sc-dhec-vtip-bid-2024, sc-dhec-vtip-award-2024 |
| net_stream_and_fate | intake and material outputs | Net mass equals measured gross minus tare. Sum a stream by vessel or reconciled cohort and first-receiver route. Identify pending, rejected and newly accepted loads. A supported final mass counts once even if the load was transferred more than once. | cp_vessel_mass, cp_first_transfer | measured net kg per distinct stream and actual fate record | sc-dhec-vtip-bid-2024, scdes-vtip-outcomes |
| provider_payload_distance | purchased_outbound_haul | For a documented in-scope purchased carrier load, multiply attributable payload kg divided by 1000 by actual loaded km. Preserve empty movement and disclose whether the linked transport dataset represents it. Withhold the value for an unattributable load. | cp_provider_handoff, cp_first_transfer | attributable t·km by matched third-party shipment | sc-dhec-vtip-bid-2024, sc-dhec-vtip-award-2024 |
| material_reconciliation | vessel material accounting | On the same vessel or cohort basis, compare intake net mass plus attributable physical additions such as cleanup media or incorporated liquid with disjoint accepted material outputs, measured material losses and net stock change. Exclude purchased machinery fuel and exhaust from the vessel-origin materials balance. Disclose documented condition changes and measurement uncertainty. Investigate a remaining difference before classifying the inventory as complete. | cp_vessel_mass, cp_first_transfer, cp_job_activity | reconciled kg and residual difference with explanation | sc-dhec-vtip-bid-2024, scdes-vtip-outcomes |
| reconcile_vessel_fluids | accepted tank, bilge and documented response streams | Record pump-out quantity from net weighed containers or compatible measured volume and density. Match vessel, retained stock, tank or bilge, removal event and actual receiver to the same order. Reconcile collected quantities, material retained in the accepted vessel or onsite stock, mixed transferred waste, separately reported additions such as wash water or pads, and independently supported losses. Record a mixed consignment once and any known constituents as balance evidence only. Preserve the distinct spent lubricant and fuel handoffs when physically separate. For documented uncontained releases use the identified species and measured or supported actual receiving compartment and transported mass, without assuming that contained waste is released. | cp_vessel_removed_fluids, cp_first_transfer, cp_vessel_mass, cp_job_activity | Net attributable quantities and fate by distinct source before per_completed_item | noaa-rimta-vessel-materials, basel-ship-dismantling-technical |
| reconcile_dismantling_fuel | directly modelled onsite fuel supply and burn | For each grade and matched equipment period reconcile opening usable stock plus receipts to closing usable stock, returns and transfers out, measured burn, documented noncombustion loss and any unknown difference. Cancel internal movement. Supply equals attributable burn plus documented attributable unburned loss once, excluding usable fuel carried or returned. Record actual loss fate separately. Never use drained vessel fuel, outbound carrier fuel or unassigned tank loss as fuel-burn activity for onsite equipment. Use actual combustion and compatible mass/volume/density or NCV changes only where the factor requires them. | cp_dismantling_engines, cp_job_activity, cp_provider_handoff | Attributed supplied and burned fuel by grade in original units with distinct loss fates | epa-mobile-ghg, epa-stationary-ghg |
| calculate_dismantling_exhaust | direct machinery exhaust | For each actual engine, pollutant and disjoint duty interval use measured exhaust mass, representative concentration times compatible discharged gas volume, or documented matching activity times applicable factor. Check engine category, year or tier, rating, fuel, load, starts, controls and actual operational coverage. Use measured burn for a fuel-based factor or independently verified work/load and time for a work-based factor. Select the documented nonroad or stationary category; do not substitute road fleet or vessel propulsion factors. Split fossil and biogenic carbon by verified fuel carbon origin. Match NOx reporting and particle-size scopes without overlapping constituents, and keep hull particles distinct from exhaust. | cp_dismantling_engines, reconcile_dismantling_fuel | Attributed actual pollutant mass before per_completed_item | ipcc-mobile-combustion-2006, epa-nonroad-ci-exhaust, epa-mobile-ghg, epa-stationary-ghg |
| calculate_hull_particulate | captured and environmentally emitted GFRP fines | Use measured net mass for transferred segregated fines. For actual outdoor air, use validated material-specific mass or compatible material-specific concentration times discharged air volume for a matched interval. Preserve measurement and particle-size basis and attribute a shared outlet only with a physically supported complete pool. Count components of an already reported composite waste only in physical closure, and keep captured fractions apart from actual releases. Do not treat added abrasive, room-air concentration or an unexplained balance as emitted hull particles. | cp_dismantling_particles, cp_first_transfer | Attributed disjoint hull fines waste and GFRP ambient particulate kg before per_completed_item | noaa-rimta-vessel-materials, niosh-monark-composite-dust |
| per_completed_item | material and operational inventory | For one qualifying work order retain its measured quantities. For a matched cohort with N greater than zero, divide each separately validated net stream or attributed activity total for that cohort by N. Stratify distinct vessel classes, conditions and realized routes. Keep numerators in their own units and preserve stream custody. | eligible_count, accountable_provider_activity, net_stream_and_fate, provider_payload_distance, material_reconciliation, reconcile_vessel_fluids, reconcile_dismantling_fuel, calculate_dismantling_exhaust, calculate_hull_particulate | exchange quantity per reference flow in its own unit, or missing status | sc-dhec-vtip-bid-2024, scdes-vtip-outcomes |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_eligibility | surrendered vessel and completed order | Require traced ownership or authorization, legal custody and physical acceptance plus completed closeout and dated receipts. Retain a controlled mapping between public alias and legal vessel ID. | authorization, registration linkage, site acceptance, closeout signoff and first-receiver receipts |
| dq_measurement | consumed inputs, stream masses and direct emissions | Prefer calibrated meter and weighing records. Preserve original units, tare, uncertainty, lot and equipment attribution, and method and inputs for any calculated emission. Use evidence of confirmed absence for non-applicability. Flag unmeasured exchange quantities and releases independently. | calibration, original tickets, attribution records and closeout quality log |
| dq_fate | recipient and component ledger | Match each component to a specifically identified stream or a documented earlier exclusion. Preserve signed first receipt by material, and independently disclose whether subsequent treatment is confirmed or unknown. | baseline list, transfer tickets, receiver authorization and receipt, confirmed treatment record where available |
| dq_cohort | matched vessels and inventory pools | Record how site, dates, hull class, component and acceptance conditions, actual route and completed orders match each exchange numerator. Disclose excluded jobs and unallocated quantities. Withhold unmatched groups. | scope register, meter pool reconciliation, job and stream identifiers, reviewed denominator |
| dq_identity | TIDAS or other native exchange binding | Require direct verification of actual service and atomic exchange identities and their supported property and unit group before binding. Require row-level review of data gaps and completeness as submitted. | native records, flow identity decisions and reviewed coverage record |

## 9. Validation Rules

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| withhold_incomplete | dataset completeness | Apply these checks to the service dataset. Withhold a completed dataset when required measurements, cohort links, or first-receiver custody are missing or contradictory. | sc-dhec-vtip-bid-2024, scdes-vtip-outcomes |
| verify_unique_reference | count and functional qualifiers | Match each counted item to one verified registration key, surrender and site acceptance, one qualifying closed order and the last in-scope receipt. Reject duplicate IDs, reopened orders without final closure, pre-acceptance items, standalone motors and orders chiefly for storage or resale. | unsd-cpc30-2025, sc-dhec-vtip-bid-2024 |
| verify_actual_fate | every material and component stream | Cross-check the stream ticket, net mass, dates, vessel or cohort key and signed first-receiver receipt. Distinguish receipt status, confirmed ultimate fate and unresolved onward fate. Reject recycling claims supported only by a proposal or material recoverability. | sc-dhec-vtip-bid-2024, scdes-vtip-outcomes, noaa-rimta-vessel-materials |
| verify_mass_and_matching | balances and per-item inventory | Reconcile intake, attributed added materials where relevant, transferred streams, documented stock or mass changes, and applicable measured losses on matched boundaries. Require supported scale uncertainty and investigate unexplained mass differences. Reconcile each allocation pool including excluded jobs, check energy and mass units separately, and withhold results when mixed lots cannot be reconciled. | sc-dhec-vtip-bid-2024, scdes-vtip-outcomes |
| verify_no_duplicate_burden | provider datasets and external services | Trace outsourced activity, purchased inputs, matched custody handoffs and downstream links to a single ledger location. Reject counting the surrendered vessel as service output, adding its manufacture again at intake, or including a receiver's treatment under both the provider order and downstream module. Report unmeasured emissions and material-flow identity gaps, withhold native exchange validation until identities are verified, and give incomplete coverage explicitly. | sc-dhec-vtip-award-2024, noaa-rimta-vessel-materials |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | secondary_dataset |
| downstream_use | Connect as a documented provider service in a wider recreational vessel end-of-life model, with separate model links for prior transport or preparation and for each receiver's onward activity. |
| allowed_use | Site-specific assessment and qualified comparison among equivalent authorized, handed-over GFRP recreational vessels with matched hull class, component condition, provider boundary and actual fate pattern. |
| excluded_use | Whole lifecycle, general vessel dismantling average, hull-processing or landfill-operation dataset, assumed recovery or recycling credits, standalone motor jobs, and proxy for marine salvage or resale. |
| required_metadata | Land site and dates, one item basis and cohort size, hull class and length, intake condition, retained components, linked order and eligibility fields, custody gates, segregated prior activities, signed closeout, measured energy and mass, component fate and receiver evidence. |
| required_quality_disclosure | Direct versus shared activity, cohort coverage and exclusions, raw unit conversion, scale uncertainty and mass balance, known versus unknown subsequent fate, unmatched lots, direct emission gaps, native flow identity gaps and limits on transferability. |
| update_trigger | A change in site, hull class, acceptance or handoff gate, equipment or energy supply, component configuration, receiver or realized fate, or a revised supported allocation basis. |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc30-2025 | official_guidance | [UNSD CPC 3.0 Explanatory Notes, pp. 514–515, subclass 94312](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=514) | Classification inclusion, retail and wholesale exclusions, and narrower relation. |
| sc-dhec-vtip-bid-2024 | standard | [South Carolina DHEC Invitation for Bid 5400026443, scope §§3.1, 3.5–3.6 and records §§3.13.2–3.13.4](https://apps.sceis.sc.gov/SCSolicitationWeb/attachmentDisplay.do?attachName=Solicitation&attachType=PDF&dateModified=02%2F09%2F2024+02%3A55%3A07+PM&phioClass=BBP_P_DOC&phioObject=005056AC2E171EEEB1F09F2F25252C47&solicitNumber=5400026443&type=S#page=17) | Separate service lots, physical operations, individual vessel evidence and receiver tickets. The PCR adds measured matched-boundary data requirements. |
| sc-dhec-vtip-award-2024 | official_guidance | [South Carolina DHEC award notice for 5400026443, March 26, 2024, pp. 1–2](https://apps.sceis.sc.gov/SCContractWeb/attachmentDisplay.do?attachname=Intent+to+Award.pdf&objecttype=BBP_P_DOC&objectyr=00&objectno=005056AC2E171EEEBAF3AD6BDE2FAC4B&attachType=PDF) | Contract 4400034359 awards Lot 3 dismantling to Colle Corporation. Contract 4400034358 identifies the separately awarded lots. |
| scdes-vtip-outcomes | official_guidance | [South Carolina Coastal Management Program Assessment and Strategy 2026–2030, p. 5, Marine Debris](https://des.sc.gov/sites/des/files/Documents/BCM/CS/BCM_Section_309_for_2026-2030_FINAL.pdf#page=5) | Completed 2024 pilot, fiberglass change order and realized disposition, reported metal recycling, and limits of program aggregates. |
| noaa-rimta-vessel-materials | handbook | [RIMTA End-of-Life Vessel Material Management Guide, NOAA Marine Debris Program, PDF pp. 5, 8, 10–11](https://marinedebris-dev.orr.noaa.gov/live/s3fs-public/publications-files/RIMTA-End-of-Life-Vessel-Material-Management-Guide.pdf#page=5) | Recreational vessel intake checks for tank contents and oily standing water, pre-arrival pump-out distinction and actual equipment options for separation. No occurrence, applicable supplier grade or emissions amount is implied for any job. |
| ipcc-mobile-combustion-2006 | official_guidance | [2006 IPCC Guidelines, Volume 2, Chapter 3, §§3.2.1 and 3.3.1](https://efdb.ipcc-nggip.iges.or.jp/public/2006gl/pdf/2_Volume2/V2_3_Ch3_Mobile_Combustion.pdf) | Road and nonroad GHG methods, by actual source and activity basis. No default factor is selected by this PCR. |
| epa-mobile-ghg | official_guidance | [U.S. EPA, Direct Emissions from Mobile Combustion Sources, §§2.1–2.4 and 4](https://www.epa.gov/sites/default/files/2020-12/documents/mobileemissions.pdf) | Road and nonroad CO2, CH4 and N2O methods, biogenic carbon and measured activity, and reconciliation of fuel purchases versus combustion. |
| epa-nonroad-ci-exhaust | method_factor | [U.S. EPA, Exhaust and Crankcase Emission Factors for Nonroad Compression-Ignition Engines in MOVES3.0.2, §§2 and 4–6](https://nepis.epa.gov/Exe/ZyPURL.cgi?Dockey=P1013KWQ.TXT) | Documents nonroad engine power, model year, control, modeled pollutants and activity basis. Use any factor only when applicability and version are demonstrated. |
| epa-stationary-ghg | official_guidance | [U.S. EPA, Direct Emissions from Stationary Combustion Sources, §§2 and 3](https://www.epa.gov/sites/default/files/2020-12/documents/stationaryemissions.pdf) | Methods for verified stationary combustion, distinct from mobile nonroad engines or the vessel's own propulsion. No factor is established for the modeled site. |
| basel-ship-dismantling-technical | official_guidance | [Basel Convention, Technical Guidelines for the Environmentally Sound Management of the Full and Partial Dismantling of Ships, PDF p. 49](https://www.brsmeas.org/Resources/Shared/scripts/appPubKit/docs/04a-BaselConvention-TechnicalGuidelinesShipsDismantling.English.pdf#page=49) | Supports segregation of residual tank fuel and bilge streams in general ship dismantling. Does not establish fuel grade, quantity, method or occurrence for an accepted recreational vessel. |
| epa-sorbent-guidance-2024 | official_guidance | [U.S. EPA, NCP Product Schedule and Sorbent Product List guidance, ch. 5, PDF p. 31](https://www.epa.gov/system/files/documents/2024-06/ncpsubpartj_listing_guidance-_6-11-2024_partial508.pdf#page=31) | Identifies polypropylene as one possible sorbent composition. Actual product and use are site-specific. |
| niosh-monark-composite-dust | literature | [NIOSH, HHE 86-0441-1913, MonArk Boat Company, PDF p. 7](https://www.cdc.gov/niosh/hhe/reports/pdfs/1986-0441-1913.pdf#page=7) | First-party evaluation supports particulate formation when cured composite material is abraded in a related boat operation. Occupational data do not establish dismantling outlet material or mass. |
