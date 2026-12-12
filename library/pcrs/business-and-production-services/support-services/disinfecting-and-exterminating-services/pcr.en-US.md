---
pcr_id: pcr.business-and-production-services.support-services.disinfecting-and-exterminating-services
language: en-US
status: candidate
content_maturity: authored_methodology
sync_with: pcr.zh-CN.md
---

# Disinfecting and exterminating services

## 1. Scope and Applicability

Apply this PCR to one separately commissioned, actually performed and accepted episode of nonchemical heat service for ordinary indoor insect pests in one defined residential dwelling. A housing management organization is the commissioning and accepting customer and a distinct specialist contractor delivers the work. Require a matched commission, verified performance and dated acknowledgment of completion. Multiple visits can belong to one accepted episode. Verify the intended and delivered dwelling scope by a controlled reference and a broad indoor and climate category only. An unattended or cancelled visit alone cannot establish delivery. Completion of the commissioned service provides the countable output irrespective of later recurrence.

The UK Housing Ombudsman's Greatwell Homes decision No. 202107843, paragraphs 19–21 and 44(2), documents a separately arranged nonchemical service, actual completed visits by the specialist contractor and the housing customer's confirmation that the agreed series was completed. It distinguishes this series from earlier separately supplied work, later recurrence and restoration. The decision evidences actual service and the customer's account of completion. It does not reproduce the originating work order, private signed acceptance or data on the resources used during the episode.

The independently reported Sanctuary Housing Association case, No. 202233982, paragraphs 17–20, 57–59 and 62, distinguishes an incomplete attempt and cancellation from an actually delivered heat service subsequently confirmed in a housing provider's internal record. The larger programme and later follow-up are separate. This case supports the distinction between scheduled and delivered work, with no inference about identical delivery, completed coverage of each unit or the physical resources used. Neither case supplies a resource inventory or establishes an energy carrier for a study using this PCR.

CPC 3.0 subclass 85310 includes nonagricultural insect pest control and other disinfection and extermination services. This PCR covers the narrower separately supplied ordinary residential nonchemical heat service. Exclude agricultural pest control (86119), general cleaning (85330), fumigation, chemical interventions, other independent pest services, building restoration, property or resident relocation, treatment of vehicles, sanitation and household activities. Separate standalone surveys, bundled work that cannot be disaggregated and a later response under a new scope. Use the PCR to account for the provider's physical resources. Commission and completion evidence records the contracted service boundary without conditions of application, personal details or performance or safety assessments.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.support-services.disinfecting-and-exterminating-services |
| classification_refs | CPC 3.0 85310 Disinfecting and exterminating services, narrower scope |
| covered_products | One actually completed and accepted nonchemical heat service episode for ordinary indoor insect pest control in one declared residential dwelling |
| excluded_products | Agricultural work, cleaning, fumigation and chemical work, other pest control services, standalone inspections, remediation, household activity, vehicle work and inseparable mixed services |
| representative_product | A specialist contractor's commissioned and completed ordinary residential heat service episode with housing customer acknowledgment |
| production_route | Verify housing customer scope and attributable mobilization → record actual contracted service and associated resources → reconcile equipment return, completion and customer acknowledgment |
| market_state | Actual commissioned work delivered and accepted, with dated evidence and an attributable resource boundary |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Deliver and obtain housing customer acknowledgment for one scoped residential nonchemical heat service episode |
| How much | One completed commission and verified dwelling scope, including its linked visits and agreed completion work |
| How well | Match distinct housing customer and direct supplier, authorized scope, dated records of completed work and housing customer acknowledgment. Distinguish incomplete, cancelled or newly commissioned work. |
| How long or cycle | Declare commission and completion dates, the accounting interval for attributable work, return and handoff. Include linked follow-up only within the documented scope and cut-off. |
| reference_flow_link | accepted_residential_heat_episode |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Completed and accepted residential nonchemical heat service episode |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | Item(s) |
| Required qualifiers | Housing customer and direct specialist roles; pseudonymous commission and revision; ordinary dwelling scope and coarse indoor category; broad climate category if relevant; separately verified nonchemical service scope; closed episode dates and accounting cut-off; link to performed work and eligible visits; dated customer acknowledgment; transport and equipment responsibility; energy source and physical inventory coverage |

