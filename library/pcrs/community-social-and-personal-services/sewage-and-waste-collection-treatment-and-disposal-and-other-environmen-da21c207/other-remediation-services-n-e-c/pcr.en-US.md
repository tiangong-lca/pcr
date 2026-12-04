---
pcr_id: pcr.community-social-and-personal-services.sewage-and-waste-collection-treatment-and-disposal-and-other-environmen-da21c207.other-remediation-services-n-e-c
language: en-US
status: candidate
sync_with: pcr.zh-CN.md
---

# Contracted emergency response to diesel spills on paved surfaces

## 1. Scope and Applicability

Apply this PCR retrospectively to the separately accountable, paid environmental response to one declared accidental spill of ordinary petroleum diesel restricted to a hard paved surface at a civil roadway or transport property. Document the incident and accepted work order, the limits of the affected paved surface, and the first emergency stand-down confirmed by the commissioning party or responsible incident authority. Verify first authorized custody of recovered material. The scope covers environmental response delivered as an identifiable service, including attributable corrective work while the emergency phase remains open.

The UNSD notes expressly include environmental emergency response within the residual subclass referenced in the manifest. This PCR selects only the contracted, immediate paved-surface diesel response, so its proposed relation is narrower. Separate project scopes for remediation of soil, groundwater, surface water or buildings, and distinct contamination control or monitoring programmes, do not satisfy this boundary. Exclude exercises, retainers and pre-incident readiness, traffic and rescue services, firefighting, continuing remediation or restoration, routine waste collection and subsequent waste treatment. Document that the intervention was for the paved surface. Where records cannot separate impacts to a storm drain, unpaved ground, surface water or another environmental receptor, do not use this dataset for the combined response.

The Irvine municipal case demonstrates an incident-specific emergency purchase order, same-day reopening and an itemized contractor invoice with waste document references. Those records identify a billed and delivered service and separate downstream charges. They do not supply all incident acceptance, payment settlement, net waste mass or physical consumption records needed for a complete foreground dataset. A separate National Pollution Funds Center determination documents paid contractor costs, daily work records and disposal manifests for an East Windsor road diesel spill that reached a storm drain. It supports source-document reconciliation. Its combined roadway and drainage response falls outside this PCR.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.community-social-and-personal-services.sewage-and-waste-collection-treatment-and-disposal-and-other-environmen-da21c207.other-remediation-services-n-e-c |
| classification_refs | See the single narrower classification reference in the manifest and the canonical mapping for the coverage decision. |
| covered_products | Separately accountable paid emergency environmental response to one accidental petroleum diesel spill confined to a declared paved civil roadway or transport property, with confirmed stand-down and traceable first custody |
| excluded_products | Readiness and retainers, rescue and firefighting, traffic control, independent monitoring, ongoing site remediation, routine waste pickup, downstream transport, treatment and final disposal |
| representative_product | One verified closed immediate response to one authorized diesel spill incident at the declared paved site |
| production_route | Authorized incident dispatch, attributable environmental response and documented emergency stand-down with reconciled first custody of recovered material |
| market_state | Completed, separately accountable service with evidence of commissioned scope, confirmed field outcome and custody |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Delivered immediate environmental response to an accidental petroleum diesel spill on the declared paved surface |
| How much | One verified closed immediate response for one distinct incident |
| How well | Commissioning party or responsible incident authority confirms the declared emergency phase stood down. First authorized custody of all recovered material is evidenced, or documented evidence establishes that none was recovered. |
| How long or cycle | From accepted, authorized dispatch through first confirmed emergency stand-down for the same incident and site. Include all superseded attempts and return mobilizations within that phase. Link custody evidence to the phase even when the records are filed later. |
| reference_flow_link | `closed_diesel_response` |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Verified closed contracted emergency response to a paved-surface diesel spill |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | item |
| Required qualifiers | Incident and work-order IDs, declared site and jurisdiction, affected surface and evidence of its limits, diesel identity and starting estimate with its basis, buyer and providers, dispatch authorization and timestamps, stand-down authority and confirmation, revision and repeat event IDs, first custodian, receiving evidence or supported non-generation, downstream owner and onward fate evidence or gaps, reporting dates |

