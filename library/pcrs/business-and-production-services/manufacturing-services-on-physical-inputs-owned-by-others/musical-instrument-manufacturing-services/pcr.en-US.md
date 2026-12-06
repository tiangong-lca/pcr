---
pcr_id: pcr.business-and-production-services.manufacturing-services-on-physical-inputs-owned-by-others.musical-instrument-manufacturing-services
language: en-US
status: candidate
content_maturity: authored_methodology
sync_with: pcr.zh-CN.md
---

# Contract fabrication of steel-string acoustic guitars

## 1. Scope and Applicability

This PCR covers paid workshop fabrication of a new, solid-wood, flat-top, six-string acoustic guitar with steel strings and no installed electronics. The customer commissions the complete build of an identified instrument and retains title to the principal physical inputs and to the completed instrument throughout. The representative case starts with prepared customer-owned solid tonewood blanks for the soundboard, back, sides and neck. An alternative can qualify when the order establishes that a different customer-supplied prepared wood set, such as the complete back and sides, constitutes the principal physical inputs for that job. Substantiate that judgment with the issued bill of materials, the set's structural function and attributable material quantities, and the contract. Record the alternative separately and identify any provider-supplied soundboard, neck or other component. The scope sets no generic mass or value threshold. Keep lot-level origin and lawful sourcing evidence, record actual species and avoid extrapolation to unidentified or restricted stock. [unsd-cpc3-2025; worland-ordering; fay-own-tonewood; wilborn-corkage]

CPC Division 88 covers outsourced manufacture where the inputs worked on and the output belong to a party other than the service provider, and the transaction is valued by its service fee. A documented fabrication fee and continuity of title are required here. Worland describes complete custom acoustic builds using customer-provided prepared sets, Wilborn separately prices the use of customer stock, and Fay accepts some customer back-and-side sets while expressly excluding customer soundboards. These examples establish practice and variation in intake. An individual work order must independently establish eligible inputs, a fabrication fee distinct from a sale of the instrument, and customer title throughout. An order deposit, custom options, customer selection of the maker's wood, or a corkage surcharge on a sale establishes none of those conditions on its own. [unsd-cpc3-2025; worland-ordering; fay-own-tonewood; wilborn-corkage]

Subclasses for instruments as goods, separate parts, repairs and tuning describe different outputs. Exclude own-account manufacture for sale, resale, assembly of an already substantially completed guitar, limited personalization, repair, restoration, refinishing, setup or tuning of an existing instrument, pickup installation, electric or acoustic-electric guitars, nylon-string guitars, other instrument types, standalone component making and upstream processing of logs or rough lumber. First stringing and setup of the new instrument are within the full fabrication service. [unsd-cpc3-2025; unsd-hs-string-goods; savino-acoustic-build; martin-first-setup]

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.manufacturing-services-on-physical-inputs-owned-by-others.musical-instrument-manufacturing-services |
| classification_refs | CPC 3.0 Musical instrument manufacturing services, narrower route. See the manifest and unsd-cpc3-2025. |
| covered_products | Fee fabrication of a new non-electrified, solid-wood, flat-top, six-string steel-string acoustic guitar from the customer's evidenced principal set of prepared tonewood blanks. |
| excluded_products | Manufacture for sale, sale or resale of guitars or parts, raw wood preparation, incomplete manufacture, limited personalization, repair or tuning of an existing guitar, separate electronics installation and other instrument constructions. |
| representative_product | One customer-owned flat-top steel-string acoustic guitar fabricated from identified prepared solid-wood soundboard, back, side and neck blanks and first accepted at the maker's workshop gate. |
| production_route | Record intake and conditioning, body and neck fabrication from the blanks, assembly and finishing, then first stringing, setup, verification and authorized same-order handback. |
| market_state | Completed fee-based workshop service at first accepted handback of the complete playable guitar, with the owner's physical instrument recorded separately. |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Complete paid fabrication of the customer's specified new steel-string acoustic guitar. |
| How much | Fabrication service for one uniquely identified guitar first accepted and handed back under the same work order. |
| How well | Meet the signed build specification and release checklist. Verify the agreed body, neck and soundboard construction and dimensions, structural integrity, finish, full stringing, tuning and observed playability before handback. |
| How long or cycle | One order cycle from documented intake of the prepared principal wood set through first accepted workshop handback, including assigned setup, trials and corrective work before release. |
| reference_flow_link | completed_guitar_fabrication |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Completed contract fabrication service for a steel-string acoustic guitar |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | item |
| Required qualifiers | order and instrument identity; fabrication fee and input and output title; principal set and proof of principal role; workshop and dates; lot and provenance with species and preparation state; ownership of additional components; body and neck specifications with strings and finish; checklist revision and readiness for play; first acceptance and workshop handback evidence; matched cohort with failed orders and work in progress; measurement coverage for energy and for residuals and emissions |

