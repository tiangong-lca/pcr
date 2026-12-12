---
pcr_id: pcr.community-social-and-personal-services.other-services.undertaking-services
language: en-US
status: candidate
sync_with: pcr.zh-CN.md
---

# Undertaker-provided attended funeral ceremony in an existing chapel

## 1. Scope and Applicability

This PCR covers one actual funeral ceremony arranged by an undertaker and delivered, with the deceased present and mourners physically attending, in an existing service chapel that the undertaker operates or controls for the event. Include arrangement and program confirmation, event preparation and closeout, actual hall operation and event support, and ordinary pre-disposition custody, preparation and transfers when supplied under the same arrangement. Include actual ceremony-specific conveyance and custody handover to the separate burial or cremation provider when contracted. Separately operated cremation, grave opening or interment, subsequent ashes handling, cemetery management, memorial products, embalming, standalone viewing or aftercare, independent mourner travel, and a separate reception or webcast-only service are outside this selected boundary. Record any distinct care or disposition invoiced in a bundle so it can be separated before modelling this route. Sources are `unsd-97320`, `unsd-97310`, `gseller-chapel`, `gseller-service` and `cma-market`.

G. Seller & Co Ltd's Barsby Service offering and an on-site observation document an existing service chapel in Hinckley, distinct from private resting/viewing rooms, the adjoining catering suite and the downstream provider's facilities. The undertaker describes professional arrangements, washing and dressing where supplied, its own or arranged conveyance, a conductor and pall bearers, actual hall services, and motor hearse transfer. The 2026 pricing examples separate the undertaker's work and hall from officiant and crematorium charges, and also itemize a burial alternative. Included pre-service tea and coffee are distinct from a separately arranged catered reception. The source illustrates a real ordered service, including payment and responsibility interfaces. Study records must show the actual program, attendance and completion, coffin and care basis, actual suppliers, transport, location and handover. Sources are `gseller-disclosure`, `gseller-chapel`, `gseller-service`, `gseller-prices`, `gfg-hinckley` and `gseller-interview`.

