---
pcr_id: pcr.community-social-and-personal-services.other-services.cosmetic-treatment-manicuring-and-pedicuring-services
language: en-US
status: candidate
sync_with: pcr.zh-CN.md
---

# In-salon natural fingernail manicure with air-dried lacquer

## 1. Scope and Applicability

Apply to a cosmetic service at a salon that prepares one customer's natural fingernails on both hands and applies conventional solvent-based base coat, colour lacquer and topcoat in that order. The lacquer dries in ambient air without lamp curing, and the agreed finish is dry or stable enough for the documented salon handoff. A commercial manicure illustrates filing, buffing, cuticle care and the base–colour–top application sequence. Record the actual number of applications and net consumption for each product, including repeat passes and corrections. The maker describes the coating as solvent-based and requiring no lamp cure. The two-hand service, actual handoff and finish criteria are defined here. Measure any relevant duration rather than transferring a published example. (unsd-manicure-cpc, paint-nails-classic, opi-conventional-lacquer)

Include service-specific hygiene, station use and cleaning, attributable local or room ventilation, qualifying in-session removal of existing conventional lacquer, preparation waste and airborne releases within the salon service. Exclude gel and UV/LED curing, acrylic and extensions, pedicure, enhanced dry technologies replacing ambient-air drying, clinical treatment, separately bought cosmetic goods and removal, drinks, client travel and subsequent home care. Retain the relevant environmental activity of comparable redo work without counting another appointment. (paint-nails-classic, epa-salon-physical-flows, hse-salon-ventilation)

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.community-social-and-personal-services.other-services.cosmetic-treatment-manicuring-and-pedicuring-services |
| classification_refs | CPC 3.0 `97220` Cosmetic treatment, manicuring and pedicuring services (narrower). |
| covered_products | Completed cosmetic service for both natural hands in a salon, finishing natural fingernails with air-dried solvent-based conventional lacquer. |
| excluded_products | Gel, artificial nails and extensions, pedicure, medical or therapeutic care, independent removal sessions and retail products. |
| representative_product | A single accepted, conventional lacquer manicure on one customer's two natural hands. |
| production_route | Prepare and hygienically ready the station and natural nails; file and buff; perform cosmetic cuticle care; apply base coat, colour lacquer and topcoat in order; ambient dry; hand off and complete attributable reset. |
| market_state | Service received on both hands at the salon with agreed actual finish and handoff achieved. |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | One completed cosmetic in-salon service on the natural fingernails of one customer's two hands, finishing with air-dried conventional lacquer. |
| How much | One service item for both hands. Do not count individual fingers, coats, time slots, prior bookings or included corrective applications as outputs. |
| How well | Use the agreed shape, coat coverage and finish, and check actual stability at handoff. Record relevant excluded or unavailable nail coverage, and disqualify a stopped or failed session unless qualifying two-hand work is completed within the declared scope. Do not adopt a default finish life, drying time or chemical recipe. |
| How long or cycle | From attributable station readiness and actual nail preparation, through completion and accepted handoff of the dry or sufficiently stable finish, with attributable reset and processing of service-generated materials and waste. Count drying overlap with another appointment once by task and load. |
| reference_flow_link | `completed_natural_nail_manicure` |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Completed two-hand natural fingernail manicure with air-dried conventional lacquer |
| Reference flow property | Number of items (01846770-4cfe-4a25-8ad9-919d8d378345) |
| Reference unit group | Units of items (5beb6eed-33a9-47b8-9ede-1dfe8f679159) |
| Reference unit | item |
| Required qualifiers | Salon and actual visit and operator period; both hands and natural fingernail extent and new finish; conventional solvent-based base coat, colour lacquer and topcoat products and lots, with actual application counts and consumption; documented air-dry conditions and actual completed handoff; in-session removal or redo scope and prior coating type; water energy ventilation and staffing or cleaning coverage; substance release and waste destination boundary and uncertainty. |

In-session removal qualifies only when a verified conventional lacquer was removed as preparation within the same delivered manicure scope. Record actual products and quantity and distinguish its time, air releases and collected waste. Independently booked, later or home removal, and removal of gel or artificial products, lie outside this route. A correction before qualified handoff changes the original job inventory but does not create another reference output.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| m_items | Qualifying manicure and used supplies | Number of items | item | Count an accepted completed two-hand service once. Track single-use tools and wipes by actual issue and waste, then convert to mass using matched measured pieces where necessary. |
| m_wet_mass | Coatings, remover, cuticle oil, hygiene products and waste | Mass | kg | Use actual dispensed net mass for each identified formulation. When deriving mass from volume use measured or verified matching lot density and temperature conditions. Track dry film, retained carrier, segregated waste and release separately. |
| m_utilities | Electric power and utility water | Energy or Volume by carrier | kWh or m³ | Use actual matched meters or measured loads and operating states for lighting, ventilation and hygiene equipment. Measure actual hand/tool water and discharge routes with unshared branches where possible. Verify real heat/water systems and split them if applicable. |
| m_speciation | Species release, delivered film and waste partition | Mass by actual chemical and recipient | kg | Resolve identity and compartment using the actual formulation and a service-period speciation measurement or defensible bounded product-specific balance. Indoor concentration is not a mass emission; use measured boundary transfer over the attributable operating and drying windows when relevant. Keep unverified mass or species visible as an uncertainty. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Operating cosmetic salon station with a defined two-hand natural-nail order, actual conventional coating products, supplies, room setup and drying method. |
| starting_condition_role | Include the actual station readiness, attributable hygiene and routine reset, whether a single service or measured operating cohort. |
| product_classification_scope | In-salon two-hand conventional air-dried cosmetic manicure within CPC 97220; this is a narrower route. |
| recursive_input_rule | Link physical supplies, utilities, appropriate capital share, attributable filter or downstream treatment and contractor services once with matching scope. |
| upstream_dataset_requirement | Match actual product formulations/lot/SDS, utility geography and loads, tools and filters by inventory scope, and waste/air compartments by documented physical destination. |
| disclosure | Separate product composition from measured release. Disclose film retention, air routes and open or capture controls, scope of waste, cleaning and ancillary activities, measured vs bounded shares and unresolved chemistry. |