The item is one completed accepted service. Use the instrument ID to link the evidence and the physical custody return. The physical mass of the guitar and the count of transferred articles are separate records.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| accepted_item | completed_guitar_fabrication | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` | item | Count each unique qualifying order and instrument once at first documented positive acceptance and authorized workshop handback. Keep failed starts, provisional approvals, duplicate inspections, rework, cancelled jobs and incomplete work out of Q. Require positive Q for a per-item result. |
| wood_measurement | blanks, installed wood, offcuts and dust | Mass and moisture | kg, % | Take tared net masses and document species, lot, moisture method and basis. With dry-basis moisture fraction u, dry-equivalent wood mass is net wood mass divided by (1 + u). Convert percentages to fractions. Use a measured wood fraction for mixed or coated material before assigning dry wood and retain measured gross waste mass separately. [fpl-moisture-2021] |
| ingredient_measurement | adhesive and finishing | Mass | kg | Use as-issued and returned masses and current formulation evidence. Convert volume only with measured or formulation-specific density at the applicable state. Reconcile application, residue and stock before assigning material-specific emissions. [fpl-adhesives-2021; epa-coating-records] |
| electricity_measurement | workshop_ac | Energy | kWh | Record metered interval electricity once. When a recipient requires MJ, use 1 kWh = 3.6 MJ once and retain the original meter records and energy units. |
| matched_denominator | inventory numerator | Declared row property | row unit | Sum attributable raw quantities for the same workshop, route and matched cohort and divide each numerator once by Q. Keep custody mass on the actual physical basis. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Prepared principal tonewood blanks enter documented workshop custody with order, title, species, lot and condition identified. Stock is ready for instrument-scale fitting after any in-shop acclimation. |
| starting_condition_role | foreground_boundary |
| product_classification_scope | The specified first full guitar build is a narrower part of the broader fee-based musical instrument manufacturing service. |
| recursive_input_rule | Treat in-shop preassembly, temporary staging, remanufactured components, rework and verified internal reuse as linked activities within the order or recipient order. Carry forward already incurred burdens once. The same guitar manufacture may enter as a purchased service only for a documented distinct upstream instance with an explicit interface and without duplicated foreground activities. |
| upstream_dataset_requirement | Retain material quantities and provenance for owner stock and the finished instrument. Link original owner wood supply and pre-intake logistics in the customer's downstream product model. Link provider-supplied attributable electricity, components, consumables and residual-treatment interfaces to the service. In a combined model represent each upstream chain and treatment once. |
| disclosure | Identify the work order, title and fee, actual input specification and supply split, workshop and gates, finish and controls, planned and actual process, measured losses, residual fates, rework and any attribution, exclusions and gaps. |

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| b_custody | contract_guitar_build | Include actual receipt checks and attributable acclimation, storage and in-shop moves of the identified blanks. Verify continuity of customer title, separate fabrication fee and principal material set from the same job. Exclude forestry, sawmilling, rough-wood preparation and transport before workshop intake. | unsd-cpc3-2025; worland-ordering; wilborn-corkage |
| b_conversion | contract_guitar_build | Include actual shaping and bending, soundboard and body assembly, neck making, joining, fretwork, finishing and curing, and first stringing, setup and play check. Include attributable jigs or consumable use, extraction and ventilation during those operations, actual pre-release rework and drying or cure within the workshop. Record externally performed integral steps in the same model with a separate provider interface and one burden. | savino-acoustic-build; martin-first-setup; epa-coating-records |
| b_gate | completed_guitar_fabrication; accepted_guitar_return | End at the workshop when the identified, complete, playable instrument meets the agreed checklist and first acceptance and actual release into the customer's or authorized recipient's custody are evidenced. If approval and physical release are at different times, record both and date the completed event at the later time. Exclude downstream dispatch, transit, independent protective cases sold separately, use and later service. Include only packaging actually consumed in achieving the agreed gate. | martin-first-setup; unsd-cpc3-2025 |
| b_actual_exchanges | contract_guitar_build | Use individual flows for actual materials, purchased utilities, dissipative releases and residuals. Separate collected clean wood, finish-contaminated dust, independently discarded coating, container or filter waste, article returns and proven net air releases. Link treatment beyond the gate through the actual residual destination. | fpl-moisture-2021; epa-coating-records; jrc-ilcd-2010 |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| contract_guitar_build | Contract guitar fabrication and first accepted handback | required | Matched workshop cohort with an eligible full-build order, instrument identity, material custody, observed operations and first authorized accepted handback. | foreground | completed_guitar_fabrication |

### Process: Contract guitar fabrication and first accepted handback (`contract_guitar_build`)

Collect separate records at intake, shaping and body or neck assembly, finishing and first setup and release. Keep one workshop accounting process and a disjoint equipment and time ledger. The examples below each describe one exchange. Use the matching card only when its material, ownership where specified, and fate are observed. Create separate rows for additional actual identities, including other woods, each additional supplied item, adhesive, coating, thinner, cleaning solvent, scrap, packaging and each applicable elementary release. Keep unknown values and native identities visible. Section 8 retains site evidence independently of the native exchange identity.

#### Inputs

##### Product flows

###### Sitka spruce soundboard blank (`soundboard_blank`)

Use where this soundboard species is issued. Identify the owner, actual species, lot, dimensions, net mass and moisture at receipt or issue.

- Selected flow: Sitka spruce soundboard blank
- Flow property / unit: Mass / kg
- Amount rule: Attributable quantity A_i / Q for the matched cohort
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: savino-acoustic-build; fpl-moisture-2021

###### Maple back blank (`back_blank`)

Issue the back blank by lot and identify the actual maple species and origin. Record customer custody or provider supply as evidenced.

- Selected flow: Maple back blank
- Flow property / unit: Mass / kg
- Amount rule: Attributable quantity A_i / Q for the matched cohort
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: worland-ordering; fpl-moisture-2021

###### Maple side blank (`side_blank`)

Weigh the side blanks by lot and actual maple species. Retain the link to the identified back where the order uses paired stock.

- Selected flow: Maple side blank
- Flow property / unit: Mass / kg
- Amount rule: Attributable quantity A_i / Q for the matched cohort
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: worland-ordering; savino-acoustic-build

###### Maple neck blank (`neck_blank`)

Attribute the tared issue mass to the actual maple species, ownership, order and neck role. Track any qualifying replacement as a new issue.

- Selected flow: Maple neck blank
- Flow property / unit: Mass / kg
- Amount rule: Attributable quantity A_i / Q for the matched cohort
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: savino-acoustic-build; fpl-moisture-2021

###### Sitka spruce brace stock (`spruce_brace_stock`)

Record separately issued brace stock if used. Retain the material link for brace stock made internally from an already issued blank.

- Selected flow: Sitka spruce brace stock
- Flow property / unit: Mass / kg
- Amount rule: Attributable quantity A_i / Q for the matched cohort
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: savino-acoustic-build

###### Walnut fingerboard blank (`walnut_fingerboard_blank`)

Where this wood is used, record the specific walnut species and actual net issued blank mass, ownership and lot.

- Selected flow: Walnut fingerboard blank
- Flow property / unit: Mass / kg
- Amount rule: Attributable quantity A_i / Q for the matched cohort
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: ivo-steel-string-demo

###### Walnut bridge blank (`walnut_bridge_blank`)

Record separately issued bridge stock by actual walnut species, lot and net mass. If cut from an already issued blank, preserve the internal transfer and original mass.

- Selected flow: Walnut bridge blank
- Flow property / unit: Mass / kg
- Amount rule: Attributable quantity A_i / Q for the matched cohort
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: ivo-steel-string-demo

###### Ebony acoustic guitar bridge pins (`ebony_guitar_bridge_pins`)

Use only for separate ebony bridge pins identified in the actual instrument's bill of materials and issued to that order. Preserve the supplier part, documented wood species and provenance, counted units and verified net mass. Keep pins already present in an incoming assembly or made from previously inventoried stock in the job ledger without a second input.

- Selected flow: Ebony acoustic guitar bridge pins
- Flow property / unit: Mass / kg
- Amount rule: Attributable recorded mass per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_bending_and_pins`
- Sources: `savino-acoustic-build`

