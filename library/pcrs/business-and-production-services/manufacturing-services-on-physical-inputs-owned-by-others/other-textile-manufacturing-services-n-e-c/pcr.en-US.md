---
pcr_id: pcr.business-and-production-services.manufacturing-services-on-physical-inputs-owned-by-others.other-textile-manufacturing-services-n-e-c
language: en-US
status: candidate
content_maturity: authored_methodology
sync_with: pcr.zh-CN.md
---

# Toll airlay and needle punching of flax nonwoven rolls

## 1. Scope and Applicability

Apply this PCR to a paid order at one site that opens and dry-airlays customer-owned, ready-to-process flax staple, mechanically consolidates the web by needle punching without added textile binder, and winds uncoated, unlaminated textile roll stock of one declared grade made only of flax fibre. The customer owns the fibre and textile throughout. The toll processor delivers the service at first documented, contract-qualified roll release before subsequent converting or dispatch. Green Fox documents customer-supplied fibre, customer ownership of material and output, and flax airlay capability. Cormatex documents airlaid batt formation for needle punching, and Hýsek and colleagues document air laying and needle punching of flax. Shadhin reports pilot production of flax staple roll stock by air laying, needle punching and winding. Establish the actual bonding method, line and operating boundary from the site's work order, equipment and production records. These public sources establish route feasibility. [green-fox-toll; green-fox-airlay; cormatex-airlay; hysek-flax-2016; shadhin-flax-roll-2021]