CPC 97320 also includes interment, exhumation and funeral parlour services, while CPC 97310 includes cremation and cemetery management. This methodology selects the undertaker's attended chapel service, including only contracted supporting activities before the defined disposition service. The council cemetery and a local third-party crematorium publish evidence of independently operated receiving facilities. Neither is assumed to be the receiver for a studied ceremony. The standard G. Seller Attended Funeral offering, described as taking place together with the burial or cremation, is a different venue arrangement from the selected existing-chapel route. Sources are `unsd-97320`, `unsd-97310`, `hinckley-cemetery`, `dignity-price`, `gseller-attended` and `cma-market`.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.community-social-and-personal-services.other-services.undertaking-services |
| classification_refs | CPC 3.0 97320, narrower. Undertaker provides a completed body-present attended funeral ceremony in an existing chapel. |
| covered_products | Actual arranged attending ceremony, attributable hall and program support, and separately evidenced contracted ordinary custody, preparation and transfer. |
| excluded_products | Technical interment/exhumation, cremation or cemetery management, memorial products, subsequent ashes handling, embalming, unrelated viewing, reception, aftercare and independent travel. |
| representative_product | One arranged and completed body-present ceremony in an existing undertaker-operated or controlled chapel, with actual mourners and documented closure. |
| production_route | Agree ceremony and duty split → arrange actual custody and preparation if supplied → prepare existing chapel → deliver the attended ceremony → close the event and verify contracted handoff to the separately responsible provider. |
| market_state | Ceremony actually held as arranged and recorded complete. Any included custody transfer has an evidenced handover. |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | One arranged funeral ceremony actually provided by the undertaker at an existing chapel, with the deceased present and mourners physically in attendance. |
| How much | One item for a completed ceremony with recorded closure. Count one event regardless of attendee count, duration or separate transport legs. Record required in-scope custody or movement separately. |
| How well | Verify commissioner-confirmed arrangements, documented actual attendees without personal identifiers, prescribed ceremony elements for the agreed format, the appropriate room and actual completion. When custody is contracted, verify respectful handling and signed or otherwise traced transfer to the responsible receiver. Record material deviations and approval or incomplete state. |
| How long or cycle | From accepted ceremony preparations and any actually contracted pre-disposition support through actual ceremony and closeout. Extend through contracted handover once; tally ordinary hold times, room use and travel as separate measures, and exclude the external disposition process itself. |
| reference_flow_link | `completed_attended_chapel_funeral` |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Completed attended undertaking ceremony in an existing chapel |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | item |
| Required qualifiers | Undertaker and existing chapel; confirmed ceremony type and scope; actual in-person attendance and completion; room preparation and actual occupation; ordinary custody duration or excluded provision; actual collection and hearse legs; contracted handover and independent disposition; electrical and thermal supply coverage; material procurement use and disposition; failures and cancellations or rescheduling. |

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| `count_completed_attended_ceremony` | `completed_attended_chapel_funeral`; `contracted_funeral_officiant`; `printed_funeral_program` | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` | item | Verify one actual completed ceremony, with actual in-person mourners and deceased present. Identify officiant and paper quantities independently, including actual use and unused stock. Price list, appointment, event length and anticipated attendance cannot establish reference quantity. |
| `separate_venue_and_refrigeration_energy` | `chapel_lighting_electricity`; `chapel_audio_electricity`; `chapel_hvac_electricity`; `chapel_combined_electricity`; `chapel_purchased_thermal_energy`; `funeral_custody_refrigeration_electricity` | Energy | kWh; MJ | Use actual kWh or evidenced real watts and time and separate site heat source. Use measured delivered heat only where physically purchased or distinctly allocated. Convert 1 kWh = 3.6 MJ only on a matching energy basis. Exclude energy already counted in another measured load or procured service. |
| `custody_mobility_and_material_basis` | `funeral_collection_vehicle_km`; `funeral_hearse_vehicle_km`; `funeral_purchase_oak_veneer_coffin`; `funeral_provider_cotton_gown`; `chapel_lighting_asset_share`; `existing_chapel_asset_share`; `funeral_pre_service_tea`; `funeral_pre_service_coffee`; `funeral_pre_service_drinking_water`; `funeral_hall_cleaning_water`; `funeral_hall_surface_cleaner`; `funeral_chapel_cleaning_wastewater`; `discarded_coffin_supply_cardboard` | Distance, items, area, mass and volume | vehicle-km; item; m2; kg; m3 | Report actual non-duplicated vehicle legs, compatible counts and useful-life asset shares, formulation kg and measured supply and output volumes. Human remains move through documented custody and are neither a manufactured reference product nor an inventoried waste. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Undertaker accepts the attended existing-chapel ceremony assignment and establishes the requested program and actual operational responsibilities before disposition. |
| starting_condition_role | An accepted commission starts attributable work. Physical delivery, actual attendance and validated closure establish output, including documented receiver handoff for any contracted custody. |
| product_classification_scope | Undertaker-arranged body-present attended funeral ceremony operated in an existing chapel. It does not extend to technical cremation or burial, another provider's own ceremony, cemetery management or optional distinct memorial, embalming and reception services. |
| recursive_input_rule | Attribute own or procured hall, electricity and heat, qualified ordinary custody and actual transport, ceremony articles, maintenance and the waste actually accepted. Do not repeat product components or supplier scopes. |
| upstream_dataset_requirement | Match actual venue scope and allocation, observed heat source and electrical feeds, equipment, custody support, verified coffin/garment or paper delivery, ordinary cleaning, actual transport and treatment. |
| disclosure | Document anonymous case linkage, arrangement and completion, contracted/prepared/delivered variation, attended program, custody and recipient role, actual loads, durations, life basis and waste route. |

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `existing_attended_chapel_gate` | `completed_attended_chapel_funeral`; `contracted_funeral_officiant`; `printed_funeral_program`; `funeral_pre_service_tea`; `funeral_pre_service_coffee`; `funeral_pre_service_drinking_water` | Deliver the actual agreed body-present chapel service with mourners and a verified finish. Include actual required refreshments or materials when part of the selected ceremony. Separate webcast, stand-alone viewing, memorial-only events, catered reception and ceremony delivered at a crematorium or burial site from the selected service. | `unsd-97320`; `gseller-chapel`; `gseller-service`; `gseller-prices`; `gseller-attended` |
| `custody_and_disposition_interface` | `funeral_custody_refrigeration_electricity`; `funeral_collection_vehicle_km`; `funeral_hearse_vehicle_km`; `funeral_purchase_oak_veneer_coffin`; `funeral_provider_cotton_gown` | Distinguish actual collection, contracted ordinary custody, non-invasive preparation, viewed or placed coffin, ceremony transfer and verified receipt. Do not assign cremation or physical interment to the chapel service merely because the undertaker collected payment or physically delivered the deceased. Keep separately instructed embalming, graveside work and handling of ashes outside. | `unsd-97320`; `unsd-97310`; `gseller-service`; `gseller-prices`; `gfg-hinckley`; `hinckley-cemetery`; `dignity-price`; `cma-market` |
| `bounded_resource_and_care_scope` | `chapel_lighting_electricity`; `chapel_audio_electricity`; `chapel_hvac_electricity`; `chapel_combined_electricity`; `chapel_purchased_thermal_energy`; `chapel_lighting_asset_share`; `existing_chapel_asset_share`; `funeral_hall_cleaning_water`; `funeral_hall_surface_cleaner`; `funeral_chapel_cleaning_wastewater`; `discarded_coffin_supply_cardboard` | Measure or allocate actual auxiliary facilities, preconditioning and turnover in the eligible use. Keep whole-facility standing demand, other booked activities and third-party service coverage disjoint. Include only actual ordinary waste and measured discharges from this boundary with traced media or receiver. Keep any material distinct emissions or waste streams separately identifiable. | `gseller-chapel`; `gfg-hinckley`; `gseller-prices` |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| `chapel` | Ceremony arrangement, hall operation and completed event | required | Verify the actual agreed ceremony, attendance and closeout, and physically appropriate room burden and actual support. | reference service | per reference flow |
| `custody` | Attributable pre-disposition custody and ordinary preparation | conditional | Identify care responsibility and actual scope, including optional cold custody, coffin and garment provision. | non-invasive custody support | per reference flow |
| `transport` | Contracted conveyance and independent receiver handoff | conditional | Attribute only actual operated or purchased compatible trip portions and evidenced turnover if contracted. | physical transport and custody interface | per reference flow |
| `care` | Attributable physical housekeeping and separate wastes | conditional | Model actual service preparation, cleaning and verified disposal only within the selected gate. | facility care and treatment | per reference flow |

### Process: Ceremony arrangement, hall operation and completed event (`chapel`)

#### Inputs

##### Product flows

###### Electricity for funeral chapel lighting (`chapel_lighting_electricity`)

Measure disjoint lighting loads actually serving hall preparation, arrivals, ceremony and turnover. If included in the validated combined electricity amount, use that combined row once instead of the child load.

- Selected flow: Electricity for funeral chapel lighting
- Flow property / unit: Energy / kWh
- Amount rule: Actual attributable quantity per reference flow.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_venue`
- Sources: `gseller-chapel`; `gfg-hinckley`