Record these qualifiers in the foreground metadata or a traceable attached register. The count denotes a delivered service episode. Estimated spill volume, recovered mass, labour hours, affected area and reopening time are separate attributes.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| `closed_incident_count` | reference product | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` | item | Count each distinct eligible incident once after matching dispatch, stand-down and custody evidence to the same site, service and incident. A charge line, trip, repeat effort or superseded outcome cannot add to the count. |
| `fuel_mass_basis` | response diesel input | Mass `93a60a56-a3c8-11da-a746-0800200b9a66` | kg | Preserve measured native volumes or masses by asset and interval. Convert attributable volume to mass with documented fuel-specific density for the recorded condition and compatible volume units. Billable hours or a fuel surcharge alone cannot establish consumption. |
| `lot_mass_basis` | waste and retained material | Mass `93a60a56-a3c8-11da-a746-0800200b9a66` | kg | Use traceable measured net mass or subtract measured tare from measured gross mass for the same lot and state. Record absorbed liquid, added water and other constituents separately only where supported. Waste mass, billed container capacity and spill-volume estimates are distinct observations. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | One documented accidental release of ordinary petroleum diesel on a declared hard paved roadway or civil transport property, with incident-specific environmental dispatch authorized by the buyer or responsible authority and accepted by the provider. |
| starting_condition_role | The pre-existing spilled diesel and affected pavement are the customer's starting incident condition. Keep the initial estimated release in the condition ledger. Fuel production and the original accidental release belong to the originating activity. |
| product_classification_scope | Paid immediate environmental response till first confirmed emergency stand-down. First authorized custody verifies the boundary of the service and waste interface. Distinct rescue, cleanup programmes, routine collection and downstream waste services are separate scopes. |
| recursive_input_rule | Link purchased services with an evidenced matching activity boundary or model their attributable underlying resources. One inventory owner represents each activity, including hired vehicles, subcontracted field work and the first custody interface. |
| upstream_dataset_requirement | Match acquired inputs to compatible supply and treatment states, geography, property and unit, with explicit transport and combustion coverage. Record separate providers and owners of all post-handoff transport, storage, treatment or disposal. |
| disclosure | Disclose contracting responsibility and phase timestamps, site perimeter and material, expected versus observed outcomes, rejected or superseded records, repeated mobilizations, local waste classification, actual custody, downstream ownership, uncertain quantities and missed evidence. |

### Boundary Rules

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `dispatch_gate` | immediate_diesel_response | Require an identifiable paid work order or equivalent incident authorization, provider acceptance and dated dispatch at the declared site. Separate readiness, training, retainers and fixed availability payments from incident-specific activity. Attribute actual call-out activity even where its charges are bundled. | unsd-cpc-30-notes; wa-des-emergency-09321; phmsa-chs-veolia-work-order; irvine-diesel-incident-2016 |
| `first_stand_down` | immediate_diesel_response | Use the first valid documented stand-down for the environmental response scope, with time, deciding authority and outcome. Road reopening and invoice issuance can corroborate the outcome. Require a traceable confirmation for the environmental phase. Preserve superseded results and the reasons and authorizations for corrections. Count return mobilizations and failed work within the open phase in the same numerator. Record work after a valid stand-down as separately owned, linked follow-up. A later visit to the same spill does not create another reference unit. | irvine-diesel-incident-2016; irvine-council-minutes-2016; phmsa-chs-veolia-work-order |
| `foreground_activity` | immediate_diesel_response | Include attributable dispatch travel, on-site resource use, incident-specific hired resources, corrective work and stock movements within the phase, and the field activities needed to document stand-down and first custody. Track actual use and distances or operating hours as attribution evidence, with distinct provider coverage for each item. Separate rescue, firefighting, traffic control and subsequent remediation even when the same payer or invoice covers them. | wa-des-emergency-09321; irvine-diesel-incident-2016; jrc-ilcd-inventory-2010 |
| `first_custody` | recovered_material | For each recovered lot require actual first authorized custody evidenced by a signed receiving record for the declared incident, including accountable on-site custody at stand-down where supported. Record material identity, net measure or explicit gap, holder, transfer time, actual recipient and downstream owner. A receiving record filed later can document an earlier transfer. Any open or undocumented custody gate prevents counting the service as closed. Track later verified facility receipt and treatment fate separately with manifest links. Subsequent movement and treatment belong outside the response inventory even where bundled on the invoice. | phmsa-chs-veolia-work-order; irvine-diesel-incident-2016; wa-des-emergency-09321 |
| `starting_spill_and_releases` | incident_material_balance | Maintain a separate starting condition and fate ledger for the pre-existing spilled diesel. Use separate amounts for the initial estimate, observed recovered material by lot, observed retained material and substantiated actual releases. With evidence of an elementary release attributable to the provider's in-scope work, use the actual substance and receiving compartment. Preserve unresolved differences. | irvine-diesel-incident-2016; jrc-ilcd-inventory-2010 |
| `response_engine_and_service_coverage` | dispatch vehicles, field equipment and hired work | Map each covered asset and activity to directly modelled fuel and exhaust or a compatible full-use provider inventory. Record coverage of dispatch, stand-down, correction and separate downstream activity. For fuel modelled directly use supply-only background. Omit separately modelled fuel supply, exhaust and other resources only to the extent that the provider inventory actually covers them. Document gaps for partial supplier coverage and exclude downstream transport or treatment from a bundled invoice. | irvine-diesel-incident-2016; epa-mobile-ghg; jrc-ilcd-inventory-2010 |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| immediate_diesel_response | Contracted immediate diesel spill response and stand-down | required | Authorized paid environmental dispatch to one declared paved site, with confirmed stand-down and reconciled first custody | Owns attributable response activities and rework during the open emergency phase and the first custody interface | 1 item of verified closed response |

### Process: Contracted immediate diesel spill response and stand-down (`immediate_diesel_response`)

Maintain incident, event, provider and time identifiers in the foreground ledgers. Use each conditional exchange only if the respective purchased product, waste or direct emission is evidenced. Add each additional actual resource, separately purchased service, waste fraction or substantiated elementary release as an individual exchange. Track documented nonuse, unknown quantity and unverified identity separately. The source records support service scope and example record types. Comparable quantitative ranges for truly measured resource or residual amounts per closed response are unavailable.

#### Inputs

##### Product flows

###### Diesel purchased for response activities (`response_diesel`)

Record grade-matched supplied diesel for directly modelled travel and field assets under `response_fuel_burn_split`. Combine only like fuel purchases with matching supply boundaries. Record other actual fuels or a nonmatching blend as separate verified inputs. Keep the original incident diesel outside the response fuel ledger.

- Selected flow: Diesel fuel `9d258d75-6792-4f1c-9856-81602ed8f816`
- Flow property / unit: Mass / kg
- Amount rule: Reconciled attributable supplied mass for qualifying closed episodes divided by N, with verified volume and applicable density converted before normalization.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_energy`
- Sources: `irvine-diesel-incident-2016`, `jrc-ilcd-inventory-2010`