CPC 3.0 p. 476 refers this residual textile manufacturing service subclass to the Division 88 note on p. 473. Division 88 covers processing on inputs owned by others, with the output owned by the customer and value measured by the service fee. CPC's separate nonwovens goods subclass and ISIC's inclusion of nonwoven manufacture in other textile manufacture corroborate the textile character of the physical roll. The mapping is a narrower inference for the specified toll operation. Exclude own-account goods, raw crop processing such as retting or scutching, fibre production, weaving, knitting, independent textile finishing, carpet and flooring including needle-loom felt floor coverings, paper and wood-pulp airlaid stock, wadding, absorbent sanitary and medical products, and separately converted finished articles. [unsd-cpc3-2025; unsd-cpc3-nonwovens; unsd-isic-other-textiles; iso-9092]

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.manufacturing-services-on-physical-inputs-owned-by-others.other-textile-manufacturing-services-n-e-c |
| classification_refs | CPC 3.0 Other textile manufacturing services n.e.c., narrower. See the manifest and canonical mapping for the acceptance decision. |
| covered_products | Toll dry airlay and mechanical needle punching of customer-owned flax staple, followed by winding and first release of one agreed uncoated, unlaminated textile roll grade. |
| excluded_products | Own-account nonwoven goods, primary crop and fibre processing, paper and wood-pulp stock, woven and knitted fabrics, felt floor coverings and rugs, wadding, sanitary and medical products, fibre blends, thermal or adhesive bonding, wet forming, later finishing or converting to finished articles. |
| representative_product | Paid production of a specified binder-free, dry-airlaid and needle-punched flax textile roll stock on an identified line. |
| production_route | Receive prepared flax staple, open and feed, form by dry airlay, mechanically needle punch, edge trim and wind, inspect and release. |
| market_state | Completed toll service at first qualified release, with customer-owned textile identified and available for handback. |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Perform the ordered dry airlay and needle punching service on customer-owned flax staple through first qualified roll release. |
| How much | Service for 1 kg net accepted flax nonwoven at the documented conditioned release basis. Exclude cores, wraps and other tare, and unaccepted material. |
| How well | Meet the order's stated composition, bonding form, usable width, grammage and web-integrity or defect acceptance criteria, using the specified test and conditioning records. [iso-9073-1; iso-139] |
| How long or cycle | From receipt of prepared staple through first qualified release of the traced production cohort, including attributable setup, trials and rework before release. |
| reference_flow_link | flax_airlay_service |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Toll dry airlay and needle punching service for accepted flax nonwoven rolls |
| Reference flow property | Mass `93a60a56-a3c8-11da-a746-0800200b9a66` |
| Reference unit group | Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` |
| Reference unit | kg |
| Required qualifiers | commissioning order and fee basis; customer ownership of staple and rolls; site and line with release window and linked production and roll keys; ready-to-open flax staple grade and composition; dry airlay and binder-free mechanical needle punching; first release status and specification revision; collected gross and tare basis; actual release conditioning and moisture evidence; usable width and length or area with measured grammage and sampling basis; defect disposition with rework and WIP; equipment and utility attribution; residual destinations and owner-model boundary |

The physical rolls provide the measured basis for the service. Record accepted roll custody separately. A native Mass property and unit group are available. The compatible native product flow for this service remains unresolved.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| reference_mass | reference product | Mass `93a60a56-a3c8-11da-a746-0800200b9a66` | kg | Use direct calibrated net textile mass at first qualified release. Subtract actual core, wrap and other tare from gross mass. Record actual conditioning protocol or agreed state, temperature and relative humidity, equilibration evidence as required by the release specification, and measured moisture or documented sampling evidence for that state. Keep the declared conditioned kg basis. |
| roll_geometry | flax_roll_transfer | Area and mass per unit area | m; m²; g/m² | Use measured usable width and length on the accepted span or measured area by segment when width varies. Use measured grammage with traceable sampling and conditioning. Cross-check roll mass with matching area and grammage after aligning measurement states. Resolve material differences before use. [iso-9073-1; iso-139] |
| fiber_balance | material reconciliation | Mass and moisture fraction | kg; kg/kg | For a separate fibre balance, align fibre fractions to a common moisture basis using paired observations and their uncertainties. Distinguish wet-basis moisture from dry-basis regain. Retain the conditioned reference mass. |
| cohort_basis | all inventory rows | Declared row property | Declared row unit | Sum net first-accepted textile mass as positive Q for one matched order-grade, site, route and release cohort. Divide attributed totals by Q once. Keep produced, released and dispatched mass distinguishable and reconcile stock and carry-in or carry-out before normalizing. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Prepared customer-owned flax textile staple received against a fee order at the toll site. Identify lots, custody, measured net quantity, condition and fibre grade. |
| starting_condition_role | foreground_boundary |
| product_classification_scope | Narrower coverage of other textile manufacturing services on physical inputs owned by others, limited to the specified dry-airlaid and needle-punched flax roll grade and release gate. |
| recursive_input_rule | Received ready-to-open staple is upstream material. Internal web, rework and same-cohort recirculation remain within this service with carried material and burden. Subsequent conversion is a separate stage. |
| upstream_dataset_requirement | Trace customer-owned fibre as a custody input and keep a separate material inventory. In a linked roll model include the owner's actual flax production and preparation, ingress transport and attributable fibre losses once, and include actual supplier burdens for processor utilities and consumables once. |
| disclosure | Report the fee and title boundary, declared grade and textile basis, actual equipment and meter perimeter, conditioning, first release and any lag to custody transfer, WIP, unresolved differences and evidenced destinations. |

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| b_route | flax_airlay | Include at-site receipt and issue, opening and feeding, pneumatic web formation, needle punching, edge trimming, winding, quality sampling and conditioning, and internal material collection used through first qualified release. Include actual equipment and ancillary use, including extraction or filtered collection where present. Record additional applicable boundary exchanges separately by substance or commodity. | cormatex-airlay; hysek-flax-2016; shadhin-flax-roll-2021 |
| b_title | material custody | Verify customer title to supplied staple and produced textile using terms and signed custody records linked to the fee order. Keep customer material transfers distinct from the service exchange. Use upstream staple production once in the linked product model and include attributable staple losses. | unsd-cpc3-2025; green-fox-toll |
| b_gate | flax_airlay_service | Stop at first positive contractual release. Preserve the roll-to-handback linkage when physical pickup follows release. Carry opening work in process with its attributable material, energy and waste, and hold closing work in process for its eventual release cohort. Record later shipment or repeat inspection without adding another service quantity. | |
| b_scope | flax_roll_transfer | Use the declared mechanically bonded stock grade. Exclude upstream crop and fibre preparation, storage and transport after release, later cutting to shape, lamination, moulding and manufacture of finished articles. Ordinary edge trim and winding to the accepted textile width remain inside the gate. | unsd-cpc3-2025; unsd-isic-other-textiles; iso-9092 |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| flax_airlay | Toll dry airlay, needle punching and flax roll release | required | One identified line and matched release cohort with stage records for opening and forming, bonding, roll acceptance, utility use and residual disposition. | foreground | flax_airlay_service |

### Process: Toll dry airlay, needle punching and flax roll release (`flax_airlay`)

#### Inputs

##### Product flows

###### Customer-supplied textile staple (`flax_feed`)

Record prepared flax staple in the material ledger with net receipts, issues, usable returns and stock changes, and link the attributable input to the accepted cohort. Apply actual moisture accounting. Internal re-feed stays in the conversion ledger.

- Selected flow: Ready-to-open flax textile staple
- Flow property / unit: Mass / kg
- Amount rule: Attributable flax input / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: green-fox-toll; hysek-flax-2016; jrc-ilcd-2010

###### Electricity drawn from the site grid supply (`grid_electricity`)

Use actual grid-supplied electricity assigned to the matched line, extraction, winding, inspection and conditioning. Include attributable setup, idle demand and rework. Identify other energy supplies separately when present.

- Selected flow: Grid electricity
- Flow property / unit: Energy / kWh
- Amount rule: Attributed grid electricity / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: cormatex-airlay; jrc-ilcd-2010

###### Paperboard core used at release (`paperboard_core`)

When this core is used, trace issues, reuse and losses or transfer to the customer. Report the attributable paperboard core separately from net textile.

- Selected flow: Paperboard roll core
- Flow property / unit: Mass / kg
- Amount rule: Attributable paperboard core consumption / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: jrc-ilcd-2010

###### Needle-punch tooling consumption (`steel_needle`)

When steel needles are consumed, use the installed tool and replacement records and measured or verified mass for that actual part. Assign shared tooling use across its evidenced service window.

- Selected flow: Steel needle for needle punching
- Flow property / unit: Mass / kg
- Amount rule: Attributable steel needle consumption / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: cormatex-airlay; jrc-ilcd-2010

#### Outputs

##### Product flows

###### Qualified toll service (`flax_airlay_service`)

This is the sole quantitative reference. Its unit is kg of first-accepted net textile at the documented conditioned basis for the order.

- Selected flow: Toll dry airlay and needle punching service for accepted flax nonwoven rolls
- Flow property / unit: Mass / kg
- Amount rule: 1 kg
- Value mode: Fixed value (`fixed_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: unsd-cpc3-2025; green-fox-toll; jrc-ilcd-2010