###### Electricity for the funeral chapel sound system (`chapel_audio_electricity`)

Identify sound actually used for the agreed program, sound check and shutdown. Separate ordered recording or broadcast scope and record actual terminal and room equipment coverage without repeating included electrical load.

- Selected flow: Electricity for the funeral chapel sound system
- Flow property / unit: Energy / kWh
- Amount rule: Actual attributable quantity per reference flow.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_venue`
- Sources: `gseller-chapel`; `gseller-prices`

###### Electricity for funeral chapel heating, ventilation and air conditioning (`chapel_hvac_electricity`)

Use verified actual electric air conditioning, heat or ventilation at the chapel, including matched conditioning before and after attendance. Keep custody equipment and non-ceremony facilities disjoint. Metered thermal energy is not additional electricity.

- Selected flow: Electricity for funeral chapel heating, ventilation and air conditioning
- Flow property / unit: Energy / kWh
- Amount rule: Actual attributable quantity per reference flow.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_venue`
- Sources: `gfg-hinckley`; `gseller-chapel`

###### Electricity for combined funeral chapel circuits (`chapel_combined_electricity`)

Use a verified combined metered quantity when dedicated loads cannot be split. Explicitly record coverage of audio, lights, accessible lift and included pre-event beverage service. Put only independently evidenced disjoint loads in other rows.

- Selected flow: Electricity for combined funeral chapel circuits
- Flow property / unit: Energy / kWh
- Amount rule: Actual attributable quantity per reference flow.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_venue`
- Sources: `gseller-chapel`; `gfg-hinckley`

###### Externally delivered heat for the funeral chapel (`chapel_purchased_thermal_energy`)

Include only verified purchased and metered thermal energy and appropriate shared basis for the hall's actual temperature control. Keep actual heat carrier and covered losses explicit. Do not add generated local heat when electricity or fuel supplying it is already counted.

- Selected flow: Externally delivered heat for the funeral chapel
- Flow property / unit: Energy / MJ
- Amount rule: Actual attributable quantity per reference flow.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_venue`
- Sources: `gfg-hinckley`; `gseller-chapel`

###### Installed funeral chapel lighting fixture (`chapel_lighting_asset_share`)

Use attributable installed fixture type and compatible lifetime service or operating time. Exclude equipment counted in an inclusive building inventory and identify reusable, changed or retired pieces from records.

- Selected flow: Installed funeral chapel lighting fixture
- Flow property / unit: Number of items / item
- Amount rule: Actual attributable quantity per reference flow.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_assets`
- Sources: `gseller-chapel`; `gfg-hinckley`

###### Existing ceremony chapel building space (`existing_chapel_asset_share`)

Use actual measured portion of the existing ceremony facility and compatible whole-life area-time service. Match relevant historic construction/renewal scenario and building system coverage. Exclude venue area serving a different activity and standalone rent already covering the same capital input.

- Selected flow: Existing ceremony chapel building space
- Flow property / unit: Area / m2
- Amount rule: Actual attributable quantity per reference flow.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_assets`
- Sources: `gseller-chapel`; `gfg-hinckley`

###### Contracted officiant for a completed funeral ceremony (`contracted_funeral_officiant`)

Include the actual third-party officiant entrusted by the service provider. Verify scoped program, preparatory/onsite roles and whether resources are already in the purchased service. An independently arranged officiant remains outside the provider purchase, and its presence is documented in the quality record.

- Selected flow: Contracted officiant for a completed funeral ceremony
- Flow property / unit: Number of items / item
- Amount rule: Actual attributable quantity per reference flow.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_ceremony`
- Sources: `gseller-service`; `gseller-prices`

###### Printed funeral order of service (`printed_funeral_program`)

Record the actual printed order-of-service run attributable to this ceremony, including reported preparation waste where required, and its supplier, substrate and specifications. Do not count delivered print stock again as raw paper. Keep optional later printing separate.

- Selected flow: Printed funeral order of service
- Flow property / unit: Number of items / item
- Amount rule: Actual attributable quantity per reference flow.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_care_chapel`
- Sources: `gseller-prices`

###### Dry tea for provided pre-ceremony refreshments (`funeral_pre_service_tea`)

Only include actual net prepared tea ingredient where the chapel offer covers pre-ceremony refreshment. Use verified unused return and served preparation, not nominal attendance. Separate packaged food, reception and purchased ready beverage boundary.

- Selected flow: Dry tea for provided pre-ceremony refreshments
- Flow property / unit: Mass / kg
- Amount rule: Actual attributable quantity per reference flow.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_care_chapel`
- Sources: `gseller-chapel`; `gseller-prices`

###### Ground coffee for provided pre-ceremony refreshments (`funeral_pre_service_coffee`)

Use actual consumed type and mass if prepared by the provider. Leave a separately procured ready beverage with its verified provider coverage. Compare unused product and actual waste against dosing records.

- Selected flow: Ground coffee for provided pre-ceremony refreshments
- Flow property / unit: Mass / kg
- Amount rule: Actual attributable quantity per reference flow.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_care_chapel`
- Sources: `gseller-chapel`; `gseller-prices`

