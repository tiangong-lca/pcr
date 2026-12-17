---
pcr_id: pcr.community-social-and-personal-services.services-of-membership-organizations.religious-services
language: en-US
status: candidate
content_maturity: authored_methodology
sync_with: pcr.zh-CN.md
---

# Religious services

## 1. Scope and Applicability

This PCR covers religious worship, religious training and study, specialized rites, retreats provided by religious houses, and missionary services across faiths, denominations, institutions and delivery channels. Examples include congregational prayer, marriage services, prayers/masses for the dead and baptism; these examples do not prescribe a Christian rite or exclude other religious practices. Paid membership, fees, legal organizational form and a particular venue are not eligibility conditions. [un-cpc95910-3]

Retain the subclass's explicit religious training/study and religious-house retreat functions. Do not remove them by applying a generic education or lodging exclusion. Independently supplied ordinary education, hotel accommodation, health/social care, cultural/recreation/sports products still require function-specific separation under division 95; supplier identity alone does not turn them into religious services. A religious funeral rite is distinct from the independently supplied disposal of a body, cemetery management or cremation; include those only for the evidenced contracted scope and label their interface. A missionary service is actual religious outreach, not the whole production or consumption of persons contacted. [un-cpc95910-3; un-cpc95-3]

Define separate strata for worship, religious study/formation, a specific rite, a defined retreat programme and a bounded missionary activity. Within each stratum fix the tradition/function, individual/family/group recipient boundary, actual participant scale and roles, duration, programme components, delivery quality and support. One collective worship gathering or group retreat is one complete group service, not one whole gathering per participant, officiant, household, donor or online account. Do not compare unlike rites or scale all resources linearly with attendance. A household rite and a public group worship service are different functional units.

The reference is one completed, specified service episode. Define its beginning, end, deliverables and class before counting: a worship gathering, complete specified religious-study programme, named rite, full religious-house retreat, or documented bounded missionary session/campaign stage. Do not split one episode into arbitrary sessions to increase output. A mixed programme may remain one declared bundle with all its functions, or be subdivided with nonoverlapping resource responsibility. Partial/aborted delivery is not a completed full episode; if a delivered stage is studied, define that stage as a distinct product beforehand. Cancelled bookings, unsuccessful attempts and maintained capacity consume resources without creating completed episodes.

Church of England wedding guidance evidences preparation, administration, lighting and optional actual support for one tradition; it does not prescribe global legal requirements or resource levels. Amaravati's actual religious retreats illustrate teaching, residential support, food, linen/cleaning and donations, with distinctions from an ordinary guest stay; its rules, diet, eligibility and schedule are not universal. No spiritual benefit, conversion, salvation, attendance increase or financial donation is an inventory output or avoided-emissions credit. [coe-wedding-2026; amaravati-retreat]

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.community-social-and-personal-services.services-of-membership-organizations.religious-services |
| classification_refs | CPC 3.0 95910; exact |
| covered_products | Religious worship; religious training/study; specialized religious rites; religious-house retreats; missionary services across actual traditions/providers |
| excluded_products | Independently supplied nonreligious education/accommodation/health/social/cultural/sports products; tangible merchandise alone; whole contacted-person activities; uncontracted body disposal or cemetery service |
| representative_product | One completed religious-service episode in one fixed function, individual/family/group boundary, scale, duration, quality and support stratum |
| production_route | Define function/programme and recipients → prepare/administer and provide premises/digital/support → deliver actual worship/study/rite/retreat/mission → clean, maintain records and complete assigned follow-up/material treatment |
| market_state | Actually completed declared service, whether free, donation-supported or paid; not booking, subscription, faith outcome or money transferred |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Deliver the declared religious function and its specified support to one defined individual, household or group recipient unit |
| How much | One completed specified service episode, with actual participants/roles, duration and programme content fixed by the stratum |
| How well | Delivered function/programme, actual accessibility and conditions, safeguarding/quality arrangements and acceptance/completion evidence for that tradition and setting; no assertion of spiritual efficacy |
| How long or cycle | Recorded programme/rite/session start and end plus assigned preparation, follow-up and delivery/disposal tails; full retreat duration and residential support declared where integral |
| reference_flow_link | `religious_episode` |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Specified completed religious-service episode |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | Item(s) |
| Required qualifiers | religious function/tradition and programme or rite; individual/family/group recipient unit; actual participants and officiant/support roles without duplicate whole episodes; actual duration and episode completion; quality/accessibility; integral residential/food/linen/travel/digital scope; sites/period/geography; completed N and cancellations/partial delivery; supplied stages and positive native R; stock/donation/carryover duties; full asset lifetime/all beneficiaries; wastes/emissions and uncertainties |