Use the native unit Item(s) with factor 1. Count the matched housing customer, contractor, committed scope and episode once. Reissues of a completion record, multiple visits or equipment deployments within the same episode do not add units. Require new commission and acceptance evidence for a later separate episode. Record a distinct service failure or unverified scope as nonqualifying. If a linked attempt used resources in delivering the eventual accepted scope, attribute those resources once using actual records. Do not assume absence of resources from an uncompleted visit.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| `measure_episode` | accepted_residential_heat_episode | Number of items | Item(s) | Count one completed and accepted matching scope using cp_episode_completion. Individual visits and later recurrence do not determine the count. |
| `measure_electricity` | staging_electricity, field_electricity, close_electricity | Energy | kWh | Include only actual measured or physically attributed electricity. Match supplier and meter coverage and identified phase. Convert 1 kWh to 3.6 MJ when required by a linked dataset. Establish the actual energy carrier before choosing the flow. |
| `measure_travel` | service_road_travel | Vehicle travel distance | vehicle-km | Sum actual attributable vehicle distance with a verified shared journey share where required. Distinguish the vehicle-based service unit from customer travel and any supplier transport already included. |
| `measure_equipment` | contractor_equipment_manufacture, rented_equipment_service | Number of items | Item(s) | Count actually supplied equipment rental deployments only on a matching unit. Use compatible lifetime service evidence for equipment manufacture. These physical inputs do not set the episode count. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | A housing organization has commissioned a separately identifiable nonchemical heat service from a distinct contractor for one defined ordinary dwelling. |
| starting_condition_role | Include the contractor's attributable mobilization and resource provision for the accepted service. Prior conditions, general property and resident activity establish context without entering the foreground. |
| product_classification_scope | One actual received and accepted episode of direct residential nonchemical heat service, with agreed scope and declared resource accounting cut-off |
| recursive_input_rule | Verify operator, housing customer and procured supplier roles. Link separately supplied equipment, travel and energy only for the physically attributable scope and reconcile overlap. |
| upstream_dataset_requirement | Match verified electricity or other actual energy carrier, equipment manufacture or rental, ordinary travel mode and compatible life-cycle coverage. Identify components already included in supplier inputs before adding them. |
| disclosure | Declare coarse dwelling and climate categories, actual service and acceptance dates, boundary of included visits and follow-up, sites or supply regions at safe aggregate level, coverage and missing physical evidence. |

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `sb_mobilization` | residential_mobilization | Include actual contractor dispatch, collection and return travel and attributable nonfield staging. Verify links to the commissioned episode and separate household activity, independently contracted inspection or repair. | `unsd-cpc3-85310`, `ho-greatwell-2023`, `ec-pef-2021` |
| `sb_field_resources` | scoped_service_resources | Include actual attributable equipment and energy supplying the agreed service. When the customer provides an energy input, include its measured incremental share if verified. Exclude routine household consumption and any paired work lacking separable physical evidence. | `ho-greatwell-2023`, `ho-sanctuary-2024`, `ec-pef-2021` |
| `sb_acceptance` | completion_reconciliation | Include attributable reconciliation of the completed commission, equipment accounting records and customer handoff. Keep later separately authorized work and broader property management outside the measured episode. | `ho-greatwell-2023`, `ho-sanctuary-2024`, `ec-pef-2021` |
| `sb_inventory_coverage` | all processes | Quantify physical inputs from site or supplier evidence and separate any expenditure or complaint findings as contextual evidence. Report actual supplier obligations, material gaps and identified overlap without personal information or operational conditions. | `ho-greatwell-2023`, `ho-sanctuary-2024`, `ec-pef-2021` |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| residential_mobilization | Commissioned episode logistics and equipment handling | required | Include actual preparation, mobilization and linked return logistics | Assign transport and handling to the defined residence scope | Actual commission and attributable travel and handling records |
| scoped_service_resources | Actual residential service resource use | required | Include actually used equipment and identified energy with separable coverage | Supply the commissioned episode and record attributable physical exchanges | Verified delivered service and actual field resources |
| completion_reconciliation | Completion records and housing customer handoff | required | Include matched completed scope, customer confirmation and attributable close work | Verify one completed and accepted episode | accepted_residential_heat_episode |

Record separately any other material exchange actually documented in the eligible service, including attributable carrier-specific energy, ordinary consumables, equipment maintenance, transport or treatment of direct equipment or packaging waste. Additional exchanges require a matching actual supplier and physical quantity. Do not infer the energy carrier, travel mode or rental arrangement from the historical examples. Use evidence to document nonuse. Keep uncertain or unmeasured work as an explicit gap. Collect environmental records without operating parameters, device settings, configurations, application time or details of the intervention.

