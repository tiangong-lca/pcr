---
pcr_id: pcr.business-and-production-services.manufacturing-services-on-physical-inputs-owned-by-others.clay-building-material-manufacturing-services
language: en-US
status: candidate
sync_with: pcr.zh-CN.md
---

# Toll manufacture of unglazed fired-clay building bricks

## 1. Scope and Applicability

Use this PCR for separately billed factory conversion of one grade of prepared clay supplied by the customer into one declared grade of ordinary, non-refractory, unglazed fired-clay building brick for masonry. At receipt the material is prepared unfired clay, with any existing constituent and moisture condition declared. The customer retains title to the principal clay, work in process and bricks through the first authorized release of the conforming, cooled lot. Use the executed order and title provisions, distinct processing invoice line, segregated stock and lot records, and signed release together. Possession of clay, an order calling itself tolling, or an invoice for brick supply alone does not establish applicability.

CPC Division 88 treats manufacturing on others' physical inputs as a service valued by its fee, with the output outside the provider's ownership. The clay building material manufacturing service subclass refers to that note. ISIC Rev. 4 class 2392 includes ordinary structural non-refractory clay bricks and also includes other clay products. This PCR covers the defined brick route only. Exclude merchant manufacture and brick sales, refractory brick, concrete brick, unburnt brick, paving units, tile, pipe and sanitaryware, applied glaze, engobe or other surface coatings, stand-alone drying or firing of formed ware, sorting or repacking already fired products, and downstream installation. Exclude orders with untraceably pooled owner clay or brick.