N is the observed count of completed nonoverlapping matched episodes during the reporting cycle; N > 0 is required for normalization. A complete group episode counts once regardless of attendance. Retain actual attendance/duration as scale descriptors and causal allocation evidence, not additional whole-service outputs. Report stratum distributions and do not pool unlike units. Technical count support does not establish religious-service product identity. The episode convention is authored by this PCR, not a UN or institutional performance rate. [ghg-product-2011]

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| completed_episode | reference output | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` | Item(s) | cp_service records actual N completed specified episodes with no recipient/role double counting; class-attributed cycle inventory divided by N yields per reference flow, and the normalized completed output is 1 Item(s). |
| scale_duration | functional equivalence | Actual count and duration | persons; h; days separately | Retain actual role-specific participants, duration, residential nights and scope; an hour, person, room-night or ritual component is not automatically a complete episode. No universal attendance or duration factor. |
| native_bridge | actual inputs | Compatible actual supplier property | each native unit | Declare positive supplier R, native unit, configuration/function and lifecycle stages. Convert assigned actual input to that same basis, then apply input/R. Normalize by N exactly once, either before supplier expansion or after cycle expansion; not both. |
| measurement_basis | material/utility/waste exchanges | Actual measured dimension | declared row unit | Convert electricity kWh to MJ once by 3.6; preserve actual dry/wet food/linen/stock conditions. Do not equate site sanitary m3 to treatment-plant-inlet m3 or apply an unverified generic density. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Actual service request/plan and recipient unit with specified religious function, programme and episode boundaries; existing participants and buildings are not newly produced per ceremony |
| starting_condition_role | foreground_start |
| product_classification_scope | Full 95910 religious worship, training/study, specialized rites, religious-house retreats and missionary services; independent products have explicit interfaces |
| recursive_input_rule | A supplied religious module enters once with a finite declared function/stage boundary; remove its covered native resources and never count an included component as a second whole episode |
| upstream_dataset_requirement | Actual utilities, consumables, food, linen care, transport/digital supply, full relevant building/equipment lifecycle, combustion/cooling species and waste handling through actual destinations |
| disclosure | Tradition/function and programme, recipient grouping/scale/duration/completion, support/site/geography/cycle, supplier R/stages, stock/carryover and all-user assets, direct releases, omitted/uncertain routes |

| rule_id | Rule | source_ids |
| --- | --- | --- |
| boundary_function | Preserve explicit religious study and religious-house retreats; identify actual programme versus independently supplied ordinary schooling, lodging, health/social/cultural services. Include the complete declared rite and its own preparation/records/follow-up, not just its public minutes. | un-cpc95910-3; un-cpc95-3; coe-wedding-2026; amaravati-retreat |
| boundary_resources | Include actual premises operation, setup/cleaning, administrative and digital work, clergy/volunteer/participant travel attributable to delivery, actual ritual consumables and waste. For integral retreats include actual residential support, food, laundering and utilities; free donated inputs and volunteer operation do not imply zero physical burden. | coe-wedding-2026; amaravati-retreat; coe-energy; ghg-product-2011 |
| boundary_conditional | No universal religious-material kit or menu. Screen actual candle/incense/oil/flowers/textile/paper/food/chemical use, heating fuel, transport and gas/refrigerant routes, and add each actual product and emission species separately with its protocol. The specific examples below are conditional, not sufficient for unlike actual functions. | ghg-product-2011 |
| boundary_overlap | Complete purchased venue/retreat support/meal/laundry/digital/transport datasets exclude their covered native utilities, ingredients and assets for the same stages. Declare all gaps, actual unit/property bridge and positive native R before substitution. Integral residential retreat resources stay within the declared religious bundle; a room-only supplier input does not reclassify that bundle. Selected tap water is factory production; actual factory-to-site distribution, stocks/losses, source mix and all-user responsibility require a separate measured quantity and stage bridge. Add only uncovered actual delivery stages, avoid overlap with utility/asset/complete supplier stages, and retain unknown bridges as study gaps rather than assuming factory and meter volumes equal. | ghg-product-2011; amaravati-retreat |
| boundary_lifetime | Include attributable buildings, ritual/digital equipment and textiles manufacture, maintenance and end-of-life over their full lifetime and all beneficiaries, including nonreligious uses and idle responsibility. Leased/borrowed/donated assets need supported burden allocation; early retirement retains remaining responsibility. Do not assume old premises are burden-free or newly manufacture a whole asset each episode. | ghg-product-2011 |
| boundary_destinations | Follow actual residues/wastewater/food/wax/paper through delivery, use and treatment; actual contaminant/species/recipient determines the exchange. Site sewer transfer differs from plant influent; disclose collection losses/dilution/infiltration and other loads where bridging them. A transfer to waste treatment is not an onsite elementary release, and carbon recovery is not an automatic credit. | ghg-product-2011 |
| boundary_failure | Include cancellation/failed preparation, standby and consumed idle support under documented class responsibility without inventing completed output. If N = 0, report actual resource inventory and no per-episode result. Disclose justified exclusions with significance/uncertainty assessment; no universal cutoff or spiritual/missionary outcome credit. | ghg-product-2011 |

## 6. Process Inventory Structure

All cards describe one specific exchange. Confirm actual route, supplier and numerator unit before use; actual quantity, supplier R and lifecycle coverage remain required. Add every other actual ingredient, fuel, candle/incense composition, pollutant species, textile, equipment and waste separately. No cross-faith resource intensity or mandatory item quantity is supplied.

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| service | Religious-service planning and delivery | required | All actual function-specific episodes | foreground_production | per reference flow |
| ritual | Specific candle use | conditional | Actual paraffin-candle route only | foreground_support | per reference flow |
| retreat | Actual religious-retreat support | conditional | Actual integral food and linen routes | foreground_support | per reference flow |
| delivery | Travel and digital delivery | conditional | Actual rail or configured computing routes | foreground_support | per reference flow |
| assets | Building and durable equipment lifecycle | conditional | Attributable stages not already supplied | foreground_support | per reference flow |
| cooling | Substance-specific refrigeration | conditional | Actual HFC-134a circuit only | foreground_support | per reference flow |
| waste | Actual waste and sewer handoff | conditional | Actual specific stream and recipient | foreground_support | per reference flow |

### Process: Religious-service planning and delivery (`service`)

#### Inputs

##### Product flows

###### Low-voltage electricity (`electricity`)

For actual Chinese <1kV grid-average AC only; match actual geography/mix/voltage or select a different identity. Include attributed lighting, sound, computing, cooking and standby once.

- Selected flow: Electricity, alternating current `50657322-939c-4829-a87b-47c093bfa6a7`
- Flow property / unit: Net calorific value / MJ
- Amount rule: Allocated measured kWh times 3.6 divided by N
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_utilities`