###### Rosewood acoustic guitar bridge pins (`rosewood_guitar_bridge_pins`)

Use only for separate rosewood bridge pins identified and issued for this instrument. Verify actual wood species and provenance instead of substituting an inferred species from a trade name. Record the actual lot, supplier part, net mass and number, and match installation or return to the same order.

- Selected flow: Rosewood acoustic guitar bridge pins
- Flow property / unit: Mass / kg
- Amount rule: Attributable recorded mass per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_bending_and_pins`
- Sources: `savino-acoustic-build`

###### Bone acoustic guitar nut (`bone_nut`)

Record actual count and specification where a bone nut is supplied as a separate article. Record discarded pieces or internally made parts at their own actual material or fate.

- Selected flow: Bone acoustic guitar nut
- Flow property / unit: Number of items / item
- Amount rule: Attributable quantity A_i / Q for the matched cohort
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: savino-acoustic-build; martin-first-setup

###### Bone acoustic guitar saddle (`bone_saddle`)

Record actual count and specification where a bone saddle is supplied as a separate article. Keep it distinct from the nut and from replacement or rejected pieces.

- Selected flow: Bone acoustic guitar saddle
- Flow property / unit: Number of items / item
- Amount rule: Attributable quantity A_i / Q for the matched cohort
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: savino-acoustic-build; martin-first-setup

###### Nickel-silver fret wire (`guitar_fret_wire`)

Record the measured issue net of reusable stock returned, where this specified alloy is used. Measure removed trim separately.

- Selected flow: Nickel-silver fret wire
- Flow property / unit: Mass / kg
- Amount rule: Attributable quantity A_i / Q for the matched cohort
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: martin-first-setup; hosco-fretwire

###### Acoustic guitar machine head (`guitar_tuner`)

Count actual issued tuning machines by model and installed or rejected fate. Do not count the set and its machines together.

- Selected flow: Acoustic guitar machine head
- Flow property / unit: Number of items / item
- Amount rule: Attributable quantity A_i / Q for the matched cohort
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: savino-acoustic-build; martin-first-setup

###### Steel-core acoustic guitar string (`steel_core_string`)

Record initial and replacement strings by the actual specification, with separate rows by distinct physical identity such as a different winding. Confirm first fitting, any discarded tests and installed strings by the issue ledger.

- Selected flow: Steel-core acoustic guitar string
- Flow property / unit: Number of items / item
- Amount rule: Attributable quantity A_i / Q for the matched cohort
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: martin-first-setup

###### Polyvinyl acetate wood adhesive formulation (`pvac_wood_adhesive`)

Conditional formulation row. Weigh actual net issue for this adhesive and record its identity, solids and use events. Record each other formulation separately.

- Selected flow: Polyvinyl acetate wood adhesive formulation
- Flow property / unit: Mass / kg
- Amount rule: Attributable quantity A_i / Q for the matched cohort
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: fpl-adhesives-2021

###### Shellac finishing solution (`shellac_finishing_solution`)

Record actual formulated solution issued when this finish is used. Identify its solvent and solids fractions and distinguish unusable residue from returned usable material.

- Selected flow: Shellac finishing solution
- Flow property / unit: Mass / kg
- Amount rule: Attributable quantity A_i / Q for the matched cohort
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: savino-acoustic-build; epa-coating-records

###### Ethyl alcohol (`separately_issued_ethanol`)

Record a separately issued ethanol product only when used and confirmed by the formulation. Alcohol already contained in a premixed product belongs to that product's composition ledger.

- Selected flow: Ethyl alcohol
- Flow property / unit: Mass / kg
- Amount rule: Attributable quantity A_i / Q for the matched cohort
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: epa-coating-records

###### Aluminium foil for side bending (`side_bending_aluminium_foil`)

Use only when a verified aluminium wrapping foil is actually issued for integral heat bending of the side stock. Weigh net foil, or use measured sheet area and a verified same-lot areal mass. Reused foil stays in the shop ledger. A repeat bend or another use of the same sheet does not create a fresh material input.

- Selected flow: Aluminium foil for side bending
- Flow property / unit: Mass / kg
- Amount rule: Attributable recorded mass per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_bending_and_pins`
- Sources: `savino-acoustic-build`