### Process: Commissioned episode logistics and equipment handling (`residential_mobilization`)

#### Inputs

##### Product flows

###### Attributable contractor road travel (`service_road_travel`)

Include recorded and attributable road travel for the contractor's eligible visits and equipment journeys when the trip is outside another linked supply.

- Selected flow: Road vehicle operation for service travel
- Flow property / unit: Vehicle travel distance / vehicle-km
- Amount rule: Use actual road vehicle distance assigned to the episode. Include applicable return distances once and separate wholly unrelated stops.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_service_road_travel`
- Sources: `ec-pef-2021`

###### Equipment logistics electricity (`staging_electricity`)

Include verified operator-site electricity for eligible nonfield preparation and return handling.

- Selected flow: Low-voltage electricity
- Flow property / unit: Energy / kWh
- Amount rule: Sum measured or physically attributed kWh actually used for the covered handling work.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_staging_electricity`
- Sources: `ec-pef-2021`

### Process: Actual residential service resource use (`scoped_service_resources`)

#### Inputs

##### Product flows

###### Attributable field electricity (`field_electricity`)

Include only actual separately evidenced electricity associated with the scoped service. Verify delivery by the site or a distinct supplier.

- Selected flow: Low-voltage electricity
- Flow property / unit: Energy / kWh
- Amount rule: Sum verified attributable kWh for the episode. Exclude routine household demand and separately supplied electricity already covered by another input.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_field_electricity`
- Sources: `ec-pef-2021`

###### Attributed manufacture of reusable service equipment (`contractor_equipment_manufacture`)

Include manufacture of actually used contractor-controlled reusable equipment when outside another supplier's inventory coverage.

- Selected flow: Reusable portable service equipment
- Flow property / unit: Number of items / Item(s)
- Amount rule: Use the attributable share of each asset count. Divide verified comparable episode deployments by compatible positive lifetime deployments. Treat distinct energy separately.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_equipment_manufacture`
- Sources: `ec-pef-2021`

###### Separately supplied equipment rental (`rented_equipment_service`)

Include actually supplied equipment rental when its scope is eligible and the supplier separately documents the delivered deployment unit.

- Selected flow: Portable service equipment rental
- Flow property / unit: Number of items / Item(s)
- Amount rule: Count verified delivered rental deployments on the matching unit. Exclude duplicated manufacture, supplies or travel already included in this service.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_rented_equipment_service`
- Sources: `ec-pef-2021`

### Process: Completion records and housing customer handoff (`completion_reconciliation`)

#### Inputs

##### Product flows

###### Completion reconciliation electricity (`close_electricity`)

Include verified supply attributable to the contractor's reconciliation of deliverables and customer handoff.

- Selected flow: Low-voltage electricity
- Flow property / unit: Energy / kWh
- Amount rule: Sum metered or physically attributed electricity for the actual eligible work and remove overlap.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_close_electricity`
- Sources: `ec-pef-2021`

#### Outputs

##### Product flows

###### Accepted residential nonchemical heat service episode (`accepted_residential_heat_episode`)

Count when a nonchemical episode is actually completed for the defined dwelling, independently commissioned and acknowledged by the housing customer.