###### Accepted flax roll stock returned to the owner (`flax_roll_transfer`)

Record the physical return against the first released roll and owner. Its net textile basis is Q for the cohort, even when handback comes later. Keep cores and wraps in separate material records.

- Selected flow: Dry-airlaid needle-punched flax nonwoven roll stock
- Flow property / unit: Mass / kg
- Amount rule: Q / Q as physical custody transfer
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: unsd-cpc3-nonwovens; green-fox-toll; jrc-ilcd-2010

###### Usable unused fibre returned (`unused_flax_return`)

When unused prepared flax can be returned, record weighed material as a separate owner transfer with lot and destination. Carry retained stock in the stock ledger.

- Selected flow: Usable unused flax textile staple
- Flow property / unit: Mass / kg
- Amount rule: Attributable returned staple mass / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: green-fox-toll; jrc-ilcd-2010

##### Waste flows

###### Segregated nonwoven edge trim (`flax_trim`)

When trimmed web leaves the line as waste, weigh the segregated edge trim and obtain its receiver and fate record. Track trim re-fed under the same order internally, with rework burden.

- Selected flow: Waste needle-punched flax nonwoven edge trim
- Flow property / unit: Mass / kg
- Amount rule: Attributable external trim waste / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: cormatex-airlay; jrc-ilcd-2010

###### Discarded off-specification flax web (`rejected_flax_web`)

Use final disposition and measured net mass for discarded trial web and rejected rolls. Keep rework, held stock and customer-directed returns identifiable. Assign a separate custody or co-product record to any returned or separately marketed off-grade stock.

- Selected flow: Waste off-specification needle-punched flax web
- Flow property / unit: Mass / kg
- Amount rule: Attributable rejected web sent to waste management / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: jrc-ilcd-2010

###### Captured flax fibre fines (`captured_flax_fines`)

When extraction or equipment cleanout yields segregated flax fines, record the collected mass, source and verified destination. Use independent source evidence under c_flax_air_release for any separate outdoor release after controls.

- Selected flow: Captured flax fibre fines
- Flow property / unit: Mass / kg
- Amount rule: Attributable captured fines sent to waste management / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: cormatex-airlay; jrc-ilcd-2010

