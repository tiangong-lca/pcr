---
pcr_id: pcr.business-and-production-services.manufacturing-services-on-physical-inputs-owned-by-others.textile-fibre-manufacturing-services
language: en-US
status: candidate
content_maturity: authored_methodology
sync_with: pcr.zh-CN.md
---

# Contract worsted ring spinning of undyed single wool yarn

## 1. Scope and Applicability

This PCR covers a mill that receives undyed, prepared roving of 100% sheep wool owned by its customer, drafts and ring-spins it into a specified worsted single yarn, then clears and winds the yarn onto paperboard cones for industrial use. The customer retains title to the wool and yarn and pays a conversion fee. The service is complete when the mill first accepts conforming cones for release and makes the yarn available to the owner. The yarn is the physical outcome and an auditable customer material transfer. [unsd-cpc3-2025; woolmark-worsted-spinning; jrc-textiles-bref-2023]

UNSD CPC 3.0 Division 88 classifies conversion on another party's physical inputs by the service fee and ownership of input and output. Subclass 88211 refers to that rule, and ISIC Rev. 4 class 1311 supplies the activity context, including spinning fibres into yarn for further processing. This route is a narrower match. It starts with prepared worsted roving and excludes raw wool scouring, carbonising, carding, combing and roving manufacture before receipt. It also excludes own-account yarn sales, woollen or other spinning routes, blends, plying, yarn waxing, steaming, wet treatment, weaving, knitting and cordage manufacture. Room humidification for the line is ancillary to dry mechanical spinning. [unsd-cpc3-2025; unsd-isic4-1311; woolmark-worsted-spinning; jrc-textiles-bref-2023]

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.manufacturing-services-on-physical-inputs-owned-by-others.textile-fibre-manufacturing-services |
| classification_refs | CPC 3.0 textile fibre manufacturing services, narrower. See manifest, unsd-cpc3-2025 and unsd-isic4-1311. |
| covered_products | Fee-based mechanical worsted ring spinning of customer-owned prepared undyed sheep-wool roving into accepted undyed single yarn on industrial paperboard cones. |
| excluded_products | Own-account yarn sales, upstream fibre preparation, woollen spinning, blends, plying, waxing, yarn steaming, textile wet treatment, fabric conversion, cordage and post-release activities. |
| representative_product | The conversion service for one declared worsted single yarn grade and established mill line. |
| production_route | Receive and issue prepared roving, draft and ring-spin, clear and wind, inspect against the order and release. |
| market_state | First accepted mill release of undyed, unwaxed single yarn on cones before transport packaging, dispatch or further conversion. |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Deliver the contracted worsted ring-spinning service on the customer's prepared wool roving, evidenced by first acceptance of the specified yarn. |
| How much | Service for 1 kg of net accepted yarn at the measured gate condition. Exclude cone and other non-yarn tare and all rejected yarn. |
| How well | Conform to the agreed single-yarn specification and release criteria for sheep-wool composition, linear density, twist direction and turns per metre, breaking force and elongation, and agreed winding and clearing criteria. Record test options, conditioning, sampling and limits. [woolmark-worsted-spinning; iso-2060-1994; iso-2061-2015; iso-2062-2009] |
| How long or cycle | From receipt of prepared roving through first conforming release for the order, including its setup, trials, clearing and attributable dry rework. |
| reference_flow_link | spinning_service |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Contract worsted ring-spinning service for accepted undyed single wool yarn |
| Reference flow property | Mass `93a60a56-a3c8-11da-a746-0800200b9a66` |
| Reference unit group | Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` |
| Reference unit | kg |
| Required qualifiers | contract and fee basis; customer title to roving and yarn; linked order and fibre lot and run and cone and first release identifiers; site and line and reporting period; sheep-wool composition and roving form and grade and moisture and prior finish; ring frame and winding route; single undyed and unwaxed yarn with linear density in tex and twist direction and turns per metre and breaking force and elongation and package and quality criteria; test methods and sampling and acceptance and gate moisture condition; cohort and WIP and electricity boundary and residual disposition and upstream roving linkage |

Mass quantifies the amount converted to the accepted specification. The service identity and yarn identity are distinct. Counts, fee and commercial invoice masses can corroborate release. Keep the auditable released net mass Q as the denominator.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| reference_mass | reference product | Mass `93a60a56-a3c8-11da-a746-0800200b9a66` | kg | Weigh accepted yarn at first release using calibrated scales and actual tared cones by batch. Record gate moisture, ambient temperature and relative humidity or applicable conditioning history. Preserve the measured gate basis for Q. |
| dry_solids | material reconciliation | Mass and wet-basis moisture fraction | kg; kg/kg | On weighed net material, derive dry textile-solids mass D = m × (1 − w), where m is measured net mass and w is measured water mass divided by net sample mass. Document matched sampling and the moisture method, keeping any identified non-fibre solids visible. This calculation supports yield and reconciliation. |
| yarn_tests | accepted yarn | Linear density, twist and tensile properties | tex; turns/m; cN; % | Record applicable test method and option, conditioning, sampling, specification revision and actual measured results. If comparing linear density from another count system, retain the original count system and conversion to tex. [iso-2060-1994; iso-2061-2015; iso-2062-2009] |
| electricity_units | electricity inputs | Energy | kWh; MJ | Keep original grid electricity readings in kWh and convert to MJ, when needed, using 1 kWh = 3.6 MJ on the same electricity quantity. |
| cohort_basis | all inventory rows | Declared row property | Declared row unit | Divide each attributable quantity A_i by Q once after assigning inputs, outputs, utilities and work in progress to the same released cohort. Report the accepted yarn transfer separately from the reference service. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Receipt of identifiable customer-owned undyed worsted roving; declare grade and fibre content, measured net weight, moisture basis, finish already present and order custody. The roving is ready for ring-frame draft and twist. |
| starting_condition_role | foreground_boundary |
| product_classification_scope | Fee-based ring spinning of prepared sheep-wool roving is one route within CPC 3.0 textile fibre manufacturing services. The industrial yarn is a separate physical goods object. |
| recursive_input_rule | Roving is an upstream intermediate. Internal trial and correction loads stay with the triggering cohort and contribute once. Off-site reprocessing or a separate conversion order needs its own explicit boundary. |
| upstream_dataset_requirement | Link actual prepared wool and its losses to the owner's product system once. For the service, account for attributable material and utility supply and waste treatment. Retain roving quantities and custody transfers so that linked systems can include upstream wool preparation exactly once. |
| disclosure | State site, time, order and title, roving and yarn specifications and condition, electricity and actual ancillary supply, first release, WIP and material fate, and how the service is linked into a full yarn model. |

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| b_route | spinning | Include receiving and attributable onsite moves, line changes and trials, drafting and ring spinning, clearing, winding onto cones, sampling, dry rework and first acceptance. Identify loads from suction, room conditioning and internal compressed air when they serve the line. | woolmark-worsted-spinning; jrc-textiles-bref-2023 |
| b_gate | spinning_service | Close the service at first documented acceptance. Segregate closing WIP, prior released stock, released yarn and its later dispatch. A failed or repeated test and subsequent transport do not create additional accepted mass. | |
| b_owner | material custody | Track accepted yarn, unused roving and any off-grade material returned to the same owner. Initial roving preparation and later wet processing, fabric conversion and transport are separate stages. Attribute customer material upstream burdens once when linking the service to full yarn production. | unsd-cpc3-2025; unsd-isic4-1311 |
| b_additional | ancillary supplies and releases | Identify every material actual utility, consumable, waste stream and evidenced direct emission with its own specific exchange. Internal air and suction generated electrically stay within the measured electricity boundary. Keep collected lint separate from a quantified direct air release, and record the basis of any exclusion or data gap. | jrc-textiles-bref-2023 |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| spinning | Worsted ring spinning, winding and first yarn release | required | One site and one declared route, with separate activity records for setup, frame, winding, auxiliary supply and inspection. | foreground | spinning_service |

### Process: Worsted ring spinning, winding and first yarn release (`spinning`)

#### Inputs

##### Product flows

###### Customer-owned prepared roving (`prepared_wool_roving`)

Record attributable net receipts with actual support tare, the received moisture and any retained upstream finish. Use the stock and custody ledger for unused material and WIP.

- Selected flow: Prepared undyed sheep-wool worsted roving
- Flow property / unit: Mass / kg
- Amount rule: Attributable cohort total A_i / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: woolmark-worsted-spinning; unsd-cpc3-2025

###### Metered grid electricity (`grid_electricity`)

Include the actual spinning, winding, suction, internal compression, room conditioning and acceptance load attributable to the order, with nested meters reconciled.

- Selected flow: Grid electricity at the mill supply point
- Flow property / unit: Energy / kWh
- Amount rule: Attributable cohort total A_i / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: jrc-textiles-bref-2023

###### Make-up supply for room humidification (`humidifier_water`)

Apply when the room humidifier takes this water. Measure attributable make-up and separately account for any evidenced discharge. Verify supply identity before representing another source.

- Selected flow: Municipal tap water
- Flow property / unit: Volume / m3
- Amount rule: Attributable cohort total A_i / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: jrc-textiles-bref-2023

###### Paperboard cone supply (`paperboard_cone_supply`)

Record actual net cone material introduced by the mill, based on issued quantities and measured tare, adjusted for cone stocks and reuse. Keep cone supply burden separate from the customer wool quantity.

- Selected flow: Paperboard yarn cone
- Flow property / unit: Mass / kg
- Amount rule: Attributable cohort total A_i / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: sonoco-textile-cones

#### Outputs

##### Product flows

###### Contract service reference (`spinning_service`)

Count only first accepted net yarn mass at the contracted mill gate. This output represents performance of the conversion.

- Selected flow: Contract worsted ring-spinning service for accepted undyed single wool yarn
- Flow property / unit: Mass / kg
- Amount rule: 1 kg
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: unsd-cpc3-2025

###### Accepted yarn transfer (`yarn_to_owner`)

Record the first accepted material made available to the owner at the declared gate, net of cones. Link the exact same Q to the material and service records.

- Selected flow: Undyed unwaxed worsted single sheep-wool yarn
- Flow property / unit: Mass / kg
- Amount rule: Attributable cohort total A_i / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: unsd-cpc3-2025; woolmark-worsted-spinning

###### Transfer of cone supporting accepted yarn (`cone_to_owner`)

Record the actual cone mass transferred with accepted yarn separately from wool, including cones supplied by the mill as part of conversion.

- Selected flow: Paperboard yarn cone
- Flow property / unit: Mass / kg
- Amount rule: Attributable cohort total A_i / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: sonoco-textile-cones

###### Unused roving returned to customer (`unused_roving_return`)

Record net measured unused roving separately when it returns to the owner from the matched cohort. Internal stocks remain in the stock ledger until transfer.

- Selected flow: Prepared undyed sheep-wool worsted roving
- Flow property / unit: Mass / kg
- Amount rule: Attributable cohort total A_i / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: unsd-cpc3-2025

###### Off-grade yarn returned to customer (`off_grade_yarn_return`)

Record unaccepted yarn transferred back as identified material to the owner with its actual disposition. Keep it outside Q and distinct from waste handovers.

- Selected flow: Off-grade undyed unwaxed worsted single sheep-wool yarn
- Flow property / unit: Mass / kg
- Amount rule: Attributable cohort total A_i / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: unsd-cpc3-2025

##### Waste flows

###### Discarded roving (`wool_roving_waste`)

Weigh roving discarded from handling or setup and record its actual waste destination. Keep material reintroduced into the same order in the internal activity ledger.

- Selected flow: Prepared undyed sheep-wool roving waste
- Flow property / unit: Mass / kg
- Amount rule: Attributable cohort total A_i / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: woolmark-worsted-spinning

###### Discarded yarn (`wool_yarn_waste`)

Weigh discarded trial and rejected yarn, clearing cuts and disposed test pieces once by their actual fate. Track yarn used for dry rework internally until final disposition.

- Selected flow: Undyed unwaxed worsted sheep-wool yarn waste
- Flow property / unit: Mass / kg
- Amount rule: Attributable cohort total A_i / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: woolmark-worsted-spinning

###### Captured spinning lint (`captured_wool_lint`)

Record separately weighed lint removed by extraction and managed as waste. Quantify an evidenced direct release separately with its own emission identity and boundary.

- Selected flow: Captured wool spinning lint waste
- Flow property / unit: Mass / kg
- Amount rule: Attributable cohort total A_i / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: jrc-textiles-bref-2023

## 7. Allocation and Co-product Handling

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| a_direct | spinning | Subdivide the line and order accounts first. Include attributable setup, cleaning, trials, stops, rejected runs and dry rework, even in intervals with no accepted output. Retain unresolved failed-order burdens in the order or document the justified sharing of a period loss. | jrc-textiles-bref-2023 |
| a_shared | shared electricity and utilities | Attribute dedicated readings directly first. When a parent meter serves several loads, subtract separately metered draws and apportion the evidenced shared remainder by measured service or by synchronized operating time and verified equipment load for each served order, including common idle intervals. Reconcile the entire meter, disclose gaps and test material allocation uncertainty. | jrc-textiles-bref-2023 |
| a_custody | customer material and waste | The released yarn and unused or off-grade customer returns are physical transfers. Attribute all conversion burdens to the service within scope. Waste retains documented handling and treatment with no assumed displacement credit. Review subdivision or defensible allocation if the operator also supplies an independently valuable co-product, including any recovered wool marketed on its own account. | unsd-cpc3-2025 |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

Use these ledgers to produce foreground values. A formal exchange-level protocol link requires a compatible verified native exchange identity.

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_custody | spinning | order, stock and WIP | order, intake and stock ledger | Contract and fee, title, site, order and roving lot, grade, composition, prior finish, gross and actual tare, receipt, issue and return, WIP mass and burdens, transfers and times | Link signed order and custody documents with calibrated balance records, production logs and period stocktakes by lot and state | kg | Every movement and period close | All lots and carry-in used by the cohort | Mill receipt through release | Reconcile receipts, unused returns and opening/closing raw stock and WIP; carry physical mass and incurred burden together | Traceable order and lot movements matched to weigh records and stocktakes |
| cp_release | spinning | accepted yarn | cone inspection and acceptance ledger | Unique cone, order, run and lot IDs, gross and cone tare, moisture and weighing conditions, test procedures/options and results, dispositions and first acceptance time | Weigh accepted cones or segregated accepted sublots at the gate, inspect under the declared contracted test plan, link retests to original IDs | kg; tex; turns/m; cN; % | Every release and at declared test sampling frequency | First accepted releases in cohort, including later disposition of unaccepted cones | Lab, winding and release station | Sum each first positive net acceptance once as Q; separate retained, retested, rejected and shipped units | Scale checks, actual cone tare, declared test conditions and signed release |
| cp_power | spinning | electricity and ancillary activity | interval meter and equipment-state records | Meter IDs, time, kWh, served equipment, supply mix, power and machine/zone operation, compressor and suction boundaries, humidity system water and operation | Synchronize frames, winding and shared-service meters with actual order run states; reconcile readings with facility supply; measure any separately purchased supply | kWh; kW; h; m3 | Meter intervals and operation changes | All matched run and auxiliary periods including idle, startup and rework; preserve prior-period WIP | Frame, winding and tested served auxiliaries at site | Attribute independent and nested meter readings once to cohort; keep unassigned residuals and verify allocation basis | Meter diagram, checks, interval coverage and site supply reconciliation |
| cp_material | spinning | cones, solid rejects, lint and other transfers | issue, residual and disposition ledger | Cone issue, tare and destination; discarded roving, rejected yarn, clearing cuts, test samples, captured lint and separate returns; material state, wet net mass, representative moisture, ownership and disposition | Weigh sorted materials and representative moisture samples, reconcile container weights and tests; cross-check handover and treatment receipts | kg; kg/kg | Each issue and segregation or transfer, representative moisture sample by stream and state, and period close | Full release cohort and related stored stocks and discarded material | Line and residue storage through recorded handoff | Sum measures by actual stream and disposition and place each mass once in custody, stock or waste accounting | Weigh records, calibrated equipment, representative sampling plan and disposition receipts |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| first_release_mass | spinning_service | Q is the sum of gross mass minus actual cone and other tare for uniquely accepted yarn at first release. Count Q only once. For zero Q, retain attributable burdens for later release or account for a documented failed-order loss under a justified rule. A per-kg result requires positive Q. | cp_custody; cp_release | Q in kg at actual gate condition | |
| dry_textile_balance | wool material | Reconcile dry textile solids D across the boundary and stocks. Opening raw stock and WIP plus net dry incoming roving equal closing raw stock and WIP plus accepted yarn, unused returns, off-grade transfers, discarded material and documented losses, within justified uncertainty. Include sampled yarn once under its final disposition. Derive D per weighed stream from measured w under the same documented moisture definition. Disclose prior finish and its contribution where measured. | cp_custody; cp_release; cp_material | Dry textile-solids reconciliation and unexplained residual in kg | |
| spinning_yield | wool material | For the matched cohort, calculate accepted dry yarn solids divided by attributable dry textile solids processed. Derive the denominator from opening raw stock and WIP plus incoming net roving, less closing raw stock and WIP and unused roving returned, all on the same dry-solids basis. Report discarded textile mass and off-grade returns separately; partition measured retained finish where supported, and report textile-solids yield if a verified pure fibre yield is unavailable. Investigate imbalances against site measurement uncertainty. | cp_custody; cp_release; cp_material | Dry textile-solids yield in kg/kg and reject totals by disposition | |
| assign_electricity | grid_electricity | Sum dedicated measured consumption and physically attributed shared consumption for the cohort. Use the metered quantities or supported load and time for every user in a common interval, reconcile the assigned totals and documented residual to measured supply and keep explanatory allocation values and uncertainty. | cp_power; cp_custody | Attributed kWh before normalization | jrc-textiles-bref-2023 |
| normalize | all inventory rows | Divide each attributable amount A_i by Q once, preserving the exchange direction and original unit after reconciling the matched cohort. The separate accepted physical yarn transfer is Q / Q = 1 kg per 1 kg reference flow. Retain original numerators and units. | cp_custody; cp_release; cp_power; cp_material | Inventory amounts per 1 kg reference flow | |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_cohort | all inventory rows | Match owner, lot, specification, site and route to accepted cone records and their activity periods. Carry incurred WIP burdens and quantities once across reporting periods. | Batch records, release evidence and stock reconciliations |
| dq_grade | yarn and roving | Confirm sheep-wool roving identity and prior treatment and agreed single-yarn quality. Record release moisture independently of the moisture or conditioning basis of laboratory yarn tests. | Supplier specifications, lot receipts, lab and release records |
| dq_limits | utilities, yield and rejects | Use actual site readings, measurements and disposition records. The sources establish process, activity and test context; there are no transferable electricity, yield or reject defaults for this particular scope. Disclose meter and moisture sampling coverage, allocation uncertainty and unexplained mass balance. | Meter and scale records, sampling plan, raw numerators and Q, residual documentation and disposition evidence |

## 9. Validation Rules

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| v_scope | dataset | Require evidence of a conversion fee and continued customer title to prepared roving and accepted yarn. Verify worsted ring spinning, undyed unwaxed singles, the actual material and gate, and separated excluded operations. | unsd-cpc3-2025; unsd-isic4-1311; woolmark-worsted-spinning |
| v_reference | spinning_service | Require exactly one service reference of 1 kg of accepted net yarn basis and positive Q from the matching cohort. Verify actual tare, gate moisture, first acceptance and all relevant qualifiers. Flag billing mass, gross cone mass or repeated release as the denominator. | |
| v_grade | accepted yarn | Check required test methods, conditions, actual results and limits against the declared yarn specification. Verify that a tested sample and any rejected or reworked mass are assigned once to their final disposition. | iso-2060-1994; iso-2061-2015; iso-2062-2009 |
| v_reconcile | materials and utilities | Check an independently reproducible dry textile-solids balance, reported yield and reject evidence, and meter reconciliation for the same cohort. Require review when uncertainties, measurement coverage or unassigned amounts prevent closure. Check that upstream wool and onsite conversion each enter the linked yarn model once. | jrc-textiles-bref-2023; unsd-cpc3-2025 |
| v_native | dataset | Verify each native identity, property, unit and production/collection relationship before a native mapping is used. Record unresolved identities and checks requiring review. A physically accepted gate and completed arithmetic support scope and consistency checks only. | |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | secondary_dataset |
| downstream_use | Use an independently qualified toll-spinning contribution in a linked model of industrial worsted wool yarn with upstream roving and later stages represented where relevant. |
| allowed_use | Same customer-owned, prepared undyed roving, worsted ring spinning, unwaxed single yarn quality and first release boundary, with documented compatible site, reporting period and moisture basis. |
| excluded_use | Complete yarn or textile lifecycle, own-account production, preparation or wet finishing, other fibres and routes, or comparison across different yarn specifications or gate bases without demonstrated equivalence. |
| required_metadata | Reference qualifiers, source and custody model, cohort and stocks, energy and residue boundary and reconciliations, lab and gate mass methods, and linked material method. |
| required_quality_disclosure | Meter and stock coverage, moisture basis and variation, allocation, residual destinations and uncertainty, quantitative data gaps and unresolved native identity coverage. |
| update_trigger | Change to material ownership, fibre or yarn specification, route or gate, conditioning, electricity or other supplies, shared load, process-residue disposition or data quality. |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-2025 | official_guidance | [UNSD, CPC 3.0 Explanatory Notes, 30 June 2025](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf), pp. 473 and 475–476; [subclass detail](https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/88211) | Division 88 fee and ownership rule, 88211 subclass and separate weaving and finishing services. |
| unsd-isic4-1311 | official_guidance | [UNSD, ISIC Rev. 4 class 1311](https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/27/1311) | Preparation and spinning activity scope and prior CPC correspondence; the CPC 3.0 notes establish the service classification. |
| woolmark-worsted-spinning | handbook | [The Woolmark Company, Worsted Spinning](https://www.woolmark.com/industry/product-development/wool-processing/worsted-spinning/) and [Worsted and Woollen Spinning facilitator guide](https://www.woolmarklearningcentre.com/globalassets/woolmark-learning-centre/10-resources/facilitator-guides/gd2891-worsted-woollen-spinning-facilitator-guide_2020_final.pdf), module 3 | Drafting roving, ring spinning to singles, clearing, winding and distinction from plying and waxing. |
| jrc-textiles-bref-2023 | official_guidance | [European Commission JRC, Textiles Industry BREF](https://publications.jrc.ec.europa.eu/repository/handle/JRC131874), §§ 4.3.1.1.1 and 4.3.2.1, Fig. 4.29 | Prior lubricant, separate wet finishing, main and ancillary electricity demand, and dependence on yarn count and machine conditions; no transferred site values. |
| iso-2060-1994 | standard | [ISO 2060:1994](https://www.iso.org/cms/live/live/en/sites/isoorg/contents/data/standard/00/68/6837.html) | Linear density of yarn from packages, conditioning and method options. |
| iso-2061-2015 | standard | [ISO 2061:2015](https://www.iso.org/standard/65146.html) | Twist amount and direction by direct counting where applicable. |
| iso-2062-2009 | standard | [ISO 2062:2009](https://www.iso.org/standard/45642.html) | Single-yarn breaking force and elongation by constant rate of extension. |
| sonoco-textile-cones | handbook | [Sonoco, Textile Cores and Cones](https://www.sonoco.com/na/products/industrial-paper-packaging/tubes-cores/textile-cores-cones) | Paper cones as a distinct yarn winding carrier; use actual site cone tare and movements for the mass calculation. |
