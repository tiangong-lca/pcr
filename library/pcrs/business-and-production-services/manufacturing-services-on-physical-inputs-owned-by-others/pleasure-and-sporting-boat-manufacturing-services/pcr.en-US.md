---
pcr_id: pcr.business-and-production-services.manufacturing-services-on-physical-inputs-owned-by-others.pleasure-and-sporting-boat-manufacturing-services
language: en-US
status: candidate
content_maturity: authored_methodology
sync_with: pcr.zh-CN.md
---

# Fee-based manufacture of a new recreational sailboat from a customer-owned plywood hull kit

## 1. Scope and Applicability

This PCR covers a workshop's separately charged first manufacture of one complete small, non-inflatable civilian recreational sailboat from an identified, previously acquired plywood hull kit. The same customer holds title to the principal physical inputs and resulting boat throughout the job. The workshop takes custody to do the work and records the first accepted complete handback at the workshop. Supplier or workshop provision of ancillary supplies is compatible with the scope when the customer retains title to the principal inputs and resulting boat. Record the actual component and supply configuration, including separately sourced equipment. [unsd-cpc3-2025, unsd-isic4-3012, unsd-cpc3-sailboat-goods]

CPC Division 88 covers outsourced manufacture on physical inputs owned by another party, with the service valued by its fee and the output owned by a party other than the provider. The pleasure and sporting boat manufacturing subclass refers to that Division 88 note. ISIC Rev. 4 class 3012 covers new sailboat manufacture and distinguishes maintenance, repair and alteration and separately made parts. CPC 3.0 lists the non-inflatable sailboat itself as a distinct good whether or not it has an auxiliary motor. This methodology covers a narrower plywood-kit route with sailing as its commissioned propulsion function. Separately supplied auxiliary motors, batteries and trailers have their own model boundaries. If their sale, installation or testing is inseparable from the commissioned workshop work and cannot be attributed separately, this PCR alone cannot represent the job. [unsd-cpc3-2025, unsd-isic4-3012, unsd-cpc3-sailboat-goods]

The owner of *Leilu* describes selecting and commissioning French & Webb to build the family's kit boat from a third-party CNC plywood kit. The buyer's first-launch account and the kit supplier identify the same completed new Jewell sailboat and yard. These public documents supply no same-order contract language identifying the title chain, itemized paid service invoice, or accepted workshop handback record. Scruffie Marine's historical kit price list separately invites enquiries for full or partial builds of a purchaser's kit. It is a different offering with no stated build charge or completed order and supplies no missing evidence for *Leilu*. Verify the paid service, continuous owner title and first complete release for every modeled job using the job records. [maineboats-leilu, woodenboat-leilu, chase-jewell-kit, scruffie-kit-prices-2016]

Exclude provider-owned boat sales, standalone kit or equipment supply, seller-stock substitution for the principal hull kit, unfinished hull handbacks, work on an existing boat, self-build, standalone design and technical assistance, commercial or military craft, inflatable boats, and molded composite-hull manufacture. Exclude separate offsite delivery, launch, navigation, use and end of life. This PCR governs environmental inventory and evidence. It establishes no design, fabrication, acceptance-test or navigation procedures and makes no performance claim.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.manufacturing-services-on-physical-inputs-owned-by-others.pleasure-and-sporting-boat-manufacturing-services |
| classification_refs | CPC 3.0 Pleasure and sporting boat manufacturing services, narrower scope. The manifest records the classification reference. |
| covered_products | First manufacture of a complete small non-inflatable civilian recreational sailboat from the customer's previously acquired and identified plywood hull kit, for a distinct fee through first accepted workshop handback. |
| excluded_products | Own-account boat sales, principal kit substitution by seller stock, standalone kits or equipment, partial hulls, work on existing boats, self-build, standalone design or assistance, molded composite-hull builds, and delivery, launch and use. |
| representative_product | The first complete workshop build of a small recreational sailing boat using pre-cut customer-owned plywood hull panels and a declared outfit schedule. |
| production_route | Intake and custody verification, job-attributed hull work and outfit integration, finishing and documented checks with attributable pre-release rework, followed by first accepted release. |
| market_state | New, complete sailboat accepted at the workshop gate, with continuous customer title and a separately identifiable paid workshop conversion. |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | One complete fee-based first manufacture of a small non-inflatable recreational sailboat from a customer's already owned plywood hull kit. |
| How much | One workshop service for one uniquely identified new sailboat at first complete acceptance. |
| How well | Match the agreed hull and outfit scope, verify the as-released boat identity and completion record, close unresolved pre-release holds and retain evidence of accepted release to the owner or authorized recipient. |
| How long or cycle | From documented kit intake into workshop custody through the first complete accepted workshop release, including attributable checks and pre-release rework. Fee evidence qualifies counting retrospectively. There is no use duration. |
| reference_flow_link | plywood_sailboat_build_service |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Fee-based first manufacture service for a complete customer-owned recreational plywood sailboat |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | item |
| Required qualifiers | job and kit lot and boat IDs, workshop and matched reporting period, pre-intake ownership of principal physical inputs and continuing title to the boat, distinct paid conversion fee, actual hull dimensions and plywood and outfit configuration, separate equipment scope, first complete acceptance and workshop custody release, work-in-progress and rework dispositions, utility and material coverage, waste destinations and unresolved inventory evidence |