###### Potable water for provided pre-ceremony drinks (`funeral_pre_service_drinking_water`)

Use actual potable water dispensed for included drinks, keeping water embedded in a purchased ready drink and separately measured cleaning water outside this exchange. Record collected leftovers or preparation waste when material.

- Selected flow: Potable water for provided pre-ceremony drinks
- Flow property / unit: Volume / m3
- Amount rule: Actual attributable quantity per reference flow.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_care_chapel`
- Sources: `gseller-chapel`; `gseller-prices`

#### Outputs

##### Product flows

###### Completed attended undertaking ceremony in an existing chapel (`completed_attended_chapel_funeral`)

Count one verified completed arranged funeral ceremony with the deceased present and at least one mourner physically attending. Use the approved program and closure and confirm custody handoff where contracted. Extra attendees, online viewers and later committal never multiply the item.

- Selected flow: Completed attended undertaking ceremony in an existing chapel
- Flow property / unit: Number of items / item
- Amount rule: 1 item
- Value mode: `fixed_value`
- Specificity: `generic`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `method_formula`
- Collection protocol: `cp_ceremony`
- Sources: `unsd-97320`; `gseller-chapel`; `gseller-service`; `gseller-prices`

### Process: Attributable pre-disposition custody and ordinary preparation (`custody`)

#### Inputs

##### Product flows

###### Electricity for refrigerated funeral custody (`funeral_custody_refrigeration_electricity`)

Where delivered, record real cold equipment meter and necessary standing use. Allocate across all case slots and separately identified services by actual compatible compartment-hours or measured occupancy and state. Stock age, nameplate and generic cold-room duty are not measured energy.

- Selected flow: Electricity for refrigerated funeral custody
- Flow property / unit: Energy / kWh
- Amount rule: Actual attributable quantity per reference flow.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_custody`
- Sources: `gfg-hinckley`; `gseller-service`; `cma-care`

###### Purchased oak-veneered coffin for the funeral (`funeral_purchase_oak_veneer_coffin`)

Use the supplied actual product when shown to be this construction, with matching substrate, lining, handles and supplier coverage. Other confirmed coffin materials need their own suitable identity. A coffin accompanies custody transfer and is not chapel waste, even when final disposition is outside the gate.

- Selected flow: Purchased oak-veneered coffin for the funeral
- Flow property / unit: Number of items / item
- Amount rule: Actual attributable quantity per reference flow.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_custody`
- Sources: `gseller-service`; `gseller-prices`

###### Provider-supplied cotton dressing gown for the deceased (`funeral_provider_cotton_gown`)

Only include a new garment of verified cotton identity issued by the funeral director when contracted and actually used. Customer-provided existing items have their own origin and do not imply a provider purchase. Reassess if the clothing is supplied by a documented complete coffin or care process.

- Selected flow: Provider-supplied cotton dressing gown for the deceased
- Flow property / unit: Number of items / item
- Amount rule: Actual attributable quantity per reference flow.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_custody`
- Sources: `gseller-service`

#### Outputs

### Process: Contracted conveyance and independent receiver handoff (`transport`)

#### Inputs

##### Product flows

###### Actual van collection service under funeral director responsibility (`funeral_collection_vehicle_km`)

Use actual applicable van leg(s) for moving the deceased initially into contracted care. Verify mode, operation, positioning/return and provider boundary. Treat other vehicle technologies with their measured matching inventory. Do not use a listed radius as a traveled distance.

- Selected flow: Actual van collection service under funeral director responsibility
- Flow property / unit: Distance / vehicle-km
- Amount rule: Actual attributable quantity per reference flow.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_trip`
- Sources: `gseller-service`; `gseller-prices`; `cma-market`

###### Actual motor hearse service for the chapel funeral and receiver transfer (`funeral_hearse_vehicle_km`)

Use actual identified event and relevant receiver legs. Count loaded and attributable empty return once and distinguish a separate passenger limousine service. Stops and third-party receipt document the gate; technical cremation or ground work is outside it.

- Selected flow: Actual motor hearse service for the chapel funeral and receiver transfer
- Flow property / unit: Distance / vehicle-km
- Amount rule: Actual attributable quantity per reference flow.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_trip`
- Sources: `gseller-service`; `gseller-prices`; `hinckley-cemetery`; `dignity-price`

#### Outputs

### Process: Attributable physical housekeeping and separate wastes (`care`)

#### Inputs

##### Product flows

###### Mains water for attributable chapel and ordinary care cleaning (`funeral_hall_cleaning_water`)

Record actual water for in-scope fixture and room cleaning and contracted ordinary care when used, disjoint from the actual drinks line. Allocate shared cleaning across uses and exclude independently provided mortuary care or reception.

- Selected flow: Mains water for attributable chapel and ordinary care cleaning
- Flow property / unit: Volume / m3
- Amount rule: Actual attributable quantity per reference flow.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_care_care`
- Sources: `gseller-service`; `gfg-hinckley`

###### Cleaner for funeral chapel hard surfaces (`funeral_hall_surface_cleaner`)

Measure actually applied formulated product by job and documented surface identity. Do not infer chemicals or dose from a venue description. Keep preparation or medical products distinct.

- Selected flow: Cleaner for funeral chapel hard surfaces
- Flow property / unit: Mass / kg
- Amount rule: Actual attributable quantity per reference flow.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_care_care`
- Sources: `gfg-hinckley`; `gseller-chapel`