- Selected flow: Completed and accepted residential nonchemical heat service episode
- Flow property / unit: Number of items / Item(s)
- Amount rule: 1 Item(s)
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_episode_completion`
- Sources: `ho-greatwell-2023`, `ho-sanctuary-2024`
- Range: Exact count per verified accepted episode
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: 1
  - Upper: 1
  - Unit: Item(s)
  - Basis: per reference flow
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Method formula (`method_formula`)
  - Sources: `ec-pef-2021`

## 7. Allocation and Co-product Handling

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `alloc_episode_scope` | Work across visits, dwellings and separate service scopes | Assign actual directly linked activities to the episode first. Divide documented shared resources that cover multiple commissions by the relevant physical evidence. Reconcile portions and leave other restoration, pest services or household activities outside the episode. | `ho-greatwell-2023`, `ho-sanctuary-2024`, `ec-pef-2021` |
| `alloc_transport` | Shared actual contractor trips | Match travel stops to actual service episodes and isolate direct shares. Allocate residual common travel on an evidenced causal distance or documented load-distance basis. Reconcile all portions to the total observed trip once. Exclude travel already embedded in a supplied service. | `ec-pef-2021` |
| `alloc_equipment_energy` | Equipment manufacture, rental and organizational energy | Allocate actual manufacture on compatible evidenced equipment service cycles across its lifetime. Use directly attributed or physically isolated electricity or other documented carrier where used. Check whether the rental or other supplier includes manufacture, transport or energy before adding those resources. | `ec-pef-2021` |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_service_road_travel | residential_mobilization | service_road_travel | Trip and dispatch records | Coarse region, vehicle service class, aggregate distance, linked episode, shared use and embedded transport | Match recorded journey and responsibility to the episode without collecting route or residential details. Allocate only the supported share. | vehicle-km | Each actual trip or documented consolidated trip record | Actual mobilization and return logistics | Coarse supplier and work region | per reference flow | Verified distance and matched travel responsibility |
| cp_staging_electricity | residential_mobilization | staging_electricity | Meter and handling records | Supply region, metering scope, kWh, attribution and supplier coverage | Match measured electricity or compatible use shares to attributable dispatch and return handling. Check prior vendor coverage. | kWh | Each covered metering segment | Actual covered dispatch and return handling | Actual provider logistics region | per reference flow | Meter readings and linked handling evidence |
| cp_field_electricity | scoped_service_resources | field_electricity | Meter or supplier energy records | Coarse region, confirmed electricity, incremental kWh, coverage and linked episode status | Match attributed meter or supplier totals to the accepted scope without retaining settings or intervention conditions. | kWh | Each verified in-scope meter or supplier record | Actual covered episode resources | Coarse region of verified supply | per reference flow | Evidence of electricity carrier, attributable measured quantity and supply coverage |
| cp_equipment_manufacture | scoped_service_resources | contractor_equipment_manufacture | Asset and service deployment records | Controlled asset reference, documented custody cycles, lifetime denominator and included lifecycle boundary | Match the used asset and verified comparable deployment records to the episode. Confirm manufacturing coverage and reconcile shares. | Item(s) | Each eligible used asset | Covered use within a documented service life | Coarse deployment or supply region | per reference flow | Asset, deployment use and lifetime evidence |
| cp_rented_equipment_service | scoped_service_resources | rented_equipment_service | Rental delivery, boundary and return records | Supplier role, region, rental deployment count and unit, dates of handoff, included transport and resources | Match actual rental handoff and return to the episode. Compare supplier coverage against individually recorded equipment and other inputs. | Item(s) | Each verified delivered deployment | Actual equipment custody and return within the batch boundary | Coarse supply region | per reference flow | Verifiable delivery and supplier coverage |
| cp_close_electricity | completion_reconciliation | close_electricity | Meter and completion work records | Supply region, metering boundary, measured kWh, attributed work and coverage | Match verified readings and actual workload evidence to the reconciled and accepted episode. | kWh | Each matched meter segment | Actual closure and handoff | Actual contractor work region | per reference flow | Verified readings and matched close evidence |
| cp_episode_completion | completion_reconciliation | accepted_residential_heat_episode | Authorized commission, performed service and matched completion | Pseudonymous commission, scope and revisions, parties, covered dates, documented visits and dated customer acknowledgment | Match issued scope, verified performed activities and dated client acknowledgment. Retain only authorized references and coarse service information. | Item(s) | Once per accepted episode | Actual commission to completion and resource accounting cut-off | Coarse study region and housing customer handoff | per reference flow | Matched authorization, delivery and documented acknowledgment |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `calc_episode_count` | accepted_residential_heat_episode | Count one verified, completed episode when the commission, delivered dwelling scope and dated acknowledgment match. Linked visits, corrections and repeat contact remain under that episode. Count separately authorized later work only as its own qualifying episode. | cp_episode_completion and matching authorization and completion records | Number of closed and accepted episodes in Item(s) | `ho-greatwell-2023`, `ho-sanctuary-2024` |
| `calc_physical_share` | Shared physical exchanges | Multiply verified shared quantity by directly evidenced relevant physical use divided by the compatible positive total driver. When based on equipment deployment, require comparable verified cycles and positive lifetime cycles. Reconcile shares to the recorded total and disclose gaps. | Compatible measured totals and causal use evidence | Attributed amount in the exchange unit | `ec-pef-2021` |
| `calc_reference_amounts` | All inventory rows | Sum compatible attributable quantities without double counting and divide by the verified positive accepted episode count. One accepted episode has a denominator of 1 Item(s). Keep each exchange's own numerator unit. | Reconciled exchange amounts and verified episode count | Quantities per reference flow | `ec-pef-2021` |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_scope | Scoped commission and separate service | Verify distinct housing customer and specialist contractor and the commissioned nonchemical service range. Separate mixed work at the point of measurement or disclose an unresolved boundary. | Authorized order and scoped delivery record |
| dq_completion | Actual performance and housing customer acknowledgment | Match performed visit references to the accepted episode and use a dated close. Distinguish documented completion, an attempt, cancellation, later recurrence and a separate new commission. | Matched versioned order, actual service records and dated customer evidence |
| dq_inventory | Resource coverage and traceability | Verify actual sites at coarse geographical resolution, carrier and delivered unit, custody, accountable supplier boundaries and positive denominators. Disclose all unsupported amounts and verified nonuse. | Provider, meter, asset, trip and supplier records |
| dq_confidential_scope | Confidentiality and comparability | Disclose only aggregate environmental quantities, coarse setting and authorized evidence references. Remove residential addresses, personal details, organism characteristics, device and intervention parameters and individual complaint details. | Aggregate and controlled-access study evidence |

## 9. Validation Rules

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `val_commission_boundary` | Applicability | Require a separately commissioned residential nonchemical heat service, a distinct contractor and verified delivered and accepted scope. Exclude agricultural, disinfection, unrelated maintenance and chemical services. | `unsd-cpc3-85310`, `ho-greatwell-2023`, `ho-sanctuary-2024` |
| `val_completed_episode` | Reference quantity | Match the authorized scope, completed work and customer acknowledgment. Count multiple accepted visits in one commissioned episode once. Unperformed work, a later recurrence report or an isolated booking cannot verify the reference flow. | `ho-greatwell-2023`, `ho-sanctuary-2024` |
| `val_physical_inputs` | Inventory | Require nonnegative finite physical amounts, compatible units, verified positive reference count and documented distinct supplier boundaries. Retain missing material evidence and do not replace it with unverified defaults. | `ec-pef-2021` |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Life-cycle inventory for one completed and accepted ordinary residential nonchemical heat service episode |
| downstream_use | Model the actual direct specialist service footprint within documented commission, travel, equipment and energy boundaries |
| allowed_use | Compare matching episode scopes with reported indoor and climate categories, visit coverage, resource use and supplier boundaries |
| excluded_use | Pest treatment instructions, operating or safety parameters, personal data, evaluation of effectiveness, disinfection, other methods or property restoration |
| required_metadata | Reference qualifiers, acceptance evidence, pseudonymous scope, episode and accounting dates, coarse setting, travel, equipment allocation, carrier and supplier coverage |
| required_quality_disclosure | Evidence of physical quantities, unmeasured work, actual coverage and allocation, unresolved exchange identity and site or supplier gaps |
| update_trigger | Change to commissioned scope, evidence of completion, included visits, energy supply, equipment boundary, travel, suppliers or material physical data |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-85310 | official_guidance | [UNSD CPC 3.0 explanatory notes, 30 June 2025, PDF pp. 448–449](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=448) | Locates ordinary nonagricultural pest control and distinguishes general cleaning and agricultural pest control. |
| ho-greatwell-2023 | official_guidance | [UK Housing Ombudsman, Greatwell Homes No. 202107843, 12 May 2023, paragraphs 19–21 and 44(2)](https://www.housing-ombudsman.org.uk/decisions/greatwell-homes-limited-202107843/) | Documents separate commissioning, actual specialist work and the customer confirming completion of the agreed nonchemical series. |
| ho-sanctuary-2024 | official_guidance | [UK Housing Ombudsman, Sanctuary Housing Association No. 202233982, 28 March 2024, paragraphs 17–20, 57–59 and 62](https://www.housing-ombudsman.org.uk/decisions/sanctuary-housing-association-202233982/) | Independently distinguishes work delayed or cancelled from actual recorded specialist completion, separate from recurrence and the wider programme. |
| ec-pef-2021 | method_factor | [Commission Recommendation (EU) 2021/2279, Annex I, sections 3–4](https://eur-lex.europa.eu/eli/reco/2021/2279/oj) | Supports functional unit, life-cycle boundary, inventory coverage and physical allocation. |