###### Discarded needle-punch needle (`spent_steel_needle`)

If collected for disposal or recovery, match the actual steel needle scrap to issued tooling, change records, weights and receipt of the waste.

- Selected flow: Waste steel needle from needle punching
- Flow property / unit: Mass / kg
- Amount rule: Attributable discarded steel needle mass / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: jrc-ilcd-2010

##### Elementary flows

###### Filterable flax-process particulate to outdoor air (`flax_filterable_particulate_to_air`)

Use for verified outdoor release from actual opening, airlay formation, needle punching or edge trimming. Record the outlet after any installed controls or the evidenced fugitive source, the reported particle fraction and receiving outdoor air.

- Selected flow: Filterable particulate matter to outdoor air
- Flow property / unit: Mass / kg
- Amount rule: Divide attributable net outdoor release mass by the same cohort's positive first-accepted net conditioned roll mass.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_flax_air_release`
- Sources: `cormatex-airlay`; `hysek-flax-2016`; `hse-textile-dust`

## 7. Allocation and Co-product Handling

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| a_direct | flax_airlay | Subdivide by meter, line and order records first. Assign attributable setup, trials, stoppages and rework including failed runs to the order that caused them, including intervals with no accepted mass. Keep remaining WIP amounts and associated burdens linked to later release. | jrc-ilcd-2010 |
| a_shared | grid_electricity | Use synchronized direct readings where possible. For shared fans, extraction or room services use an evidenced physical driver such as metered branch demand or actual run time multiplied by measured load for each operating state. Include all served lines and attributable idle, reconcile the shares to measured supply and disclose uncertainty and unassigned energy. | cormatex-airlay; jrc-ilcd-2010 |
| a_custody | flax_roll_transfer; unused_flax_return | Customer custody transfers carry material quantities. Keep service impacts with the service while linking actual material production and losses once in the owner's product system. Service fee and material value establish accounting context, with no fee-based allocation to customer material. | unsd-cpc3-2025; green-fox-toll |
| a_fate | external residuals | Report actual documented receipt and treatment, recovery or return. A residual with an independent commercial function requires specific ownership, specification and fate evidence and review of subdivision or justified allocation before use. Do not assume displacement, avoided disposal or carbon storage from flax content or a claimed recycling destination. | jrc-ilcd-2010 |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