#### Outputs

##### Waste flows

###### Collected wastewater from ordinary funeral chapel cleaning (`funeral_chapel_cleaning_wastewater`)

Use verified sewer or defined treatment of actual separately recorded nonhazardous cleaning discharge. Keep any documented different treatment or specialist care liquid separate and use its confirmed route. Do not infer collected wastewater from all purchased water.

- Selected flow: Collected wastewater from ordinary funeral chapel cleaning
- Flow property / unit: Volume / m3
- Amount rule: Actual attributable quantity per reference flow.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_care_care`
- Sources: `gfg-hinckley`; `gseller-service`

###### Discarded cardboard packaging of a supplied coffin (`discarded_coffin_supply_cardboard`)

Count only actual identified cardboard from an included coffin supply if the provider retrieves and sends it to evidenced waste treatment. Verify material and mass. Keep supplier take-back or retained packaging and any foreign materials separate.

- Selected flow: Discarded cardboard packaging of a supplied coffin
- Flow property / unit: Mass / kg
- Amount rule: Actual attributable quantity per reference flow.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_care_care`
- Sources: `gseller-service`

## 7. Allocation and Co-product Handling

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `assign_cases_and_failed_work` | `completed_attended_chapel_funeral`; `contracted_funeral_officiant`; `printed_funeral_program`; `funeral_pre_service_tea`; `funeral_pre_service_coffee`; `funeral_pre_service_drinking_water` | Assign individualized records first, including actual preparations and cleanup for cancellations, unaccepted variations, rescheduling and repeated work. Attribute a traceable retry to its later qualifying ceremony once and remove transferred burdens from the original pool. Retain other attributable failed work with the comparable service cohort and disclose failure counts. A canceled event produces no reference item. Price, receipt of deposit and online views are not measures of completed attendance. | `gseller-service`; `gseller-prices`; `gseller-chapel`; `gseller-disclosure` |
| `allocate_shared_venue_and_ordinary_custody` | `chapel_lighting_electricity`; `chapel_audio_electricity`; `chapel_hvac_electricity`; `chapel_combined_electricity`; `chapel_purchased_thermal_energy`; `funeral_custody_refrigeration_electricity`; `funeral_hall_cleaning_water`; `funeral_hall_surface_cleaner`; `funeral_chapel_cleaning_wastewater` | Use dedicated meter intervals or measured job amounts first. For eligible common building loads use actual physically served zone-time, room occurrence, measured person-time or other matching observation across all served uses. For a shared cold cabinet, attribute variable load by measured duty where possible and allocate necessary common refrigeration over all physically served compatible occupied compartment-hours or a justified alternative, including normal standby. Separate an independently provided cold room and its contracted physical service boundary. No charge shares, licensed room capacity or full premise expenditure is an adequate substitute. | `gseller-chapel`; `gfg-hinckley`; `cma-care`; `cma-market` |
| `apportion_chapel_assets_and_mobility` | `chapel_lighting_asset_share`; `existing_chapel_asset_share`; `funeral_collection_vehicle_km`; `funeral_hearse_vehicle_km`; `funeral_purchase_oak_veneer_coffin`; `funeral_provider_cotton_gown`; `discarded_coffin_supply_cardboard` | Use documented size, asset life, historic uses, actual renewal and all relevant beneficiaries. Attribute deadhead and return movement on the actual supported duty; disaggregate shared round trips by leg and actual service activity, across all trips' responsible uses. Count supplied personal items and care materials only once against the matching case, and record any actually unused stock, retained goods and packaging fate. Do not base shares on third-party disposition charges. | `gseller-service`; `gseller-prices`; `gseller-chapel`; `gfg-hinckley`; `hinckley-cemetery` |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `cp_ceremony` | chapel | actual commissioned attended ceremony and acceptance | agreed program, anonymous work order, actual event and signed or equivalent closeout | case key, provider, actual chapel, confirmation, attendees count and actual presence of the deceased, officiant responsibility, venue format, accepted program and amendments, actual start/end, completion, optional components, cancellation and linked repetition or handoff | Reconcile approved arrangement with evidence of actual event, attendance and completion. Record deviations, actual third-party activities and documented handover as relevant using nonpersonal keys. | item; person; h | each ceremony, material change and cancellation or repeat | acceptance through event completion and custody provision when contracted | actual existing chapel and responsible operator | per reference flow | anonymous accepted order, verified actual event record and operator or buyer completion confirmation |
| `cp_venue` | chapel | disjoint ceremony facility energy and supporting loads | circuit and room records, electric/heat meter, actual venue service schedule | energy source, feeds and scope, actual meter and real-load readings, dates and observed duration of lighting/ventilation/AV/lift or common fixtures, preconditioned and occupied times, turnover, comparable space and all beneficiaries | Meter dedicated electricity and verified delivered external heat. If based on real power use measured draw and corresponding run hours. Mark overlapping total or child feeds, distinguish ambient conditioning before and after, share eligible common fixtures with other timely uses and leave untraceable amounts disclosed. | kWh; MJ; W; h; m²·h; person-h | each match-use interval or documented sampled condition | preparations, arrivals, actual ceremony and clean-out, failed or idle periods where attributable | actual chapel, eligible ancillary spaces and evidenced utility provider | per reference flow | calibrated meter and circuits/fuel scope, separate reception, office or other ceremony loads, actual occupation or area-time |
| `cp_custody` | custody | ordinary care, coffin/garment supply and actual cold hold | accepted custody, activity time log, facility meter, procurement and handoff receipt | anonymized case/key and room responsibility, ordinary care and actual hold, duration, compatible used slots and units, cold meter and service coverage, actual coffin and dressing materials, declared supplier, documented separate services and handoff | Match times of actual custody entry and release, measured refrigeration or evidence of contracted scope, slot driver and all supported cases, and separately verified purchased items. Do not assume refrigeration for all cases or report sensitive room access details. | item; kg; h; compartment-h; kWh | each actual intake, release, operations interval and supplier order | from actual accepted custody through release or verified receiver transfer | contracted operator space or separately identified supplier and actual recipient | per reference flow | traceable transfers, actual duty and comparable occupancy, provider coverage, product receipt and any return or material handoff record |
| `cp_trip` | transport | actual movement under funeral director responsibility | actual vehicle work log, supplier movement receipt and anonymized receiving record | mode and technology, actual individual pickup/arrival/return paths and distances, loaded/unloaded state, vehicle duty and other uses, temporary holding transfer, actual receiver and agreed duty point | Measure actual travelled distance from verified odometer/trip or provider record. Assign real out and return segments including eligible shared duty. Reconcile documented collection and hearse boundaries, outsourced transport coverage, actor and cutoff point. | vehicle-km; h | each vehicle segment and transfer | individual collection and ceremony to agreed custody release, including actual attributable return | case pickup, chapel, real provider and receiver route | per reference flow | physical trip and custody record without unnecessary private identifiers |
| `cp_assets` | chapel | existing chapel fabric, capital share and planned extensions | as-built/observed asset, original and replacement inventory, operator use history | area and space, asset or party coverage, installation and actual use/renovation history, current and projected compatible useful duty, actual other uses, reuse and end treatment | Check room or fixture coverage follows real inventory and past operation. Capture evidence-backed equivalent functional area or IDs. Distinguish lighting fixture and building coverage before assigning a comparable life-based share. | item; m2; h; m²·h | each major improvement or retirement and period reconciliation | full comparable life-duty basis for existing retained assets and current period use | actual operating venue and relevant supporting components | per reference flow | surveyed asset, quantity basis, life and maintenance assumptions with source and uncertainty |
| `cp_care_chapel` | chapel | printed_funeral_program; funeral_pre_service_tea; funeral_pre_service_coffee; funeral_pre_service_drinking_water | Ceremony supplies issue and consumption ledger | Anonymous event ID, actual print, tea, coffee and drinking-water issues, count or measured mass/volume, attendance context, returned stock and provider scope | Trace actual programme and separate refreshments consumed for the ceremony. Reconcile issues and returns by stock/event ID and pass only actual residuals to routine cleanup. Link to the ceremony closeout without duplicating attendance or accepted outputs. | item; kg; L | At each purchase or stock receipt, issue of programmes or refreshments, actual consumption and return of unused items for the case | From procurement or opening stock and pre-ceremony preparation to actual use and case closeout, including attributable preparatory issues for a rescheduled or repeated ceremony and documented carryovers | Actual chapel stationery store and issue desk, pre-service refreshment serving point within the ceremony scope, and the supplier delivery or stock-return point | per reference flow | Anonymous event and stock IDs, itemized supplier and receipt records, actual programme counts and separately measured tea, coffee and water quantities, and issue, return and closing-stock reconciliation. Check provider coverage and link only actual residuals to the matching cleanup record. |
| `cp_care_care` | care | funeral_hall_cleaning_water; funeral_hall_surface_cleaner; funeral_chapel_cleaning_wastewater; discarded_coffin_supply_cardboard | Cleaning dose and sorted waste receiver ledger | Anonymous event/cleaning and material IDs, measured water and formulation dose, wastewater volume/destination, discarded packaging tared mass, actual supplier and receiver coverage | Measure job-specific cleaning inputs and discharges, trace actual segregated cardboard and waste to receivers, reconcile stock/destination against chapel issues and supplier coverage. Keep attributed cleaning and waste distinct from refreshments and supplier-included operations. | L; kg | Record each cleaning or repeat cleanup task and actual dose, each wastewater discharge, and each sorted cardboard handoff | From preparation of the attributable care supplies through cleanup and any corrective work to final discharge or collection, reconciling opening, returned and carried-forward stocks at closeout | Actual chapel and eligible on-site care areas, cleaning-water and dosing measurement points, the verified drain and wastewater receiver, and the sorted cardboard pickup or delivery point | per reference flow | Dated anonymous work orders, formulation and stock/return records, measured dose and water use, matched drainage volume or documented balance, tared cardboard weights and actual treatment or collection receipts. Reconcile to facility and supplier coverage so refreshments and supplier-included treatment are counted once. |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `normalize_completed_attended_events` | `completed_attended_chapel_funeral` and all eligible attributed exchanges | N equals qualifying ceremonies actually held and documented complete within the matching service cohort, with the deceased and actual mourners present. Verify the included handoff when the case contract requires it. Split traceable carries, repeats, charge-only and abandoned cases, transferring actual earlier burdens or retained goods once. For N positive divide the accounted attributable quantities by N. With no completed events, record physical burdens and zero output separately. | cp_ceremony; cp_custody; cp_trip; eligible matching scope and carryover | one completed ceremony and attributed amounts per completion | `gseller-chapel`; `gseller-service`; `gseller-prices`; `gseller-disclosure` |
| `reconcile_venue_and_custody_energy` | `chapel_lighting_electricity`; `chapel_audio_electricity`; `chapel_hvac_electricity`; `chapel_combined_electricity`; `chapel_purchased_thermal_energy`; `funeral_custody_refrigeration_electricity` | Sum disjoint kWh by actual mode and meter, or measured real W multiplied by corresponding hours divided by 1,000. Use compatible separately delivered MJ with matched provider scope and actual distribution evidence. For allocated shared service, multiply eligible residual consumption after direct assignment by the case driver's quantity divided by the same driver summed for all eligible uses, including justified cold-custody compartment-hours. Keep readiness, preparation, closeout and actual holding and cleaning compatible within the selected period. Count verified heat source and delivered energy once. | cp_venue; cp_custody; cp_ceremony; parent residual scope and shared drivers | kWh and independently delivered MJ per completed ceremony | `gseller-chapel`; `gfg-hinckley`; `cma-care` |
| `sum_actual_director_legs` | `funeral_collection_vehicle_km`; `funeral_hearse_vehicle_km` | Sum actual distance for each eligible operated leg, including required documented empty positioning and return. For a shared leg assign only the physically justified share across all served activities or cases. Match a purchased vehicle-service data record to the same duty boundary when used. Do not simultaneously count its embodied drives or fuel in the same scope. Keep independent mourner transport outside. | cp_trip; cp_custody; cp_ceremony; eligible entrusted driver/route scope | separate collection and hearse vehicle-km per completed ceremony | `gseller-service`; `gseller-prices`; `hinckley-cemetery`; `cma-market` |
| `apportion_existing_asset_use` | `existing_chapel_asset_share`; `chapel_lighting_asset_share` | For each identified room fabric area or separate installed fixture, multiply the actual area or fixture quantity by the attributable case or period duty divided by its documented compatible whole-life duty across all use. Use actual use or equivalent allocated area-time on the same basis, not residual accounting book value or number of hired seats. Separate actual renewal components from already covered fabric or fixture values. Divide each identified eligible item or area share by N. | cp_assets; cp_venue; cp_ceremony; physical scope and comparable lifetime evidence | allocated m2 and item fractions per completed ceremony | `gseller-chapel`; `gfg-hinckley` |
| `balance_actual_ceremony_materials` | `printed_funeral_program`; `funeral_pre_service_tea`; `funeral_pre_service_coffee`; `funeral_pre_service_drinking_water`; `funeral_purchase_oak_veneer_coffin`; `funeral_provider_cotton_gown`; `funeral_hall_cleaning_water`; `funeral_hall_surface_cleaner`; `funeral_chapel_cleaning_wastewater`; `discarded_coffin_supply_cardboard` | Reconcile receipt and opening stocks with ending usable stock, case issue or physical transfer and any verified adjustments. Reconcile the separately identified consumption stage to used, retained, collected and independently quantified released quantities. Distinguish actual known component inputs and receiver treatment from outsourced complete supplies. Compare actual supply and ordinary wastewater in equal physical boundary with evaporation, retention and other flows; never infer wastewater from all water supplied. Report composition, actual treatment and uncertainty before normalizing by N. | cp_care_chapel; cp_care_care; cp_custody; cp_ceremony; actual final receiving inventory | item, kg and m3 per completed ceremony by applicable material and destination | `gseller-chapel`; `gseller-service`; `gseller-prices`; `gfg-hinckley` |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| `actual_completed_with_received_custody` | `completed_attended_chapel_funeral` | Require actual completed body-present ceremony and mourners, anonymous commissioning, agreed program, actual completed milestones and any contracted receiver acknowledgment. Treat postponement, memorial without body, private viewing, payment-only or separate disposition as a distinct state. | Accepted arrangements, real event and participant evidence, actual completion confirmation, relevant handoff |
| `closed_reporting_period_and_coverage` | all venue, custody, transport and care support | Report case attendance and venue scope, actual equipment and duty, condition and duration of cold custody when applicable, separate journey legs, water/material stocks and verified waste, with sensitivity for significant common shares and lifetime. Verify supplier coverage and disclose evidentiary gaps. | Site and equipment records, utility and journey logs, provider scopes and receipt and actual treatment records |