###### Purchased grid electricity (`site_grid_electricity`)

Record supplied electricity only where a dedicated measurement or reconciled submeter establishes use by the in-scope work. On-site generation from fuel has a separate inventory basis.

- Selected flow: Grid electricity
- Flow property / unit: Energy / kWh
- Amount rule: Sum attributable metered electricity after subtracting documented unrelated use and checking for duplication in supplied services.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `source_rule`
- Sources: `jrc-ilcd-inventory-2010`

###### Purchased mains water (`supplied_mains_water`)

Record mains water only when a supplier or measuring record identifies a volume actually attributable to the response phase. Separately record the observed fate of that water.

- Selected flow: Mains water
- Flow property / unit: Volume / m3
- Amount rule: Sum matched water meter or supplier volumes in the response phase with supported unit conversions and unrelated use reconciled.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `source_rule`
- Sources: `jrc-ilcd-inventory-2010`

###### Granular mineral sorbent consumed (`mineral_sorbent`)

Use this exchange when the actual item and stock evidence identify granular mineral sorbent. Other formulations require their own identities, and a count of purchased bags alone does not show the mass consumed.

- Selected flow: Granular mineral oil sorbent
- Flow property / unit: Mass / kg
- Amount rule: Use measured stock issue minus documented unused returns for the same formulation and event. Reconcile unit mass to traceable product and lot data where issue is recorded by package count.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `source_rule`
- Sources: `irvine-diesel-incident-2016`, `jrc-ilcd-inventory-2010`

###### Reconditioned steel drum input (`reconditioned_steel_drum`)

Record a documented reconditioned steel drum attributable to the response. Establish whether it was consumed or returned and how its production or reconditioning burden is represented.

- Selected flow: Reconditioned steel drum
- Flow property / unit: Number of items / item
- Amount rule: Use matched issue and return records for drums actually attributable to the phase. Shared reusable drum burdens require a measured reuse basis. Keep filled container count and waste net mass separate.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `source_rule`
- Sources: `irvine-diesel-incident-2016`, `jrc-ilcd-inventory-2010`

###### Polypropylene oil sorbent pad (`polypropylene_sorbent_pad`)

Use only when purchasing and deployment records identify a polypropylene pad used for the included paved incident. Use actual net dry pad mass. Separate verified unused or reusable returns and record products of other compositions individually.

- Selected flow: Polypropylene oil sorbent pad
- Flow property / unit: Mass / kg
- Amount rule: Stock-adjusted dry mass of attributable polypropylene pads divided by N.
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol: `cp_synthetic_sorbent`
- Sources: `epa-sorbent-guidance-2024`; `irvine-diesel-incident-2016`

#### Outputs

##### Product flows

###### Verified closed contracted response (`closed_diesel_response`)

Count a closed service when the incident, confirmed stand-down and material custody have been matched. The service output conveys no ownership of the pavement or recovered diesel.

- Selected flow: Verified closed contracted emergency response to a paved-surface diesel spill
- Flow property / unit: Number of items / item
- Amount rule: 1 item
- Value mode: `fixed_value`
- Specificity: `generic`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `source_rule`
- Sources: `unsd-cpc-30-notes`, `irvine-diesel-incident-2016`

##### Waste flows

###### Separately recovered free-phase waste diesel (`waste_free_phase_diesel`)

Record this stream when separately identified free-phase waste diesel reaches first authorized custody. Do not count diesel already included in a measured sorbent or wastewater lot here.

- Selected flow: Recovered free-phase waste diesel
- Flow property / unit: Mass / kg
- Amount rule: Use measured net mass of the identified diesel waste lot at first custody. Retain the attributable mass basis and reconcile subsequent lot splits and receipts.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `source_rule`
- Sources: `irvine-diesel-incident-2016`, `jrc-ilcd-inventory-2010`

###### Diesel-contaminated spent mineral sorbent (`waste_spent_mineral_sorbent`)

Use only for a separately identified spent mineral sorbent lot containing diesel. Retain the measured wet condition and original dry inputs separately.

- Selected flow: Diesel-contaminated spent granular mineral sorbent
- Flow property / unit: Mass / kg
- Amount rule: Use measured wet net mass from the same lot and custody event, excluding measured packaging tare. Do not interpret the total as recovered diesel mass.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `source_rule`
- Sources: `irvine-diesel-incident-2016`, `jrc-ilcd-inventory-2010`

###### Diesel-contaminated response wastewater (`waste_diesel_wastewater`)

Use only for a distinct aqueous lot from the in-scope response with recorded diesel contamination and first authorized custody. Record supported composition separately.