These order-linked ledgers supply observations for the calculation rules. The inventory cards specify formulas for converting those observations into inventory amounts. Formal exchange references require verified native flow identities.

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_order | flax_airlay | custody and prepared fibre | signed order, weigh and stock records | Order, fee, owner of inputs and output, lot ID, specification, gross and actual tare, moisture basis, received, issued, returned and stock masses, run and roll IDs, opening and closing WIP and carried quantities and burdens | Join signed terms and custody tickets to scale, stock, job and WIP logs | kg; kg/kg | Each movement, job and period close | All events and carry-in that feed the release cohort | Receiving and storage within the toll site through handback linkage | Reconcile issues, returns and opening and closing stock by lot and state. Count each boundary crossing once | Signed order, calibrated scale, stock journal and traced run records |
| cp_release | flax_airlay | first roll acceptance and textile mass | roll, test and release ledger | Roll and segment IDs, order, batch, first release timestamp, gross and tare, actual conditioning state, moisture evidence, usable length and width or measured area, sampled grammage, test method and conditions, defects, disposition and release approval | Weigh complete rolls or separately weighed eligible segments, trace any actual tare, sample grammage by identified method, record measured geometry and reconcile deviations in usable width versus weighed textile, retain release and retest history | kg; m; m²; g/m²; kg/kg | Each roll or accepted segment and specified test sampling | All releases in the declared window and the history of their runs and retests | Winding, laboratory and release scales at the toll site | Count the first accepted mass of eligible rolls or segments once. Keep a linked geometry check for the same material and state | Scale calibration, conditioning and laboratory records, specification revision and signed release |
| cp_equipment | flax_airlay | equipment and utility attribution | equipment, operation and meter logs | Line and stage ID, actual forming and bonding equipment, run and idle intervals, job IDs, meter boundary and IDs, timed kWh, load by operating state, shared users, upstream supply and any additional utility and consumption | Match time-stamped job events to submeter and supply readings and verify dedicated and shared equipment coverage | kWh; kW; h; recorded units for additional exchanges | By available meter interval and job event | Setup, production, failed attempts, rework and attributable support for the same cohort | Opening, forming, punching, extraction, trimming, winding, testing and release support used at site | Reconcile direct and apportioned amounts by non-overlapping meter boundaries and keep any unresolved residual visible | Equipment lists and run logs, meter map and calibration, time alignment and supply reconciliation |
| cp_disposition | flax_airlay | trials, rejects and residual fate | material and disposition register | Lot, roll, trial or rework ID, stream and composition, gross and tare, net mass, moisture observations, internal return or external outlet, owner, receiver and destination, treatment evidence, any measured discharge | Weigh segregated edge trim, off-spec web and collected fines. Track re-feed and reruns by linked ID. Record external moves against receipts or manifests with independent evidence for any measured release | kg; kg/kg | Each residual event, return, external transfer and period close | Complete matched cohort, including held material and final fate evidence when available | Line, collection equipment and first custody transfer to each documented outlet | Separate internal re-feed, retained inventory, customer returns and external treatment. Count final external movement once | Weigh tickets, rework history, destination receipt and treatment or release documentation |
| cp_consumables | flax_airlay | cores and tooling used through release | issue, lifetime use and take-back logs | Core identifiers, material, net mass and actual reuse or transfer, needle part and material, measured part mass, installation and retirement dates, jobs served, spent needle mass and receiver | Join issue and service life records to attributable jobs and shipment or treatment receipts | kg; item; h | Per issue, replacement, release, disposal and period close | All jobs served by shared tooling covering the release cohort | Winding and needle-punch stations through tracked transfer | Attribute consumption from actual inventory change and use history, keeping core tare and spent needle output separate | Supplier identity, issue and recovery logs, actual weights and receiver receipts |
| cp_flax_air_release | flax_airlay | Actual environmental particulate release from airlay | Equipment and duct map, operating logs, sampling and capture ledger | stage, cohort and interval, outdoor outlet or fugitive source, return air and capture paths, operation and controls, particle fraction and method, detection limit, measured mass or paired concentration, reference flow and runtime, capture and fate | Verify environmental discharge from actual duct and operating records. Pair observed mass or concentration, flow and time by representative conditions and reconcile capture, return air and common branches. | kg with original concentration, gas flow and operating time | Each representative operating state and change in control | Matched qualified release cohort | Covered flax stages, installed controls and actual outdoor outlet or fugitive source | per 1 kg reference flow | Actual paths, site monitoring, fraction and detection basis, capture and allocation evidence |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| c_release_mass | flax_airlay_service | For each accepted roll or physically segregated accepted segment, subtract observed total tare from gross weight at the documented release condition. Sum unique first-accepted net quantities to obtain positive Q. Exclude failed or held segments until qualifying release. | cp_order; cp_release | Q in kg conditioned net textile and its roll keys | iso-139 |
| c_area_check | flax_roll_transfer | For a constant-width accepted span, area equals measured usable width times measured length in metres. Sum measured segment areas where width varies. Multiply matched segment area by representative measured grammage in g/m² divided by 1000 to obtain a check in kg. Compare with direct net mass only on the same material and condition, retaining differences and sampling uncertainty. | cp_release | Area and independent mass cross-check for each usable roll or segment | iso-9073-1; iso-139 |
| c_fibre | fibre mass reconciliation | For wet-basis measured moisture fraction w, scale observed mass by (1 − w) to compare fibre dry matter. If moisture is recorded as dry-basis regain r, divide observed mass by (1 + r). On the common basis compare newly attributed staple entering the cohort plus opening WIP with accepted textile, unused or off-grade transfers as applicable, collected and measured external losses and closing WIP. Keep residuals visible. Internal return stays in the ledger and is excluded from net external flows. | cp_order; cp_release; cp_disposition | Cohort material reconciliation and residual with uncertainty | |
| c_power | grid_electricity | Sum dedicated metered kWh and each compatible interval's shared grid kWh times the attributable driver divided by the sum of that driver for all users. Use measured state loads and actual duration where that driver is supported. Trace zero-driver idle through documented attribution and retain unsupported amounts for review. | cp_order; cp_equipment | Attributed grid kWh and meter closure | jrc-ilcd-2010 |
| c_normalize | all inventory rows | Divide attributable A_i in its recorded unit by Q in kg after matching the cohort and reconciling evidence. Keep Q and unnormalized A_i. The physical roll transfer uses Q as its numerator and the service amount stays fixed at 1 kg. | cp_order; cp_release; cp_equipment; cp_disposition; cp_consumables | Service inventory quantities and separately auditable custody | jrc-ilcd-2010 |
| c_flax_air_release | flax_filterable_particulate_to_air | For each verified outdoor source, fraction and interval use measured net mass or multiply representative concentration (mg/m³) by compatible flow (m³/h), operating hours and 0.000001 for kg. Match dry or wet and reference temperature and pressure bases. Estimates require matching stage, control state, particle fraction and an evidenced environmental path. Sum disjoint channelled and fugitive loads only. Keep return air and collected fines for reuse or waste outside the outdoor load, and avoid adding nested fractions. Do not infer releases from indoor dust or a fibre balance residual. Distinguish unmeasured, nondetect and verified absence. Normalize under c_normalize with positive Q of the same cohort. | cp_flax_air_release; cp_equipment; cp_disposition; c_release_mass | Attributable kg of outdoor release by actual path and particle fraction | cormatex-airlay; hysek-flax-2016; hse-textile-dust |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_fit | order and grade | Demonstrate fee service and customer title throughout; verify dry airlay, mechanical needle punching without added binder and the stated flax grade from actual site records. | Signed contract and custody records, actual line and work-order records and fibre specification |
| dq_condition | flax_roll_transfer | Trace actual conditioned release mass and tare, evidence of moisture and the method and condition for aligned grammage and dimension checks. Record the release specification, sampling coverage, measurements and uncertainty before judging a material discrepancy. | Calibration, conditioning and moisture logs, roll and test records, signed approval |
| dq_coverage | cohort and equipment | Match all runs, failed runs, rework, WIP, utilities and accepted rolls to the same cohort. Justify allocation, and disclose unmatched energy, stock or material with its quality implications. Use measured evidence for actual energy, yield and reject rates. | Order links, event and meter logs, WIP ledger, source totals and uncertainty |
| dq_fate | residuals and emissions | Require signed or measured evidence for each reported destination and independently evidenced release. Treat a material fate or quantity without evidence as unresolved and disclose its effect on completeness. | Weigh and transfer tickets, recipient or treatment evidence and measurement record when applicable |