###### Purchased delivered heat (`heat`)

Actual purchased heat only; own fuel/combustion and heat-pump electricity require their actual specific routes instead of double counting purchased heat.

- Selected flow: District heating, delivered hot-water heat
- Flow property / unit: Energy / MJ
- Amount rule: Assigned measured delivered MJ divided by N
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_utilities`

###### Actual supplied tap water (`tap_water`)

The retained selected identity is Production mix, in factory with a mass reference, not a delivered-to-premises flow. Its verified secondary property is 0.001m3 per kg of that factory output only; it proves neither equal factory/site quantities nor distribution coverage. Reconcile actual per-source factory injections, distribution storage/carryover, losses and deliveries to every user before assigning factory-equivalent quantity to this service class. Add actual uncovered pumping, treatment, infrastructure, transport and distribution-loss support once; remove only proved supplier-bundled stages. Unknown source, delivery scope or quantity/stage bridge is a study gap, not assumed equal volume or a default loss factor. This bridge sets no universal water/sewer density or ritual/baptism water requirement.

- Selected flow: Tap water `3a8411b6-e476-4f98-9d77-0d492661a07f`
- Flow property / unit: Volume / m3
- Amount rule: Source- and stock-traced factory-equivalent m3 assigned to this class, including its evidenced distribution-loss responsibility, divided by N; site meter/landlord delivery volume alone does not establish this factory quantity
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_utilities`

###### Uncoated programme paper (`paper`)

Matching raw paper for religious teaching/programmes/records. Purchased printed books/documents are separate supplier products. All donations/unused returns and genuine unused departures follow cp_stock; distributed documents and rejects remain consumed paper.

- Selected flow: paper, woodfree, uncoated `58075527-56bb-4c6a-a78a-7d1a3f1db2da`
- Flow property / unit: Mass / kg
- Amount rule: Assigned raw-paper kg with WIP/finished carryover reconciled, divided by N
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_stock`

##### Waste flows

##### Elementary flows

#### Outputs

##### Product flows

###### Completed specified religious episode (`religious_episode`)

Actual N is the independently counted completed class output. One group episode is counted once. Literal 1 is the normalized N/N result, not an externally prescribed performance rate or observed raw total.

- Selected flow: Specified completed religious-service episode
- Flow property / unit: Number of items / Item(s)
- Amount rule: 1 Item(s)
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_service`

##### Waste flows

##### Elementary flows

### Process: Specific candle use (`ritual`)

#### Inputs

##### Product flows

###### Specific paraffin-wax candle supply (`paraffin_candle`)

Only actual matching paraffin candles; record composition/wick and unused stock versus material burned/residue. Beeswax, incense, oil and holders are different actual exchanges and never implied by this example.

- Selected flow: Paraffin-wax candle
- Flow property / unit: Mass / kg
- Amount rule: Assigned consumed candle kg from stock and burn/residue reconciliation divided by N
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_combustion`

##### Waste flows

##### Elementary flows

#### Outputs

##### Product flows

##### Waste flows

###### Waste paraffin candle residue (`candle_residue`)

Actual unreused residue transferred to the documented recipient; distinguish unused returns, internal remelting/reuse and waste. No displaced-candle credit by assumption.

- Selected flow: Waste paraffin candle residue
- Flow property / unit: Mass / kg
- Amount rule: Assigned weighed residue kg divided by N
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_combustion`

##### Elementary flows

###### Fossil carbon dioxide to air (`fossil_co2`)

Actual paraffin-route release only. Integrate species-specific measurements or use a verified test factor for actual fuel/material/burn conditions, separating fossil/biogenic carbon, retained carbon and other species. No universal candle factor or assumed complete oxidation.

- Selected flow: Carbon dioxide, fossil
- Flow property / unit: Mass / kg
- Amount rule: Assigned measured or actual-test-supported fossil CO2 kg divided by N
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_combustion`

###### Fine particulate matter to air (`pm25`)

Actual mass emitted, not indoor concentration multiplied by an assumed room volume; declare airflow/time integration or matching actual burn-test method and no overlap with other particulate fractions. Other actual gas/species emissions need their own rows.

- Selected flow: Particulate matter, diameter less than 2.5 micrometres
- Flow property / unit: Mass / kg
- Amount rule: Assigned integrated emitted PM2.5 kg divided by N
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_combustion`

### Process: Actual religious-retreat support (`retreat`)

#### Inputs

##### Product flows

###### Specific dry milled rice (`rice`)

Only when actually used in the integral retreat food route. Not a universal diet or complete meal: every other ingredient is separate. Record donated food as physical supply; ready meals replace covered ingredients/cooking exactly once.

- Selected flow: Rice, milled, dry
- Flow property / unit: Mass / kg
- Amount rule: Assigned actual consumed dry-rice kg with unused stock and carryover balance divided by N
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_food`

###### Purchased cotton-linen laundering (`linen_laundry`)

Actual matching outsourced wash service per dry linen kg; confirm whether manufacture/transport/detergent/energy/wastewater are included. Own washing requires actual detergent, energy and water rows instead of a duplicate purchased service.

- Selected flow: Cotton bed-linen laundering service
- Flow property / unit: Mass / kg
- Amount rule: Assigned dry linen kg washed divided by N
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_laundry`

##### Waste flows

##### Elementary flows

#### Outputs

##### Product flows

##### Waste flows

###### Specific cooked-rice food residue (`rice_waste`)

Actual prepared/plate rice residue at its measured moisture condition and recipient; do not equate wet cooked waste to dry input or replace all mixed food waste with this stream. Body-consumed food and wastewater remain distinct destinations.