- Selected flow: Diesel-contaminated response wastewater
- Flow property / unit: Mass / kg
- Amount rule: Use measured net lot mass at first custody. Resolve overlap with separated free-phase diesel or consumed sorbent before calculation.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `source_rule`
- Sources: `irvine-diesel-incident-2016`, `jrc-ilcd-inventory-2010`

###### Diesel-contaminated spent polypropylene pad (`spent_polypropylene_sorbent_pad`)

Use only when separately identified and taken into verified first authorized custody as waste. Weigh pad and retained load together as the net waste stream, excluding drum tare and separately recovered free liquid. Document mixed sorbent handoff as one actual stream. Keep estimated content as balance evidence when supported.

- Selected flow: Diesel-contaminated spent polypropylene pad
- Flow property / unit: Mass / kg
- Amount rule: Net wet mass of segregated waste accepted at first authorized custody divided by N.
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol: `cp_synthetic_sorbent`
- Sources: `epa-sorbent-guidance-2024`; `irvine-diesel-incident-2016`

##### Elementary flows

###### Fossil carbon dioxide emitted to air (`combustion_co2_air`)

Record directly modelled exhaust fossil carbon dioxide using measured or compatible fuel-based evidence. Separate the fossil fraction by documented fuel carbon origin. Background supply-only burdens and full-use provider coverage follow `response_engine_and_service_coverage`.

- Selected flow: Fossil carbon dioxide to air
- Flow property / unit: Mass / kg
- Amount rule: Attributable measured or calculated fossil carbon dioxide emitted for qualifying closed episodes divided by N.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `source_rule`
- Sources: `us-epa-ghg-emission-factors`, `jrc-ilcd-inventory-2010`

###### Biogenic carbon dioxide from response exhaust to air (`response_exhaust_biogenic_co2`)

Use for the evidenced biogenic exhaust fraction only. Require the actual fuel blend and documented biogenic carbon basis. Balance fossil and biogenic fractions to the same total CO2 using disjoint carbon amounts.

- Selected flow: Biogenic carbon dioxide to air
- Flow property / unit: Mass / kg
- Amount rule: Attributable emitted mass for qualifying closed episodes divided by N.
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol: `cp_response_engine_exhaust`
- Sources: `epa-mobile-ghg`; `ipcc-mobile-combustion-2006`

###### Methane from response exhaust to air (`response_exhaust_ch4`)

Use source-specific CH4 measurement or an activity and factor matched to the actual engine, fuel and operating mode. Keep exhaust distinct from any noncombustion release.

- Selected flow: Methane to air
- Flow property / unit: Mass / kg
- Amount rule: Attributable emitted mass for qualifying closed episodes divided by N.
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol: `cp_response_engine_exhaust`
- Sources: `epa-mobile-ghg`; `ipcc-mobile-combustion-2006`

###### Nitrous oxide from response exhaust to air (`response_exhaust_n2o`)

Use source-specific N2O measurement or a matched factor and activity explicitly covering this engine and duty. MOVES nonroad results do not include N2O. Keep an uncovered amount unresolved.

- Selected flow: Nitrous oxide to air
- Flow property / unit: Mass / kg
- Amount rule: Attributable emitted mass for qualifying closed episodes divided by N.
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol: `cp_response_engine_exhaust`
- Sources: `epa-mobile-ghg`; `ipcc-mobile-combustion-2006`; `epa-moves6-overview-2026`

###### Carbon monoxide from response exhaust to air (`response_exhaust_co`)

Use pollutant-specific exhaust evidence covering the actual engine controls, cold or warm state, and load. Keep measurements of other CO sources separate.

- Selected flow: Carbon monoxide to air
- Flow property / unit: Mass / kg
- Amount rule: Attributable emitted mass for qualifying closed episodes divided by N.
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol: `cp_response_engine_exhaust`
- Sources: `epa-moves6-overview-2026`; `epa-nonroad-ci-exhaust`

###### Nitrogen oxides expressed as nitrogen dioxide from response exhaust to air (`response_exhaust_nox`)

Use only for an aggregate exhaust result with a documented compatible NO2-equivalent mass basis. Do not substitute it for released NO2 alone, or sum it with NO or NO2 amounts covering the same exhaust. Where reporting individual species, use measured or validated separate species and disjoint coverage.

- Selected flow: Nitrogen oxides expressed as nitrogen dioxide to air
- Flow property / unit: Mass / kg
- Amount rule: Attributable emitted mass for qualifying closed episodes divided by N.
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol: `cp_response_engine_exhaust`
- Sources: `epa-moves6-overview-2026`; `epa-nonroad-ci-exhaust`

###### Sulfur dioxide from response exhaust to air (`response_exhaust_so2`)

Use measured SO2 or a matched method with the actual fuel sulfur and documented sulfur conversion and control coverage. A fuel purchase or limit does not establish SO2 released.

- Selected flow: Sulfur dioxide to air
- Flow property / unit: Mass / kg
- Amount rule: Attributable emitted mass for qualifying closed episodes divided by N.
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol: `cp_response_engine_exhaust`
- Sources: `epa-moves6-overview-2026`; `epa-nonroad-ci-exhaust`

###### Exhaust particulate matter no larger than 2.5 micrometres from response exhaust to air (`response_exhaust_pm25`)