The accepted service is counted. Report the completed boat's separate physical custody transfer on its actual net mass basis with a declared included configuration. A standalone fee dataset and a linked goods dataset must make this distinction explicit.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| accepted_count | plywood_sailboat_build_service | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` | item | Count the first complete accepted workshop release once per unique boat with verified paid conversion and continuous customer title. A part-build release, deposit, invoice, repeated check, later pickup or launch does not independently qualify. |
| custody_mass | Physical goods, consumables and residues | Mass | kg | Record net measured input, stock, transfer and residue mass, including tare, material condition and measurement uncertainty. Specify the as-released configuration and exclude the trailer, packaging and independently reported equipment from the transfer mass. Never impute kilograms from a boat count or a catalog weight. |
| electricity_basis | workshop_grid_electricity_in | Energy | kWh, MJ | Reconcile original metered kWh and time coverage. Convert to MJ once using 1 kWh = 3.6 MJ only where required, and retain the original unit and measurement record. |
| normalization_basis | All non-reference inventory rows | Declared row property | row unit | Divide the matched attributable numerator for each atomic exchange by the positive number of qualifying first accepted services in the same site, route, and release cohort. Keep monetary fees, work time and boat mass out of the denominator. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | One workshop receives an identified, previously customer-owned, unassembled plywood hull kit and records any declared principal components separately at intake. |
| starting_condition_role | foreground_boundary |
| product_classification_scope | Fee-based first manufacture of a complete recreational plywood sailboat on customer-owned principal inputs. The completed sailboat is a physical good under continuous customer title. |
| recursive_input_rule | Record job staging, reissue and rework within the same order or through a documented receiving order. Carry quantities and attributable burdens once, including across reporting periods. Stop product recursion at the documented input condition and model upstream plywood or kit manufacture independently. |
| upstream_dataset_requirement | The fee dataset tracks customer-owned inputs and their physical handback in a custody schedule. In a linked complete boat model, attach upstream owner materials, their actual losses and inbound movements once and add the workshop service once. Include upstream production of operator-consumed supplies and utilities in the workshop model and treatment of workshop-managed waste once. Transfer responsibility for waste or stock given back to the owner with its measured quantity and fate evidence so linked models can assign subsequent treatment once. |
| disclosure | Declare the fee and title evidence, site, kit and outfit scope, first release date, linked waste destinations, incomplete work, allocations, and measurement and identity gaps. |

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| b_kit_title | sailboat_workshop | Match pre-intake kit acquisition and title evidence, an itemized build order, physical custody receipts, and continuity of customer title through the finished boat to the same job. Include intake checks, staging and onsite movements attributable to this service. Hold cases where the kit or resulting boat transfers to provider ownership or ownership cannot be verified. | unsd-cpc3-2025, maineboats-leilu, scruffie-kit-prices-2016 |
| b_release | plywood_sailboat_build_service | Include attributable plywood hull work, outfitting, finishing, workshop utilities, checks and pre-release rework under the declared contract. End at first complete workshop handback, or at documented accepted release into the owner's or authorized recipient's custody at the workshop. Require a matched signed acceptance or equivalent release record and a distinct paid conversion record. A launch record may corroborate a complete boat, but cannot establish this gate. Exclude separate transport, launch and use. | unsd-cpc3-2025, woodenboat-leilu, chase-jewell-kit |
| b_residue_fates | sailboat_workshop | Track clean before-coating wood waste, composite residue, coating-bearing scrap and discarded liquids separately. Distinguish retained stock or customer returns, each verified waste transfer, and each evidenced release to an environmental compartment. For waste generated before release and removed later, retain the originating job or documented pool and link the first verified disposition without extending the service gate. A retained quantity with unknown fate stays open. | us-epa-sector-r, ghg-protocol-product-2011 |
| b_material_route | sailboat_workshop | Determine whether plywood is the principal hull structure using the declared intake and as-built records. Record solid wood, plywood, resin and any reinforcement separately, even in reinforced plywood builds. A molded glass-fibre composite hull without the specified customer-owned plywood structure lies outside this route. For optional supplies and controls use actual job records. | chase-jewell-kit, us-epa-sector-r |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| sailboat_workshop | Customer-owned plywood kit conversion through first accepted workshop release | required | At a declared workshop with linked title, intake, activity, release and residual records. Keep intake, hull work, outfit work, finishing, checks and rework identifiable in workshop records. | foreground | plywood_sailboat_build_service |

### Process: Customer-owned plywood kit conversion through first accepted workshop release (`sailboat_workshop`)

The cards define individual candidate exchanges. Record each additional actual component, supply, energy carrier, packaging material, residual or elementary emission on its own verified flow. A finished sail, timber spar or fastener already in a separately measured incoming assembly stays within that assembly. Use separate rows when components are supplied independently. Use formulation and phase-specific identities for finishing supplies and wastes. Track extraction filters, compound-specific air losses or liquid discharges separately if they occur, with a measured or defended basis and receiving compartment. Captured waste is a managed transfer. Separate any evidenced uncollected release and avoid counting it as both waste and emission. Evidence of absence and missing observation are different states. Public descriptions provide no transferable quantitative ranges or release factors for this route.