| rule_id | applies_to | Rule | source_ids |
| --- | --- | --- | --- |
| b_onsite_service | Station, client and tools | Include the attributable readiness, service and reset: natural nail and cuticle work, hygiene, filing tools, support water or lighting, actual drying and needed repeat work before service acceptance. Include lotion or drying aid only if actually supplied as part of the agreed ambient-air route; disclose it as a distinct product or operation. Room auxiliary services enter only as attributable physical inputs. | paint-nails-classic; opi-conventional-lacquer; epa-salon-physical-flows; hse-salon-ventilation |
| b_remover | Earlier coats and additional removal | If the same agreed service includes actual removal of conventional lacquer, measure its remover, pads, time, vapor and waste. Do not count the past application of the old film or its manufacturing again; the incoming old film is an identified material balance term and its newly handled waste belongs to the included removal. Keep any distinct later removal appointment or unrelated treatments and outputs outside. | paint-nails-classic; opi-conventional-lacquer; epa-salon-physical-flows |
| b_release | Actual air crossing and collection | Include traceable net releases leaving the modeled indoor service boundary to the environment and actual captured or collected streams. Distinguish exhaust to outside, passive exchange and recirculation. Solvent-phase extraction that only transfers pollution outside does not destroy it; adsorbed fraction and later disposal count once. Account for any unresolved stock/release without converting it to unverified elementary flows. | epa-salon-physical-flows; opi-base-coat-sds; hse-salon-ventilation |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| prepare_manicure | Prepare hands, tools and workstation | required | Natural fingernails and preparation for the agreed service, including removal if explicitly part of the job. | foreground_production | Attributed preparation exchanges per completed service. |
| apply_dry_and_reset | Apply and air-dry lacquer and close the station | required | Apply conventional base coat, colour lacquer and topcoat in order. Record actual passes and net consumption by product, air dry, document handoff and separately record relevant release and waste routes. | foreground_production | `completed_natural_nail_manicure` |

Capture physical flows by identity and route. Representative cards do not imply a required brand, coating chemistry, ventilation filter, specific waste classification, or actual acetone use. Add distinct observed inputs and outputs for other formulations or species, emission compartments, waste routes, water/energy or accessory materials only when supported. Require a chemically identified VOC species or an explicit unresolved gap, rather than substituting total VOC for a named compound.

### Process: Prepare hands, tools and workstation (`prepare_manicure`)

#### Inputs

##### Product flows

###### Purchased potable water for hand and tool hygiene (`mani_hygiene_water`)

Measure actual hygiene branch intake by the client or tools plus the attributable end-of-session reset. Do not assume finger soaking. Keep warm-water supply heating and recoveries within measured actual utilities, not added again as water volume.

- Selected flow: Purchased potable water for hand and tool hygiene
- Flow property / unit: Volume / m³
- Amount rule: Attributed measured or calculated exchange amount per reference flow.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_mani_hygiene_water`
- Sources: paint-nails-classic; hse-salon-ventilation

###### Liquid handwashing soap (`mani_hand_soap`)

For actually supplied handwashing soap, record the matching product mass and share used for the service and reset. Distinguish formulations and other products from cleaning and disinfection. Include linked packaging supply only once.

- Selected flow: Liquid handwashing soap
- Flow property / unit: Mass / kg
- Amount rule: Attributed measured or calculated exchange amount per reference flow.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_mani_hand_soap`
- Sources: hse-salon-ventilation

###### Prepared liquid disinfectant for nail instruments (`mani_tool_disinfectant`)

Identify the actual manufactured product, its physical concentration and net purchased mass attributed to cleaning or hygiene. For onsite dilution record the bought concentrate once and the appropriate water separately. Record actual used, retained, recovered and discharged quantities without inferring requirements for a named salon.