###### Public-supply water (`bending_water`)

Measure separately attributable network-supplied water for moistening wood when used. Record the actual source and quantify fate with the applicable process water balance.

- Selected flow: Public-supply water
- Flow property / unit: Mass / kg
- Amount rule: Attributable quantity A_i / Q for the matched cohort
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: worland-ordering; savino-acoustic-build

###### Workshop grid alternating-current electricity (`workshop_ac`)

Meter and attribute consumption for tooling, powered bending, extraction, finish ventilation and attributable conditioning or setup. Document supply location and voltage in the dataset.

- Selected flow: Workshop grid alternating-current electricity
- Flow property / unit: Energy / kWh
- Amount rule: Attributable quantity A_i / Q for the matched cohort
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: savino-acoustic-build; jrc-ilcd-2010

#### Outputs

##### Product flows

###### Completed contract fabrication service for a steel-string acoustic guitar (`completed_guitar_fabrication`)

Count first accepted workshop handback by unique eligible work order and instrument ID. Record one service item on the declared reference basis.

- Selected flow: Completed contract fabrication service for a steel-string acoustic guitar
- Flow property / unit: Number of items / item
- Amount rule: 1 item
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: unsd-cpc3-2025; martin-first-setup

###### Accepted six-string steel-string acoustic guitar (`accepted_guitar_return`)

Record tared actual net mass with strings and installed hardware, excluding case, stand and packaging. Match the finished owner's instrument to the service event and physical handback. This row records custody only.

- Selected flow: Accepted six-string steel-string acoustic guitar
- Flow property / unit: Mass / kg
- Amount rule: Attributable quantity A_i / Q for the matched cohort
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: unsd-cpc3-2025; martin-first-setup

###### Unused maple back blank returned to the owner (`unused_back_blank_return`)

Trace actual unused blank return to the original species, lot, mass, moisture and recipient. Use a separate actual item row for every other stock identity handed back.

- Selected flow: Unused maple back blank returned to the owner
- Flow property / unit: Mass / kg
- Amount rule: Attributable quantity A_i / Q for the matched cohort
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: unsd-cpc3-2025; fpl-moisture-2021

###### Rejected acoustic guitar returned as customer property (`rejected_guitar_return`)

When returned as an article, weigh and identify the rejected guitar and record condition and recipient. Exclude it from Q and use a distinct waste row only if actually discarded.

- Selected flow: Rejected acoustic guitar returned as customer property
- Flow property / unit: Mass / kg
- Amount rule: Attributable quantity A_i / Q for the matched cohort
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: unsd-cpc3-2025

##### Waste flows

###### Clean maple wood offcut sent to waste treatment (`clean_maple_offcut`)

Record measured clean offcut mass by actual species and route after separating verified internal reuse and customer article returns. Identify treatment, recipient and governing waste status.

- Selected flow: Clean maple wood offcut sent to waste treatment
- Flow property / unit: Mass / kg
- Amount rule: Attributable quantity A_i / Q for the matched cohort
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: fpl-moisture-2021; jrc-ilcd-2010

###### Collected clean spruce sanding dust (`collected_spruce_dust`)

Weigh collected dust in the matching measured batch when the recorded material supports that identity. Keep the collected stream out of net air release and segregate dust contaminated with finish.

- Selected flow: Collected clean spruce sanding dust
- Flow property / unit: Mass / kg
- Amount rule: Attributable quantity A_i / Q for the matched cohort
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: fpl-moisture-2021; epa-coating-records

###### Shellac-contaminated sanding dust (`shellac_sanding_dust`)

When present, record actual collected contaminated dust mass and authorized fate. Keep its wood fraction separate from measured whole-waste mass in the balance.

- Selected flow: Shellac-contaminated sanding dust
- Flow property / unit: Mass / kg
- Amount rule: Attributable quantity A_i / Q for the matched cohort
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: epa-coating-records; fpl-moisture-2021

###### Discarded side-bending aluminium foil (`discarded_side_bending_aluminium_foil`)

Record only separately collected aluminium foil that actually leaves for a documented waste destination. Determine net foil mass apart from water, wood or other materials. Keep foil held for reuse out of waste. Where foil cannot be separated from other residues, identify and weigh the actual combined waste and avoid a second separate foil amount.