#### Inputs

##### Product flows

###### Pre-cut marine plywood hull panel (`plywood_hull_panels_in`)

Record separate net mass by panel lot, material grade and moisture condition. Exclude packaging and non-plywood contents from this amount.

- Selected flow: Pre-cut marine plywood hull panel
- Flow property / unit: Mass / kg
- Amount rule: Attributable quantity A_i / Q for the matched accepted service cohort
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: chase-jewell-kit

###### Solid spruce spar stock (`solid_wood_spar_stock_in`)

Use this card if the workshop takes separately identifiable solid spruce stock for the declared sail outfit. Record net mass and ownership. Record a finished spar or a different species on its own identity.

- Selected flow: Solid spruce spar stock
- Flow property / unit: Mass / kg
- Amount rule: Attributable quantity A_i / Q for the matched accepted service cohort
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: chase-jewell-kit

###### Unmixed epoxy resin component (`epoxy_resin_in`)

When issued, record the identified resin component by batch and net used mass. Trace unused returns and distinguish cured residue from liquid residue.

- Selected flow: Unmixed epoxy resin component
- Flow property / unit: Mass / kg
- Amount rule: Attributable quantity A_i / Q for the matched accepted service cohort
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: chase-jewell-kit

###### Amine epoxy hardener (`epoxy_hardener_in`)

Use this specific exchange only if the supplier record identifies an amine hardener. Record net used mass separately from the resin and use the actual hardener identity otherwise.

- Selected flow: Amine epoxy hardener
- Flow property / unit: Mass / kg
- Amount rule: Attributable quantity A_i / Q for the matched accepted service cohort
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: chase-jewell-kit

###### Woven E-glass fabric (`glass_reinforcement_in`)

If this reinforcement is recorded, retain its actual type, supplier identity and net mass apart from wood and epoxy. Absence of an observed glass-fibre input is never evidence that an unknown hull is plywood.

- Selected flow: Woven E-glass fabric
- Flow property / unit: Mass / kg
- Amount rule: Attributable quantity A_i / Q for the matched accepted service cohort
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: chase-jewell-kit, us-epa-sector-r

###### Stainless-steel wood screw (`stainless_wood_screw_in`)

Record only separately issued stainless-steel wood screws and their net mass. Distinguish another metal or fastener form and avoid duplication with incorporated hardware received as one component.

- Selected flow: Stainless-steel wood screw
- Flow property / unit: Mass / kg
- Amount rule: Attributable quantity A_i / Q for the matched accepted service cohort
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: chase-jewell-kit

###### Finished woven-polyester sail (`woven_polyester_sail_in`)

Record each separately received finished sail of this material on the actual item and net mass schedule, preserving custody. Use a separate flow if sail material or supply form differs.

- Selected flow: Finished woven-polyester sail
- Flow property / unit: Mass / kg
- Amount rule: Attributable quantity A_i / Q for the matched accepted service cohort
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: woodenboat-leilu, chase-jewell-kit

###### Waterborne acrylic topcoat (`acrylic_topcoat_in`)

Use this optional exchange only for a confirmed waterborne acrylic topcoat. Record formulation and net quantity from actual job issues, returns and waste. Report distinctly identified coating supplies separately.

- Selected flow: Waterborne acrylic topcoat
- Flow property / unit: Mass / kg
- Amount rule: Attributable quantity A_i / Q for the matched accepted service cohort
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: us-epa-sector-r

###### Grid electricity (`workshop_grid_electricity_in`)

Record actual delivered grid electricity. Separate dedicated meters from attributable central extraction, lighting or electric conditioning through validated submeter or circuit records. Onsite generation and purchased heat or fuel use separate exchanges if present.

- Selected flow: Grid electricity
- Flow property / unit: Energy / kWh
- Amount rule: Attributable quantity A_i / Q for the matched accepted service cohort
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: ghg-protocol-product-2011

#### Outputs

##### Product flows

###### Fee-based first manufacture service for a complete customer-owned recreational plywood sailboat (`plywood_sailboat_build_service`)

Record one service for the qualifying first accepted complete workshop release of one uniquely identified new boat with the distinct paid conversion verified.