## 9. Validation Rules

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `validate_event_and_handoff` | `completed_attended_chapel_funeral`; `funeral_collection_vehicle_km`; `funeral_hearse_vehicle_km`; `funeral_custody_refrigeration_electricity` | Verify that the selected existing chapel is operated or controlled by the organizing undertaking service, with actual in-person funeral and verified closure. Confirm responsibility of actual custody, transport and separate receiving provider rather than inferring from an itemized invoice. Verify included transfer and reject technical burial or cremation as part of the reference service. | `unsd-97320`; `unsd-97310`; `gseller-chapel`; `gseller-service`; `gseller-attended`; `gseller-prices`; `cma-market`; `hinckley-cemetery` |
| `validate_resources_and_allocation` | all physically attributed exchanges | Check disjoint electricity and heat, venue versus non-venue, refrigeration or reception coverage, asset life and actual facility and time bases, transport leg shares, separate care materials and treatment. Reject duplicate retention/removal, assumed costs or times used as physical values, and separate supplier disposition flows intermingled with the event. | `gseller-chapel`; `gseller-prices`; `gfg-hinckley`; `dignity-price`; `cma-care` |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | secondary_dataset |
| downstream_use | Attributional model of an actually completed attended body-present ceremony arranged by an undertaker at an existing controlled chapel. |
| allowed_use | Compare materially compatible event obligations, actual ceremony process and support, venue energy, any ordinary custody, supplier boundary, and handoff. |
| excluded_use | Direct cremation or burial as an output, cemetery maintenance, separately purchased memorial or hospitality, funeral without attending mourners, stand-alone live stream, embalming, and separate viewing or transport as a complete event. |
| required_metadata | Real provider, venue, approved program, actual start/end and attendance, undertaken custody and transfer, preparation, useful life, shared facilities and energy allocation, goods and receiving records. |
| required_quality_disclosure | Rescheduling and failed work, observed versus estimated scope and quantities, supplier separability, custody handover, shared service life and disposition limits, uncertainty and any unresolved exchange identity. |
| update_trigger | Change in event type, control or location of chapel, entrusted custody, care procedure or transport, included support, independent receiver or material source and treatment. |