- Selected flow: Prepared liquid disinfectant for nail instruments
- Flow property / unit: Mass / kg
- Amount rule: Attributed measured or calculated exchange amount per reference flow.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_mani_tool_disinfectant`
- Sources: paint-nails-classic; hse-salon-ventilation

###### Single-use nail abrasive file (`mani_disposable_file`)

Count files actually consumed by the service and related discarded setup. Where a file is reusable or separate replaceable abrasive media is supplied, use its distinct verified identity and the matching effective use or single-use boundary. Never apply an arbitrary file-per-client rate.

- Selected flow: Single-use nail abrasive file
- Flow property / unit: Number of items / item
- Amount rule: Attributed measured or calculated exchange amount per reference flow.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_mani_disposable_file`
- Sources: paint-nails-classic; epa-salon-physical-flows

###### Reusable stainless-steel cuticle nipper (`mani_reusable_nipper`)

Use the verified article for actual reusable cuticle care when employed. Allocate the installed and replaced tool over all attributable uses. For buffers, instruments or made-of-other-material tools, use a separate matching product once, not a duplicate under the same article. Link the actual cleaning burden separately if not embedded in another included supply.

- Selected flow: Reusable stainless-steel cuticle nipper
- Flow property / unit: Number of items / item
- Amount rule: Attributed measured or calculated exchange amount per reference flow.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_mani_reusable_nipper`
- Sources: paint-nails-classic; hse-salon-ventilation

###### Single-use dry cotton manicure pads (`mani_prep_cotton`)

Record dry pads actually consumed for preparation or for allowed removal, before the added product or acquired film. A different substrate or pre-saturated disposable must use its own verified article and physical contents; do not also count its embedded liquid separately.

- Selected flow: Single-use dry cotton manicure pads
- Flow property / unit: Number of items / item
- Amount rule: Attributed measured or calculated exchange amount per reference flow.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_mani_prep_cotton`
- Sources: opi-conventional-lacquer; epa-salon-physical-flows

###### Cosmetic cuticle care oil (`mani_cuticle_oil`)

Measure actual dispensed oil used on the client. The example supplies oil but does not establish oil mass, constituents or whether other preparatory product is included. Capture an actually distinct supplied product separately if relevant.

- Selected flow: Cosmetic cuticle care oil
- Flow property / unit: Mass / kg
- Amount rule: Attributed measured or calculated exchange amount per reference flow.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_mani_cuticle_oil`
- Sources: paint-nails-classic

###### Prepared acetone-based conventional lacquer remover (`mani_remover`)

Use only where in-session removal is in scope and actual product is verified acetone-based. Record the prepared product, not its liquid volume as neat acetone. Use measured quantity and the matching composition/SDS and actual drying, pad and air data. If a different remover was used, replace this card for that quantity with a separate actual formulation.

- Selected flow: Prepared acetone-based conventional lacquer remover
- Flow property / unit: Mass / kg
- Amount rule: Attributed measured or calculated exchange amount per reference flow.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_mani_remover`
- Sources: opi-conventional-lacquer; epa-salon-physical-flows; hse-salon-ventilation

### Process: Apply and air-dry lacquer and close the station (`apply_dry_and_reset`)

#### Inputs

##### Product flows

###### Conventional solvent-based clear base coat (`mani_clear_base`)

Measure net dispensed or bottle mass loss and identify the exact applied product. Distinguish transfers returned to stock, applied film, correction and retained volatile carrier. Use the matched SDS as identity evidence, not as a measured partition.

- Selected flow: Conventional solvent-based clear base coat
- Flow property / unit: Mass / kg
- Amount rule: Attributed measured or calculated exchange amount per reference flow.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_mani_clear_base`
- Sources: paint-nails-classic; opi-conventional-lacquer; opi-base-coat-sds

###### Conventional solvent-based pigmented nail lacquer (`mani_colour_lacquer`)

Weigh dispensed colour lacquer by actual product and application including extra documented corrective material, supply losses and captured spills. Add further colours separately by real formulation if needed. Do not transfer a base-coat composition to the pigmented lacquer.

- Selected flow: Conventional solvent-based pigmented nail lacquer
- Flow property / unit: Mass / kg
- Amount rule: Attributed measured or calculated exchange amount per reference flow.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_mani_colour_lacquer`
- Sources: paint-nails-classic; opi-conventional-lacquer

###### Conventional solvent-based clear topcoat (`mani_clear_top`)

Model the actual clear topcoat where used with its own net mass and formulation or documented gap. Keep quantity distinct from underlying colour and base. No assumption about lifetime or controlled curing.

- Selected flow: Conventional solvent-based clear topcoat
- Flow property / unit: Mass / kg
- Amount rule: Attributed measured or calculated exchange amount per reference flow.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_mani_clear_top`
- Sources: paint-nails-classic; opi-conventional-lacquer

###### Purchased electricity for manicure station and ventilation (`mani_station_electricity`)

Collect actual measured lighting, extractor, room supply and exhaust fan, tool cleaning and any allocated climate or air treatment loads across preparation, coating, drying, reset and verified after-run. Separate mechanical extraction, shared conditioning/make-up air and duty. Use concurrent service intervals and served branch or airflow/duty where causal. No lamp-cure electricity in this route.

- Selected flow: Purchased electricity for manicure station and ventilation
- Flow property / unit: Energy / kWh
- Amount rule: Attributed measured or calculated exchange amount per reference flow.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_mani_station_electricity`
- Sources: epa-salon-physical-flows; hse-salon-ventilation