## 9. Validation Rules

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| v_applicability | dataset | Require documented toll fee, customer title to staple and textile, prepared flax feed, dry web formation and binder-free needle punching, and the first accepted textile roll gate. An own-account sale, flooring product, paper or wood-pulp stock, wadding, sanitary article, or later converted product is outside the scope. | unsd-cpc3-2025; unsd-cpc3-nonwovens; unsd-isic-other-textiles; green-fox-toll |
| v_reference | flax_airlay_service | Confirm one service reference of 1 kg, positive direct-weighed conditioned Q, and all qualifiers. Reject gross, invoice, scheduled or dispatch mass and unaccepted or duplicate releases as the denominator. Review a same-basis geometry and grammage difference beyond justified measurement uncertainty. | iso-9073-1; iso-139 |
| v_reconcile | material and utilities | Verify matching order, site, grade, equipment and release cohort, reconcile stock and WIP on a common basis, and require explained or explicitly unresolved fibre and meter differences. Verify rework and internal recovery are not boundary inputs or outputs and no owner material or utility supplier burden is linked twice. | unsd-cpc3-2025 |
| v_outlet | residues and emissions | Check trim, rejected web and captured fines against distinct records and actual dispositions. Require specific monitoring or traceable site evidence before claiming any released mass. Review unsubstantiated substitutions, emission factors, yields or recovery credits. | |
| v_native | service and exchange identities | Review unresolved identities and compatibility before using native links or claiming dataset completion. Require evidence for equivalent grade, release condition and allocation before comparative use. | |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | secondary_dataset |
| downstream_use | Use an independently qualified toll contribution in a linked model of the owner's flax roll stock, with actual upstream material and later stages accounted separately. |
| allowed_use | Same prepared input, dry airlay, mechanical bonding, textile grade, conditioned release basis and gate, with comparable site, period and utility boundary. |
| excluded_use | Full roll product dataset, paper, carpet, wadding, finished items, other bonding routes, industry-default performance and unverified cross-grade comparison. |
| required_metadata | Reference qualifiers, signed title and order, gate and release chronology, grade and condition, actual material linkage, utility coverage and recorded disposition. |
| required_quality_disclosure | Report evidence coverage, uncertainty, unresolved identities and scientific review, material and energy residuals, allocation and fate completeness. The cited sources supply no representative site-specific ranges for energy, yield, moisture or waste. |
| update_trigger | Change in title arrangement, fibre or grade, forming or bonding route, gate or conditioning, meter perimeter, allocation basis, sourcing or documented waste fate. |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-2025 | official_guidance | [UNSD CPC 3.0 Explanatory Notes, 30 June 2025](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf), pp. 473 and 476; [service subclass](https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/88219) | Division 88 fee and ownership and residual textile manufacturing service scope. |
| unsd-cpc3-nonwovens | official_guidance | [UNSD CPC 3.0 Nonwovens goods subclass](https://unstats.un.org/unsd/classifications/Econ/Detail/EN/2100/27922) | Separate nonwoven goods identity for the physical textile. |
| unsd-isic-other-textiles | official_guidance | [UNSD ISIC Rev. 4 class 1399](https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/27/1399) and [Rev. 5 class 1399](https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2095/1399) | Rev. 4 correspondence used as historical corroboration, and Rev. 5 express inclusion of nonwoven manufacture. Flooring and wadding exclusions support the narrower textile scope. |
| green-fox-toll | handbook | [Green Fox Manufacturing FAQ, toll processing](https://mfg.greenfoxcompanies.com/faqs) | First-party evidence of customer-supplied fibres and retention of title to inputs and product. |
| green-fox-airlay | handbook | [Green Fox Manufacturing, airlaid manufacturing and capabilities](https://mfg.greenfoxcompanies.com/airlaid-manufacturing) | First-party evidence of flax-capable Cormatex airlay and separate toll offering. |
| cormatex-airlay | handbook | [Cormatex Lap Formair H](https://cormatex.it/en/machinery/lap-formair-h/) and [airlay line and bonding equipment](https://cormatex.it/en/lines/airlay-line-needle-punching-and-thermobonding/) | Manufacturer evidence of dry aerodynamic formation and subsequent needle punching as a bonding route. Equipment and collection boundaries are verified at the site. |
| hse-textile-dust | official_guidance | [UK Health and Safety Executive, textile dust and control measures](https://www.hse.gov.uk/textiles/dust.htm) | Context for verifying capture and local extraction. Occupational results do not quantify environmental discharge. |
| hysek-flax-2016 | literature | [Hýsek, Wimmer and Böhm, Optimal Processing of Flax and Hemp Fibre Nonwovens, 2016](https://bioresources.cnr.ncsu.edu/resources/optimal-processing-of-flax-and-hemp-fibre-nonwovens/) | Experimental evidence of air laying and needle punching prepared flax fibre. No test settings or performance values are adopted. |
| shadhin-flax-roll-2021 | literature | [Md. Shadhin, Comparative Evaluation of Flax, Cattail, and Hemp Fiber Composites, University of Manitoba, 2021](https://mspace.lib.umanitoba.ca/server/api/core/bitstreams/3b2ca836-d53e-434b-b77b-e4e84c1d15fe/content), § 3.2.1, p. 30 | Pilot evidence of air laying, needle punching and winding flax nonwoven into textile rolls. |
| iso-9092 | standard | [ISO 9092:2026, Nonwovens vocabulary](https://www.iso.org/standard/90537.html), § 3 | Textile nonwoven identity and distinctions from paper-making and other materials. |
| iso-9073-1 | standard | [ISO 9073-1:2023, Nonwovens mass per unit area](https://www.iso.org/standard/83590.html?browse=tc) | Measurement and reporting of sampled areal mass used in the roll cross-check. |
| iso-139 | standard | [ISO 139:2005, Textiles, standard atmospheres for conditioning and testing](https://committee.iso.org/cms/live/live/en/sites/isoorg/contents/data/standard/03/51/35179.html) | Condition reporting and alignment of textile test and release observations. |
| jrc-ilcd-2010 | official_guidance | [European Commission Joint Research Centre, ILCD Handbook, General guide for LCA, detailed guidance](https://publications.jrc.ec.europa.eu/repository/handle/JRC48157), §§ 7.4.2.6–7.4.2.9 and 7.9.2–7.9.3 | Relating measured inputs and outputs to the reference flow, operating-condition coverage, subdivision and physical attribution. |