- Selected flow: Waste cooked rice
- Flow property / unit: Mass / kg
- Amount rule: Assigned weighed wet cooked-rice waste kg divided by N
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_food`

##### Elementary flows

### Process: Travel and digital delivery (`delivery`)

#### Inputs

##### Product flows

###### Actual rail passenger travel (`rail_travel`)

Actual clergy/volunteer/participant rail travel attributable to the episode with actual legs/returns and train/geographic scope; distinguish ordinary unrelated trips. Other modes need separate rows.

- Selected flow: Rail passenger transport service
- Flow property / unit: Passenger distance / pkm
- Amount rule: Assigned actual passenger-km divided by N
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_delivery`

###### Configured virtual CPU supply (`virtual_compute`)

Actual configured vCPU-hour supply for online worship/study/mission or administration; declare memory, region, utilization and lifecycle stages. Streaming/network/storage and recipient-device use need separate specific routes where not covered. Measure computing quantity, not instance clock time alone: segment actual instance use at each vCPU-count/configuration change, and distinguish instance-hours from already metered vCPU-hour. Match CPU architecture/performance class, allocated vCPU count, memory, region, utilization basis and supplier stages; equal vCPU-hour is not automatic functional equivalence across configurations.

- Selected flow: Virtual CPU computation service
- Flow property / unit: Computing time / vCPU-hour
- Amount rule: Assigned actual computing vCPU-hour after telemetry reconciliation and one required unit conversion, divided by N
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_delivery`

##### Waste flows

##### Elementary flows

#### Outputs

##### Product flows

##### Waste flows

##### Elementary flows

### Process: Building and durable equipment lifecycle (`assets`)

#### Inputs

##### Product flows

###### Actual building structure lifecycle (`building`)

Actual building structure and compatible area definition, not a temple/church sale price. Allocate full lifecycle to actual periods/all users including nonreligious/idle uses. Rental/venue supply is exclusive with its covered native stages. Historic fabric maintenance and early retirement need actual responsibilities.

- Selected flow: Religious-use building structure
- Flow property / unit: Area / m2
- Amount rule: Actual area times reporting-period lifetime fraction times class-use share divided by N
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`

###### Actual laptop lifecycle (`laptop`)

Only actual matching equipment not embedded in supplier scope. Full manufacture/maintenance/end-of-life allocation includes all users/periods/idle residual, leased/borrowed/donated assets and early retirement. Bridge separate disposal R to the same asset share. Operating electricity remains separately metered once.

- Selected flow: Laptop computer
- Flow property / unit: Number of items / Item(s)
- Amount rule: Sum actual asset count times reporting-period lifetime fraction times class-use share divided by N
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`

##### Waste flows

##### Elementary flows

#### Outputs

##### Product flows

##### Waste flows

##### Elementary flows

### Process: Substance-specific refrigeration (`cooling`)

#### Inputs

##### Product flows

###### HFC-134a refrigerant supply (`hfc134a_supply`)

Only actual HFC-134a circuits. Track unused external-origin batches by provenance and original burden id separately from recovered material. S_new = U0 + I_u - U1 - X_u: U0/U1 are opening/closing unused external-origin stocks with unassigned upstream burden, I_u is all qualifying external unused receipts including purchases, donations and unused returns, and X_u is mutually exclusive external unused returns/exports leaving that burden responsibility. Cylinder withdrawal alone does not establish new supply: onsite recovery/storage/recharge never enters I_u or creates new manufacture. Carry original burden ids on returns/transfers and do not reassign an already assigned burden. Initial charge already embedded in an equipment/asset supplier is excluded; separately evidenced uncovered initial charge is assigned once and not also entered as unused receipt. Do not equate any supply with air release. Separate charged equipment from bulk receipts. Use refrigerant_ledgers for the lifetime share of initial manufacture. Do not add physical kg to manufacturing equivalents.

- Selected flow: 1,1,1,2-Tetrafluoroethane refrigerant
- Flow property / unit: Mass / kg
- Amount rule: Attributed physical bulk supply consumed in the period (kg) / N once, from cp_cooling.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_cooling`

##### Waste flows

##### Elementary flows

#### Outputs

##### Product flows

##### Waste flows

##### Elementary flows

###### HFC-134a release to air (`hfc134a_air`)

Actual species-specific equipment/service/end-of-life release follows the complete physical ledger E_air = T0 + I_ext - T1 - O_ext - D_on. T0/T1 include all installed, unused-cylinder and retained recovered stocks; each external physical inflow I_ext and verified non-air departure O_ext is counted once in disjoint categories. D_on is verified onsite destruction only; gas sent offsite for destruction is O_ext, never also D_on. Retained onsite recovery remains stock and recharge is internal, not an export or emission. Investigate missing/negative/unclosed balances and uncertainty; do not clip or substitute supply for release.

- Selected flow: 1,1,1,2-Tetrafluoroethane to air
- Flow property / unit: Mass / kg
- Amount rule: Assigned E_air from the reconciled complete physical HFC-134a stock ledger, in kg, divided by N
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_cooling`

### Process: Actual waste and sewer handoff (`waste`)

#### Inputs

##### Product flows

##### Waste flows

##### Elementary flows

#### Outputs

##### Product flows

##### Waste flows

###### Sanitary wastewater handoff (`sanitary_wastewater`)

Actual site sewer transfer by measured volume or documented local balance, with actual concentration/site recipients; no automatic equivalence to all supplied water or a treatment-plant inflow. Reject inconsistent density/secondary mass metadata rather than silently converting.

- Selected flow: Sanitary wastewater to sewer
- Flow property / unit: Volume / m3
- Amount rule: Assigned actual site sanitary discharge m3 divided by N
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_waste`

###### Actual waste paper (`paper_waste`)