###### Activated carbon cartridge for local salon vapor extraction (`mani_carbon_filter`)

Include only if an identified activated-carbon cartridge is actually installed, replacing a rated full life with verified operating/transferred share. Carbon media shows presence of capture equipment, not proof of the efficiency or actual retained VOC. Document measured or otherwise supported loaded mass and end destination independently.

- Selected flow: Activated carbon cartridge for local salon vapor extraction
- Flow property / unit: Number of items / item
- Amount rule: Attributed measured or calculated exchange amount per reference flow.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_mani_carbon_filter`
- Sources: epa-salon-physical-flows; hse-salon-ventilation

#### Outputs

##### Product flows

###### Completed two-hand natural fingernail manicure with air-dried conventional lacquer (`completed_natural_nail_manicure`)

Record one actually completed eligible in-salon manicure with both natural hands and declared air-dried finish accepted and handed off. Do not publish client identity or private records. The film traveling on the client's nails is part of the service-related material balance, not a second commercial product.

- Selected flow: Completed two-hand natural fingernail manicure with air-dried conventional lacquer
- Flow property / unit: Number of items / item
- Amount rule: 1 item
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_completed_natural_nail_manicure`
- Sources: unsd-manicure-cpc; paint-nails-classic; opi-conventional-lacquer

##### Waste flows

###### Salon hand and tool hygiene wastewater (`mani_hygiene_wastewater`)

Record actual hygiene wastewater transferred to its documented receiving route. Match volume to measurement or an intake-use balance with retained volumes, distributed water, captured chemical liquids and losses. Do not assume solvent residues in pads or intentionally segregated liquids went to the drain.

- Selected flow: Salon hand and tool hygiene wastewater
- Flow property / unit: Volume / m³
- Amount rule: Attributed measured or calculated exchange amount per reference flow.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_mani_hygiene_wastewater`
- Sources: epa-salon-physical-flows; hse-salon-ventilation

###### Collected cotton pads bearing solvent or lacquer residue (`mani_solvent_wipes_waste`)

Measure separately collected cotton wipes, net of container, with identified wet residue and actual treatment/transfer. Reconcile only material still retained in the wipe after evaporation prior to waste transfer, distinguishing destroyed or otherwise disposed share. If the waste is collected as mixed materials, link its measured composition as one matched stream with no overlap.

- Selected flow: Collected cotton pads bearing solvent or lacquer residue
- Flow property / unit: Mass / kg
- Amount rule: Attributed measured or calculated exchange amount per reference flow.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_mani_solvent_wipes_waste`
- Sources: opi-conventional-lacquer; epa-salon-physical-flows

###### Collected natural nail filings and abrasive dust (`mani_filings_waste`)

Weigh collected natural nail or abrasive fractions actually separated from service. If mixed into one filter, cloth or municipal solid waste collection, avoid adding their dry mass as a separate waste input to the same treatment. Distinguish any measured emitted particulate by actual speciation/size and recipient, without default particle fractions.

- Selected flow: Collected natural nail filings and abrasive dust
- Flow property / unit: Mass / kg
- Amount rule: Attributed measured or calculated exchange amount per reference flow.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_mani_filings_waste`
- Sources: paint-nails-classic; epa-salon-physical-flows; hse-salon-ventilation

###### Spent solvent-bearing activated-carbon cartridge (`mani_spent_carbon_waste`)

When verified capture equipment exists, quantify spent media mass segregated at documented change and route. Distinguish actual captured compounds from substrate; avoid adding the same carbon load to on-site released emissions or repeated downstream treatment. Check whether any strip/desorb discharge occurred before handoff.

- Selected flow: Spent solvent-bearing activated-carbon cartridge
- Flow property / unit: Mass / kg
- Amount rule: Attributed measured or calculated exchange amount per reference flow.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_mani_spent_carbon_waste`
- Sources: epa-salon-physical-flows; hse-salon-ventilation

##### Elementary flows

###### Ethyl acetate emitted to air from actual manicure use (`mani_ethyl_acetate_air`)

Use the chemical-specific net mass leaving the actual salon air boundary, including documented exhaust or other release paths. Use product-verified ethyl acetate and measurements or documented constrained allocation from a chemical balance. Exclude residual film and captured or sent-out waste mass. Choose the applicable actual environmental air compartment.

- Selected flow: Ethyl acetate, emission to air
- Flow property / unit: Mass / kg
- Amount rule: Attributed measured or calculated exchange amount per reference flow.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_mani_ethyl_acetate_air`
- Sources: epa-salon-physical-flows; opi-base-coat-sds; hse-salon-ventilation

###### Acetone emitted to air from actual manicure use (`mani_acetone_air`)

Use only for acetone independently verified in the actual in-scope formulation, including an actually used remover where applicable. Report net released mass to verified air compartment, with losses to other routes and residuals separately balanced. Product ingredients on a label do not give the air-release amount.

- Selected flow: Acetone, emission to air
- Flow property / unit: Mass / kg
- Amount rule: Attributed measured or calculated exchange amount per reference flow.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_mani_acetone_air`
- Sources: opi-conventional-lacquer; epa-salon-physical-flows; hse-salon-ventilation