## 11. Data Sources

| Source id | Type | Reference | Used for |
| --- | --- | --- | --- |
| unsd-97320 | official_guidance | UNSD, CPC 3.0 Explanatory Notes, p. 533, 97320. https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf | Undertaking includes arrangements, funeral parlour and carriage, and also interment and disinterment. This method covers only an existing-chapel ceremony and attributable support.  |
| unsd-97310 | official_guidance | UNSD, CPC 3.0 Explanatory Notes, p. 533, 97310. https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf | Separately identifies cemetery management and maintenance and cremation.  |
| gseller-disclosure | extension_guidance | G. Seller & Co Ltd, Disclosure of Interests and terms of business, p. 1. https://g-seller.lon1.digitaloceanspaces.com/page-files/Disclosure-of-Intertest-2026.pdf | Company owner disclosure and documented contractual categories. Requires actual accepted order to determine service scope.  |
| gseller-chapel | extension_guidance | G. Seller, The Barsby Service Chapel, service and event facilities. https://www.gseller.co.uk/arranging-a-funeral/the-barsby-service-chapel | Named existing on-site service chapel, sound, accessibility, pre-event tea/coffee and optional separate reception. No operating meter or individual attendance record.  |
| gseller-service | extension_guidance | G. Seller, The Barsby Service, Professional Services, Preparation & Presentation, Conveyance, Motor Hearse, Personalisation Options and Third-Party Charges. https://www.gseller.co.uk/arranging-a-funeral/the-barsby-service | Actual undertaker arrangement, contracted conveyance, coffin choice, ordinary care, distinct rooms, stationery and handoff route. Offered optional items need actual work evidence.  |
| gseller-prices | extension_guidance | G. Seller, 2026 funeral-services price list, physical pp. 2 and 5, The Barsby Service Chapel and illustrative cremation/burial examples. https://g-seller.lon1.digitaloceanspaces.com/page-files/G-Seller-Price-List-2026.pdf | Separates venue and arrangement, pre-service refreshments, actual advertised offerings, officiant, hearse and destination-side providers. Prices and illustrative packages are not foreground life cycle quantities.  |
| gseller-interview | extension_guidance | Joseph Barsby interview, answer on service chapel and cremation or burial, published by Seker. https://seker.co.uk/interview-with-a-funeral-director-joseph-barsby-g-seller/ | First-person managing director's account of the undertaking business and its own operated service chapel. No actual work-order reconciliation.  |
| gfg-hinckley | extension_guidance | Good Funeral Guide, G. Seller (Hinckley), firsthand observance of premises and their operation. https://directory.goodfuneralguide.co.uk/funeral-directors/g-seller/ | Physical site showing chapel, separate reception, arranging space and prior observed custody/cold-care areas. No actual present-day quantities or universal case route.  |
| gseller-attended | extension_guidance | G. Seller, Attended Funeral. https://www.gseller.co.uk/arranging-a-funeral/attended-funeral | Contrasting attended offering at the burial or cremation event itself, with separate conveyance and viewing. The selected existing chapel route differs.  |
| cma-market | official_guidance | UK Competition and Markets Authority, Funeral directors and crematorium operators guidance, funeral director and crematorium categories. https://www.gov.uk/government/publications/working-with-the-funerals-market-investigation-order/funeral-directors-and-crematorium-operators-guidance | Distinguishes funeral director from crematorium responsibilities and pricing, attendance and third-party services. Provides no specific physical flows or operational numbers.  |
| cma-care | literature | UK Competition and Markets Authority, The quality of back-of-house funeral director services, physical p. 27, paragraph 63(b). https://assets.publishing.service.gov.uk/media/5e32d27de5274a08ee6ac9d1/Back_of_house_FD_Quality.pdf | Examples from operator research describing refrigerated custody. None determines the assessed case's cold-holding, time or measured use.  |
| hinckley-cemetery | official_guidance | Hinckley & Bosworth Borough Council, About Hinckley Cemetery, Cemetery operator and Cars and parking. https://www.hinckley-bosworth.gov.uk/info/200403/cemeteries/390/about_hinckley_cemetery | Council-managed separate burial provider with authorized cemetery control after entry. No case-assigned receipt or universal handoff location assumed.  |
| dignity-price | extension_guidance | Heart of England Crematorium, operator Price Information, physical p. 1, Other Cremation Fees. https://assets.dignityfunerals.co.uk/cmg-price-list/Heart%20of%20England%20Price%20List.pdf | Named crematorium's physical cremation and own chapel are separate offerings and responsibilities. The source does not establish a recipient or fee for any studied funeral.  |