Use only the measured or modeled exhaust PM2.5 fraction on the method's compatible aerodynamic cut and filterable or condensable basis. Record aftertreatment and regeneration where relevant. Exclude abrasion and resuspension. Do not sum overlapping particle size fractions or count separately reported constituents twice.

- Selected flow: Exhaust particulate matter no larger than 2.5 micrometres to air
- Flow property / unit: Mass / kg
- Amount rule: Attributable emitted mass for qualifying closed episodes divided by N.
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol: `cp_response_engine_exhaust`
- Sources: `epa-moves6-overview-2026`; `epa-nonroad-ci-exhaust`

## 7. Allocation and Co-product Handling

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `direct_attribution` | foreground resources | First assign actual metered, logged or issued resources directly to incident, provider, stage and time. Use the same job and phase for numerator and count. Preserve incomplete or cancelled jobs separately and disclose their count and incurred activity to show selection effects. Keep superseded or repeated work incurred within a closed episode in that episode's numerator. | irvine-diesel-incident-2016; jrc-ilcd-inventory-2010 |
| `shared_resources` | shared asset or overhead | Split by activity before allocating any genuine shared remainder. Use a measured physical driver with a causal link and a complete denominator for the same period and all users. Dedicated fuel measurements outrank usage-hour proxies. Where vehicles are a shared cost, use matched distance or fuel evidence only for the measured boundary to which it applies. Record the calculated share, uncertainty and undistributed portion. A flat fee, emergency retainer or invoice price is insufficient to assign physical burden. | wa-des-emergency-09321; jrc-ilcd-inventory-2010 |
| `single_service_and_custody` | service and recovered material | Retain one product output for the verified service. Record recovered diesel and contaminated fractions as physical transfers with existing generator and recipient responsibilities. Assign no avoided pollution, fuel substitution or recycling credit to this response process. Link any downstream recovery or treatment in its own dataset once, even when the contractor is the same. | phmsa-chs-veolia-work-order; irvine-diesel-incident-2016; jrc-ilcd-inventory-2010 |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `cp_episode` | `immediate_diesel_response` | Scope and closed-service evidence | Incident, paid work order and confirmation register | site ID and jurisdiction, incident ID, affected paved surface limits, starting diesel identity and estimate basis, authority and acceptor, order and invoice IDs, dispatch and event times, phase and revision status, superseded decisions and reasons, repeat visit IDs, confirmed stand-down and signer, first custody IDs | Match incident and authorization, site condition, provider activity, authority confirmation, procurement record and custody records by incident and time. Retain links to earlier decisions and later owners. | item and dated evidence | Each incident and revision | Starting condition evidence through stand-down and later document verification | Declared paved surface and separately logged interfaces | Count one eligible closed episode per distinct incident after checking all gates. Keep other cases and post-stand-down activity separately identifiable. | Accepted work order, authenticated incident and outcome records, matched charge scope and signatures or equivalent authenticated evidence |
| `cp_energy` | `immediate_diesel_response` | Diesel and supplied electricity evidence | Job fuel, use and meter ledger | incident and activity IDs, asset and provider IDs, meter and interval, measured diesel native quantities and density basis, shared driver records, mobile and field use, purchased electricity reads, owned and contracted scope, duplicate checks, superseded and repeated events | Reconcile dated physical use and stock readings for directly modelled assets with service records. Match shared activity to all verified beneficiaries. Preserve raw native quantities and conversion evidence. | kg diesel, kWh electricity and original units | Each recorded activity, fill or meter interval | Authorized dispatch through confirmed stand-down | Attributable travel and declared paved-site work | per reference flow | Calibration or meter provenance, fuel density evidence when needed, and reconciliation to provider boundaries and physical source records |
| `cp_materials` | `immediate_diesel_response` | Physical supply and contractor evidence | Supplier, material issue and provider records | item identity and lot, issue and unused return, measured mass or units, metered water, provider scope and quantities, excluded case or phase, evidence of nonuse or missing fields | Match receipts and physical use to events. Use documented measurements, mass per supplied item or compatible provider records. Separate wholesale purchases, bundled charges and shared activity. | Native quantity per exchange | Each issue, return, documented use or contractor entry | Authorized dispatch through confirmed stand-down | Declared site and attributable separate provider activities | Net attributable quantities by distinct resource and episode after removing overlap. Place unassigned values in a separate discrepancy record. | Matched stock and return records, original unit evidence, contractual scope reconciled with actual use records |
| `cp_custody` | `immediate_diesel_response` | Material fate and first custody | Lot ledger, signed manifests and receiving records | incident and lot IDs, material identity and classification, gross and tare or measured net mass and time, moisture or composition basis, holder and recipient, actual transfer time and signature, receiving record or on-site retention authority, later facility and fate, parent and child lot IDs and discrepancies | Reconcile actual lot movements to contemporaneous first custody and later receiving evidence. Record authorized retained stock, known fate gaps, and separate downstream owners. Use direct lot evidence for non-generation where applicable. | kg net by distinct documented fraction and lot | Each lot movement, split, correction or receipt | First in-scope record through verification of first custody, with later evidence kept separately | Declared response site and recorded custody interfaces | Deduplicate lot movement records. Count only the first qualifying transfer for each mass quantity, preserving balances for splits and on-site retention. | Authenticated first receiving record, matched scale evidence, actual facility receipt or declared onward gap |
| `cp_releases` | `immediate_diesel_response` | Attributable direct environmental releases | Measurement, activity-factor and incident fate ledger | source and phase, fuel activity and numerator ownership, factor and version, original units, substance, receiving compartment, measurement and uncertainty, original incident quantity separately, included and excluded provider coverage | Read actual measurement or documented activity and a compatible factor. Establish cause, scope and compartment. Carry unresolved actual releases transparently without allocating original incident release to the service. | kg per substance and compartment | Each evidenced direct release or relevant activity period | Authorized dispatch through confirmed stand-down | Attributable directly modelled activity and actual receiving compartment | Sum matched, non-overlapping releases by substance and compartment and keep unquantified releases explicit. | Measurement trace or factor and unit evidence, provider overlap check, and substantiated uncertainty |
| `cp_response_engine_exhaust` | `immediate_diesel_response` | Response fuel supply, engine activity and exhaust | Asset, engine and fuel ledger linked to service/test records | event, owner and asset/engine ID, operating interval and task, vehicle class and model year, independent engine type, rating and year, actual fuel grade, blend and sulfur, measured fuel with return/circulation and stocks, delivered or net-burning meter basis, documented recovery and unburned losses, dispatch distance, starts, idle, loaded PTO or separate engine time and load, exhaust controls, actual outlet, ambient conditions, method and its unit and coverage | Distinguish road travel and idle from stationary loaded truck-engine PTO and independent pump, vacuum or washer engines, where used. Identify whether the truck engine, separate engine or electric drive powered each item. Check counter scope, subtract bypass or return where metered and reconcile against supplies and actual engine records. Verify species mass or concentration with matching exhaust volume, or match emission model/factor to actual equipment and duty. Link contracted activity to specific dataset coverage. | kg by fuel or emission, L, km, h, starts and applicable work units | each covered duty mode, supply/stock change and release measurement | authorized dispatch through actual first valid stand-down and custody with attributable corrections | dispatch route, working area and actual outlet | per reference flow | work and meters, equipment/controls documentation, fuel properties, sampling or factor source, beneficiary and boundary checks, uncertainty and gaps |
| `cp_synthetic_sorbent` | `immediate_diesel_response` | Polypropylene sorbent use and waste | Purchase, issue, scale and custody records | product composition and form, lot, net dry issue, usable returns, retained stock, incident, contaminated material and original spill fraction where separately supported, net and tare measured first-custody mass and receiver | Match actual deployed pads by lot to same incident. Preserve custody records and keep separately recovered diesel and water distinct. Identify actual mixed waste once if streams are inseparable. | kg dry supply and kg net waste | each issue, collection, stock close and first custody | matched response and traceable first transfer | working surface and verified first custodian | per reference flow | product specification, calibrated tare, receivers and link to usage ledger |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `episode_count` | closed_diesel_response | N is the count of distinct linked incident IDs that each pass paid authorization, site and diesel eligibility, confirmed first stand-down and first custody reconciliation in the declared cohort. N must be a positive integer. One qualifying case contributes one count. | cp_episode, cp_custody | Eligible incident count N in item | unsd-cpc-30-notes; irvine-diesel-incident-2016 |
| `incident_normalization` | immediate_diesel_response | For each homogeneous exchange, intensity = reconciled attributable quantity for the same N closed episodes divided by N. Include within-phase rework and preserve native units. For compatible pools sum physically comparable numerators and distinct closure counts before division. | N, cp_energy, cp_materials, cp_custody, cp_releases, response_fuel_burn_split, direct_combustion, cp_synthetic_sorbent | Exchange quantity per 1 item of verified closed response | jrc-ilcd-inventory-2010 |
| `shared_quantity` | shared foreground resources | In-scope use equals dedicated measured use plus the measured shared residual multiplied by the incident's measured causal driver divided by the matched total driver. Require a finite positive driver total and reconcile all beneficiary shares to the residual. | cp_energy, cp_materials | Reconciled attributable quantity and independently recorded unassigned share | jrc-ilcd-inventory-2010 |
| `net_waste_quantity` | recovered material lots | Use measured net mass or net mass = gross mass minus same-lot measured tare. Retain separate streams and verified lot split lineage. With a measured composition basis, sum diesel content across disjoint measured lots. Keep unknowns and starting estimate uncertainty visible, without inferring an emission or forcing mass closure. | cp_episode, cp_custody, cp_releases | Net custody masses and qualified material fate ledger | irvine-diesel-incident-2016; jrc-ilcd-inventory-2010 |
| `response_fuel_burn_split` | response diesel supply and burn only | Reconcile beginning usable stock plus fuel received to ending usable stock, unused and outward returns, measured burn, separately evidenced unburned loss and unresolved difference. Transfers among covered tanks and repeat meter records cancel within the same physical supply. Use attributable burn plus documented attributable noncombustion loss once for the corresponding supplied fuel, excluding recovered usable stock carried or returned. Use burn alone for fuel-based exhaust factors. Record the actual fate of unburned losses independently, and keep original spill diesel and other incidents out of these fuel totals. Use auxiliary-engine and truck-engine fuel separately by verified grade. | cp_response_engine_exhaust, cp_energy, cp_releases | Attributable supplied and burned fuel by grade and documented loss fate, before incident normalization | epa-mobile-ghg; jrc-ilcd-inventory-2010 |
| `direct_combustion` | directly modelled response exhaust | By asset, mode and pollutant use measured mass, representative concentration times compatible exhaust volume, or applicable activity times a documented compatible factor. Use matched road distance or starts/running/idle, measured fuel burn, or separately verified work or operating time and load according to the factor basis. Verify coverage by source class, engine year, temperature, load, aftertreatment and fuel. A driving or ordinary idle factor cannot represent loaded stationary truck PTO without demonstrated applicability. An independent engine requires its own category and activity, and electric drives use their documented supply. Keep fossil and biogenic CO2, NOx reporting basis, and particulate cut consistent and nonoverlapping. Keep measured and modelled results for the same source interval disjoint. Fuel surcharges and estimates of original spill volume supply no activity or emission quantity. | cp_response_engine_exhaust, cp_releases, response_fuel_burn_split | Attributable direct exhaust mass by pollutant and source before incident normalization | epa-mobile-ghg; ipcc-mobile-combustion-2006; epa-moves6-overview-2026; epa-nonroad-ci-exhaust |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| `dq_episode_scope` | Eligibility and closure | Demonstrate separately accountable paid environmental authority and accepted work, paved-site confinement of the declared diesel event, confirmed phase closure and first custody. Attach the superseded outcome and repeat work records to the incident. | Work order, incident and event register, dated authority confirmation, attributed contractor entry and first custody evidence |
| `dq_measurement` | Resource and emission exchanges | Use the most direct, contemporaneous measurements available and preserve actual units, time, site, precision, conversion basis and attribution. Separate operator duty, incurred charges and physical consumption. Distinguish a measured zero, documented nonuse, missing amount and missing identity. | Meter and inventory records, native units, factor or conversion evidence, physical allocation ledger and provider scope comparison |
| `dq_recovered_fate` | Waste and environmental release | Match each physical stream with first custody, measured amount or explicit gap, actual downstream receiver or unresolved onward fate, and nonduplicated activity ownership. Keep physical quantities, custody completeness and uncertainty independently visible. | Signed or authenticated lot and receiving records, weight and tare, owner and downstream evidence, release basis and unresolved difference record |
| `dq_cohort` | Representativeness | Use only matched resources, time windows, incident class and gates. Disclose incomplete cases and unobserved material burdens. Public evidence shows contracts and an individual completed billed incident with partial activity evidence. It supplies no representative per-response quantity or uncertainty ranges. | Cohort inclusion register, coverage, measured episodes, reported exclusions and uncertainty |

