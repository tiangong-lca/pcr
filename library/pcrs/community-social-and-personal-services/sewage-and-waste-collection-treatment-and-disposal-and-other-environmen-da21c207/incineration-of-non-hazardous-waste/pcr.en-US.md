---
pcr_id: pcr.community-social-and-personal-services.sewage-and-waste-collection-treatment-and-disposal-and-other-environmen-da21c207.incineration-of-non-hazardous-waste
language: en-US
status: candidate
content_maturity: authored_methodology
sync_with: pcr.zh-CN.md
---

# Fixed-facility incineration of non-hazardous municipal residual waste with electricity export

## 1. Scope and Applicability

This rule covers the paid incineration service for non-hazardous municipal residual solid waste at a fixed permitted grate facility with boiler and turbine-generator, dry flue-gas cleaning, and metered electricity sold to the grid. The energy configuration delivers only electricity outside the site. The reference service starts at verified facility acceptance and includes actual incineration, emission control and monitoring, and the documented transfer of residues and electricity. The plant operator assumes handling and treatment responsibility at intake. Record legal title and custody from the actual service and transfer documents. The delivered waste, shipped residues and electricity are physical exchanges distinct from the completed treatment service.

CPC 3.0 subclass 94333 covers incineration of non-hazardous waste at a facility meeting applicable legal requirements. The waste class, installation and power configuration here select a narrower service. Upstream collection and transport, separately supplied preparation or transfer (94313 or 94319, as applicable), and hazardous waste treatment (94321) have separate gates. Exclude clinical waste, sewage sludge, other non-municipal streams, co-incineration, gasification, pyrolysis, and open burning. Exclude plants delivering useful heat or steam outside the site and standalone ash processing, recovery, disposal and off-site haul. Internal boiler steam and site use of generated power stay within the installation. The [canonical CPC mapping](../../../../../classifications/mappings/cpc-3.0-to-pcr.yaml) records the classification acceptance decision (`unsd-cpc3-notes-2025`).