The Australian Competition and Consumer Commission records existing commercial clay brick toll manufacturing and supply arrangements in Queensland and New South Wales. The Gujarat State Tax bulletin and the Indian Press Information Bureau's industry factsheet independently describe historical clay brick job work as a service in commercial practice. These sources do not establish the title, fee, lot grade or measurement for any order modelled here. The manufacturer declaration and the environmental references substantiate brick conversion stages and measurement needs. Apply the actual site's records for all amounts and the contract's own acceptance criteria.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.manufacturing-services-on-physical-inputs-owned-by-others.clay-building-material-manufacturing-services |
| classification_refs | See the manifest and canonical classification mapping for the narrower relation and linked decision. |
| covered_products | Separately billed factory conversion of segregated prepared clay of one owner-supplied grade into one grade of ordinary unglazed, non-refractory fired-clay building brick. |
| excluded_products | Merchant product sales, refractory or unburnt brick, concrete brick, tile, pavers, pipes, sanitaryware, applied coatings, stand-alone firing, repacking and installation. |
| representative_product | Service completing a customer-owned conforming lot of bare, cooled, fired-clay masonry bricks at first authorized factory release. |
| production_route | Prepared clay receipt, any in-scope final conditioning, forming, drying, firing and cooling, inspection and first qualifying release. |
| market_state | Processing fee earned on conversion with continuing customer title. The physical brick lot is released for collection. |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Complete the qualifying toll conversion from one segregated owner-supplied prepared-clay grade to one conforming declared grade of factory-fired unglazed clay masonry brick. |
| How much | Conversion service attributable to 1 kg net mass of conforming bare, cooled brick at first authorized factory release. |
| How well | Meet the documented grade, geometry, surface condition and other contracted masonry-unit acceptance criteria, with traceable inspection or test evidence valid for the lot. |
| How long or cycle | One matched execution from documented receipt through first authorized release of the conforming fired lot. Record actual lot times and all attributable passes. |
| reference_flow_link | `reference_product` |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Toll manufacturing service for unglazed fired-clay building bricks |
| Reference flow property | Mass `93a60a56-a3c8-11da-a746-0800200b9a66` |
| Reference unit group | Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` |
| Reference unit | kg |
| Required qualifiers | plant and period; executed order and distinct conversion fee; continuous customer title to clay and work in process and bricks; prepared feed grade and incoming moisture basis and traceable lots; unglazed brick grade and geometry and declared acceptance criteria; forming route and dryer and kiln and fuel or electrical route; matched cohort and unique signed first release; calibrated net as-released mass and tare; stock history and residual destinations; custody handoff and upstream holder; verified native service flow compatibility before binding |

Document each required qualifier in dataset metadata, process notes or the reference flow comment. Use the measured brick mass to quantify the processing service. Record owner material movements separately from the single service output. Verify a native service flow and its compatibility with the stated mass property and kg before binding the quantitative reference.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| reference_mass | reference_product | Mass `93a60a56-a3c8-11da-a746-0800200b9a66` | kg | Weigh the eligible cooled lot on a calibrated scale at the stated release condition. Deduct the actual tare for pallets, kiln furniture and packaging. Preserve lot counts for reconciliation. Exclude holds, rejects and destroyed samples. Nominal brick weights, invoiced counts and shipped masses cannot substitute for a net release measurement. |
| material_condition | prepared_clay, unused_clay_return, green_reject, fired_reject, brick_custody_return, captured_dust | Mass `93a60a56-a3c8-11da-a746-0800200b9a66` | kg | Keep as-weighed net mass and condition, including representative wet-basis free moisture for wet clay, green stock and comparable rejects. Compare only like conditions or apply a documented moisture conversion. Where site water is measured in m3, retain that inventory unit and document the condition-specific density used to calculate added water mass for stock reconciliation. Keep as-released fired mass as measured and account independently for water and firing transformation in stock checks. |
| electricity_energy | forming_electricity, kiln_electricity, release_electricity | Energy `f6811440-ee37-11de-8a39-0800200c9a66` | MJ | Quantify metered electrical energy. Preserve raw kWh and convert once using 1 kWh = 3.6 MJ. Reconcile overlapping meters and identify consumption by source. Verify the actual supply and native flow property and unit before binding a native exchange. If the native field uses Net calorific value, require a verified mapping that preserves metered electrical energy and retains the native property identity. |
| gas_energy | kiln_natural_gas | Energy `f6811440-ee37-11de-8a39-0800200c9a66` | MJ | Where pipeline natural gas is used, quantify total consumed fuel energy. Retain metered volume, conditions, correction and the supplier's calorific value for the period. Multiply corrected volume by the calorific value at matching reference conditions. Declare whether the energy uses a gross (higher heating value) or net (lower heating value) basis. Reconcile against supplier energy on the same documented basis and count the carrier once. Before binding a native exchange, verify the flow property, unit and calorific basis. A native Net calorific value field requires the net basis. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | One identified grade of prepared unfired clay received at the factory in segregated customer-owned lots under the executed conversion order. |
| starting_condition_role | Physical custody receipt at the foreground boundary. Upstream clay burdens stay in the customer product model. |
| product_classification_scope | Manufacturing service for one ordinary unglazed fired-clay masonry brick grade under continuous customer ownership and a distinct conversion fee. |
| recursive_input_rule | Preserve supplier preparation in the customer feed model and track eligible returned same-order material internally. Do not use the current processing service as its own input. |
| upstream_dataset_requirement | Use compatible actual utility and material providers and the verified external treatment route for provider residuals. Account for extraction, external feed preparation and inbound clay freight once in the customer brick system. |
| disclosure | Record the site, executed order and period, lot chain, title, accepted grade and release condition, meter and allocation basis, retained stock, residual destinations and upstream responsibility. |

### Boundary rules

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| service_gate | order and production lot | Start at documented factory custody receipt of prepared clay. Include order handling and storage, any final conditioning under the order, forming, drying, firing, cooling, inspection and net weighing through first authorized conforming release. Include attributable start-up, idle, clean-up, rework and handling of residues even when final disposition paperwork follows release. Record later custody handover with the original ID without extending the production gate into packing, post-release storage, shipping or installation. | `unsd-cpc-3-0-2025`, `wienerberger-kingsbury-epd`, `epa-brick-ap42-1997` |
| custody_separation | prepared clay and finished bricks | Keep the eligible owner's feed, in-process stock and finished bricks traceable through every split and merge confined to that owner's grade and order. Treat receipt and return as custody movements. If the native graph cannot preserve customer ownership and upstream responsibility, retain those movements in a linked physical ledger. The service graph has one reference output and no sale or co-product credit for the returned bricks. | `unsd-cpc-3-0-2025`, `accc-clay-brick-toll-2014` |
| release_disposition | conforming release, holds and failures | Join clay issues and green lots to dryer and kiln cohorts and the documented release decision. Match grade, dimensions, surface condition and the contracted tests, for example strength or water absorption where specified. Use a lot test or a traceable factory-control record valid for that lot. Record pending, rejected or destructively tested ware and all retry or treatment burdens separately from conforming output. | `wienerberger-kingsbury-epd`, `epa-brick-ap42-1997` |
| environmental_gates | utilities, emissions and residues | Record actual delivered electricity, each fuel and process water as separate provider inputs. Track transfers of recovered kiln heat as internal use. Record each independently supported direct release after controls separately from captured matter and offsite treatment. Site-metered use, emissions and residual destination take precedence over industry examples. | `epa-brick-ap42-1997`, `jrc-ceramic-bref-2007` |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| receipt_form | Segregated receipt, conditioning and forming | required | Documented prepared-clay receipt through the identified green-lot handoff, including actual conditioning and cleanup. | Owner stock custody, forming and green-lot attribution | per 1 kg reference flow |
| dry_fire_cool | Drying, firing and cooling | required | Traceable green lot enters thermal processing and leaves as identified cooled fired ware, including failures and repeat passes. | Thermal conversion, metered energy and plant releases | per 1 kg reference flow |
| inspect_release | Inspection and first authorized release | required | Match cooled fired ware to grade, acceptance, net weighing and documented fate. | Quality disposition and delivery of the service | per 1 kg reference flow |

Use actual retrospective site records to populate applicable exchanges. Where a confirmed additional carrier, auxiliary input, air species or residue occurs, write one atomic row for that exchange with the actual basis and provider, medium or destination. Pending native bindings remain explicit. An exchange can be marked absent only with supporting site evidence. Formulation, equipment operation settings and site-independent quantity assumptions are outside this accounting method.

### Process: Segregated receipt, conditioning and forming (`receipt_form`)

#### Inputs

##### Product flows

###### Prepared non-refractory building-brick clay (`prepared_clay`)

The prepared clay enters the provider’s custody in an identifiable segregated lot.

- Selected flow: Prepared non-refractory building-brick clay
- Flow property / unit: Mass / kg
- Amount rule: At receipt weigh net wet customer clay and retain its grade, lot and free-moisture evidence. This is an owner custody receipt with customer-side upstream burdens.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `unsd-cpc-3-0-2025`

###### Mains water for clay conditioning (`conditioning_water`)

This input is new mains water entering the conditioned body.

- Selected flow: Mains water for clay conditioning
- Flow property / unit: Volume / m3
- Amount rule: If the order actually uses mains water for final conditioning, use metered volume. Keep moisture carried in with the clay and any internally reused water in distinct ledger accounts.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `jrc-ceramic-bref-2007`

###### Grid electricity for forming (`forming_electricity`)

Use the electricity circuits serving the order at the receiving and forming stages.

- Selected flow: Grid electricity for forming
- Flow property / unit: Energy / MJ
- Amount rule: Where used, calculate the grid electricity from non-overlapping measurements of custody handling, conditioning and forming and their attributable auxiliaries and cleanup.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `epa-brick-ap42-1997`

#### Outputs

##### Product flows

###### Unused prepared building-brick clay (`unused_clay_return`)

Unused clay can remain in custody or return to its owner without completing conversion.

- Selected flow: Unused prepared building-brick clay
- Flow property / unit: Mass / kg
- Amount rule: When unused stock is returned physically, weigh and identify the returned clay at its actual moisture condition. Keep clay still in custody in closing stock.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `unsd-cpc-3-0-2025`

##### Waste flows

###### Discarded unfired clay brick bodies (`green_reject`)

Unfired waste retains a different moisture and processing state from fired waste.

- Selected flow: Discarded unfired clay brick bodies
- Flow property / unit: Mass / kg
- Amount rule: Where unfired rejects leave as waste, record net weight, moisture condition and treatment destination. Material approved for return to the same ordered body stays in the internal rework ledger.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `jrc-ceramic-bref-2007`

##### Elementary flows

###### Particulate matter PM10 released to air from forming (`forming_pm10`)

The relevant boundary is the release from forming and its attributable handling.

- Selected flow: Particulate matter PM10 released to air from forming
- Flow property / unit: Mass / kg
- Amount rule: Use representative monitoring or justified site estimates of the actual released PM10 fraction after controls. Keep captured dust separate and avoid overlap with total suspended particulate reporting.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `epa-brick-ap42-1997`

### Process: Drying, firing and cooling (`dry_fire_cool`)

#### Inputs

##### Product flows

###### Pipeline natural gas for drying and firing (`kiln_natural_gas`)

Apply the supply and firing rules in Section 8. Retain the matched kiln gas supply separately from actual fired activity and documented noncombustion losses.

- Selected flow: Pipeline natural gas for drying and firing
- Flow property / unit: Energy / MJ
- Amount rule: Where pipeline natural gas is used, calculate consumed energy for the matched thermal equipment from metered energy or corrected volume and matched calorific value, on the declared gross or net basis. Account for fuel supply and direct plant releases separately.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `epa-brick-ap42-1997`

###### Grid electricity for drying, firing and cooling (`kiln_electricity`)

Thermal stage electricity includes the attributable operation of installed auxiliary and control equipment.

- Selected flow: Grid electricity for drying, firing and cooling
- Flow property / unit: Energy / MJ
- Amount rule: Where used, calculate grid electricity for the relevant dryer, kiln, cooling, fans and control systems with non-overlapping source meters. Recovered heat transferred from the kiln to the dryer remains an internal transfer.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `jrc-ceramic-bref-2007`

#### Outputs

##### Waste flows

###### Discarded dry mineral filter dust (`captured_dust`)

Use this waste row for collected dry mineral dust removed from the thermal control equipment.

- Selected flow: Discarded dry mineral filter dust
- Flow property / unit: Mass / kg
- Amount rule: If dry mineral dust captured in thermal air controls leaves for treatment, weigh it and verify the actual destination. Dust returned to the same manufacturing cohort is an internal movement.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `epa-brick-ap42-1997`

##### Elementary flows

###### Fossil carbon dioxide from thermal operations to air (`kiln_co2`)

Use only the fossil component established by measurements or supported actual fuel carbon and oxidation evidence. Keep any documented fossil organic carbon in the feed separate from fossil fuel attribution in the source ledger. Exclude independently identified mineral carbonate or biogenic carbon dioxide.

- Selected flow: Fossil carbon dioxide from thermal operations to air
- Flow property / unit: Mass / kg
- Amount rule: Attributable emitted mass per 1 kg reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol: `cp_kiln_species`
- Sources: `epa-brick-ap42-1997`; `ipcc-stationary-combustion-2006`

###### Carbon dioxide from clay-body carbonate decomposition to air (`kiln_mineral_co2`)

Use only when the actual bodies contain mineral carbonates and evidence supports decomposition in the declared kiln operation. Quantify the attributable process release separately from fuel and organic feed emissions. Use a compatible native representation for the evidenced mineral origin and do not relabel it as burning fossil fuel or as biogenic.

- Selected flow: Carbon dioxide from clay-body carbonate decomposition to air
- Flow property / unit: Mass / kg
- Amount rule: Attributable emitted mass per 1 kg reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol: `cp_kiln_species`
- Sources: `epa-brick-ap42-1997`; `ipcc-carbonate-process-2006`

###### Biogenic carbon dioxide from brick thermal operations to air (`kiln_biogenic_co2`)

Include only the portion supported by actual biogenic carbon provenance and attributable release. Verify the relevant constituent and conversion evidence. Do not classify all organic matter in clay as biogenic or use a stack total as the measured biogenic amount.

- Selected flow: Biogenic carbon dioxide from brick thermal operations to air
- Flow property / unit: Mass / kg
- Amount rule: Attributable emitted mass per 1 kg reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol: `cp_kiln_species`
- Sources: `epa-brick-ap42-1997`; `ipcc-stationary-combustion-2006`

###### Carbon monoxide released to air from thermal operations (`kiln_co`)

The actual thermal source and exhaust destination qualify this species.

- Selected flow: Carbon monoxide released to air from thermal operations
- Flow property / unit: Mass / kg
- Amount rule: Where applicable, use site-verified carbon monoxide release for the matched operating and control conditions.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `epa-brick-ap42-1997`

###### Sulfur dioxide released to air from thermal operations (`kiln_so2`)

The relevant thermal outlet is downstream of any installed treatment.

- Selected flow: Sulfur dioxide released to air from thermal operations
- Flow property / unit: Mass / kg
- Amount rule: Where applicable, use a measured or site-supported sulfur dioxide mass after controls. Keep fuel and raw-body sources distinguishable where the source evidence permits.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `epa-brick-ap42-1997`

###### Kiln nitrogen oxides to air as NO2 equivalent (`kiln_nox`)

Use verified thermal-operation NOx reported as NO2-equivalent mass. Record the original method and convention and convert independently measured species only with documented compatible evidence. Keep NOx aggregates separate from species mass where the same constituents are already covered, and from nitrous oxide.

- Selected flow: Kiln nitrogen oxides to air as NO2 equivalent
- Flow property / unit: Mass / kg
- Amount rule: Attributable emitted mass per 1 kg reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol: `cp_kiln_species`
- Sources: `epa-brick-ap42-1997`; `epa-natural-gas-ap42`

###### Methane from natural gas firing to air (`kiln_ch4`)

Use for substantiated methane from actual gas firing. Include burner exhaust methane during matched start-up or shutdown firing when covered by evidence. Do not include separate upstream supply losses or site purges in combustion emissions. Match measurement or factor to the fuel, device and operating state.

- Selected flow: Methane from natural gas firing to air
- Flow property / unit: Mass / kg
- Amount rule: Attributable emitted mass per 1 kg reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol: `cp_kiln_species`
- Sources: `epa-natural-gas-ap42`; `ipcc-stationary-combustion-2006`

###### Nitrous oxide from natural gas firing to air (`kiln_n2o`)

Use for substantiated nitrous oxide from actual gas firing. Match the test or applicable factor to installed equipment, duty and controls. A total nitrogen oxides result, including one expressed as NO2 equivalent, provides no N2O quantity.

- Selected flow: Nitrous oxide from natural gas firing to air
- Flow property / unit: Mass / kg
- Amount rule: Attributable emitted mass per 1 kg reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol: `cp_kiln_species`
- Sources: `epa-natural-gas-ap42`; `ipcc-stationary-combustion-2006`

###### Hydrogen chloride from thermal operations to air (`kiln_hcl`)

Use only for an independently evidenced post-control air release of HCl from the actual clay-body heating operation. Require a representative HCl-specific stack test or documented site-specific calculation with identified chlorine source and applicable controls. Total feed chlorine, captured chloride, and total halides are not emitted HCl mass.

- Selected flow: Hydrogen chloride from thermal operations to air
- Flow property / unit: Mass / kg
- Amount rule: Attributable emitted mass per 1 kg reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol: `cp_kiln_species`
- Sources: `epa-brick-ap42-1997`

###### Hydrogen fluoride released to air from thermal operations (`kiln_hf`)

Use molecularly resolved evidence for this source and outlet.

- Selected flow: Hydrogen fluoride released to air from thermal operations
- Flow property / unit: Mass / kg
- Amount rule: Use this row only for confirmed molecular hydrogen fluoride at the recorded reporting basis. A total fluoride or fluorine-as-element result alone cannot identify this molecule.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `epa-brick-ap42-1997`

###### Particulate matter PM10 released to air from thermal operations (`kiln_pm10`)

This row represents released thermal-source particulate on the stated PM10 basis.

- Selected flow: Particulate matter PM10 released to air from thermal operations
- Flow property / unit: Mass / kg
- Amount rule: Where applicable, calculate the actual emitted fraction after controls with a consistent sampling basis. Keep the capture stream distinct and do not double count this fraction within a measured total.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `epa-brick-ap42-1997`

### Process: Inspection and first authorized release (`inspect_release`)

#### Inputs

##### Product flows

###### Grid electricity for inspection and release (`release_electricity`)

This circuit boundary covers activities required for the qualifying acceptance gate.

- Selected flow: Grid electricity for inspection and release
- Flow property / unit: Energy / MJ
- Amount rule: Where used, attribute measured electricity to the relevant grading, required testing, net weighing and handling before release. Resolve overlapping feeder meters.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `wienerberger-kingsbury-epd`

#### Outputs

##### Product flows

###### Toll manufacturing service for unglazed fired-clay building bricks (`reference_product`)

The independent conversion service is delivered when the conforming order cohort is first authorized for release. Normalize the cohort using its unique first-release net mass of bare, cooled bricks.

- Selected flow: Toll manufacturing service for unglazed fired-clay building bricks
- Flow property / unit: Mass / kg
- Amount rule: 1 kg
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `unsd-cpc-3-0-2025`

###### Fired brick (`brick_custody_return`)

The resulting brick moves out of the provider’s custody under continuing customer title.

- Selected flow: Fired brick `aedc2027-2154-4b0e-95fd-9baeb46d4153`
- Flow property / unit: Mass / kg
- Amount rule: Retain the corresponding physical customer-owned brick handoff and actual net mass in the linked custody ledger. The native physical identity describes fired brick after forming and cooling. Bind it only for the verified unglazed ordinary grade in a representation that preserves custody and adds no second quantitative reference, market output or environmental burden.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol: `cp_release`
- Sources: `unsd-cpc-3-0-2025`

##### Waste flows

###### Discarded fired clay building bricks (`fired_reject`)

Fired ware removed before qualifying release has a separate disposal or recovery history.

- Selected flow: Discarded fired clay building bricks
- Flow property / unit: Mass / kg
- Amount rule: Record discarded fired rejects by net mass at the stated condition and documented treatment destination. For external recycling as waste, identify the actual receiving treatment and mass separately from disposal. Keep approved on-site rework in the internal ledger and record destructive samples as a separately tracked fate, with their own exchange if distinct.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `jrc-ceramic-bref-2007`

## 7. Allocation and Co-product Handling

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| assign_order_load | dedicated resources and runs | Subdivide by operation and meter before allocation. Assign dedicated meter readings, material issues, source releases and receipt-based waste treatment to the order. Keep attributable set-up, start-up, hot holding, failed runs, rework, shutdown and cleaning in the matched cohort. Leave stock carried across periods with its attributable unnormalized burden vector. | `jrc-ilcd-detailed-2010`, `epa-brick-ap42-1997` |
| allocate_measured_pool | shared equipment and shared releases | Define each residual load pool and its measured interval after deducting direct submeter totals. Prefer a measured causal driver, such as line-specific electricity or measured thermal demand. Where justified against site load data for comparable runs, use occupied carrier area multiplied by time for a shared continuous kiln service pool. Include all jobs drawing on that pool, including own-account jobs and failed ware. Document the basis for unattributed idle load and the effect of plausible alternative drivers on material results. If causal allocation cannot be supported, the dataset is incomplete. | `jrc-ilcd-detailed-2010`, `jrc-ceramic-bref-2007` |
| distinguish_fates | customer returns and process residuals | Document separately the authorized within-order reuse of eligible rejects, inventory held, unused clay or finished bricks returned under custody, offsite treatment, and deliberate recovery production. Cancel internal return once on consolidation. Link external recycling of a waste to its actual treatment and provider with the disclosed study convention. Do not assign automatic avoided-product credits. An independently valued secondary output calls for a study-specific multifunctionality assessment outside this single-service profile. | `unsd-cpc-3-0-2025`, `jrc-ilcd-detailed-2010`, `jrc-ceramic-bref-2007` |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_order_mass | receipt_form | Continuous title, separate fee and material custody | order_and_stock_ledger | owner and title terms; executed order; fee line; prepared clay grade and moisture; scale and tare; separate lot IDs; receipt, issue, green transfer, reuse and return events; opening and closing raw and WIP stock by condition | Join the signed order and invoices to factory goods receipt, segregation logs, net scale weights, representative moisture samples and lot movement records. Reconcile receipts, net returns and transferred lots across period cuts. | kg and wet-basis moisture fraction | each material movement and period cut, representative moisture sampling for each compared condition | documented receipt through release or other disposition of the matched lots | raw, forming and WIP stock positions and linked order ledger | Match by order, identified grade and lot, conserve parent and child lots, and eliminate only internal duplication. | signed contract, fee evidence, custody and stock records, traceable scales and sampling |
| cp_form | receipt_form | Conditioning, forming and green-stock use | forming_meter_and_material_log | linked clay and green batch; additions by material; water volume and basis; electricity interval; forming equipment and load driver; green scrap net weight, condition, fate and cleanup | Match meters and issue records to the handling and forming windows. Trace separately recorded additions and scrap and retain actual condition and disposition. | kg, m3, kWh, MJ | each work order event and meter interval | receipt through green-lot exit, including attributable setup and cleanup | relevant forming equipment, grids, water branches and collection points | Sum independent meter increments and track each actual material or residue as a distinct stream. | scale and meter calibration, supplier data, job time and scrap records |
| cp_thermal | dry_fire_cool | Drying, firing and cooling resources and mass states | thermal_meter_and_wip_register | equipment and linked green, dried and cooled fired lot IDs and net weights; free-moisture evidence; dated electricity and fuel total or gas volume and conditions; supplier calorific value and basis; time windows; controls and internal heat recovery; physically documented pool drivers | Join lot and WIP histories to submeters, stock changes, fuel statements and monitored operating periods. Retain time of start, hold, failure, repeat and cleanup attributable to the order. | kg, m3, kWh, MJ, h | each linked lot transfer and meter interval, calorific data by supplier period | from green input through cooled fired output with attributable operating and idle windows | dryers, kilns, cooling and controls serving the measured pool | Reconcile parent and child meters and fuel totals on the same period; preserve mass by state; match only evidenced shared totals and exclude internally recovered heat from purchased energy. | traceable time joins, meter coverage and calibration, supplier volume and energy basis, stock and scale histories |
| cp_release | inspect_release | Accepted service, physical custody return and residue dispositions | inspection_scale_and_fate_register | order and fired lot; grade and acceptance criterion; inspection results and the approval timestamp; gross and measured tare; first release ID; net custody return and handover ID; rejects, holds, samples, cleanup, electricity and actual residue destination | Join the signed release and factory control record to calibrated scale evidence and corresponding custody handoff. Retain separate event records and treatment documentation for other dispositions. Use each eligible first release once and sum actual waste treatment and attributable inspection loads independently. Retain later custody return by its original identifier. | kg, kWh, MJ | each release, disposition and meter interval | cooled fired lot through first release; linked custodial handover and attributable treatment documentation | inspection line, release point, scales and residual tracking sites | per 1 kg reference flow | traceable QC decision, scale and tare records, signed handoff, metering and receiving documents |
| cp_kiln_species | dry_fire_cool | Kiln fuel activity and emission coverage | Burner, fuel and outlet coverage register | Asset; meter and interval; fuel state and corrected quantity; ignition, firing, low fire and shutdown logs; unused gas fates; fuel specification and origin; heating-value basis; feed lot and composition where relevant; stack source and controls; sampled species, original gas basis, concentration and volume or validated mass; factor applicability and background process boundary | Link metering to actual fuel-fired intervals and retain test, instrument and coverage records. Document fuel and feed at the same operations and assign shared quantities only with causal evidence. | kg of emitted substance, original fuel units, MJ and hours where used | By operating interval and representative monitoring window | Matched thermal campaign through startup, operation, shutdown and attributable rework | Actual dryer/kiln, defined burner, treatment and discharge points | per 1 kg reference flow | Meter and operating records, laboratory or verified source evidence, coverage and factor source readback |
| cp_air | dry_fire_cool | Direct emissions and capture evidence | source_monitoring_register | source and controls; species or particle fraction; gas reference conditions, moisture and dilution basis; sample and gas volume intervals; measured masses or concentrations; analytical limits; carbon origin where evidenced; captured mass, fate and coverage | Use traceable testing, monitoring or documented site-specific calculations representative of the matched route. Record changes in controls and estimate coverage from documented equivalent states only. | kg with original test units retained | each test, monitoring period and removal | order-linked operating windows at applicable sources, with unmatched intervals and coverage limits disclosed | relevant forming, drying, firing, cooling and release sources and controls | Calculate by source, medium and species or physically defined fraction. Keep (nonoverlapping) emission estimates, capture and external fate records separate. | source tests, instrument and laboratory records, control configuration and waste transfer confirmation |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| compute_release_mass | reference_product | A is the sum of calibrated gross mass less measured tare for the eligible, unique first-release events in the matched cohort. Use net cooled bare brick mass at release, and require finite A > 0. Partial releases can be combined without overlap. A separately modelled partial release requires independently matched stock and burden records. | cp_order_mass, cp_release | A in kg as released | `wienerberger-kingsbury-epd` |
| reconcile_material | feed, WIP, brick and removed matter | At wet stages, where original records give wet-basis free-water fraction w, compute contained free water as measured wet net mass × w and free-water-excluded mass as measured wet net mass × (1 − w). Reconcile opening stock plus receipts and independent additions against closing stock, released ware, returned stock and externally removed material. Reconcile free water, measured or independently evidenced evaporation, and firing-related transformation losses on appropriate declared bases. For example, structural water release and feed mineral or organic mass changes require separate evidence where relevant. Link additions already included in measured mixture masses once. Keep the thermal change and any discrepancy separate from species-level air masses. Do not convert firing loss into a measured emission or presume constant dry mineral mass through firing. Retain material uncertainty and investigate discrepancies against documented scale, sampling and reconciliation uncertainty. | cp_order_mass, cp_form, cp_thermal, cp_release, cp_air | staged stock and process reconciliation with quantity basis and unresolved deviations | `epa-brick-ap42-1997`, `jrc-ceramic-bref-2007` |
| reconcile_cohort | stock and load across reporting periods | Match each order's feed, green, dry and fired lots to the unique release and link all attributable attempts. Preserve opening and closing unreleased stock in physical quantities and as inherited per-exchange burdens. Transfer opening burdens when released and carry closing burdens to the later cohort only once. Do not remove burden as closing stock for already first-released bricks still held on site. A failed order with no release supplies no normalized result, but its causally related rework or retry burdens stay with the eventual qualifying cohort when demonstrably matched. | cp_order_mass, cp_form, cp_thermal, cp_release | reconciled first-release cohort and matched burden amounts | `jrc-ilcd-detailed-2010`, `jrc-ceramic-bref-2007` |
| compute_shared_quantity | each shared load pool | Multiply the residual measured pool quantity by the order's measured or justified physical driver divided by the sum of the same driver's values for all users in the same interval. Use a positive denominator and reconcile the allocated shares to the pool total. Add any directly attributable quantity once. | cp_form, cp_thermal, cp_release, cp_air | cohort-attributed nonoverlapping quantities by exchange | `jrc-ilcd-detailed-2010` |
| compute_air_mass | each emitted species or fraction | Use independently supported emitted mass where available. Otherwise sum compatible concentration × exhaust volume from matching periods with explicit units and common gas, moisture and reporting conditions, retaining justified site-specific extrapolation and uncertainty. Treat established capture as a separate managed material. Preserve analytical non-detect and unmeasured quantities distinctly from supported zero and do not infer molecular quantities from total NOx, total fluorides or other group measurements alone. | cp_thermal, cp_air | mass by actual released species or nonoverlapping particulate fraction, control boundary and coverage | `epa-brick-ap42-1997`, `jrc-ceramic-bref-2007` |
| calc_active_kiln_fuel | Fired activity and supply coverage | Reconcile fuel supplied to each dryer or kiln by metered interval and burner state. Use the actual fuel fired as activity for combustion factors, including attributable ignition, low fire, hot holding and shutdown only while fuel is fired. Keep unburned purges, vents and supply leaks outside the combustion activity and account for their verified fate separately. Retain original fuel volume or mass, reference conditions, measured gas composition and carbon origin, and the matching net or gross heating value if converted to energy. When separately reporting foreground burner emissions, link fuel supply to the site inlet using a dataset that excludes the same combustion. If a compatible fuel-use dataset includes the operation, document exactly which device, intervals and exchanges it covers and omit duplicate foreground amounts for those emissions. Recovered heat is internal. | cp_thermal; cp_kiln_species | Matched fuel activity and supply or use coverage by asset and interval | `epa-brick-ap42-1997`; `epa-natural-gas-ap42`; `ipcc-stationary-combustion-2006` |
| calc_kiln_species_coverage | Additional kiln species and outlet coverage | Prefer validated post-control emitted mass for each species at the actual outlet. Otherwise multiply representative, compatible stack concentration by exhaust volume for the same interval after aligning units, gas reference conditions and wet/dry, oxygen or dilution basis. If measurement does not cover a combustion contribution, use actual fired activity multiplied by a documented applicable species-specific factor. Match fuel and burner or kiln design, duty, control and factor basis. Use kg per matching fuel unit or kg per energy unit with consistent net or gross basis. Apply source-specific uncertainty to extrapolated operation. Treat combined-stack mass as the total for its covered species and interval. Add separately estimated burner or feed contributions only for demonstrably uncovered sources or periods. Do not infer a release from material use, an unmatched factor, an unexplained balance, or a non-detect. Disclose applicable flows with missing coverage as unresolved. | cp_air; cp_kiln_species | Source- and interval-matched emitted mass in kg and uncovered amounts | `epa-brick-ap42-1997`; `epa-natural-gas-ap42`; `ipcc-stationary-combustion-2006` |
| calc_kiln_carbon_origin | Kiln carbon dioxide by origin | First identify fossil fuel, separately evidenced fossil organic feed, mineral carbonate and evidenced biogenic carbon sources on the same kiln and interval. Use valid origin-resolved observations or a supported carbon balance on the actual inputs, oxidation, retained carbon and other evidenced exits. Convert oxidized carbon mass to CO2 by the molar-mass ratio 44/12 when that is the calculation basis. For mineral feed use verified carbonate composition and reacted fraction or an equivalent site-specific balance that accounts for retained carbonate and removed solids. Compare all supported portions with any matched measured total and retain the unresolved component in the monitoring ledger. Report only the supported disjoint portions, never the combined total plus components. A measured total alone cannot assign origin. | cp_kiln_species; cp_air; cp_thermal | Separately supported carbon dioxide amounts by origin and unresolved stack coverage | `epa-brick-ap42-1997`; `ipcc-carbonate-process-2006`; `ipcc-stationary-combustion-2006` |
| normalize_service | all recorded exchanges | Divide each attributable external exchange amount by A to report its inventory coefficient per 1 kg reference flow. The service reference amount is 1 kg. Disclose independently normalized customer custody quantities separately from attributable exchanges in the service graph. | compute_release_mass, reconcile_material, reconcile_cohort, compute_shared_quantity, compute_air_mass | coefficients per 1 kg of service reference flow and separate custody quantities | `unsd-cpc-3-0-2025`, `jrc-ilcd-detailed-2010` |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| qa_order_gate | ownership and factory release | Confirm the distinct amount charged for conversion and uninterrupted owner title through the eligible conforming gate. Require lot traceability, eligible grade, actual inspection, unique release and calibrated positive net mass. | Executed title and fee records, goods and WIP ledgers, grade and factory control records, scale calibration and release authorization. |
| qa_mass_basis | stock states, loss and residuals | Preserve measured net quantities and conditions by stage, representative free-moisture measurements where needed, physical residual and fate by lot, and separate evidence for transformations. Declare uncertainty and investigate material deviations before dataset use. | Wet, dry and fired state records, representative sampling and measurement basis, stock and reconciliation records, waste receipts. |
| qa_energy_allocation | utility resources and shared activities | Record source and period of each resource, overlap checks, supplier gas basis and causal allocation variables. Retain evidence for relevant idle and failed use and verify shares against measured totals. | Calibrated meters, supplier documentation, production and control logs, reconciliation and allocation workbook. |
| qa_air_fate | released species, non-detects and residue fate | Record control points, covered operating windows, representative analytics and rounding or detection limits. Track captured material, recycling and disposal by actual destinations, independent of direct releases. | Source-test and control records, coverage and uncertainty analysis, waste consignment and treatment confirmations. |

## 9. Validation Rules

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| validate_scope | ownership, fee and route | Reject application without proof of a distinct conversion fee, continuous customer ownership, segregated prepared clay from one grade, and first authorized release of conforming ordinary unglazed non-refractory fired brick of one grade. The activity ends at that factory quality gate. Do not substitute a commodity sale, custody label, or tax category for evidence of the actual order. | `unsd-cpc-3-0-2025`, `unsd-isic-2392`, `accc-clay-brick-toll-2014`, `gujarat-clay-brick-job-work-2022` |
| validate_reference | quantity and cohort | Require one service reference output of 1 kg with a unique positive finite net released mass A for normalization. Verify tare, condition and lot links. Exclude repeat acceptance, dispatch, holds, rejects and destroyed test pieces from A while retaining their attributable burdens. | `wienerberger-kingsbury-epd`, `jrc-ilcd-detailed-2010` |
| verify_kiln_source_coverage | Kiln emissions and source boundary | Check device and interval coverage, fuel fired versus separately evidenced noncombustion fates, test or factor applicability and unit conversion. Verify combined exhaust and fuel supply/use linkage without duplication. Keep unresolved origin or release coverage visible. | `epa-brick-ap42-1997`; `epa-natural-gas-ap42`; `ipcc-stationary-combustion-2006` |
| validate_inventory | measured resources and balance | Verify common cohort matching, wet and fired states, utility conversions and shares, actual air media and species or fractions, residual fates and finite nonnegative amounts in the declared directions. Document verified absences separately from missing values. If material balance, causal assignment or coverage remains unresolved, the inventory is incomplete. No universal numeric yield, energy, loss or emission range qualifies a dataset. | `epa-brick-ap42-1997`, `jrc-ceramic-bref-2007`, `jrc-ilcd-detailed-2010` |
| validate_binding | native flow and provider | Before using native exchanges, verify each applied flow's identity, compatible property and unit and relevant provider or receiving medium. Require a dedicated valid service identity compatible with the verified mass property and kg. Keep unresolved identities open and preserve custody separately. The qualified physical brick identity cannot serve as the service reference. | `unsd-cpc-3-0-2025`, `jrc-ilcd-detailed-2010` |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | secondary_dataset or background_dataset for a documented comparable toll manufacturing service after ownership, compatibility and inventory checks. |
| downstream_use | Link the qualified conversion service once in a compatible customer product model. Include the owner-side clay extraction and preparation and inbound transport once. |
| allowed_use | One verified prepared grade of customer-owned clay, corresponding ordinary unglazed non-refractory fired masonry-brick grade, comparable conversion route and first authorized conforming release basis. |
| excluded_use | Brick sale inventory, mix of grades, refractory or coated products, firing-only conversion, use or lifetime performance, installation or a tonne based on wet clay input. |
| required_metadata | Order and title evidence, liability for upstream clay, site and period, grade and segregated lot chain, acceptance, net mass and condition, process and fuel route, linked custody ledger and native compatibility. |
| required_quality_disclosure | Representativeness, meter and monitoring coverage, allocation drivers and sensitivity, quantified uncertainty or documented limitations, stock and mass state discrepancies, and actual residual fate and identity gaps. |
| update_trigger | Changes to title, fee boundary, prepared feed and brick grade, coating, route, fuels, control equipment, release gate, metering or treatment. |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc-3-0-2025 | official_guidance | UN Statistics Division, CPC Version 3.0 Explanatory Notes, 30 June 2025, pp. 473 and 479, https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf | Division ownership and fee criteria and the clay building material manufacturing service subclass. |
| unsd-isic-2392 | official_guidance | UN Statistics Division, ISIC Rev. 4 class 2392, https://unstats.un.org/unsd/classifications/Econ/Detail/EN/27/2392 | Identifies structural non-refractory clay bricks within the broader clay building materials activity and distinguishes refractories. |
| accc-clay-brick-toll-2014 | official_guidance | Australian Competition and Consumer Commission, CSR and Boral proposed clay bricks joint venture Statement of Issues, MER14+10855, p. 18 item (e), https://www.accc.gov.au/system/files/public-registers/documents/MER14%2B10855.pdf | Documents existing commercial clay brick toll manufacturing and supply arrangements in Queensland and New South Wales. Individual title, fees and lot data are not disclosed there. |
| gujarat-clay-brick-job-work-2022 | official_guidance | Department of Gujarat State Tax, GST Updates Legal 12, 3 October 2022, §2.1 item 4, https://commercialtax.gujarat.gov.in/vatwebsite/download/cir_noti/GST_Corner/GST_Menu/GST_Updates/2022/GST%20Updates%20Legal%2012%20%2047th%20Council%20Recommendations%2003October2022%20Branch_03.10.2022.pdf | Historical recognition of clay brick job work as a service. Tax terms do not qualify orders or supply inventory factors. |
| pib-brick-job-work-2025 | official_guidance | Government of India Press Information Bureau, GST Reforms for a New Generation, 20 September 2025, section on job work for manufacture of bricks, https://www.pib.gov.in/FactsheetDetails.aspx?Id=150302&lang=1&reg=1 | Independently identifies brick kiln operators performing job work. Used for sector context only. |
| wienerberger-kingsbury-epd | literature | Wienerberger Limited, Kingsbury Brickworks environmental product declaration for 2022 production, https://manage.epdhub.com/declarations/ceramic-and-clay-products/wienerberger-limited/5282/wienerberger-kingsbury-brickworks-2/ | Actual industrial manufacture, declared masonry-unit grades and specification context. Product-average numbers and factory-specific technical parameters are not used for toll inventory. |
| epa-natural-gas-ap42 | official_guidance | [US EPA, AP-42 §1.4 Natural Gas Combustion, corrected October 2026, §§1.4.1–1.4.2 and Tables 1.4-1–2](https://www.epa.gov/sites/default/files/2020-09/documents/1.4_natural_gas_combustion.pdf#page=7) | Combustion species and factor basis by source and control. Document source applicability before use. Boiler factors alone do not establish kiln values. |
| ipcc-stationary-combustion-2006 | official_guidance | [IPCC 2006 Guidelines, Volume 2, Chapter 2, §§2.3.1–2.3.3](https://www.ipcc-nggip.iges.or.jp/public/2006gl/pdf/2_Volume2/V2_2_Ch2_Stationary_Combustion.pdf#page=11) | Supports fuel activity and applicable species-specific factors on compatible bases. No national default is adopted as a kiln-specific value. |
| ipcc-carbonate-process-2006 | official_guidance | [IPCC 2006 Guidelines, Volume 3, Chapter 2, §§2.5.1–2.5.1.3](https://www.ipcc-nggip.iges.or.jp/public/2006gl/pdf/3_Volume3/V3_2_Ch2_Mineral_Industry.pdf#page=33) | Identifies carbonate process emissions in ceramics and supports source-specific carbonate composition and activity data, separately from fuel combustion. No generic clay composition or reaction fraction is assumed. |
| epa-brick-ap42-1997 | official_guidance | US EPA, AP-42 §11.3 Brick and Structural Clay Product Manufacturing, August 1997, §§11.3.1–11.3.3, https://www.epa.gov/sites/default/files/2020-10/documents/c11s03.pdf | Process stages, direct drying and firing sources, fuel and feed effects, particulate fractions and control boundaries. No generic factors applied. |
| jrc-ceramic-bref-2007 | official_guidance | European Commission JRC, Ceramic Manufacturing Industry BREF, August 2007, §2.3.1, https://bureau-industrial-transformation.jrc.ec.europa.eu/sites/default/files/2019-11/cer_bref_0807.pdf | Brick manufacturing stages, internal heat and material reuse, emissions, captured matter and material/energy measurement context. No facility-independent operating values adopted. |
| jrc-ilcd-detailed-2010 | official_guidance | European Commission JRC, ILCD Handbook, General Guide for Life Cycle Assessment, Detailed Guidance, March 2010, §§7.4, 7.7 and 7.8, https://eplca.jrc.ec.europa.eu/uploads/ILCD-Handbook-General-guide-for-LCA-DETAILED-GUIDANCE-12March2010-ISBN-fin-v1.0-EN.pdf | Subdivision and physically justified allocation, measurable foreground data quality and LCI calculation conventions. |