## 9. Validation Rules

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `validate_qualifying_scope` | Declared case eligibility | Reject application when the incident and paved site, diesel starting condition, separately accountable paid dispatch and environment-specific phase do not match. A bundled invoice needs activity-level separation for distinct phases and owners. | unsd-cpc-30-notes; wa-des-emergency-09321; phmsa-chs-veolia-work-order; irvine-diesel-incident-2016; uscg-east-windsor-claim |
| `validate_closed_reference` | Reference flow and denominator | Require one product output of 1 item per verified closed episode. Reconcile the chronology, authority and evidence for the first valid stand-down with each first custody or supported non-generation record. Do not count an open or duplicate response, conflicting incident IDs, or an invoice or reopening without environmental closeout evidence. | irvine-diesel-incident-2016; irvine-council-minutes-2016 |
| `validate_measured_scope` | Inventory amounts | Reconcile every measured amount and supported conversion to the qualifying cohort. Check repeat and superseded work, separate physically incompatible units and flag material omissions or unverifiable identities. Verify that hired service and directly modelled resource coverage do not overlap. | jrc-ilcd-inventory-2010; irvine-diesel-incident-2016 |
| `validate_fate_no_credit` | Custody, emissions and allocation | Verify lot identity, first receipt, onward destination status and assigned owner. Flag overlapping transfers, unexplained lot differences, assumed release amounts, service or downstream burdens counted twice and credits for avoided pollution or recovered materials. Material gaps prevent declaring a complete inventory. | phmsa-chs-veolia-work-order; irvine-diesel-incident-2016; jrc-ilcd-inventory-2010 |
| `validate_disclosure` | Validation report | Identify evidence, checks performed, skipped checks, findings and completeness. Preserve applicability, unmeasured sources, open or excluded cases and downstream limits. The result is a retrospective consistency check for environmental accounting. | jrc-ilcd-inventory-2010 |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Site-specific foreground service process with one count-based reference product |
| downstream_use | Environmental accounting of the immediate contracted response within an incident or transport lifecycle model, with separate links for the originating spill and downstream custody owner |
| allowed_use | Matching paid, closed paved-surface petroleum diesel response with common gates and foreground evidence. Pool only compatible cases after retaining amounts and counts. |
| excluded_use | Readiness programme, environmental emergency instruction, numerical proxy for an unobserved incident, all-phases clean-up, treatment or disposal, comparability across different spill materials or scopes without supporting comparability evidence |
| required_metadata | Incident and site IDs, time window and jurisdiction, starting condition, authorized dispatch and provider scope, confirmed stand-down, activity and revision register, first custody and downstream owner, evidence IDs, measurement basis and cohort count |
| required_quality_disclosure | Missing or rejected cases and sources, uncertainty, phase and provider scope, repeat attempts, native units, conversion and allocation evidence, custody and destination evidence, omitted burden and comparison limits |
| update_trigger | Material, surface, provider, scope, evidence or phase cutoff changes, corrected custody or verified onward fate, measured inventory or attribution corrections |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc-30-notes | standard | [UNSD, Central Product Classification Version 3.0 Explanatory Notes, pp. 516–517](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=517) | Explicit inclusion of environmental emergency response and distinction from specified site remediation and monitoring services |
| wa-des-emergency-09321 | dataset | [Washington Department of Enterprise Services, Statewide Contract 09321](https://apps.des.wa.gov/DESContracts/Home/ContractSummary/09321) | Awarded land-based emergency services, purchasing records and distinction from readiness planning and waste services within the wider contract |
| phmsa-chs-veolia-work-order | dataset | [CHS and Veolia executed emergency services agreement, Dec. 2006, §§12.7–12.12, PHMSA page 000052401](https://www.phmsa.dot.gov/sites/phmsa.dot.gov/files/docs/PHMSA_000052094_000052503_CSS_Inc_Laurel_MT.pdf) | Documentary example of completed incident work orders, signed changes and legally distinct waste-party roles |
| irvine-diesel-incident-2016 | dataset | [City of Irvine, Emergency Contract Services, 12 July 2016, report and attachments 1–2](https://irvine.granicus.com/MetaViewer.php?clip_id=3862&meta_id=72976&view_id=68) | Actual contracted paved-road diesel incident, executed purchase order, completed on-site work and itemized invoice with waste-document references. The public record does not establish physical fuel use, full custody quantities or cleared payment. |
| irvine-council-minutes-2016 | dataset | [Irvine City Council minutes, 12 July 2016, item 2.5](https://irvine.granicus.com/DocumentViewer.php?file=irvine_c71677509f23fdfef2ea00772cd6711a.pdf&view=1) | Municipal receipt and filing of the emergency contract services record |
| uscg-east-windsor-claim | dataset | [U.S. Coast Guard National Pollution Funds Center, determination 909066-001, 5 March 2009](https://www.uscg.mil/Portals/0/npfc/Claims/2009/909066-001%20Unsigned%20determination%20RC%20Paid_Redacted.pdf) | Evidence from a paid contractor response and review of daily records and waste manifests. Storm-drain impact puts the complete East Windsor case outside the paved-only boundary. |
| jrc-ilcd-inventory-2010 | handbook | [European Commission JRC, ILCD Handbook General Guide for Life Cycle Assessment, §§6.9.3 and 7.3](https://publications.jrc.ec.europa.eu/repository/handle/JRC48157) | Allocation hierarchy, primary inventory measurements and single accounting of purchased and foreground burdens |
| us-epa-ghg-emission-factors | method_factor | [U.S. EPA, GHG Emission Factors Hub, mobile and stationary combustion](https://www.epa.gov/climateleadership/ghg-emission-factors-hub) | Example of source- and activity-specific combustion factors with explicit input units. Dataset authors record the applicable edition and assumptions. |
| ipcc-mobile-combustion-2006 | official_guidance | [2006 IPCC Guidelines, Volume 2, Chapter 3, §§3.2.1 and 3.3.1](https://efdb.ipcc-nggip.iges.or.jp/public/2006gl/pdf/2_Volume2/V2_3_Ch3_Mobile_Combustion.pdf) | Road and nonroad GHG methods, by actual source and activity basis. No default factor is selected by this PCR. |
| epa-mobile-ghg | official_guidance | [U.S. EPA, Direct Emissions from Mobile Combustion Sources, §§2.1–2.4 and 4](https://www.epa.gov/sites/default/files/2020-12/documents/mobileemissions.pdf) | Road and nonroad CO2, CH4 and N2O methods, biogenic carbon and measured activity, and reconciliation of fuel purchases versus combustion. |
| epa-moves6-overview-2026 | method_factor | [U.S. EPA, Overview of MOVES6, EPA-420-R-26-005, Table 1-1 and §§3.1–3.3, 4.1](https://www.epa.gov/system/files/documents/2026-10/420r26005.pdf) | Pollutant coverage by model and source, and separate running, start and idle modes. Nonroad N2O requires other compatible evidence. No local rates are transferred. |
| epa-nonroad-ci-exhaust | method_factor | [U.S. EPA, Exhaust and Crankcase Emission Factors for Nonroad Compression-Ignition Engines in MOVES3.0.2, §§2 and 4–6](https://nepis.epa.gov/Exe/ZyPURL.cgi?Dockey=P1013KWQ.TXT) | Documents nonroad engine power, model year, control, modeled pollutants and activity basis. Use any factor only when applicability and version are demonstrated. |
| epa-sorbent-guidance-2024 | official_guidance | [U.S. EPA, Guidance for Listing Products on the NCP Product Schedule and NCP Sorbent Product List, ch. 5, PDF p. 31](https://www.epa.gov/system/files/documents/2024-06/ncpsubpartj_listing_guidance-_6-11-2024_partial508.pdf#page=31) | Polypropylene is one possible verified sorbent composition. The incident invoice identifies absorbent, but does not establish polymer identity, mass or efficacy. |