Apply the actual site's waste acceptance conditions, authorization and monitoring requirements. JRC's Waste Incineration BREF supports the choice of accounting points and stream distinctions. The IPCC chapter supports separate accounting for fossil and biogenic CO₂. Use evidence from the selected plant and cohort for quantities (`jrc-waste-incineration-bref-2019`, `ipcc-waste-incineration-2019`).

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.community-social-and-personal-services.sewage-and-waste-collection-treatment-and-disposal-and-other-environmen-da21c207.incineration-of-non-hazardous-waste |
| classification_refs | CPC 3.0 94333, narrower |
| covered_products | Permitted fixed-facility grate incineration service for non-hazardous municipal residual solid waste with dry gas cleaning and metered electricity sold to the grid |
| excluded_products | Collection, off-site transport, standalone preparation and transfer, hazardous or clinical waste, sewage sludge, other non-municipal feed, other thermal routes, external heat or steam supply, standalone residue processing and downstream recovery or disposal |
| representative_product | Completed incineration service quantified by net as-received mass accepted and actually incinerated |
| production_route | Permitted gate acceptance → intake and bunker → grate incineration and dry flue-gas cleaning → stack monitoring, residue handoff and grid electricity delivery |
| market_state | Paid treatment completed at the facility, with independently documented residue transfers and metered electricity sales |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Completed fixed-facility incineration of eligible municipal residual solid waste under the declared permitted route |
| How much | 1 kg of net waste as received, accepted and actually incinerated |
| How well | Permit and acceptance records identify the waste, line and facility, and operating, stack, residue and meter records substantiate the completed treatment and outputs |
| How long or cycle | A defined accounting period with eligible acceptance lots matched to feed and combustion, reconciled opening and closing stock, and linked stack, energy and residue intervals |
| reference_flow_link | reference_product |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Fixed-facility incineration service for non-hazardous municipal residual waste with electricity export |
| Reference flow property | Mass `93a60a56-a3c8-11da-a746-0800200b9a66` |
| Reference unit group | Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` |
| Reference unit | kg |
| Required qualifiers | site and line and permit identifiers; waste origin and legal status and acceptance specification; weighbridge and tare and as-received mass basis; lot and feed linkage with stock and refusals and diversion; dry gas cleaning and stack points; release monitoring and carbon-origin coverage; residue status and mass basis and custody and recipient; grid boundary and directional registers and electricity-only external delivery; direct attribution and joint inventory split and settlement evidence |

Declare these qualifiers in foreground metadata, process documentation or equivalent reference-flow notes. An eligible kilogram counts once, at completion of incineration, on its measured net as-received basis. Trace that mass to the acceptance record even where the bunker has a holdover or mixes eligible lots.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| `treated_mass` | reference product and eligible feed | Mass `93a60a56-a3c8-11da-a746-0800200b9a66` | kg | Weigh gross and matched vehicle and removable-container tare with calibrated equipment, or weigh the accepted portion directly. Record the retained moisture and eligible material on the as-received basis. Convert metric tonnes by multiplying by 1,000. Reconcile accepted net mass to weighed feed, separately measured diversions and stock changes. Where feed or bunker readings use another moisture basis, use matched observations to reconcile back to the acceptance basis and report uncertainty. |
| `electrical_units` | grid import and grid export | Energy | kWh | Keep both directional boundary-meter registers and reconcile with gross generation, site loads and documented losses. Record kWh or convert to the native energy unit with 1 kWh = 3.6 MJ. |
| `stack_mass_basis` | air release rows | Mass | kg | Pair concentrations and measured gas volumes over the same intervals using compatible moisture, temperature and pressure bases. Undo reference-oxygen normalization before multiplying by a volume on the actual measured oxygen basis. Preserve reported species conventions and lab quantitation limits. Report TEQ as such in monitoring evidence. Use compatible species-specific physical mass for elementary flows. |
| `residue_mass_basis` | residue storage and dispatch | Mass | kg | Record net consignment mass with vehicle and container tare removed. Declare wet or dry basis, quench water where applicable, and measured moisture for any conversion. Reconcile dispatch, internal returns and stock on compatible bases. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Non-hazardous municipal residual solid waste delivered at the fixed plant and accepted under the declared permit and service agreement |
| starting_condition_role | Weighed eligible waste enters site custody at acceptance. Completion requires evidence of actual incineration of the attributable accepted mass. |
| product_classification_scope | Facility incineration service from intake acceptance through controlled treatment, direct releases, residue custody transfer and electricity export meter |
| recursive_input_rule | Preserve identity through bunker mixing, feed, holdovers and any internal return of eligible matter. Record internal movements in the ledger and count each accepted kilogram once upon completed incineration. |
| upstream_dataset_requirement | Match collection and preparation, if modelled separately, to the same waste handoff, mass basis and responsibility. Use supply datasets representative of delivered fuel, electricity, water and reagents. Include attributable support with declared infrastructure and maintenance coverage. |
| disclosure | Record eligible waste and treatment authorization, inlet and outlet custody changes, site and line configurations, all period and meter boundaries, stock adjustments, emissions coverage, downstream destinations and allocation inputs. |

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `permit_and_custody` | intake and waste eligibility | Record load ID, generator or collector, declared stream, inspection, permit and transfer evidence. A load refused before custody is a gate exception with zero accepted mass. Weigh partly accepted fractions separately or derive them from traceable weighed rejected fractions on the same basis. Track accepted diversions, holdovers and subsequent custody in the site ledger. Include attributable facility-side checks and handling for the defined service. | `unsd-cpc3-notes-2025`; `jrc-waste-incineration-bref-2019` |
| `site_line_boundary` | facility operations | Include applicable receiving, unloading, storage, feeding, incineration, energy conversion, dry gas treatment, residue handling and attributable start-up, shutdown and idle support. Bind each activity to the declared plant and line or evidence-based shared assignment. Preserve other operations in distinct records. Exclude carrier transport and external preparation, ash upgrading and downstream treatment. | `jrc-waste-incineration-bref-2019` |
| `stack_and_outlets` | direct releases and transfer points | Include stack releases and any evidenced diffuse air release from attributable operations, with separate compartments and coverage. Track bottom ash separately from dry flue-gas cleaning residue, including their classification, processor and dispatch or storage status. If wastewater is transferred to a sewer service, record it at the custody boundary. A direct water discharge requires a separately characterized route. | `jrc-waste-incineration-bref-2019`; `ipcc-waste-incineration-2019` |
| `power_delivery_gate` | imported and exported electricity | Record separately the electricity delivered across each direction of the plant interconnection meter. Track gross generation, internal demand and internal heat and power use in the operational ledger. Require evidence that there is no external useful steam or heat delivery. | `jrc-waste-incineration-bref-2019` |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| municipal_residual_incineration | Permitted grate incineration with dry gas cleaning and electricity export | required | Attribute operations to the accepted eligible waste actually incinerated in the same site and reporting window | foreground | reference_product |

Model one foreground process. Retain the intake, bunker, line, gas treatment, generator, grid and residue subsystems in site ledgers for attribution. The cards below describe total physical quantities per reference flow before allocating environmental burdens. Add evidenced atomic rows for other site-specific supplies and releases. Split distinct residue streams when separately handled. Represent absent exchanges only with documented applicability. Keep an explicit coverage gap for missing material measurements. Representative screening ranges for material inputs, emissions, residue yields and electricity export are unavailable for this scope.

### Process: Permitted grate incineration with dry gas cleaning and electricity export (`municipal_residual_incineration`)

#### Inputs

##### Product flows

###### Purchased grid electricity (`purchased_electricity`)

Record delivered supply at the grid boundary, including verified import during start-up or outages. Identify the interconnection voltage and provider.

- Selected flow: Purchased grid electricity
- Flow property / unit: Energy / kWh
- Amount rule: Directional import meter kWh attributable to the process / Q
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `jrc-waste-incineration-bref-2019`

###### Supplied natural gas (`auxiliary_natural_gas`)

Attribute the metered fossil fuel for the declared plant operations, including start-up and shutdown when present.

- Selected flow: Supplied natural gas
- Flow property / unit: Energy / MJ
- Amount rule: Metered gas converted with measured or supplier-documented lower heating value to net MJ for attributable demand / Q
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `jrc-waste-incineration-bref-2019`

###### Supplied potable water (`supplied_water`)

Record externally supplied potable water where used by the process, including relevant boiler makeup, cleaning and ash handling. Record other supplied water on its own flow.

- Selected flow: Supplied potable water
- Flow property / unit: Volume / m3
- Amount rule: Attributable supplied water from the verified site meter in cubic metres / Q
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `jrc-waste-incineration-bref-2019`

###### Sodium bicarbonate (`sodium_bicarbonate`)

For the site using this reagent, reconcile the dry gas-cleaning consumption to actual supply and use at the declared line.

- Selected flow: Sodium bicarbonate
- Flow property / unit: Mass / kg
- Amount rule: Actual as-supplied sodium bicarbonate used for cleaning, based on issues reconciled to stocks in kg / Q
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `jrc-waste-incineration-bref-2019`

###### Powdered activated carbon (`activated_carbon`)

If used, identify the supplied sorbent and match store or dosing records to the declared line and period.

- Selected flow: Powdered activated carbon
- Flow property / unit: Mass / kg
- Amount rule: Actual as-supplied powdered activated carbon used for cleaning, based on issues reconciled to stocks in kg / Q
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `jrc-waste-incineration-bref-2019`

###### Aqueous urea solution (`urea_solution`)

If used for nitrogen oxide abatement, retain actual supplied concentration and reagent issue evidence.

- Selected flow: Aqueous urea solution
- Flow property / unit: Mass / kg
- Amount rule: Actual solution issued, reconciled by stock in kg / Q. Declare the supplied concentration.
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `jrc-waste-incineration-bref-2019`

###### Powdered hydrated lime for dry flue-gas cleaning (`dry_hydrated_lime`)

Use only for supplied dry calcium hydroxide powder actually consumed in the covered dry sorbent system. Record as-supplied mass, grade, active fraction and moisture. Meter any separately added water independently. Keep dry powder distinct from quicklime, milk of lime and aqueous suspensions.

- Selected flow: Powdered hydrated lime for dry flue-gas cleaning
- Flow property / unit: Mass / kg
- Amount rule: Attributable recorded mass per 1 kg reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `site_reagent_spec`
- Sources: `jrc-waste-incineration-bref-2019`; `eu-wi-bat-2019-2010`

###### Aqueous ammonia for nitrogen oxide control (`aqueous_ammonia_reagent`)

Use only for an identified aqueous ammonia solution actually dosed for nitrogen oxide control in the covered line. Record solution mass as supplied and its NH3 mass fraction. Use either a compatible solution basis or a documented conversion to the active fraction, without counting both. Distinguish urea solution, anhydrous ammonia, any site dilution water and measured ammonia slip.

- Selected flow: Aqueous ammonia for nitrogen oxide control
- Flow property / unit: Mass / kg
- Amount rule: Attributable recorded mass per 1 kg reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `site_reagent_spec`
- Sources: `jrc-waste-incineration-bref-2019`; `eu-wi-bat-2019-2010`

##### Waste flows

###### Accepted non-hazardous municipal residual solid waste (`accepted_waste`)

Record this physical waste input at the treatment gate. Preserve distinct records for any site-held diversions and stock changes.

- Selected flow: Accepted non-hazardous municipal residual solid waste
- Flow property / unit: Mass / kg
- Amount rule: Eligible net as-received facility intake attributed to the matched period, including eligible opening stock drawn down and excluding stock held over at close, in kg / Q. Retain the accepted mass later diverted in the physical intake and its separately recorded output. Preserve actual intake identifiers and dates through stock reconciliation.
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `unsd-cpc3-notes-2025`; `jrc-waste-incineration-bref-2019`

#### Outputs

##### Product flows

###### Fixed-facility incineration service for non-hazardous municipal residual waste with electricity export (`reference_product`)

Issue this service output only for treatment completed by the permitted line and verified against its eligible intake and feed records.

- Selected flow: Fixed-facility incineration service for non-hazardous municipal residual waste with electricity export
- Flow property / unit: Mass / kg
- Amount rule: 1 kg
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `unsd-cpc3-notes-2025`; `jrc-waste-incineration-bref-2019`

###### Electricity delivered to the grid (`exported_electricity`)

Record the power delivered across the grid interconnection as the electricity coproduct. The gross generator register supports the site power balance.

- Selected flow: Electricity delivered to the grid
- Flow property / unit: Energy / kWh
- Amount rule: Metered electricity delivered at the interconnection in kWh / Q
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `jrc-waste-incineration-bref-2019`

##### Waste flows

###### Incinerator bottom ash (`bottom_ash`)

Keep ash discharged from the grate separate from flue-gas cleaning material and confirm each dispatch recipient and intended treatment.

- Selected flow: Incinerator bottom ash
- Flow property / unit: Mass / kg
- Amount rule: Net dispatched bottom ash in kg / Q. Reconcile residual stock, dispatch and recorded moisture phase.
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `jrc-waste-incineration-bref-2019`

###### Dry flue-gas cleaning residue (`dry_cleaning_residue`)

Record the captured residue returned by dry gas cleaning and characterize it under the site's applicable waste rules before handoff.

- Selected flow: Dry flue-gas cleaning residue
- Flow property / unit: Mass / kg
- Amount rule: Net dispatched residue from the dry gas-cleaning system in kg / Q. Include captured fly ash only if actually collected in the same identified residue stream.
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `jrc-waste-incineration-bref-2019`

###### Separately collected boiler fly ash (`segregated_boiler_fly_ash`)

If this collected stream is held and dispatched separately, document its classification and custody independently of dry cleaning residue.

- Selected flow: Separately collected boiler fly ash
- Flow property / unit: Mass / kg
- Amount rule: Net dispatched separately collected boiler fly ash in kg / Q where separately handled. Verify the collection point and segregation.
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `jrc-waste-incineration-bref-2019`

###### Accepted non-hazardous municipal residual solid waste diverted without incineration (`diverted_residual_waste`)

Account for eligible material that was accepted into custody but departed without treatment, with separately recorded recipient and handling evidence.

- Selected flow: Accepted non-hazardous municipal residual solid waste diverted without incineration
- Flow property / unit: Mass / kg
- Amount rule: Net attributed diverted waste in kg / Q where it left facility custody. Track load and destination independently of treated mass.
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `unsd-cpc3-notes-2025`; `jrc-waste-incineration-bref-2019`

###### Process wastewater transferred to a sewer service (`sewered_process_wastewater`)

If non-scrubber process effluent is sent to a sewer receiver, measure custody transfer and retain its wastewater service record.

- Selected flow: Process wastewater transferred to a sewer service
- Flow property / unit: Volume / m3
- Amount rule: Metered wastewater transferred to the documented sewer receiver in cubic metres / Q when present. Identify discharge point and link the downstream wastewater service.
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `jrc-waste-incineration-bref-2019`

##### Elementary flows

###### Fossil-derived carbon dioxide to air (`carbon_dioxide_fossil`)

Partition the measured stack load against paired origin samples. Confirm the coverage of auxiliary fossil fuel and non-biogenic process carbon in the evidence.

- Selected flow: Fossil-derived carbon dioxide to air
- Flow property / unit: Mass / kg
- Amount rule: Matched measured fossil-origin fraction of total released carbon dioxide mass in kg / Q
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `jrc-waste-incineration-bref-2019`; `ipcc-waste-incineration-2019`; `iso-13833-radiocarbon`

###### Biogenic carbon dioxide to air (`carbon_dioxide_biogenic`)

Preserve the biogenic fraction of the same monitored stack load as an elementary release for the declared LCA method.

- Selected flow: Biogenic carbon dioxide to air
- Flow property / unit: Mass / kg
- Amount rule: Matched measured biogenic-origin fraction of total released carbon dioxide mass in kg / Q
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `jrc-waste-incineration-bref-2019`; `ipcc-waste-incineration-2019`; `iso-13833-radiocarbon`

###### Methane to air (`methane`)

Track site-specific measured methane coverage, with any origin distinction carried only where measured evidence supports it.

- Selected flow: Methane to air
- Flow property / unit: Mass / kg
- Amount rule: Matched measured release mass in kg / Q. Document sampled intervals, coverage and any extrapolation.
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `jrc-waste-incineration-bref-2019`; `ipcc-waste-incineration-2019`

###### Nitrous oxide to air (`nitrous_oxide`)

Use the nitrous oxide monitoring or campaign report and distinguish this greenhouse gas from nitrogen oxides reported for acidification.

- Selected flow: Nitrous oxide to air
- Flow property / unit: Mass / kg
- Amount rule: Matched measured release mass in kg / Q. Document sampled intervals, coverage and any extrapolation.
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `jrc-waste-incineration-bref-2019`; `ipcc-waste-incineration-2019`

###### Nitrogen oxides to air expressed as nitrogen dioxide (`nitrogen_oxides`)

Retain the monitored NO₂-equivalent convention for combined nitrogen oxides and verify compatibility before linking a flow.

- Selected flow: Nitrogen oxides to air expressed as nitrogen dioxide
- Flow property / unit: Mass / kg
- Amount rule: Matched measured kg as nitrogen dioxide, using this reporting exchange where compatible / Q. Avoid duplicating it with component nitrogen oxide rows.
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `jrc-waste-incineration-bref-2019`

###### Carbon monoxide to air (`carbon_monoxide`)

Account for measured carbon monoxide as its own species across the applicable operating intervals.

- Selected flow: Carbon monoxide to air
- Flow property / unit: Mass / kg
- Amount rule: Matched measured release mass in kg / Q. Document sampled intervals, coverage and any extrapolation.
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `jrc-waste-incineration-bref-2019`

###### Sulfur dioxide to air (`sulfur_dioxide`)

Use the measured sulfur dioxide record at the characterized release point and match it to the operating period.

- Selected flow: Sulfur dioxide to air
- Flow property / unit: Mass / kg
- Amount rule: Matched measured release mass in kg / Q. Document sampled intervals, coverage and any extrapolation.
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `jrc-waste-incineration-bref-2019`

###### Hydrogen chloride to air (`hydrogen_chloride`)

Use the measured hydrogen chloride record on the same stack gas basis as the volume used for integration.

- Selected flow: Hydrogen chloride to air
- Flow property / unit: Mass / kg
- Amount rule: Matched measured release mass in kg / Q. Document sampled intervals, coverage and any extrapolation.
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `jrc-waste-incineration-bref-2019`

###### Hydrogen fluoride to air (`hydrogen_fluoride`)

Use the applicable hydrogen fluoride sampling evidence with plant-specific reporting and quantitation limits.

- Selected flow: Hydrogen fluoride to air
- Flow property / unit: Mass / kg
- Amount rule: Matched measured release mass in kg / Q. Document sampled intervals, coverage and any extrapolation.
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `jrc-waste-incineration-bref-2019`

###### Ammonia to air (`ammonia`)

Where relevant, use ammonia measured at the stack to quantify release, including monitored residual ammonia from abatement.

- Selected flow: Ammonia to air
- Flow property / unit: Mass / kg
- Amount rule: Matched measured release mass in kg / Q. Document sampled intervals, coverage and any extrapolation.
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `jrc-waste-incineration-bref-2019`

###### Mercury to air (`mercury`)

Identify the chemical form represented in the monitor or lab result and use a compatible elementary exchange basis.

- Selected flow: Mercury to air
- Flow property / unit: Mass / kg
- Amount rule: Matched measured release mass in kg / Q. Document sampled intervals, coverage and any extrapolation.
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `jrc-waste-incineration-bref-2019`

###### Cadmium to air reported as Cd mass (`cadmium`)

Use an individually quantified post-control stack release on the mass-of-Cd reporting basis. Preserve the sampled gas and particulate phase coverage. Do not infer a compound identity from an elemental assay or assign this quantity from a summed metal result.

- Selected flow: Cadmium to air reported as Cd mass
- Flow property / unit: Mass / kg
- Amount rule: Attributable emitted physical mass per 1 kg reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol: `site_stack_species`
- Sources: `eu-wi-bat-2019-2010`; `epa-method29-metals-2017`

###### Thallium to air reported as Tl mass (`thallium`)

Use an individually quantified post-control stack release on the mass-of-Tl reporting basis. Preserve the sampled gas and particulate phase coverage. Do not infer a compound identity from an elemental assay or assign this quantity from a summed metal result.

- Selected flow: Thallium to air reported as Tl mass
- Flow property / unit: Mass / kg
- Amount rule: Attributable emitted physical mass per 1 kg reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol: `site_stack_species`
- Sources: `eu-wi-bat-2019-2010`; `epa-method29-metals-2017`

###### Lead to air reported as Pb mass (`lead`)

Use an individually quantified post-control stack release on the mass-of-Pb reporting basis. Preserve the sampled gas and particulate phase coverage. Do not infer a compound identity from an elemental assay or assign this quantity from a summed metal result.

- Selected flow: Lead to air reported as Pb mass
- Flow property / unit: Mass / kg
- Amount rule: Attributable emitted physical mass per 1 kg reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol: `site_stack_species`
- Sources: `eu-wi-bat-2019-2010`; `epa-method29-metals-2017`

###### 2,3,7,8-Tetrachlorodibenzo-p-dioxin to air (`tcdd_2378`)

Use only an independently quantified physical mass of this exact congener at the actual post-control outlet. Keep sampling duration, limits, phase coverage and compatible gas volume with the result. Neither a congener-group result nor a toxicity equivalent establishes its physical mass.

- Selected flow: 2,3,7,8-Tetrachlorodibenzo-p-dioxin to air
- Flow property / unit: Mass / kg
- Amount rule: Attributable emitted physical mass per 1 kg reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol: `site_stack_species`
- Sources: `eu-wi-bat-2019-2010`; `epa-method23-congeners-2023`

###### 2,3,4,7,8-Pentachlorodibenzofuran to air (`pecdf_23478`)

Use only an independently quantified physical mass of this exact congener at the actual post-control outlet. Keep sampling duration, limits, phase coverage and compatible gas volume with the result. Neither a congener-group result nor a toxicity equivalent establishes its physical mass.

- Selected flow: 2,3,4,7,8-Pentachlorodibenzofuran to air
- Flow property / unit: Mass / kg
- Amount rule: Attributable emitted physical mass per 1 kg reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol: `site_stack_species`
- Sources: `eu-wi-bat-2019-2010`; `epa-method23-congeners-2023`

###### PCB-126 to air (`pcb_126`)

Use only an independently quantified physical mass of this exact congener at the actual post-control outlet. Keep sampling duration, limits, phase coverage and compatible gas volume with the result. Neither a congener-group result nor a toxicity equivalent establishes its physical mass.

- Selected flow: PCB-126 to air
- Flow property / unit: Mass / kg
- Amount rule: Attributable emitted physical mass per 1 kg reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol: `site_stack_species`
- Sources: `eu-wi-bat-2019-2010`; `epa-method23-congeners-2023`

###### Total stack particulate matter to air (`stack_particulate`)

Declare monitored particle-size coverage. Use nonoverlapping classes if measured evidence supports a disaggregated inventory.

- Selected flow: Total stack particulate matter to air
- Flow property / unit: Mass / kg
- Amount rule: Matched measured release mass in kg / Q. Document sampled intervals, coverage and any extrapolation.
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `jrc-waste-incineration-bref-2019`


## 7. Allocation and Co-product Handling

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `attributional_profile` | whole process and its two functions | Use an attributional inventory for the paid treatment service and exported electricity. The physical ledger covers the whole process. Allocate attributable environmental burdens after verifying quantities and identifying the two functions. The electricity function ends at the delivery meter. The reported service dataset uses its assigned burdens per kg, and the matched electricity dataset uses its assigned burdens per delivered kWh. Preserve the complete physical inventory so the two allocations can be audited together. | `jrc-waste-incineration-bref-2019`; `ghg-protocol-product-standard-2011` |
| `direct_assignment` | function-specific activities and other plant lines | Subdivide using attributable meters, supplies or workload records. Assign inbound eligibility checks and residue management to treatment. Assign equipment and losses demonstrably dedicated to grid export to electricity. Treat shared boiler, combustion, abatement and on-site generation burdens as joint where measurements do not substantiate a direct split. Substantiate attribution to the selected cohort before allocating between its functions. | `jrc-waste-incineration-bref-2019`; `ghg-protocol-product-standard-2011` |
| `joint_economic_split` | indivisible jointly attributable flows | Use the economic split in Section 8 for the remaining joint inventory, where a causal physical partition cannot be demonstrated between treatment mass and electricity energy. Match positive treatment receipts and positive electricity sales to the same treated cohort, output window and facility gate. Use comparable pre-tax monetary values, excluding separately billed transport or preparation, subsidies and unrelated services. If representative prices or positive receipts are unavailable, withhold the allocated profile and disclose the unresolved joint inventory. | `ghg-protocol-product-standard-2011` |
| `no_substitution` | electricity sale and residue custody | Record directional electricity actually delivered as the other product output. Use the allocation above with no avoided-grid, heat, virgin-material or disposal credit. Treat ash, gas-cleaning residues and diverted waste as documented waste transfers. Where a material stream earns independent product revenue or the site exports useful heat, assess a different allocation and applicability profile. | `jrc-waste-incineration-bref-2019`; `ghg-protocol-product-standard-2011` |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `site_mass_ledger` | municipal_residual_incineration | Acceptance, stock and treatment reconciliation | Weigh tickets, feed and stock records | Load and lot ID, origin, permit check, gross, tare, acceptance, stock position, feed and treatment interval, diversion | Join calibrated weighbridge records to eligible bunker, feed and line logs. Identify ordinary moisture, scope exclusions and stock measurement basis. | kg | Per load and feed interval with stock at each period boundary | Same matched acceptance and incineration cohort, including opening and closing carryover | Declared gate, bunker and line | Reconcile actual incineration against accepted as-received mass, diversions and stock. Record period feed against treatment completion. | Calibration and tare records, acceptance evidence, line history, stock reconciliation and mass-basis uncertainty |
| `site_supply_ledger` | municipal_residual_incineration | Fuel, water and reagent use | Meters, invoices, stock and issue records | Meter and period IDs, actual quantities, LHV, solution or reagent grade, stock opening, receipts, issues and closing, meter assignments | Compare submeters and verified invoices. Trace reagent consumption to stores and line issues. Document any shared allocation from measured demand. | kWh, MJ, m3 or kg by individual supply | Meter interval and per issue or delivery | Same treatment period including attributable start-up, shutdown and idle intervals | Site and declared line, with traces to attributable shared supplies | Aggregate each input separately after matching actual demand and movements. Reconcile against site totals. | Meter certificates, supplier specifications, stock closure and shared-utility attribution |
| `site_stack_ledger` | municipal_residual_incineration | Stack and additional direct air releases | Continuous monitor data and lab or sampling reports | Stack, line, constituent, concentration, flow, timestamp, sampling duration, reference conditions, oxygen, uncertainty, validity and quantitation limits | Align records on compatible bases and intervals. Cover start-up, shutdown, bypass or upset releases with actual evidence and flag uncovered intervals. Record diffuse releases separately where relevant. | mg/m3 or compatible concentration, m3, kg and elapsed time | Permit monitoring intervals and documented sampling campaigns | Same treatment window, including non-routine periods and explicit missing coverage | Declared stack and attributable release points | Integrate validated intervals for each constituent and disclose sampling extrapolation and gaps. | Monitor validation and calibration, laboratory reports, sampling representativeness and interval coverage |
| `site_reagent_spec` | `municipal_residual_incineration` | Dry sorbent and nitrogen oxide reagent identity | Goods receipt, stock and dosing ledger | Supplier, grade, as-supplied form, active mass fraction, moisture, receipt, returns, beginning and ending stock, system and line, time and feed | Link dated receipts and actual net issues to the installed process and covered line. Verify independent additions and keep internal recirculation out of new supply. | kg of as-supplied material and active mass fraction | Per delivery, issue and stock cut | Same period as actual line use | Named dry sorbent and nitrogen oxide control equipment | per 1 kg reference flow | Delivery, analysis, calibrated issue and verified stock records |
| `site_stack_species` | `municipal_residual_incineration` | Individual metal and organic congener emissions | Post-control stack tests, assay and monitoring coverage register | Line, outlet, sample and operating interval, instrument and method, species or congener, phase, sample and gas volume basis, oxygen and moisture, measured mass or concentration, detection and quantitation limits, equivalence scheme, control and nonroutine state | Establish physical constituent result and pair with actual matched post-control gas volume where needed. Record legal aggregates, equivalent concentrations and original units as monitoring evidence. | Original concentration and volume units and kg physical mass | Each valid test and coverage interval | Matched operating modes and treatment cohort, with uncertainty, nonroutine and uncovered periods identified | Actual post-control outlet of the covered line | per 1 kg reference flow | Lab certificate, method and analytical reporting basis, coverage and control records |
| `site_carbon_ledger` | municipal_residual_incineration | Origin of stack carbon dioxide | Matched CO₂ measurements and radiocarbon laboratory reports | Stack and line, monitored total CO₂, sampling interval, fossil and biogenic fractions, auxiliary fuel and carbon-containing reagent records, uncertainty | Use representative paired stack CO₂ and ISO 13833 radiocarbon evidence. Evaluate coverage and check all non-biogenic sources against the site ledger. | kg CO₂ and fractions | By representative sampling campaign matched to the stack record | Same covered release intervals, with uncovered intervals disclosed | Same stack and line allocation as total CO₂ | Weight by matched emitted CO₂, with no pooling across nonrepresentative sources or campaigns. | Sample identity and chain of custody, lab results and uncertainty, source check and split reconciliation |
| `site_outlet_ledger` | municipal_residual_incineration | Residue and sewer custody | Residue stock, weigh tickets, manifests and outlet meters | Residue point, ID, legal classification, net mass, wet or dry basis, stock, dispatch, carrier, consignee and treatment destination, sewer transfer meter | Reconcile segregated residue batches, dispatch and stock, and verify destination receipts. Reconcile any wastewater transfer to the sewer service contract. | kg by residue and m3 of transferred wastewater | Per consignment, stock boundary and outlet meter interval | Same treatment window with explicit opening and closing quantities | Declared residue storage and transfer gates and sewer point | Sum each custody stream separately and reconcile dispatch and on-site stock. | Verified weight and moisture method, manifests and receiver confirmations, sewer-service records |
| `site_power_and_value_ledger` | municipal_residual_incineration | Delivered electricity, site demand and gate values | Directional meter records, generation log, sales and treatment settlements | Grid connection and register IDs, imports, exports, gross generation, plant use and losses, delivery boundary, service and electricity revenues, currency and value basis | Reconcile direction-specific meter data and gross generation. Join actual charge and sales data to the same facility and matched cohort. Check external energy delivery configuration. | kWh and declared currency | Meter interval and settlement period | Same treatment and output window, with any period adjustments reconciled | Facility lines, plant interconnection and declared treatment service | Keep import and export separate. Match positive receipts for each function and segregate excluded charges. | Meter checks, site energy balance, service and grid contracts, reconciled statements and traceable receipts |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `verified_treated_cohort` | eligible treatment denominator | Q equals eligible net as-received mass actually incinerated during the period. Reconcile it to accepted intake plus opening accepted stock minus closing accepted stock and separately weighed diversions or other non-incinerated withdrawals. Use stock values on the same mass basis and confirm with independently recorded feed and actual incineration. Resolve material discrepancies before calculating the normalized inventory. | Acceptance, feed, operation, stock and diversion ledgers with compatible mass basis | Positive verified treated mass Q in kg | `unsd-cpc3-notes-2025`; `jrc-waste-incineration-bref-2019` |
| `interval_air_load` | direct air releases | For each constituent, sum measured mass or concentration times monitored gas volume on a compatible basis for matched intervals. Convert to kg. Treat measurements below quantitation limits according to a documented procedure with uncertainty. Preserve episodic releases and unresolved gaps. | Verified emission concentrations or mass, stack volumes, time intervals, validity, conversion and sampling evidence | Unallocated mass released by constituent and compartment | `jrc-waste-incineration-bref-2019` |
| `reconcile_dosed_reagents` | Dry hydrated lime and aqueous ammonia | Reconcile opening stock plus receipts with closing stock, usable returns and other evidenced exits. Attribute actual fresh net use to the line by calibrated dosing or measured demand. Document separately added water and carry internal reuse in the ledger. If converting solution or powder mass to active mass, multiply by its measured mass fraction and use one compatible supply basis. Confirm separately attributed reagent carbon or burner carbon is not added to measured carbon dioxide already covering it. | `site_reagent_spec`; `site_supply_ledger`; `site_carbon_ledger` | Attributable quantities for each actual reagent form | `jrc-waste-incineration-bref-2019`; `eu-wi-bat-2019-2010` |
| `quantify_stack_constituents` | Individual metals and exact PCDD/F or dioxin-like PCB congeners | Use validated constituent-specific mass, or concentration times matched discharged volume with consistent oxygen, temperature, pressure and moisture basis, then convert physical mass to kg. Use a compatible direct constituent method and documented state coverage, including nonroutine modes where observed. Record each other evidenced metal or congener as its own identified exchange when applicable. Keep summed metals, grouped congeners, TVOC as carbon and I-TEQ or WHO-TEQ as monitoring results. Never derive individual masses from those results. Retain censored and uncovered amounts separately and keep captured materials out of atmospheric mass. Use total stack particles once. Mark any overlapping particulate-bound constituents in the ledger, do not add them to the measured particulate mass, and do not report nested totals as independent mass. Subtract a constituent from bulk particles only on independent, phase-matched evidence of its included amount. | `site_stack_species`; `site_stack_ledger`; `interval_air_load` | Unallocated physical constituent mass, observed coverage and monitoring-only aggregates | `eu-wi-bat-2019-2010`; `epa-method23-congeners-2023`; `epa-method29-metals-2017` |
| `measured_co2_partition` | fossil and biogenic carbon dioxide | Multiply matched total CO₂ by the measured origin fractions for each covered interval. Include auxiliary fuel and non-biogenic reagent carbon in the measurement coverage. Preserve any distinct non-biogenic process-carbon attribution in the evidence without counting it again. Reconcile fossil and biogenic quantities to monitored total CO₂ and disclose uncovered mass. | Total CO₂, matched fractions and uncertainty from radiocarbon evidence, fuel and reagent records | Separate measured-origin CO₂ loads in kg and documented unresolved coverage | `ipcc-waste-incineration-2019`; `iso-13833-radiocarbon` |
| `directional_power_balance` | generator, import and delivery meters | Reconcile gross generation plus imported electricity to on-site demand plus delivered electricity and documented losses, using consistent meter boundaries. Carry the directional imports and deliveries as separate amounts. | Time-matched gross generation, directional boundary readings, on-site meters and documented losses | Site import and export in kWh with residual balance discrepancy | `jrc-waste-incineration-bref-2019` |
| `match_joint_values` | shared environmental inventory | Divide treatment receipts by combined treatment and electricity receipts for the treatment share. Assign the complement to electricity. Multiply the unallocated joint burdens by the respective shares and add directly assigned burdens. Preserve the pre-allocation physical quantities. Retain the actual receipts, shares and sensitivity to evidenced variation. | Positive comparable service and electricity receipts, joint inventory and directly assigned burden records | Two reconciled, function-specific allocated inventories | `ghg-protocol-product-standard-2011` |
| `normalize_treatment` | physical inventory and allocated service dataset | Divide each attributable physical quantity by Q for the physical ledger per 1 kg reference flow. For the service dataset, divide its assigned burden by the same Q. Divide electricity-function burdens by the matched measured delivered kWh for a separate electricity dataset. | Q, attributable inventory, reconciled allocated burden records and measured delivered electricity | Per-reference physical ledger and allocated service inventory, with an electricity intensity on its own output basis | `jrc-waste-incineration-bref-2019`; `ghg-protocol-product-standard-2011` |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| `cohort_traceability` | treatment amount and all numerators | Match location, line, eligible feed and the stock-adjusted operating window. Segregate any out-of-scope feed in data or withhold this profile. Justify allocation across shared lines with measured use or workload tied to the process. | Permit and load controls, calibrated scales, feed and stock logs, matched meter timestamps and attribution records |
| `chemical_and_temporal_coverage` | air releases and CO₂ split | Preserve measurement methods, reference conditions, all major periods, cutoffs, missing analytes and uncertainty. Verify the paired carbon-origin evidence. Identify CO₂ origins and other covered gas or particulate exchanges separately. Disclose any partial chemical or temporal coverage. | Lab certificates, instrument QA, continuous-monitor validity and coverage, and documented matching of release and carbon evidence |
| `custody_and_energy_reconciliation` | residues, sewer and electricity | Verify actual destinations, net quantities, legal status and opening/closing inventory. Match meter directions and electrical balance. Reconcile directly assigned and jointly split burdens to the full inventory. | Signed transfer and receipt records, residue weight and moisture records, meter readings, site electricity balance and financial reconciliation |

## 9. Validation Rules

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `validate_service_reference` | reference flow and service applicability | Require exactly one positive reference of 1 kg in the completed treatment product row. Verify the declared permit, line, eligibility, custody, accepted weigh records and evidence of actual incineration. Reject denominators based solely on delivered, invoiced, dry or rated capacity mass. Require coherent mass reconciliation, positive Q and no duplicate contributions from holdovers, returns or diverted loads. | `unsd-cpc3-notes-2025`; `jrc-waste-incineration-bref-2019` |
| `validate_air_measurement` | air and carbon-origin inventory | Require valid monitoring or attributable measurements with comparable concentration and volume reference conditions. Confirm total CO₂ is reconciled to its origin components on matched coverage and is not also counted as another emitted flow. Check species, compartments and recorded units, including the distinction between physical mass and TEQ. Require review for uncovered non-routine periods, uncontrolled extrapolation and unidentified material exchanges. | `jrc-waste-incineration-bref-2019`; `ipcc-waste-incineration-2019`; `iso-13833-radiocarbon` |
| `validate_transfer_evidence` | residuals and other custody transfers | Reconcile accepted intake and stock handling along with ash and residue dispatch and stocks using documented measurement uncertainty, known water and material inputs, and compatible bases. Verify the manifest and recipient for each transfer. Do not infer an environmental release from an unexplained balance difference. | `jrc-waste-incineration-bref-2019` |
| `validate_individual_stack_and_reagents` | Actual reagent form and physical emitted constituents | Verify measured grade, net issue and active-strength basis for any supported dry sorbent or aqueous reducer. Verify that individual stack loads are physical masses of the named analyte at an actual outlet. Retain lawful monitoring aggregates and TEQ only as evidence. Check for overlaps among measured particulate, constituent totals, captured solids and separate compartments. Disclose missing line, outlet, operating-mode or assay evidence. | `jrc-waste-incineration-bref-2019`; `eu-wi-bat-2019-2010`; `epa-method23-congeners-2023`; `epa-method29-metals-2017` |
| `validate_power_and_allocation` | site power and allocated burdens | Verify electricity-only external supply, distinct import and export readings and positive documented sales. Check direct assignments, credible matched values, share closure to unity and a retained physical ledger. Reject netting or duplicate avoided burdens and verify both output datasets against the same shared inventory. | `jrc-waste-incineration-bref-2019`; `ghg-protocol-product-standard-2011` |
| `validate_identity_and_completeness` | dataset publication and downstream reuse | Verify native flow identity, direction, property, unit and provider or receiving compartment for each carried exchange. Report unverified identities, materially missing measurements and unsupported assumptions as completeness gaps. Record review scope and refrain from treating this profile as confirmation of legal compliance or operation quality. | `jrc-waste-incineration-bref-2019`; `ghg-protocol-product-standard-2011` |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Gate-to-gate foreground treatment service with a separate electricity coproduct and a reconciled unallocated physical inventory |
| downstream_use | Link collection or preparation at matched custody and as-received mass, downstream residue or wastewater treatment at documented recipients, and electricity at matched grid delivery |
| allowed_use | Model this site-specific permitted non-hazardous municipal residual waste treatment service with dry gas cleaning and electricity-only external delivery for the verified period |
| excluded_use | Waste collection, external preparation, hazardous or clinical treatment, other thermal routes, external heat, downstream ash processing or disposal, regulatory certification and avoided-burden claims |
| required_metadata | Eligibility qualifiers, stock-adjusted verified Q, process and meter boundaries, site and cohort records, transfer identity and destinations, native references, allocation inputs and calculations |
| required_quality_disclosure | Sampling and temporal coverage, carbon split support, mass and power reconciliation uncertainty, review of outliers, source limitations, material missing measurements and transfer completeness |
| update_trigger | Change in acceptance, waste mix, permit, site route, gas treatment, residual custody or destination, electricity delivery, useful heat supply, monitored carbon split or allocation evidence |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-notes-2025 | official_guidance | [UN Statistics Division, CPC Version 3.0 Explanatory Notes, 30 June 2025, PDF pp. 514–516](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf) | Scope of permitted non-hazardous incineration (heading on p. 515, explanatory sentence on p. 516) and separate collection, preparation and hazardous treatment boundaries |
| jrc-waste-incineration-bref-2019 | official_guidance | [European Commission JRC, Waste Incineration BREF, JRC118637, §§2.3.1, 2.4.3, 2.5.4.3, 3.2, 3.4–3.5 and 4.2.1, Chapter 5](https://publications.jrc.ec.europa.eu/repository/handle/JRC118637) | Plant accounting, reception and monitoring, residues and energy. Process and measurement evidence without transferring regulatory thresholds or site values. |
| ipcc-waste-incineration-2019 | method_factor | [IPCC 2019 Refinement, Volume 5, Chapter 5, §§5.1 and 5.2.1](https://www.ipcc-nggip.iges.or.jp/public/2019rf/pdf/5_Volume5/19R_V5_5_Ch05_IOB.pdf) | Origin-specific greenhouse-gas reporting context for incineration. Retain both carbon dioxide categories for the LCA inventory and use locally matched measured evidence. |
| eu-wi-bat-2019-2010 | official_guidance | [EU Implementing Decision (EU) 2019/2010, Waste Incineration BAT conclusions, BAT 4, 25 and 30, Tables 3 and 7](https://eur-lex.europa.eu/legal-content/EN/TXT/?qid=1746492721546&uri=CELEX%3A32019D2010) | Measurement definitions for metals, aggregate and TEQ results. No permit limits or mandatory methods are imported. |
| epa-method29-metals-2017 | official_guidance | [US EPA Method 29, Determination of Metals Emissions from Stationary Sources, 2017, §§1–2](https://www.epa.gov/sites/default/files/2017-08/documents/method_29.pdf#page=1) | Source method lists separately measured Cd, Tl and Pb and phase collection. Use equipment- and site-compatible evidence. |
| epa-method23-congeners-2023 | official_guidance | [US EPA Method 23, 2023, Tables 23-1 and 23-3](https://www.epa.gov/system/files/documents/2023-03/2023%20Method%2023%20Revision%20Final.pdf#page=55) | Source method identifies congener-specific physical analyses for PCDD/F and PCB. Distinguish physical mass from weighted equivalents. |
| iso-13833-radiocarbon | standard | [ISO 13833:2013, Stationary source emissions, ratio of biogenic and fossil-derived carbon dioxide by radiocarbon](https://www.iso.org/standard/54332.html) | Evidence method for paired stack samples and source fractions |
| ghg-protocol-product-standard-2011 | standard | [WRI and WBCSD, Product Life Cycle Accounting and Reporting Standard, Chapter 9](https://ghgprotocol.org/product-standard) | Subdivision and economic allocation where the remaining joint inventory lacks a defensible physical relationship |