Actual spent programme/record paper and its recipient; distinguish document distribution still requiring downstream responsibility from actual disposal. Printing rejects retain consumed raw paper and treatment, with no automatic recycling credit.

- Selected flow: Waste uncoated office paper
- Flow property / unit: Mass / kg
- Amount rule: Assigned weighed actual waste-paper kg divided by N
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_waste`

##### Elementary flows

## 7. Allocation and Co-product Handling

| rule_id | Rule | source_ids |
| --- | --- | --- |
| allocate_subdivide | Assign dedicated episode resources directly and subdivide independently supplied products first. Preserve religious training and integral retreat support within their declared functions. Do not use fees, donations or free attendance to remove physical input burden. | un-cpc95910-3; ghg-product-2011 |
| allocate_causal | Shared rooms/building utilities use actual meters or justified area-time/occupancy/conditioning drivers; preparation/administration uses actual task records; transport uses actual journey purpose and participants; digital provision uses actual utilization. Attendance alone does not linearly scale fixed setup, heating or an entire ceremony. | ghg-product-2011 |
| allocate_closure | For every shared resource retain all religious/nonreligious products, user classes, periods and idle/residual shares; shares are nonnegative and sum to one. Assign failed/cancelled preparation and standby responsibility without adding completed episodes. Report N = 0 without division. | ghg-product-2011 |
| allocate_fallback | When physical relationships cannot be supported, disclose a justified alternative including economic allocation with sensitivity. Funds, grants and donations remain financial transfers, never physical religious output. No credits for spiritual or missionary outcomes, social effects or presumed recovery displacement. | ghg-product-2011 |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_service | service | religious_episode | episode/class and delivery register | unique episode id; religious function/tradition; individual/family/group boundary; programme/components; actual participants/roles; actual start/end; support/quality; completion; cancellations/partial stages; class N | Define homogeneous episode scope before counting and reconcile actual delivered records to schedule/officiant/programme evidence; count each complete collective episode once, not per person/role; separate unlike scopes and retain failed/partial activity resources | Item(s); persons and h separately | each episode; annual closure | complete consecutive reporting cycle and assigned preparation/follow-up tails | all actual sites, homes, religious houses, outreach and digital channels | per reference flow | delivered service/programme and completion evidence; de-duplication and cancellation reconciliation; privacy-protected aggregate |
| cp_utilities | service | electricity; heat; tap_water | supply/meter and allocation ledger | supply/site/configuration; dates; kWh; delivered MJ; supplied m3; native R/property/stages; class/cycle driver; water factory/source G_s, all deliveries D_j including other users/exports, distribution S0/S1 and original stock burden, actual loss L on compatible measured basis, source/user attribution and delivery-stage coverage | Reconcile all sites including rented/donated premises and preparatory/idle use; subtract only genuinely supplier-covered stages; retain each actual carrier separately; allocate measured cycle totals before N normalization. For factory-scope tap water, reconcile every actual external source once and all deliveries/storage/losses using water_delivery; internal movements cancel and source/stock provenance is retained. Site or landlord meter D is not factory G. Attribute the selected source and actual losses among all users/classes plus residual/carryover responsibility without duplicating closing stock or recharging opening original burden. Map assigned factory-equivalent volume through the identity-specific secondary property and actual positive native R; add actual uncovered delivery pumping/treatment/infrastructure/transport stages once, subtract only proved supplier-covered stages, and retain unknown source/quantity/loss/stage bridges as gaps, not defaults | kWh; MJ; m3 separately on declared compatible water reference conditions | meter/bill period and water stock/movement reconciliation | same full cycle as N with water original-burden carryover | worship/study/rite/retreat/outreach and attributable remote sites and measured factory-to-site distribution boundary, including all sources/users | per reference flow | meters/bills, coverage/calibration, allocation and source-scope evidence; factory/source and distribution balance, stock burden ids, all-user closure, actual loss evidence, native R/property and supplied/uncovered stage matrix |
| cp_stock | service | paper | unused raw-stock and print-burden ledger | grade; unused U0/U1; all external purchased/donated/unused-return receipts E; exclusive external unused departure X ids; internal movements; raw-paper-equivalent WIP/finished B0/B1; original burden id; distributed documents/reject/loss; class/cycle; tails | Consolidate internal movements and apply raw_stock; count all external raw-paper receipts. Deduct only genuine unused raw stock leaving responsibility once; never deduct distributed documents/rejects as unused transfers. Reconcile original WIP/finished burdens and delivery/disposal across cycles; purchased finished books/documents cannot also enter raw paper E | kg | each movement/print run and annual closure | same cycle with opening/closing carryover | all own/uncovered outsourced printing within responsibility | per reference flow | donation/receipt/unused-return records, unique movement/burden ids, stock and WIP/finished balance |
| cp_combustion | ritual | paraffin_candle; candle_residue; fossil_co2; pm25 | candle stock/use and species ledger | actual product/composition/wick; purchased/donated/unused-return stocks; genuine unused departures; burned/retained/reused/waste masses; actual species measurements/test-factor scope; airflow/time; destination and class | Reconcile unused candle supply and issued candle burdens including donations; distinguish unused returns, burning, retained residues and internal reuse. Measure integrated species releases or use independently verified actual-material/burn-condition test factors with uncertainty; no concentration-to-mass shortcut or assumed complete oxidation. Add all other actual species separately and prevent PM-fraction overlap | kg for each material/species separately | each batch/use or representative validated test and annual closure | same cycle as N with tail and carryover records | actual ritual burn location/ventilation and recipients | per reference flow | product specification, weighings/burn logs, validated species method and actual factor applicability, material/carbon balance and recipient records |
| cp_food | retreat | rice; rice_waste | actual ingredient and destination ledger | actual recipe/ingredient state; purchases/donations/unused returns; unused stock and departures; WIP/prepared carryover; dry input and cooking water; eaten/plate/preparation residue; recipient; original burden and class | Apply unused-stock/carryover principles separately to each actual ingredient; measure dry input versus wet cooked residue with actual recipe/moisture, not assumed yield. Retain food eaten, residues and sewer destinations separately; complete purchased meal scope replaces only its covered ingredients/cooking. Preserve carryover/tail burden once | kg at each stated state | each batch/meal and cycle close | actual retreat programme and support tails | all own/donated/uncovered contracted meals for the class | per reference flow | donation/receipt and kitchen records, recipe/state and measured weights, carryover and destination reconciliation |
| cp_laundry | retreat | linen_laundry | laundry/supplier ledger | actual cotton-linen specification; dry kg; wash cycles; supplier/native R; transport/chemical/energy/water/wastewater/textile stages | Reconcile actual dry linen kg sent/received to occupancy and supplier stages. Keep complete purchased laundering exclusive with its covered own-operation resources; allocate actual textile manufacture/lifetime separately if not covered | kg dry linen | each batch | same cycle as N and turnover cleaning | actual religious-house retreat support and supply chain | per reference flow | weigh tickets, specification, supplier R/stage map, lifecycle/overlap evidence |
| cp_delivery | delivery | rail_travel; virtual_compute | route and telemetry ledger | actual rail person/leg/return/distance/train and purpose; actual vCPU configuration/memory/h/region/utilization; supplier R/stages; class; compute instance/segment ids, actual allocated vCPU counts, elapsed seconds, resize/configuration history, raw metric unit and native supplier R basis | Sum actual attributable rail pkm by purpose; other travel modes separately. Reconcile configured computing telemetry/invoices and actual online delivery scope, including uncovered network/storage/recipient-device use. Free/volunteer travel or donated computing is not zero activity; for computing only, use cloud_computing_time to reconcile actual instance intervals or already metered vCPU-hour once, with matched configuration and positive native R; never multiply metered vCPU-hour by vCPU count again | pkm; vCPU-hour separately | each trip; monthly telemetry | same full cycle and assigned tails | actual clergy/volunteer/participant journeys and online service delivery | per reference flow | ticket/route/purpose logs, telemetry, supplier specification/native R and overlap matrix |
| cp_assets | assets | building; laptop | full-lifetime all-user asset ledger | actual model/building/area definition; count/area; construction/commissioning/retirement; actual/expected life; all beneficiary/time shares including nonreligious and idle; lease/borrow/donation; maintenance/disposal native R/stages | Reconcile complete manufacture/maintenance/end-of-life across full life and all users; assign period fraction then class-use share once. Obtain supported supplier shares for leased/borrowed/donated assets; retain early retirement/residual responsibility and identical asset share when bridging separate disposal R. Exclude only stages already covered by actual supplied venue/digital services | m2; Item(s) separately | annual and material asset/retirement changes | same cycle with entire life and all-user responsibility | actual buildings and equipment serving the defined classes | per reference flow | asset/floor-plan/supplier records, life basis, all-user shares closure and retirement/disposal evidence |
| cp_cooling | cooling | hfc134a_supply; hfc134a_air | source-burden and complete physical-stock dual ledger | actual HFC-134a; source batch/original burden id and assigned status; unused external-origin U0/I_u/U1/X_u including purchases/donations/unused returns; separate recovered stock/reuse; all installed/unused/recovered T0/T1; disjoint I_ext/O_ext; verified D_on; uncovered versus embedded initial charge; class and recipient. Initial fill by asset and original batch, uncovered manufacture stages, use by cohort, lifetime use and prior shares. | Source ledger S_new = U0 + I_u - U1 - X_u uses only unused external-origin batches with unassigned upstream burden; external unused departures are disjoint, internal recovery/recharge is not I_u, and returned or transferred original burdens cannot be charged twice. Record separately any evidenced uncovered initial equipment charge once, never also as unused receipt or embedded asset manufacture. Physical ledger E_air = T0 + I_ext - T1 - O_ext - D_on covers every installed, unused and retained recovered kg. I_ext includes disjoint unused receipts, external recovered-gas receipts and charge on imported equipment; O_ext includes disjoint unused returns/exports, recovered-gas transfers/treatment, charge on exported equipment and any other verified non-air departure. Boundary-crossing ids make categories mutually exclusive. D_on counts verified onsite destruction only, with offsite destruction shipments in O_ext instead. Onsite recovered storage remains T, and internal cylinder/circuit transfers cancel physically without creating a source burden. Investigate missing origin/stock/flow, negative or unclosed balances and uncertainty; do not clip, infer zero or equate withdrawals/purchases with new supply or emissions. Keep physical fills separate from the lifetime manufacturing shares in refrigerant_ledgers. | kg for unused/recovered/installed stock, source burden, each crossing, destruction and release separately | each source receipt/service/transfer and annual closure | same cycle and actual retirement tails, carrying source/burden ids across periods | actual HFC-134a circuits and all unused/recovered storage within the declared responsibility boundary | per reference flow | batch/donation/unused-return source provenance and original burden ids, all-stock weights, crossing and destruction/recipient records, dual closure and initial-charge supplier-stage evidence |
| cp_waste | waste | sanitary_wastewater; paper_waste | stream and recipient ledger | site/stream; actual m3 or kg; moisture/contaminants; recipients/stages; sewer collection losses/dilution/infiltration/other loads if linking plant R; class/tails | Measure actual site sanitary volume or evidence local balance; never presume all supplied water becomes sewer flow. Match site boundary to actual treatment supplier R with measured compatible conversion or disclose missing bridge; no unverified density. Weigh actual paper discarded, distinguish document distribution and later disposal, and retain treatment exactly once | m3; kg separately | collection/meter period and cycle closure | same cycle plus assigned material tails | actual site-to-recipient handoff and treatment chain | per reference flow | transfer tickets/local balance, recipient/plant boundary bridge, measurement and uncertainty evidence |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| episode_count | religious_episode | N = observed completed nonoverlapping episodes within one fixed function/recipient/scale/duration/quality stratum; a complete collective event counts once. N > 0; normalized output N/N = 1 Item(s). N = 0 has no per-episode result | cp_service | Item(s) per reference flow | |
| normalize_class | inventory rows | Assign each actual cycle exchange quantity to class responsibility including its cancelled/idle share, then divide by N exactly once. Preserve native exchange dimension and positive supplier R bridge; no assumed linear participant scaling | N; relevant protocol; actual class share and quantity | native unit per reference flow | |
| raw_stock | paper | All terms kg: C_use = U0 + E - U1 - X for unused raw stock U0/U1, every external raw-paper receipt E including donations/unused returns, and mutually exclusive genuine external unused departures X; internal movements cancel. Distributed documents/rejects/losses remain consumed, never X. Class-cycle assignment uses C_use + B0 - B1 for original-burden raw-paper-equivalent WIP/finished carryover; exclude distributed/rejected/already assigned burdens from B. Retain original burden id and assigned delivery/disposal tails once; allocate to class and divide by N | cp_stock; N | kg per reference flow | |
| water_delivery | tap_water | On one compatible measured volume basis, sum_s G_s + S0 = sum_j D_j + L + S1: each actual external source G_s enters once, D_j covers every user and other-network export once, S0/S1 are actual distribution stocks, and L is evidenced actual loss, not an imposed fraction. Internal transfers cancel; trace the selected factory source and original stock burdens to actual delivered classes, loss responsibility and residual/carryover across all users. Closing stock remains reserved for later responsibility; opening stock retains its original burden without recreated production. Assigned selected-source factory-equivalent volume g_class is not automatically the selected site D or total G. For this verified identity only, assigned kg = g_class / (0.001 m3/kg); a matching mass-reference supplier with positive R_kg uses assigned kg/R_kg, or a verified compatible volume-reference supplier uses g_class/R_m3. Divide by N once, never again after already normalized input. Add actual uncovered delivery stages once and exclude only proved bundled stages; missing source/stock/loss/user/stage or reference-compatibility evidence remains a study gap, no assumed G=D or default loss | cp_utilities; N | factory-equivalent m3 per reference flow and matched supplier multiplier | |
| cloud_computing_time | virtual_compute | For each actual nonoverlapping instance/configuration segment i, c_i is its allocated vCPU count and t_i its measured elapsed seconds: computing Q = sum_i(c_i × t_i / 3600) vCPU-hour. Sum concurrent instances once per actual segment. If telemetry already reports vCPU-hour, use that quantity directly, not another multiplication by c_i; if it reports instance-hours, multiply each segment by its actual c_i once. Keep the metric/availability/utilization basis and configuration matched, with no generic utilization or performance conversion. Attribute Q to the class and divide by N once. Supplier expansion requires positive native R on the same vCPU-hour/configuration/stage basis or an evidenced compatible bridge; unknown bridges remain gaps, and already normalized input is not normalized again | cp_delivery; N | computing vCPU-hour per reference flow | |
| electricity_units | electricity | Convert actual kWh to MJ by 3.6 once before class/N assignment; supplier expansion must not repeat the conversion | cp_utilities; N | MJ per reference flow | |
| asset_lifetime | building; laptop | Actual count/area × actual reporting-period service-time fraction of full lifetime × class-use share, then divide by N; reconcile all periods/all beneficiaries/idle residual to one whole asset, early retirement and matching manufacture/disposal native R. Actual observed life replaces outdated assumptions | cp_assets; N | Item(s) or m2 per reference flow | |
| refrigerant_ledgers | hfc134a_supply; hfc134a_air | All terms kg. S_new = U0 + I_u - U1 - X_u for unused external-origin, unassigned-burden batches; include purchased/donated/unused-return receipts and disjoint external unused returns/exports, preserving original burden ids. Recovered onsite gas/storage/recharge is neither I_u nor new supply. Record initial fill in the physical ledger once, distinguishing bulk withdrawals and charge arriving in equipment. E_air = T0 + I_ext - T1 - O_ext - D_on, with T including all installed/unused/recovered stocks, disjoint actual external inputs/non-air outputs, and verified onsite destruction only. Offsite destruction shipment belongs only to O_ext; onsite retained recovery remains T. Internal movements never become external crossings or emissions. Resolve missing provenance/stock/flows and ledger uncertainty rather than clip residuals; attribute supply burden and actual air release separately and divide each by N once. For manufacture only, separate initial fill from operating supply before attribution. Remove initial-fill kg from any bulk total used for operating manufacturing demand. For each asset, including those installed earlier, M_init_eq = uncovered initial kg × u / L. Use only manufacture not embedded in asset supply. Use the same driver for cohort use u (already including its share) and finite positive lifetime use L across all beneficiaries including assigned idle capacity. Keep 0 ≤ u ≤ L and cumulative shares ≤ 1, closing to 1 at retirement with prior shares preserved. Allocate actual operating replacements and handling losses separately. Scale each uncovered manufacturing stage by its own matching supplier reference using M_init_eq or attributed operating kg, normalized by N once. Never charge the full initial manufacture at installation or add the physical kg again. Keep physical stock, installation, transport, release and treatment on their own event boundaries. Missing history or lifetime evidence requires review. | cp_cooling; N; initial fill and asset use history | kg for each exchange per reference flow | |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_function | output and scope | Verify actual religious function, programme and recipient grouping for each stratum; never infer eligibility or complete service from donation, membership, staff time, booking or online view count | cp_service and delivery records |
| dq_coverage | all activities | Reconcile all sites/channels and actual food/ritual/utility/asset/travel/cooling/waste routes; absent with evidence differs from applicable missing data | complete activity screen and protocol coverage |
| dq_identity | supplier and direct release | Confirm actual function/configuration/property/unit/geography/stages and native R; generic count/time support does not verify religious-service identity; inconsistent secondary-property ratios require rejection/review | original supplier and identity metadata |
| dq_balance | materials and capital | Include donations/unused returns, internal transfers, consumption/rejects/carryover, all-user lifetime and actual recipient duties without disappearing resources or double credit | stock/asset/recipient ledgers |
| dq_uncertainty | important exchanges | Report measured uncertainty, missing periods, actual test-factor applicability and allocation sensitivity; no universal candle, retreat diet, faith, density or energy-intensity range is supplied | measurement/test methods and sensitivity worksheet |
| dq_reproduce | normalization | Retain raw quantities, N, all class/residual shares and supplier bridges for independent recalculation; protect personal religious/recipient data in public datasets | aggregated audit workbook and protocol evidence |

## 9. Validation Rules

| rule_id | Rule | source_ids |
| --- | --- | --- |
| validate_category | Verify religious worship/training/study/rite/retreat/mission function with actual interfaces. Do not erase explicit religious training or retreats using ordinary-education/accommodation exclusions; independently supplied other functions remain separate. | un-cpc95910-3; un-cpc95-3 |
| validate_output | Require homogeneous episode definition, individual/family/group boundary, actual size/roles/duration/quality, unique completed N and cancellation/partial-delivery ledger. One complete collective episode is one output; N = 0 cannot be normalized. | ghg-product-2011 |
| validate_atomic | Each actual exchange is one specific material/service/waste/emission with compatible unit, measured/calculated evidence and protocol. Actual composition/species and destination require matching identities, not a generic religious-supplies row. | ghg-product-2011 |
| validate_conservation | Reconcile positive supplier R and only one normalization, own/bought stages, stock/donation/carryover/tails, lifetime all-user shares and cooling dual ledgers. Site wastewater and plant inlet require an actual compatible bridge; unresolved material gaps prevent study-completeness claims. | ghg-product-2011 |
| validate_claims | Disclose missing identities/data and significance/uncertainty; no claim of spiritual efficacy, doctrinal equivalence, religious superiority, legal compliance or avoided emissions from this physical inventory. Compare only matched declared functions under justified study conditions. | ghg-product-2011 |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Attributional specified religious-service episode dataset, homogeneous function/recipient/scale/duration/quality stratum |
| downstream_use | secondary_dataset; background_dataset |
| allowed_use | Matched actual worship, religious study/training, specialized rites, religious-house retreats and missionary service modelling with explicit support and lifecycle boundary |
| excluded_use | Automatic substitution between unlike faith/functions/rituals; per-member/hour/money proxy; independently supplied nonreligious services; whole participants' lives; spiritual/policy outcome or avoided-emissions assertions |
| required_metadata | Function/tradition/programme; individual/family/group boundary; actual roles/size/duration/quality; completed N/cancellations/partial delivery; geography/sites/channels/cycle; support/residential scope; supplier R/stages; stock/donation/tails; all-user assets; direct species/recipients; UUID status |
| required_quality_disclosure | Actual data coverage, missing identities/routes, historic versus new identity observation, factor applicability, uncertainty, supplier/lifetime/wastewater boundaries, allocations and residuals; no unqualified cross-stratum comparability |
| update_trigger | Changed function/programme/recipient scale/duration/quality, support/route, premises/utility/digital/travel supplier, materials/composition, retirement/lifetime, actual species emission or improved foreground evidence |

## 11. Data Sources

| Source id | Type | Reference | Used for |
| --- | --- | --- | --- |
| un-cpc95910-3 | official_guidance | United Nations Statistics Division, CPC 3.0 subclass 95910, https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/95910 | Explicit religious worship/training/study/rites/retreat/mission scope, not physical intensity or performance |
| un-cpc95-3 | official_guidance | United Nations Statistics Division, CPC 3.0 division 95, https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/95 | Independent-function exclusions with explicit subclass exceptions preserved |
| coe-wedding-2026 | official_guidance | Church of England, Wedding administration, updated 29 October 2026, https://www.churchofengland.org/resources/parishes/life-events-resources/wedding-administration | Conditional example of preparation, administration, premises/lighting and optional support; no universal law, fee, eligibility, rite or resource rate |
| amaravati-retreat | official_guidance | Amaravati Buddhist Monastery, Retreat Centre Frequently Asked Questions, https://amaravati.org/retreat-centre/frequently-asked-questions/ | Actual religious-retreat/support/donation context; not universal lodging/diet/age/schedule or service-intensity rules |
| coe-energy | official_guidance | Church of England, The Energy Footprint Tool, updated 30 October 2026, https://www.churchofengland.org/resources/parishes/environment-net-zero-carbon/energy-footprint-tool | Actual annual utility bill/meter/building data collection example; its institutional reporting exclusions or tariff accounting are not LCA exclusions or zero-emission factors |
| ghg-product-2011 | standard | WRI/WBCSD, GHG Protocol Product Life Cycle Accounting and Reporting Standard (2011), chapters 6–9, https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf | General functional-unit, attributable-boundary, data and allocation principles. Episode/stock/native-R/lifetime/dual-ledger specifications are this PCR's operational rules, not published religious industry measurements |