## 7. Allocation and Co-product Handling

| rule_id | applies_to | Rule | source_ids |
| --- | --- | --- | --- |
| a_direct | Session materials, prep, air and reset | Directly assign bottles, removers, wipes, hygiene media and metered electric/air branches where identifiable. Keep the occupied station, actual queue and readiness availability, dryer-free waiting, reset and measured after-run attributable to the service. Do not assign resources by gross receipts or bookings alone. | paint-nails-classic; opi-conventional-lacquer; epa-salon-physical-flows; hse-salon-ventilation |
| a_space | Shared room ventilation, treatment and hygienic support | Separate dedicated local exhaust from shared room supply/return and any separately purchased climate or cleaning service. Allocate metered fan and conditioner duties by measured use, run intervals and served flows or verified space-time proxy where causal and when compatible. Partition among the full set of beneficiaries, including other treatments and reservations. Keep room-wide standby in the relevant service duty and disclose unresolved changes in actual airflow, volumes or heat. | epa-salon-physical-flows; hse-salon-ventilation |
| a_life_coverage | Tools, station hardware, treatment equipment and filters | For each reusable tool or ventilation asset, use the allocated service use or capacity-time over its complete compatible all-user life. Include previous and remaining use plus replacement and actual downstream coverage; cumulative shares reach one at retirement, with uncertainty of the future remainder tracked. Use a matched measured provider bundle plus uncovered inputs, or complete the physical reconstruction with disjoint components. Do not add retail or contractor fee totals as quantities. | paint-nails-classic; epa-salon-physical-flows; hse-salon-ventilation |
| a_failed | Rework, later closure and incompatible services | Charge preparation and repeat layers or cleanup for the same unfinished visit to that visit. Keep pending visits and material collection as traceable carryover until verified closed; assign attributable post-handoff housekeeping and actual discard once. Include unrecovered abandoned job burdens in a comparable completed-output cohort only with a documented causal basis for the normal service population. Otherwise keep them separately disclosed. Assign separately booked removals and other treatments their own activities, not additional eligible manicure outputs. | paint-nails-classic; opi-conventional-lacquer; epa-salon-physical-flows |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_mani_hygiene_water | prepare_manicure | mani_hygiene_water | Traceable order or supplier record | Source, meter and time window, hand/tool and unrelated share, served tasks, recirculation and actual hot-water source | Reconcile original site/activity or supplier measurements with the unique job and boundary. | m³ | Each sustained interval, activity or asset event | Effective service boundary including covered closure | Actual service site, operator or supplying facility | per reference flow | Timestamped and traceable evidence and no overlap |
| cp_mani_hand_soap | prepare_manicure | mani_hand_soap | Traceable order or supplier record | Product and lot, dispenser intake and final balance or measured dispense, eligible practices and actual drain route | Reconcile original site/activity or supplier measurements with the unique job and boundary. | kg | Each sustained interval, activity or asset event | Effective service boundary including covered closure | Actual service site, operator or supplying facility | per reference flow | Timestamped and traceable evidence and no overlap |
| cp_mani_tool_disinfectant | prepare_manicure | mani_tool_disinfectant | Traceable order or supplier record | Product label, concentration, batch and site instructions, start/end working stock, dilution and end fate | Reconcile original site/activity or supplier measurements with the unique job and boundary. | kg | Each sustained interval, activity or asset event | Effective service boundary including covered closure | Actual service site, operator or supplying facility | per reference flow | Timestamped and traceable evidence and no overlap |
| cp_mani_disposable_file | prepare_manicure | mani_disposable_file | Traceable order or supplier record | Issued form and packaging state, actual nail tasks, stock and disposal counts, reusable versus disposable | Reconcile original site/activity or supplier measurements with the unique job and boundary. | item | Each sustained interval, activity or asset event | Job window and all-user life | Actual service site, operator or supplying facility | per reference flow | Timestamped and traceable evidence and no overlap |
| cp_mani_reusable_nipper | prepare_manicure | mani_reusable_nipper | Traceable order or supplier record | Article model/material, inventory count, actual reuse and maintenance, period stock and tool-life records | Reconcile original site/activity or supplier measurements with the unique job and boundary. | item | Each sustained interval, activity or asset event | Job window and all-user life | Actual service site, operator or supplying facility | per reference flow | Timestamped and traceable evidence and no overlap |
| cp_mani_prep_cotton | prepare_manicure | mani_prep_cotton | Traceable order or supplier record | Accessory type, count and original mass, wet or dry state, activity and actual collected fate | Reconcile original site/activity or supplier measurements with the unique job and boundary. | item | Each sustained interval, activity or asset event | Job window and all-user life | Actual service site, operator or supplying facility | per reference flow | Timestamped and traceable evidence and no overlap |
| cp_mani_cuticle_oil | prepare_manicure | mani_cuticle_oil | Traceable order or supplier record | Product and bottle before/after mass or calibrated dosing, actual use and residuals | Reconcile original site/activity or supplier measurements with the unique job and boundary. | kg | Each sustained interval, activity or asset event | Effective service boundary including covered closure | Actual service site, operator or supplying facility | per reference flow | Timestamped and traceable evidence and no overlap |
| cp_mani_remover | prepare_manicure | mani_remover | Traceable order or supplier record | Receipt, exact SKU and lot, before/after dispensing mass or density, prior coating and pad weights, time/contact and emission status | Reconcile original site/activity or supplier measurements with the unique job and boundary. | kg | Each sustained interval, activity or asset event | Effective service boundary including covered closure | Actual service site, operator or supplying facility | per reference flow | Timestamped and traceable evidence and no overlap |
| cp_mani_clear_base | apply_dry_and_reset | mani_clear_base | Traceable order or supplier record | Actual product/lot, number of passes including corrections, before/after weight, formula version, relevant fractions and unresolved content | Reconcile original site/activity or supplier measurements with the unique job and boundary. | kg | Each sustained interval, activity or asset event | Effective service boundary including covered closure | Actual service site, operator or supplying facility | per reference flow | Timestamped and traceable evidence and no overlap |
| cp_mani_colour_lacquer | apply_dry_and_reset | mani_colour_lacquer | Traceable order or supplier record | Actual shade, product/lot, number of passes including corrections, measured dispensing and correction amounts, material documentation and custody | Reconcile original site/activity or supplier measurements with the unique job and boundary. | kg | Each sustained interval, activity or asset event | Effective service boundary including covered closure | Actual service site, operator or supplying facility | per reference flow | Timestamped and traceable evidence and no overlap |
| cp_mani_clear_top | apply_dry_and_reset | mani_clear_top | Traceable order or supplier record | Actual product/lot and method, number of passes including corrections, measured dispensing, composition match and waste | Reconcile original site/activity or supplier measurements with the unique job and boundary. | kg | Each sustained interval, activity or asset event | Effective service boundary including covered closure | Actual service site, operator or supplying facility | per reference flow | Timestamped and traceable evidence and no overlap |
| cp_mani_station_electricity | apply_dry_and_reset | mani_station_electricity | Interval meter or matched device state | Circuit and period, locally measured kWh or reasonably measured state power/time, extractor state and actual branches/served zones, other concurrent services | Reconcile original site/activity or supplier measurements with the unique job and boundary. | kWh | Each sustained interval, activity or asset event | Effective service boundary including covered closure | Actual service site, operator or supplying facility | per reference flow | Timestamped and traceable evidence and no overlap |
| cp_mani_carbon_filter | apply_dry_and_reset | mani_carbon_filter | Traceable order or supplier record | Actual installed cartridge, media type, measured use/served flow, service and replacement interval, documented test and treatments | Reconcile original site/activity or supplier measurements with the unique job and boundary. | item | Each sustained interval, activity or asset event | Job window and all-user life | Actual service site, operator or supplying facility | per reference flow | Timestamped and traceable evidence and no overlap |
| cp_completed_natural_nail_manicure | apply_dry_and_reset | completed_natural_nail_manicure | Traceable order or supplier record | Opaque order and visit, both hands and nail conditions, coating route, actual scope and accepted completion, corrected/removal flag | Reconcile original site/activity or supplier measurements with the unique job and boundary. | item | Each sustained interval, activity or asset event | Effective service boundary including covered closure | Actual service site, operator or supplying facility | per reference flow | Timestamped and traceable evidence and no overlap |
| cp_mani_hygiene_wastewater | apply_dry_and_reset | mani_hygiene_wastewater | Traceable order or supplier record | Outlet or paired inlet volumes, net residues and other destinations, receiver and treatment coverage | Reconcile original site/activity or supplier measurements with the unique job and boundary. | m³ | Each sustained interval, activity or asset event | Effective service boundary including covered closure | Actual service site, operator or supplying facility | per reference flow | Timestamped and traceable evidence and no overlap |
| cp_mani_solvent_wipes_waste | apply_dry_and_reset | mani_solvent_wipes_waste | Traceable order or supplier record | Pad and residue mass by observation, tare and timing, formulation and chemical transfer, waste class and actual authorized outlet | Reconcile original site/activity or supplier measurements with the unique job and boundary. | kg | Each sustained interval, activity or asset event | Effective service boundary including covered closure | Actual service site, operator or supplying facility | per reference flow | Timestamped and traceable evidence and no overlap |
| cp_mani_filings_waste | apply_dry_and_reset | mani_filings_waste | Traceable order or supplier record | Collection point, tare and dry mass, material mix, observed airborne branch and uncertain fractions, receiving route | Reconcile original site/activity or supplier measurements with the unique job and boundary. | kg | Each sustained interval, activity or asset event | Effective service boundary including covered closure | Actual service site, operator or supplying facility | per reference flow | Timestamped and traceable evidence and no overlap |
| cp_mani_spent_carbon_waste | apply_dry_and_reset | mani_spent_carbon_waste | Traceable order or supplier record | Confirmed media type, tare and loaded mass, capture tests or reconciled balance, change date and treatment | Reconcile original site/activity or supplier measurements with the unique job and boundary. | kg | Each sustained interval, activity or asset event | Effective service boundary including covered closure | Actual service site, operator or supplying facility | per reference flow | Timestamped and traceable evidence and no overlap |
| cp_mani_ethyl_acetate_air | apply_dry_and_reset | mani_ethyl_acetate_air | Traceable order or supplier record | CAS 141-78-6, source formulation and quantity, concentration and flow over matched windows, background, released/captured/residual partition | Reconcile original site/activity or supplier measurements with the unique job and boundary. | kg | Each sustained interval, activity or asset event | Effective service boundary including covered closure | Actual service site, operator or supplying facility | per reference flow | Timestamped and traceable evidence and no overlap |
| cp_mani_acetone_air | apply_dry_and_reset | mani_acetone_air | Traceable order or supplier record | CAS 67-64-1, lot and measured material use, actual ventilation/diffuse transfers, capture/retention and final treatment | Reconcile original site/activity or supplier measurements with the unique job and boundary. | kg | Each sustained interval, activity or asset event | Effective service boundary including covered closure | Actual service site, operator or supplying facility | per reference flow | Timestamped and traceable evidence and no overlap |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| c_close | Completed paired-hand service denominator | Link the unique actual visit, two-hand coverage, conventional air-dried products and agreed condition to accepted handoff. Hospital/health treatment and one-hand stoppages are excluded. Record each qualifying visit once, and track opening pending activities plus new intake less remaining pending activities to the achieved or failed group once; attach unclosed attributable reset or treatment to its originating cohort. Physical allocation follows the actual activity date and cohort, even if treatment is later. | cp_completed_natural_nail_manicure, booking and observed completion, acceptance evidence, pending and cleanup/treatment ledger | Positive count of qualifying completed two-hand appointments | unsd-manicure-cpc; paint-nails-classic; opi-conventional-lacquer |
| c_coating_balance | Overall coatings, remover, pre-existing film and waste | Reconcile attributable net dispensed base, colour, top and in-use conditioning/removal liquids after stock returns and include old removed film only as an incoming material term for physical balance. Reconcile delivered dry film plus retained carrier, net collected waste including solvent still held at transfer, actual released or discharged mass, storage changes and explained losses. For measured losses from the bottle do not count stock evaporation twice. Require paired measurements or supported scenario and report material unmatched remainder. | cp_mani_clear_base, cp_mani_colour_lacquer, cp_mani_clear_top, cp_mani_remover, coating/fate observations and tank or bottle balances | Mass of actual formulation and material partition by stage and physical route | paint-nails-classic; opi-conventional-lacquer; epa-salon-physical-flows; opi-base-coat-sds |
| c_species | Identified airborne solvent and other losses | Use matched speciated concentration, actual outgoing and incoming volumes or flows and hours to integrate net outward species mass over the observation window. Remove the independently measured non-service net background once if still present in the net outward result, and reconcile with film and room stock, adsorption, wipe transfer, wastewater and other measured or documented losses. Alternatively bound releases using verified formula use and remaining pathways without assigning all solvent to air. Keep inlet/outlet, recirculation and residual carbon loading disjoint. Document sampling, units, unmatched species/remaining release and uncertainty. Do not add air emission to the same absorbed or waste-borne fraction. | cp_mani_ethyl_acetate_air, cp_mani_acetone_air, exchange/filtration tests, actual product documentation and measured net release at site boundary | Net species mass by actual recipient; captured/waste mass separately | epa-salon-physical-flows; opi-base-coat-sds; hse-salon-ventilation |
| c_meter | Utilities, waste routes and shared loads | For electricity use measured interval differences or measured power times each observed state duration, without adding the same parent-meter load. Reconcile use states in preparation, painting, drying, co-occupancy and cleanup. Use a measured hygiene volume or supported water balance tracking actual outlet and captured solutions. Use observed separated dry and wet material for the downstream treatment actually covered, with each additional purchased service aligned to measured overlap. | cp_mani_station_electricity, cp_mani_hygiene_water, cp_mani_hygiene_wastewater, cp_mani_spent_carbon_waste and actual waste custody | Unique attributed kWh, m³ and treatment route quantities | epa-salon-physical-flows; hse-salon-ventilation |
| c_normalize | Every attributed exchange | After closing material and service activity and checking route compatibility, divide each quantity once by the qualifying accepted two-hand count in the same service cohort. Preserve any separate failed-job pool, independently purchased removal or unrelated room loads. No per-service result is produced without positive verified output. | Matching closed quantities and eligible service count, dispatched waste and exceptions, signed or observed completion | Attributed inventory per reference flow | unsd-manicure-cpc; paint-nails-classic; opi-conventional-lacquer; epa-salon-physical-flows |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| q_case | Commercial evidence and actual booking | Verify both hands and natural nails in the completed actual transaction, agreed final coat and evidence of stable ordinary air-dried handoff. No case duration or manufacturer wear statement creates a quality threshold or field parameter. | Anonymized ordered service and observation of actual final handoff and corrective work |
| q_form | Actual materials and chemical identity | Record each base, lacquer, topcoat and optional remover SKU/lot and actual hygiene/capture inputs. Use matching SDS only as evidence of constituents and bounds. Report formulation gaps, measured densities and release model uncertainties independently. Sample retained liquid and film on a comparable state and scope. | Supplier/lot records and matching release/fate evidence with both independent scopes |
| q_coverage | Facility, worker preparation and downstream route coverage | Verify measures of station, standby, room supply or local extraction duty and record workday and concurrent services. Confirm what collection and actual treatment include, especially spent capture media, used wipes and sanitary wastewater. Separate cleaning product use, water and disposal loops with no duplication. | Meter, airflow and actual supplier/contract work or treatment receipts with uncertainty |