- Selected flow: Discarded side-bending aluminium foil
- Flow property / unit: Mass / kg
- Amount rule: Attributable recorded mass per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_bending_and_pins`
- Sources: `savino-acoustic-build`

###### Discarded shellac finishing solution (`spent_shellac_solution`)

Record the portion collected for disposal at measured mass and its actual solvent and solids state. Use the residual record in the emissions balance without modelling its solvent again as an air release.

- Selected flow: Discarded shellac finishing solution
- Flow property / unit: Mass / kg
- Amount rule: Attributable quantity A_i / Q for the matched cohort
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: epa-coating-records

##### Elementary flows

###### Ethanol released to air (`ethanol_air`)

Use actual speciated net ethanol release where supported by source measurements or a complete documented balance. Identify stack and fugitive air release without double-counting.

- Selected flow: Ethanol released to air
- Flow property / unit: Mass / kg
- Amount rule: Attributable quantity A_i / Q for the matched cohort
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: epa-coating-records

###### Particulate matter ≤ 2.5 µm released to air (`air_pm25`)

Use this card only for an evidenced net PM2.5 release in the applicable compartment. Size data must prevent adding this fraction to an overlapping total. Collected dust goes to the observed waste or material route.

- Selected flow: Particulate matter ≤ 2.5 µm released to air
- Flow property / unit: Mass / kg
- Amount rule: Attributable quantity A_i / Q for the matched cohort
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: epa-wood-particulates

## 7. Allocation and Co-product Handling

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| a_direct_assignment | atelier work and residuals | Subdivide attributable physical flows by order, lot, operation and measured interval. Assign dedicated machine, setup, trial, first inspection, repeat inspection and scrap treatment directly to the originating job where traceable. For shared intervals allocate the measured residual using a documented physically causal basis such as measured machine load and runtime for process equipment or airflow and service time for shared extraction. Show conservation across all benefiting jobs and test sensitivity when choices are material. | jrc-ilcd-2010; savino-acoustic-build |
| a_rework_and_failure | rework, aborted builds and open work | Include first attempts and corrective work for the same eligible instrument, including newly issued blanks or consumables, in its final cohort. Keep open work and associated burdens identifiable until its closing disposition. Document a failed job's causally connected accepted cohort where evidenced and disclose any failed burden without an attributable positive cohort separately. Do not omit it from workshop reconciliation or create a successful unit for it. | jrc-ilcd-2010; unsd-cpc3-2025 |
| a_custody_and_residues | accepted guitar, returned stock, offcuts and dust | The baseline has one service function. The owner's accepted or rejected guitar and returned stock are physical custody movements. Assign attributable handling and treatment to the job or its causal pool. Internal reuse transfers actual quantity and its attributable prior burden once. Use the actual waste or recovery path without a default credit. If the shop produces a distinct marketable co-product, substantiate its function and market status and review subdivision or system expansion, then physical causality and a justified alternative where needed before claiming a comparable result. | jrc-ilcd-2010; unsd-cpc3-2025 |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_contract_intake | contract_guitar_build | transaction qualification and incoming wood | Work order, custody and receiving ledger | order and instrument ID, fee basis, title through completion, actual principal-set evidence, owner, lot, species, legal source, role, dimensions, count, tare, mass, moisture method and basis, receipts and replacements | Verify signed order, specification, fee and title. Weigh labelled prepared blanks with a checked scale and capture actual moisture and dimensions at intake and issuance. Trace substitutes to an amended order. | item, kg, mm, % | Each order, intake event, covered stock issue and replacement | Entire matched order cohort including intake and earlier receipts supporting opening stock | Named workshop including any documented inbound custody point within its gate | Join by order, instrument and material lot. Keep customer and maker stocks separate by component and authority. | Signed agreement, source declarations or traceable receipts, stock issue and receipt records, scale and moisture instrument checks |
| cp_conversion | contract_guitar_build | conversion, balance and rework | Shop traveler and work-in-progress register | order, instrument and part IDs, material lots, operation, start and end, stage masses, prior work, installed mass basis, defect, rework, failed case, replacement, transfers and end state | Record as-performed steps. Weigh identifiable components at stages before adding unrelated materials when possible. Trace installed wood by component and measured processing losses. Preserve sequence for failures and replacement attempts. | kg, item, h, % | Each stage closure, defect, rework, transfer and final disposition | Intake through first handback or recorded closed failure, plus opening and closing work-in-progress | Workshop process stations and documented integral subcontract interface | Join raw observations to the instrument and cause. Reconcile opening and closing work-in-progress and preserve normal and replacement manufacture once. | Timestamped travelers, instrument and lot identifiers, scale checks, defect and rework records |
| cp_utilities | contract_guitar_build | purchased energy and shared load | Meter and equipment activity logs | supply, circuit, parent and submeter IDs, interval dates, kWh and power readings, hours, shared loads and basis, affected jobs, gap and confidence | Read checked meters or integrate measured loads over actual hours. Match circuit boundaries to extraction, finishing, machines and conditioning. Check against parent readings and supplier records. | kWh, h | Each meter interval and shared run that serves an eligible order | All matched intervals serving the cohort, with prior and closing work explicitly traced | Workshop and identified integral subcontract steps | Count dedicated energy or a metered parent total less covered submeters and use causal shares of the unassigned remainder. | Circuit map, synchronized interval logs, readings and allocation reconciliation |
| cp_chemistry | contract_guitar_build | adhesive, finish, solvent and air releases | Formulation, issue, waste and emissions records | order, formulation revision and batch, ingredient fractions, as-used mass or density, usable returns, stored and retained mass, captured residue, recovered solvent, destruction evidence and measured stack or fugitive releases | Weigh issues, usable returns and waste. Use actual product data or measurements for composition and constituent fractions. Use a documented facility release inventory or measurement with a matched interval. | kg, %, h | Each issue, recipe change, finishing batch, capture and disposal event or supported monitoring period | Same finishing and cure windows and residual handling for matched jobs | Workstations, finish booth or other application area and its extraction boundary | Bind each formulation and constituent to its real fate. Keep matched material balances and distinguish release from capture and holdover. | Safety and technical sheets, composition records, treatment receipts, measurement scope and method, uncertainty record |
| cp_residuals | contract_guitar_build | residual and material return custody | Segregated residue and destination ledger | order and lot, actual material or part, clean or contaminated state, tare and mass, moisture, owner, authority, recipient, recovery, treatment or air fate, offsite receipt, date | Weigh by separated material and fate. Obtain custody receipt, transfer note or processor's receipt. Preserve actual separate quantities for offcuts, dust, spent products and failed guitars. | kg, % | Every residual transfer, return or disposal event | Matched cohort including stored residuals and later traceable disposition records | In-scope workshop and documented treatment or recipient interface | Reconcile one destination for each portion of a stream and retain the original job link through temporary storage. | Scale checks, labelled residuals, dated transfer and disposal records, treatment coverage |
| cp_particulates | contract_guitar_build | dust capture and released particle fractions | Extraction and particulate monitoring records | process and interval, extraction fan and control IDs, filter state, clean or coated wood origin, collection mass, capture, sampling location and particle size cut, stack or fugitive result, uncertainty | Trace captured residues to their own measurement. Use monitored net particulate release or a site-specific documented balance with measured inputs and supported size fractions. | kg, h | Each dust collection transfer and each representative monitoring interval with unchanged controls | Covered shaping and sanding intervals and documented control interruptions serving the matched cohort | Dust extraction system and direct release points in the workshop | Disaggregate captured or otherwise contained dust and separately measured net releases. Reconcile particle fractions without overlapping bins. | Extraction coverage, measured collector residues, sampling method and control-state records |
| cp_bending_and_pins | contract_guitar_build | Bending foil and separately issued bridge pins | Material issue, rework and fate ledger | Order and instrument, supplier article and lot, foil grade and tare or verified areal mass, pin wood species and provenance, issue, usable return, installed or held quantity, opening and closing stock, separate discard and receiver | Weigh net amounts or convert traceable article counts or foil area using actual verified unit mass. Match issue to use, installation, return, reuse, discarded materials and actual receiving records. Trace reissues through the same stock ID. | kg, item and m2 where used | Per issue, reissue, return, installation and transfer | Matched complete build and stock cutoffs including attributable rework | Bending station, article stores, order ledger and actual material handoff | per reference flow | Calibrated weights, same-lot verification, exact installed parts, receipt and recipient |
| cp_first_handoff | contract_guitar_build | completion, count and physical handback | Signed final checklist and custody delivery register | order and instrument ID, build revision, inspection dates, agreed configuration and defects, tuning and play-check record, signer, first accepted result, handback date, recipient, net instrument mass, hold or reversal | Inspect to the agreed checklist, observe setup and play check, weigh without case or packaging, and join signed gate approval to custody delivery to the customer or authorized recipient. | item, kg | Each inspection, decision and physical handback | Full cohort including rejected, repeated or reversed inspections, open orders and successes | Final workshop inspection and physical handback point | Derive Q from unique first eligible accepted handbacks. Record failed or rejected transfers separately and reconcile with the physical-return ledger. | Instrument ID, signed inspection, calibrated mass record, approved release and recipient acknowledgement |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| first_accepted_count | completed_guitar_fabrication | Q = number of distinct eligible order and instrument pairs with first positive acceptance and matching authorized workshop handback. Use the later of those events. Exclude holds or overturned approvals before actual handback, failed and unfinished cases, and duplicate releases. Retain source evidence with each counted event. | cp_contract_intake; cp_first_handoff; cp_conversion | Q accepted service items | unsd-cpc3-2025; martin-first-setup |
| reconcile_wood | solid wood | By owner, species and lot, dry-equivalent opening stock and receipts equal closing stock, wood installed in accepted guitars, wood in failed or rejected work, unused article returns, measured residual wood, evidenced wood releases and an explained balance residual. Define stocks as material and work in progress at the outstanding order boundary. Net internal reuse and stage transfers to zero at the workshop perimeter and retain the corresponding ledger links. Assign each failed article to one exit or to closing stock. Use dry-basis moisture conversion and a component-resolved wood estimate whenever final assembled mass includes other materials. | cp_contract_intake; cp_conversion; cp_residuals; cp_first_handoff | dry-equivalent mass by wood lot and fate, with discrepancy and uncertainty | fpl-moisture-2021; savino-acoustic-build |
| reconcile_formulation | finish and adhesive | For a defined stock perimeter, use opening stock plus material receipts less closing stock and unused withdrawals that leave the perimeter, or sum measured per-order issues less usable returns to the same stock. Do not apply both approaches to the same material. For each actual volatile substance s, determine available mass using as-used formulation and density evidence. Reconcile retention, closing holdover, captured waste and equipment residue, recovery and verified destruction before quantifying net emitted mass. Use measured net release when available and use the balance as a check. With incomplete speciation or fate record the gap and uncertainty. | cp_chemistry; cp_residuals; cp_conversion | separately supported as-used input, residual and net air masses by identity | epa-coating-records; fpl-adhesives-2021 |
| reconcile_electricity | workshop_ac | Attribute disjoint dedicated intervals to jobs. For hierarchical meters, subtract covered submeter quantities from the parent total before assigning the remaining shared load using measured causal drivers and disclosing uncertainty. Match extraction, ventilation, conditioning and integral subcontract data without overlapping coverage. | cp_utilities; cp_conversion | attributable electricity in kWh by job or shared pool | jrc-ilcd-2010; savino-acoustic-build |
| reconcile_bending_and_pins | Aluminium foil and bridge pin reconciliation | Reconcile each actual identified foil lot and bridge pin article opening stock and receipts to net issue, usable returns, installation, retained or discarded stock, and final physical handoff. Use measured issue less usable returns for the matched order with stock cutoff reconciliation. For shared reusable foil, allocate any physical new foil consumption once across evidenced jobs using supported use or another causal driver. Retain foil loops and same-job reissues as internal movements. Exclude parts already included in a supplied assembly or produced from previously counted wood stock from individual new supply. Carry open orders and unresolved quantity differences forward without assigning a default use. | cp_bending_and_pins; cp_conversion; cp_residuals | Attributable foil and each issued pin article by actual use and destination | `savino-acoustic-build` |
| normalize_cohort | all inventory rows | Select matching closed build records for the declared site, route and period. Assign actual raw quantities once, including prior-period effort for the same orders and allocated linked failure costs supported by evidence. Keep open work and unresolved failed attribution separate. For each supported exchange report attributable A_i / Q in the numerator unit per reference flow. With Q = 0 retain raw activity but issue no normalized factor. | first_accepted_count; reconcile_wood; reconcile_formulation; reconcile_electricity; cp_conversion; cp_residuals | one service item and supported per-item exchange quantities | unsd-cpc3-2025; jrc-ilcd-2010 |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_ownership | order applicability | Verify complete fabrication, fee and continuing customer title to principal inputs and complete output. Document provenance, actual species, material responsibility and substitutions by lot. | Signed customer and provider terms, invoice or fee record, issued bill of materials, lot and recipient receipts |
| dq_acceptance | live instrument and service count | Link the actual accepted configuration, recorded setup and play check, and custody release to the same order and instrument. Record instrument weight and date separately. | Checklists, instrument ID and approval, scale records and handback acknowledgement |
| dq_coverage | joined material balances and meter scope | Reconstruct the matching cohort from raw events and quantify missing records, sampling, uncertainty, balance residuals and allocation sensitivity. Trace opening and closing stocks, failed jobs, replacements and rework. | Journey through signed orders, shop travelers, time series, mass balance and reconciliation by cohort |
| dq_exchanges | unsupported identity, amounts or fate | Verify each represented identity and provenance. Distinguish observed absence, an estimate with documented applicability, and a gap. Quantitative ranges require matched site evidence. | Actual formulation, waste and control records, site measurement coverage and unresolved-gap inventory |

## 9. Validation Rules

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| v_eligible_order | applicability | Require evidence of a paid qualifying full-build order, prepared principal inputs, no installed electronics and continuing customer ownership of the inputs and output. Confirm separation from a finished article sale, repair or partial service. Require the same documented ownership and fee when a replacement or alternative principal set is used. Hold ambiguous contracts for evidence. | unsd-cpc3-2025; worland-ordering; wilborn-corkage; fay-own-tonewood |
| v_gate_and_denominator | completed_guitar_fabrication | Reproduce positive Q from source-linked first accepted handbacks. Match the specification, recorded playability and finished custody return. Duplicate records, rejected or cancelled projects, in-process guitar parts and failed builds cannot be counted as service output. The model result is one service item. | unsd-cpc3-2025; martin-first-setup |
| v_wood_mass | materials and residues | Reconcile actual tared input and output, moisture basis, customer versus provider inputs, offcuts, captured dust, donations or disposal and open or failed work. Audit representative lot evidence and judge differences against documented measurement uncertainty. A mixed residue or whole-instrument scale result does not by itself establish a species-specific wood mass. | fpl-moisture-2021; jrc-ilcd-2010 |
| v_bending_and_pins | Aluminium foil and bridge pin reconciliation | Match actual foil and pin supplier, species or grade to the linked order. Verify plant stock, retained or reused foil, installed pins and the documented waste receiver. Do not link another purchased article or treatment exchange for any amount already included in a supplied item or managed waste. | `savino-acoustic-build` |
| v_attribution | energy, formulation and release | Verify one-time assignment of separate meter intervals, treatment and custody transfers. Reconcile as-used formulations and actual collected residues to speciated releases, with documented conditions and uncertainty. Flag overlaps, missing chemistry and unknown fate. | epa-coating-records; jrc-ilcd-2010 |
| v_dataset_readiness | published dataset profile | Require each modeled exchange to have defensible identity, unit, quantity basis, provenance and applicable boundary. Review unresolved flow identities, missing measured values, control evidence or residual destinations before a data package is designated as suitable for downstream use. | jrc-ilcd-2010; unsd-cpc3-2025 |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Unit-process service inventory for a named outsourced first build from received prepared owner materials to first verified workshop handback. |
| downstream_use | Link the service to the customer's matching guitar production inventory with each attributable background chain represented once. Preserve physical custody exchanges separately. |
| allowed_use | Same named workshop or demonstrably equivalent setting, stock condition, ownership, declared guitar configuration and gate with documented representativeness. |
| excluded_use | Finished guitar cradle-to-grave results, provider-owned sales, guitar parts, repair, tuning or electronics installation, generic wood yields, play-life, quality ranking and comparative public claims without the applicable product study. |
| required_metadata | Site and timeframe, validated route and ownership evidence, principal set, supply geography and provenance, construction and finish, cohort and gate records, work in progress, allocation, measurement basis, delivery and waste interfaces and provenance. |
| required_quality_disclosure | Document actual material, control and energy coverage, residual destinations, uncertainty and missing identities or quantities. Available sources provide transaction and process evidence without transferable production ranges, default release factors or performance thresholds. |
| update_trigger | Change in contract or ownership, principal material set, instrument construction, workshop, stage boundary or chemicals, utilities, controls, residual fate or verified identity evidence. |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-2025 | official_guidance | [UN Statistics Division, CPC 3.0 Explanatory Notes, 30 June 2025, pp. 190, 470, 473 and 485](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf) | Goods for other stringed instruments and separate parts, maintenance and tuning services, ownership and fee conditions for outsourced manufacturing, and subclass for musical instrument manufacturing services. |
| unsd-hs-string-goods | official_guidance | [UN Statistics Division, HS 2017 subclass 920290](https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2089/920290) | Independently identifies the non-bowed guitar article under stringed musical instruments. Used as product terminology and goods context. |
| worland-ordering | literature | [Worland Custom Guitars, workshop FAQ](https://worlandguitars.com/info-ordering/faq/) and [custom acoustic ordering options](https://worlandguitars.com/info-ordering/custom-guitar-prices-options/) | First-party offer of building custom acoustic guitars with customer-provided wood sets. Supports route feasibility and the distinction between selecting and supplying stock. No verified qualifying job contract or quantitative inventory data. |
| wilborn-corkage | literature | [Wilborn Guitars, Pricing and Options, customer-supplied wood](https://www.wilbornguitars.com/options_prices/) | First-party intake, acceptance and added-fee terms for wood outside maker inventory. Terms do not alone establish an eligible separately billed build and continuing customer title. |
| fay-own-tonewood | literature | [Fay Guitars, FAQ, supplying your own wood](https://www.fayguitars.com/Guitars/faq.html) | First-party example of paid use of owner back and side sets, limits on owner supply and responsibility for replacement wood. Its exclusion of owner soundboards applies only to its own offer. |
| savino-acoustic-build | literature | [A. R. Savino Custom Built Guitars, The System of building custom Acoustic guitars](https://www.arsave.com/system.html) | First-party flat-top build. Back selection item 6 describes wood bridge pins, principally ebony or rosewood. Heat bending the sides describes aluminium foil. Establish exact material, use and fate from the actual order. |
| martin-first-setup | literature | [C. F. Martin, Stringing and Setup at the Martin Factory, 2024](https://www.martinguitar.com/blog-categories/from-the-factory/blog-080724-stringing-and-setup-at-the-martin-factory.html) | First-party documentation of first fitting, tuning and inspection. Supports the verification sequence without supplying acceptance limits for a workshop order. |
| fpl-moisture-2021 | handbook | [USDA Forest Products Laboratory Wood Handbook FPL-GTR-282, 2021, chapter 4](https://research.fs.usda.gov/treesearch/62243) | Moisture methods, dry wood basis and context for stock and loss comparison. |
| fpl-adhesives-2021 | handbook | [USDA Forest Products Laboratory Wood Handbook FPL-GTR-282, 2021, chapter 10](https://research.fs.usda.gov/treesearch/62250) | Wood adhesive formulation and bonding context for actual issue, application and residue records. |
| epa-coating-records | official_guidance | [US EPA Air Emissions Monitoring Knowledge Base, Compliant Low/No VOC/HAP Inks and Coatings, archived 2021](https://19january2021snapshot.epa.gov/air-emissions-monitoring-knowledge-base/monitoring-control-technique-compliant-lowno-vochap-inks-and_.html) | Formulation, solids, constituent and solvent use monitoring concepts. Example permit limits have no application as workshop thresholds or estimates. |
| ivo-steel-string-demo | literature | [Ivo Guitars, 2024 Acoustic No. 1 demonstration instrument](https://ivoguitars.rs/en/) | First-party documentation of an acoustic steel-string guitar with separate walnut fingerboard and bridge. Component evidence with no transaction or quantitative transfer. |
| hosco-fretwire | handbook | [Hosco, Parts Catalog 2025, nickel-silver fretwire](https://www.hosco.co.jp/en/wp-content/themes/hosco_en/dl/hosco-parts-catalog2025_s.pdf) | A supplier's example of the selected fretwire material. Actual alloy, profile and amount are determined from the job. |
| epa-wood-particulates | official_guidance | [US EPA AP-42 §10.9, Engineered Wood Products Manufacturing, §10.9.3](https://www.epa.gov/sites/default/files/2020-10/documents/c10s09.pdf) | Evidence of distinct captured dust and size-fraction air releases in wood sanding and cutting. No engineered-wood emission factor transfers to a guitar workshop. |
| jrc-ilcd-2010 | handbook | [European Commission JRC, ILCD Handbook General Guide, 2010, §§7.9.2–7.9.3](https://eplca.jrc.ec.europa.eu/uploads/ILCD-Handbook-General-guide-for-LCA-DETAILED-GUIDANCE-12March2010-ISBN-fin-v1.0-EN.pdf) | Subdivision and resolution of multifunctionality, including causal allocation of shared process inventory. |