- Selected flow: Fee-based first manufacture service for a complete customer-owned recreational plywood sailboat
- Flow property / unit: Number of items / item
- Amount rule: 1 item
- Value mode: Fixed value (`fixed_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: unsd-cpc3-2025, woodenboat-leilu

###### Complete recreational plywood sailboat (`accepted_sailboat_transfer`)

Record the boat's net physical handback mass with matched identity and configuration. This is a custody transfer under continuing customer ownership.

- Selected flow: Complete recreational plywood sailboat
- Flow property / unit: Mass / kg
- Amount rule: Attributable quantity A_i / Q for the matched accepted service cohort
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: unsd-cpc3-sailboat-goods, woodenboat-leilu

###### Unused marine plywood hull panel (`unused_plywood_return`)

Only record returned unused material that is documented as stock of remaining usable panel, linked to the owner and job. Distinguish it from discarded plywood offcuts.

- Selected flow: Unused marine plywood hull panel
- Flow property / unit: Mass / kg
- Amount rule: Attributable quantity A_i / Q for the matched accepted service cohort
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: chase-jewell-kit, ghg-protocol-product-2011

##### Waste flows

###### Uncoated marine plywood offcut waste (`clean_plywood_offcut`)

Weigh segregated discarded plywood offcuts before finishing. Keep usable customer returns, solid timber offcuts and resin-bearing waste separately measured.

- Selected flow: Uncoated marine plywood offcut waste
- Flow property / unit: Mass / kg
- Amount rule: Attributable quantity A_i / Q for the matched accepted service cohort
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: chase-jewell-kit, us-epa-sector-r

###### Captured uncoated plywood dust waste (`clean_plywood_dust`)

Use a tared segregated transfer record for dust leaving as captured waste. If dust is combined with another material in actual collection, handle the measured mixture as its own waste and disclose unmeasured fractions. Keep any separately measured outdoor discharge and site stock distinct.

- Selected flow: Captured uncoated plywood dust waste
- Flow property / unit: Mass / kg
- Amount rule: Attributable quantity A_i / Q for the matched accepted service cohort
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: us-epa-sector-r

###### Uncoated solid spruce offcut waste (`solid_spruce_offcut`)

Record segregated scraps from separately identified spruce stock when discarded. Link actual first disposition to the originating material and job.

- Selected flow: Uncoated solid spruce offcut waste
- Flow property / unit: Mass / kg
- Amount rule: Attributable quantity A_i / Q for the matched accepted service cohort
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: chase-jewell-kit, us-epa-sector-r

###### Discarded cured epoxy residue (`cured_epoxy_waste`)

Record segregated cured epoxy when discarded and keep it distinct from chemically different residues, uncured liquids and glass-containing composites.

- Selected flow: Discarded cured epoxy residue
- Flow property / unit: Mass / kg
- Amount rule: Attributable quantity A_i / Q for the matched accepted service cohort
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: chase-jewell-kit, us-epa-sector-r

###### Separately transferred uncured unmixed epoxy resin waste (`uncured_epoxy_resin_waste`)

Apply only to actual uncured resin independently identified and weighed as a separate waste transferred to a recorded receiver. Verify formulation against the issued component. Stock retained or returned for use remains custody. A mixed batch, spent cleaning liquid and cured residue have distinct fates.

- Selected flow: Discarded uncured unmixed epoxy resin
- Flow property / unit: Mass / kg
- Amount rule: Attributable net mass of the separately measured waste transfer divided by Q.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_finish_dust_and_waste`
- Sources: `west-system-epoxy-states`; `system-three-epoxy-disposition`; `us-epa-sector-r`

###### Separately transferred unused unmixed amine hardener waste (`uncured_epoxy_hardener_waste`)

Apply only to actual discarded unmixed amine epoxy hardener identified against the issued material and verified separate handoff. Measure the net transfer. Keep usable material, mixed batches and cleanup residues on their actual distinct pathways.

- Selected flow: Discarded unmixed amine epoxy hardener
- Flow property / unit: Mass / kg
- Amount rule: Attributable net mass of the separately measured waste transfer divided by Q.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_finish_dust_and_waste`
- Sources: `west-system-epoxy-states`; `system-three-epoxy-disposition`; `us-epa-sector-r`

###### Separately managed spent cleaning liquid from epoxy work (`epoxy_cleanup_liquid_waste`)

Apply only to an independently weighed cleanup liquid actually transferred to a documented treatment recipient. Verify the actual cleaning medium and the constituents or observed mixture at handoff. Keep acrylic cleanup and retained stock separate. If a mixed stream is transferred once, use that verified identity and net mass without also adding the same component masses. Do not infer a generic solvent or a discharge from liquid handling.

- Selected flow: Spent cleaning liquid from epoxy work
- Flow property / unit: Mass / kg
- Amount rule: Attributable net measured separate managed transfer divided by Q.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_finish_dust_and_waste`
- Sources: `west-system-epoxy-states`; `system-three-epoxy-disposition`; `us-epa-sector-r`

###### Captured glass-fibre epoxy composite sanding dust waste (`glass_epoxy_dust`)

Use only for identified glass-fibre epoxy composite dust separately captured from finishing or rework and weighed at the actual waste handoff. Retain the intake-to-waste material link and first waste receiver. Keep retained collector stock and independently measured outdoor release distinct.

- Selected flow: Captured glass-fibre epoxy composite sanding dust waste
- Flow property / unit: Mass / kg
- Amount rule: Attributable quantity A_i / Q for the matched accepted service cohort
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: us-epa-sector-r

###### Acrylic-coated plywood rework scrap (`coated_plywood_rework_waste`)

Where identifiable, weigh this discarded coated plywood separately from clean offcuts and composite sanding dust. Link the recorded coating and destination to capture distinct handling.

- Selected flow: Acrylic-coated plywood rework scrap
- Flow property / unit: Mass / kg
- Amount rule: Attributable quantity A_i / Q for the matched accepted service cohort
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: us-epa-sector-r

###### Discarded waterborne acrylic coating liquid (`liquid_acrylic_coating_waste`)

If present, use its net measured mass, formulation and actual receiver. Keep separately identified cleaning solutions and cured coating residue on their own rows. A waste liquid collected for treatment is recorded as managed waste at handoff.

- Selected flow: Discarded waterborne acrylic coating liquid
- Flow property / unit: Mass / kg
- Amount rule: Attributable quantity A_i / Q for the matched accepted service cohort
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: us-epa-sector-r

##### Elementary flows

###### Filterable PM10 from verified uncoated wood machining released to outdoor air (`uncoated_wood_pm10_air`)

Use where direct outlet monitoring attributes a filterable PM10 fraction to actual cutting, shaping or sanding of the identified uncoated plywood or solid spruce. Retain the exact substrate and operation in the source record. Keep measured capture and worker exposure separate. Leave shared outlet composition unresolved when the wood fraction cannot be independently attributed.

- Selected flow: Filterable PM10 from uncoated wood machining to air
- Flow property / unit: Mass / kg
- Amount rule: Measured actual outdoor filterable PM10 mass attributable to covered uncoated wood activities divided by Q.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_finish_dust_and_waste`
- Sources: `osha-wood-dust`; `epa-method-201a`

###### Filterable PM10 from verified glass-fibre epoxy sanding released to outdoor air (`glass_epoxy_sanding_pm10_air`)

Use where direct outlet monitoring attributes filterable PM10 to actual sanding of a cured glass-fibre epoxy surface in the covered work. Confirm the observed substrate and operating interval. When sanding also abrades wood, paint or another layer, assign only independently measured contributions. Particle counts and aggregate composite properties cannot establish PM10 mass or separate glass-fibre mass.

- Selected flow: Filterable PM10 from cured glass-fibre epoxy sanding to air
- Flow property / unit: Mass / kg
- Amount rule: Measured actual outdoor filterable PM10 mass attributable to the verified composite sanding divided by Q.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_finish_dust_and_waste`
- Sources: `jensen-epoxy-sanding-2015`; `epa-method-201a`

Record any independently observed mixed uncured epoxy or another cleanup residue by its verified formulation and actual transfer or release state. Keep named coating or cleaning releases conditional on evidence of both the substance and its measured environmental outlet.

## 7. Allocation and Co-product Handling

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| a_direct_attribution | sailboat_workshop | Subdivide metered circuits and physical stock or job records first. For irreducible shared extraction, electric conditioning or lighting, reconcile each meter interval and use measured load-state demand and observed elapsed duty per active job for demand-driven loads, or logged occupied bay-area time for demonstrably area-driven loads in a comparable zone. Record coincident work, standby and the unrelated share. Report unresolved amounts and sensitivity if a defensible physical driver is unavailable. Count central utility supply and submetered use once. Do not allocate by fee, nominal boat mass, or labor hours alone. | ghg-protocol-product-2011 |
| a_rework | sailboat_workshop | Keep repeat work and checks before acceptance with the originating job. Trace any reused part or job transfer and move the associated material burden once. Keep pending or failed work out of the accepted count. If demonstrated causal losses belong to the represented production route, attribute them to the resulting accepted job or in a closed homogeneous cohort loss pool with its own documented attribution and sensitivity. Disclose abandoned jobs and unallocated losses with their burdens separately. | ghg-protocol-product-2011 |
| a_custody | sailboat_workshop | The fee service is the sole quantitative reference. Completed boat, unused customer stock and retained customer offcuts are custody transfers, never co-products sold by the workshop. Record any genuinely recovered material quantity and destination, and disclose its accounting model separately. A scrap price, waste ownership transfer or presumed recyclability cannot justify a credit. Prevent duplicate treatment when responsibility for customer residuals moves to the owner. | unsd-cpc3-2025, ghg-protocol-product-2011 |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_job_release | sailboat_workshop | Eligibility and accepted services | Order, receipt and release ledger | Job, kit lot and boat IDs, owner, title chain, receipt dates, fee line and payment evidence, declared build scope, hold closures, release site/date, accepting recipient | Match the prior kit ownership record and receipts to the contract, distinct settled conversion fee, signed or equivalent acceptance and workshop custody handback; reconcile unique boat identity | item | Each receipt, fee confirmation and release | Every job from intake to first qualifying release with fees verified before dataset closure | Declared workshop and its documented client handoff | Count only one qualifying first complete release per boat in the cohort | Linked contract, title and receipt evidence, invoice/payment and signed or equivalent release record |
| cp_material_custody | sailboat_workshop | Physical inventory and stored stock | Job issue and calibrated weighing ledger | Material identity/lot, supply role and owner, gross, tare, net mass, moisture/state, issues, installed scope, stock returns, WIP, transfer date | Check kit list and job issues, weigh identifiable quantities and actual as-released boat configuration with suitable verified equipment, record returned panels, retained stock and configuration adjustments | kg | At receipt, issue, stock closing, return and complete handback | Opening and closing stock/WIP plus all job movements feeding accepted cohort | Intake, workshop storage and outgoing custody | Separate material, ownership and disposition by job, retain tare and condition and carry stock-across-period links | Checked scale records, kit receipt, configuration summary and transfer trace |
| cp_shop_energy | sailboat_workshop | Workshop electricity and shared loads | Meter and equipment activity ledger | Meter/circuit ID, supply and site, interval start/end, reading and native unit, concurrent jobs, load state, measured demand, operating duty, bay occupancy | Read dedicated metering or checked submeters for machines and controls; match building service records and document separately measured or allocated shared extraction, conditioning and lighting | kWh | Each metered interval and documented activity change | All intervals contributing to represented job work, including attributable rework or surveillance checks | Served circuits and comparable bay zones at the declared workshop | Direct attribution first; reconcile shared interval remainder and physical attribution without overlap | Meter scope and calibration checks, circuit map, observed activity and demand evidence |
| cp_finish_rework | sailboat_workshop | Finishing supplies and corrective work | Batch, issue and rework ledger | Job and operation, reason/status of rework, input batch and formulation, issued and returned quantities, embedded or discarded weight, relevant meter intervals and waste IDs | Match actual supplier identifiers and material safety information to issue and return weights, attributable work and recorded cancellation or hold closure; record resin and reinforcement separately | kg for material quantities | Each issue, return and corrective operation | Intake through first release including records inherited from traced work in progress | Hull, outfit and finishing areas within workshop | Attribute quantities by the actual operation and cohort, maintaining the originating job and any documented transfer | Issue tickets, formulation records, scale verification and closure or transfer record |
| cp_residual_fate | sailboat_workshop | Residuals and environmental release | Waste, transfer and emission ledger | Waste or emitted substance identity, origin and material state, gross/tare/net, containment or compartment, recipient, onsite stock change, treatment evidence, measurement or factor and uncertainty | Weigh segregated waste using verified tare, match manifests and customer returns; document direct environmental releases with representative measurement or composition-and-recovery evidence | kg by distinct stream or emitted substance | Each generation/transfer and each measured or documented release interval | Service-generation period and first verified disposition for each resulting stream | Declared workshop and documented first receiving party or receiving compartment | Assign by job or justified closed pool; segregate capture, actual discharge, retention and unresolved fate | Waste tags and signed receipts, measurement basis and absence evidence or declared gap |
| cp_finish_dust_and_waste | sailboat_workshop | Captured wood or glass-epoxy particulate, actual outdoor PM10 and uncured component or cleanup waste | Job, finish, collector, monitoring and waste ledger | Boat/job, operation, actual material lot and layer, formulation, capture/bypass/recirculation state, outlet and receiving medium, sampling method and size fraction, concentration basis, flow or discharge volume, timestamps, detection limits and background or other sources, residue state and composition, scale and tare, actual receiving facility | Link covered work to separate collection, stock balance, verified waste handoff and final measured environmental outlet. Distinguish disjoint material activities or independently verified shares at a shared outlet. Track composition, missing observations and independent waste mass. | kg, mg/m3 and compatible m3 | Each separate transfer and source monitoring interval | Matched service cohort, source operating periods and observed coverage | Declared workshop, first waste receiver and documented outdoor outlet | per reference flow | Matched work and supply records, sample and outlet basis, attributable source evidence, transfer and scale records |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| count_releases | plywood_sailboat_build_service | Q is the number of unique new boats with the required site, intake provenance, continuous customer title, paid conversion, and first accepted complete workshop release in the reporting cohort. Check duplicates by boat ID even if multiple work orders or invoices exist. If Q is zero or unsupported, do not produce per-service quantities. | cp_job_release | Positive qualifying service count Q in item | unsd-cpc3-2025, woodenboat-leilu |
| reconcile_materials | Physical custody and material accounting | By job and material reconcile opening stock and WIP plus physical receipts against documented installed or transferred stock, unused returns, waste, evidenced emissions and closing stock or WIP. Record internal reissues as movements. Use equivalent material states or account for moisture change, curing and other transformations with their evidence. For shop-owned stock use net issues to the job after actual restocking, without deducting or duplicating discarded waste. Disclose unexplained differences and uncertainty; a difference is not an emission factor. | cp_material_custody, cp_finish_rework, cp_residual_fate | Matched material ledger, separate custody transfers and unexplained balance in kg | chase-jewell-kit, us-epa-sector-r, ghg-protocol-product-2011 |
| allocate_electricity | workshop_grid_electricity_in | Combine non-overlapping direct kWh and justified shares of the applicable shared meter remainder. For each interval multiply that remainder by the documented job driver divided by the sum of drivers for all represented jobs and other eligible demands in that interval. Use state-specific power times logged duty or applicable occupied bay-area time as determined by a_direct_attribution. Reconcile total attribution plus unrelated, idle and unresolved shares to the meter. | cp_shop_energy, cp_job_release | Attributable cohort electricity in kWh and separate balance of shared load | ghg-protocol-product-2011 |
| close_residual_accounts | Managed residuals and releases by material | Reconcile generated plus opening retained amounts to transfers by observed recipient, evidenced direct releases and closing retained quantities on a consistent basis. When an air or liquid amount is derived, retain substance identity, measured or documented composition and separately accounted capture or recovery. Unknown differences, streams and destinations remain explicitly unresolved. | cp_residual_fate, cp_finish_rework | Attributable managed streams and separately evidenced elementary releases by actual unit | us-epa-sector-r, ghg-protocol-product-2011 |
| calculate_finish_outlets | Eligible captured and uncured wastes plus uncoated_wood_pm10_air and glass_epoxy_sanding_pm10_air | Determine each separate transfer as actual gross mass less matched tare. For each identified outlet contribution use measured discharged filterable PM10 mass or multiply compatible concentration by discharged air volume for the represented interval and convert mg to kg. Verify net source attribution and background, bypass and control coverage without subtracting measured capture again from a post-control measurement. Keep wood and composite contributions disjoint. An unresolved mixed measurement may be retained once as the evidenced aggregate where its identity and attribution are supported. Report an original and a derived total only as the same inventory quantity. Do not derive a mass from indoor dust, an assumed formulation, fiber counts or missing balances. | cp_finish_dust_and_waste, cp_finish_rework, cp_residual_fate | Attributable kg of disjoint transfers and outdoor quantities before normalization, plus coverage gaps | us-epa-sector-r, osha-wood-dust, jensen-epoxy-sanding-2015, epa-method-201a, west-system-epoxy-states |
| normalize_service_exchanges | All non-reference inventory rows | For each atomic exchange sum the reconciled attributable quantity A_i for the selected site, route and matched acceptance cohort and divide by Q once. Include attributable pre-release rework and documented pooled losses once. Carry unfinished jobs and their amounts to the eventual matched cohort. Keep the actual numerator unit and physical custody quantities separate from the service count. | count_releases, reconcile_materials, allocate_electricity, close_residual_accounts, calculate_finish_outlets, cp_finish_rework | A_i / Q per reference flow in each declared row unit | unsd-cpc3-2025, ghg-protocol-product-2011 |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_gate | Reference service and accepted cohort | Verify every counted order from distinct paid service, pre-existing kit ownership, continuous title and linked accepted workshop release, with scope, holds and physical boat ID reconciled. | cp_job_release input records and duplicate/hold reconciliation |
| dq_material | Intake, residuals and acceptance transfer | Preserve physical state, composition or grade, tare and verified measurement spread. Reconcile returns, retained stocks and material movements without averaging clean wood with epoxy-bearing or coated stock. Disclose absent or missing balances. | cp_material_custody, cp_finish_rework and reconciled mass balances |
| dq_electricity | Direct and shared measured energy | Reconcile temporally matched electricity, the meter coverage and causal allocation evidence. Disclose missing intervals, idle and unrelated loads and sensitivity to material allocations. | cp_shop_energy interval logs, checked sums and disclosure |
| dq_residue | Waste, transfer and elementary emissions | Distinguish measured capture and recipient evidence from atmospheric or aqueous releases. Record composition, receiving medium, uncertainty, storage and unresolved destinations. | cp_residual_fate tagged receipts and emissions evidence |
| dq_coverage | Dataset coverage and comparability | State site and reporting period, configuration and batch coverage, unmatched and excluded orders, measurement limits, and unresolved exchange identities. A missing material record counts as a gap unless absence is independently evidenced. | Cohort reconciliation, routes and scope declarations, retained identity decisions and data coverage assessment |

## 9. Validation Rules

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| v_gate | plywood_sailboat_build_service | Confirm the job links prior customer-owned plywood input, paid conversion and continuous client title with the unique new boat's first accepted complete workshop handback. Reject evidence consisting only of a kit invoice, a fee quotation, workshop-completion claim, launch event or owner-supplied design. | unsd-cpc3-2025, maineboats-leilu, woodenboat-leilu, scruffie-kit-prices-2016 |
| v_custody | accepted_sailboat_transfer | Confirm separate physical mass and identity, give the boat's accepted configuration, test intake and disposition reconciliation, and verify that owner goods and assigned waste treatment are linked only once. Assess any material imbalance against the recorded state and measurement uncertainty. | unsd-cpc3-sailboat-goods, us-epa-sector-r, ghg-protocol-product-2011 |
| v_matched_inventory | Normalized inventory | Recompute Q, sample exchange amounts and shared meter shares from retained records. Test time, job and site coverage, conversions, work-in-progress and retry accounting. Report material missing data, unknown flow identities and unknown waste destinations as incomplete. A zero requires evidenced absence. | ghg-protocol-product-2011, us-epa-sector-r |
| v_claim | Dataset applicability | Require the intake route and first-release state to match before applying results. Exclude sales of boats, repair, standalone kit supply, self-build, unrelated equipment work and post-gate services from the claim. A workshop inventory establishes no design approval, operational performance or complete product life-cycle result. | unsd-cpc3-2025, unsd-isic4-3012, ghg-protocol-product-2011 |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Workshop gate-to-gate inventory per first accepted fee-based customer-owned plywood-sailboat manufacturing service. |
| downstream_use | Link to an otherwise compatible complete-boat study using the declared workshop boundary and separate ownership and material-custody evidence. |
| allowed_use | Compare workshop conversion inventories for matched scope, title, hull route, outfit, acceptance point and attribution with disclosed data coverage. |
| excluded_use | Product sale, repair, self-build, standalone kit supply, certification, industrial composite manufacture, transport, launch, navigation, use and whole-life boat results. |
| required_metadata | Workshop and period, intake and release scope, traceable job and boat identity, customer title and fee evidence, configuration and equipment exclusions, normalized inventory and custody schedule, Q, measurement and allocation boundaries, first waste destinations and open WIP. |
| required_quality_disclosure | State completeness by cluster, known omissions, unknown identities and receiver evidence, measured versus allocated utility shares, mass-balance and measurement uncertainty, treatment of rejected and open work, and separation of customer inputs from operation supplies. |
| update_trigger | Revised contract/title or gate, different hull or outfit route, substantial utility or measurement changes, different residual handling or unresolved identities/quantities later evidenced. |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-2025 | official_guidance | [UNSD, CPC Version 3.0 Explanatory Notes, PDF pp. 473 and 484](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf) | Service fee, ownership, outsourced manufacture and pleasure/sporting boat service scope. |
| unsd-isic4-3012 | official_guidance | [UNSD, ISIC Rev. 4, class 3012](https://unstats.un.org/unsd/classifications/Econ/Detail/EN/27/3012) | Sailboat manufacture and separation of repairs, alterations and separately made parts. |
| unsd-cpc3-sailboat-goods | official_guidance | [UNSD, CPC Version 3.0 Structure, physical goods subclass 49410](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Structure_30Jun2025.csv) | Distinct goods identity for non-inflatable sailboats with or without auxiliary motors. |
| maineboats-leilu | literature | [Art Paine, French & Webb: Leilu, Maine Boats, Homes & Harbors no. 128, buyer interview](https://maineboats.com/print/issue-128/leilu) | Named customer's selection of an independent yard to build from a third-party plywood kit. No public fee or title evidence. |
| woodenboat-leilu | literature | [WoodenBoat, Leilu, first-launch record dated August 10, 2013](https://woodenboat.com/boat-launchings/leilu) | Completed first boat, hull kit and yard identity. Separate from acceptance at the workshop. |
| chase-jewell-kit | handbook | [Chase Small Craft, Jewell kit description and first build](https://www.chase-small-craft.com/jewell) | Same completed yard build, separate kit packages and evidence of the physical plywood, timber and resin material families. |
| scruffie-kit-prices-2016 | handbook | [Scruffie Marine, December 2016 kit price list, first-page build enquiry](https://www.scruffie.com/pdf/kit-prices-2016.pdf) | A separate historical commercial full or partial kit-building offering. Quoted kit prices do not establish a build fee or a completed order. |
| us-epa-sector-r | official_guidance | [U.S. EPA, industrial stormwater fact sheet for ship and boat building or repair yards, Tables 1–2](https://www.epa.gov/sites/default/files/2015-10/documents/sector_r_shipbuilding.pdf) | Occurrence and separation of dust, coating, solids and liquid waste in site accounting. No permit thresholds, operating measures or quantities carried over. |
| osha-wood-dust | official_guidance | [OSHA Woodworking eTool, Wood Dust](https://www.osha.gov/etools/woodworking/production/wood-dust) | Wood machining, sanding and local exhaust illustrate generation versus capture. No site outdoor mass. |
| jensen-epoxy-sanding-2015 | literature | [Jensen et al., Abrasive Treatment of Carbon and Glass Fibre-Reinforced Epoxy-Composites, 2015](https://orbit.dtu.dk/en/publications/exposure-assessment-of-particulate-matter-from-abrasive-treatment/) | Field study of glass-epoxy abrasion, particle sizing and local capture. Workplace observations supply no outdoor PM10 mass for the studied workshop route. |
| epa-method-201a | official_guidance | [US EPA Method 201A](https://www.epa.gov/sites/production/files/2019-08/documents/method_201a_0.pdf#page=1) | §§1–3 give an example of aerodynamic sizing and filterable PM10 mass measurement at a stationary outlet. |
| west-system-epoxy-states | handbook | [WEST SYSTEM User Manual, §§2.2–2.3](https://www.westsystem.com/app/uploads/2025/06/English-WEST-SYSTEM-User-Manual-March-2025-Low-res.pdf#page=4) | Distinguishes separately issued components, uncured mixed epoxy, cleanup and cured waste states. |
| system-three-epoxy-disposition | handbook | [System Three, Unmixed Epoxy Resin and Hardener Waste](https://support.systemthree.com/hc/en-us/articles/360047571094-How-do-I-properly-dispose-of-unmixed-Resin-Part-A-or-Hardener-Part-B) | Documents managed chemical-waste disposition of individual discarded component liquids; local treatment must be verified. |
| ghg-protocol-product-2011 | standard | [WRI and WBCSD, Product Life Cycle Accounting and Reporting Standard, chapters 7–10](https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf) | Boundary definition, primary record quality, subdivision and physical allocation principles adapted to the fee-based workshop service. |