## 9. Validation Rules

| rule_id | applies_to | Rule | source_ids |
| --- | --- | --- | --- |
| v_scope | Scope and count | Check the both-hand natural-nail air-dried treatment and delivered finish after corrective work. Test separate paid store goods, failed visits, gel or extensions, planned appointments and standalone removals remain separate. Match time, output cohort, corrections and waste records. | unsd-manicure-cpc; paint-nails-classic; opi-conventional-lacquer |
| v_fate | Material and molecular route consistency | Verify dispensed formulations, chemistry and basis, dry film versus wet/retained matter, evaporation to actual outdoor air, used wipe or filter retained mass and collection and downstream coverage. Document supported release methodology and any residue/closure gap. No SDS range establishes an individual chemical release or partition alone. | epa-salon-physical-flows; opi-base-coat-sds; hse-salon-ventilation |
| v_comparability | Utilities, relationships and reporting | Check consistent preparation, drying, actual ancillary and removal inclusion, matched ventilation configuration and device life all-user basis, air boundary and handling route. No claim of comparable values when major mass closure, release documentation or shared workload is unresolved. Disclose measured parameters, modeled ranges and quantity/identity gaps. | paint-nails-classic; opi-conventional-lacquer; epa-salon-physical-flows; opi-base-coat-sds; hse-salon-ventilation |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Candidate unit process for one completed conventional air-dried natural-fingernail salon manicure on two hands. |
| downstream_use | Use when a compatible beauty service study needs the measured actual treatment and environmental activity at a salon. |
| required_metadata | Site and service period, both-hand scope and products/lot, finish and completion, actual device/water/air and treatment route, optional removal and corrections, matched allocation. |
| required_quality_disclosure | Report measurable and attributed quantities, alternative or unresolved sources, actual release and disposal methods, spent material coverage and no unresolved binding promoted. |
| allowed_use | Comparable two-hand natural nail cosmetic salon service with actual conventional lacquer drying in ambient air. |
| excluded_use | Gel/UV or LED curing, artificial nails, pedicure, clinical care, standalone removals, personal retail and subsequent home removal. |
| update_trigger | Verified route or product change, different emissions or ventilation strategy, hygiene scope, or material waste recipient change. |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-manicure-cpc | official_guidance | [UN Statistics Division, CPC Version 3.0 Explanatory Notes, PDF p. 532, subclass 97220](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf) | Includes manicure and pedicure services and distinguishes health-care services. Only the natural two-hand ordinary-lacquer service is covered. |
| paint-nails-classic | literature | [Paint Nails London, Classic Manicure, Service Overview](https://paintnailslondon.co.uk/treatments/classic-manicure/) | Commercial example of shaping and buffing, cuticle care and applying conventional base coat, colour lacquer and topcoat in sequence. It distinguishes gel and home removal. Application counts and consumption come from the actual service. |
| opi-conventional-lacquer | extension_guidance | [OPI Professional Nail Lacquer, Lessons 1, 2 and 4](https://www.opi.com/professionals/nail-lacquer) | Conventional solvent-based lacquer with no lamp cure. Glitter-removal example shows a possible remover step only. No exact service condition inferred. |
| epa-salon-physical-flows | official_guidance | [U.S. EPA, Nail Salons Community Information Sheet, PDF pp. 1–2, Solvents, local exhaust, dust and waste](https://www.epa.gov/sites/default/files/2017-06/documents/nail_salons_comm_info.pdf) | Qualitative physical relationships of solvent vapor, ventilation, filing particles and exposed wipes. No site quantities, present disposal requirement or capture efficiency assumed. |
| opi-base-coat-sds | literature | [OPI Nail Lacquer Natural Nail Base Coat (US), safety data sheet PDF p. 2, §3 Composition](https://sds.opi.com/sdENG092028_-_OPI%20Nail%20Lacquer%20Natural%20Nail%20Base%20Coat_%28US%29.pdf) | Defines actual identifiable chemicals for one product version only, including ethyl acetate and ethanol. Composition is not net process release or another product's formula. |
| hse-salon-ventilation | official_guidance | [UK Health and Safety Executive, COSHH and beauticians, key messages](https://www.hse.gov.uk/coshh/industry/beauty.htm) | Control examples support differentiating solvent handling, general and local exhaust by actual task. No ventilation runtime, loading, safety threshold, or waste pathway adopted. |
