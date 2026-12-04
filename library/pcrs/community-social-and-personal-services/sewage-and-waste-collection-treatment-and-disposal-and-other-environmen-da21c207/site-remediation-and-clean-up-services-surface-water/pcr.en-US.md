---
pcr_id: pcr.community-social-and-personal-services.sewage-and-waste-collection-treatment-and-disposal-and-other-environmen-da21c207.site-remediation-and-clean-up-services-surface-water
language: en-US
status: candidate
sync_with: pcr.zh-CN.md
---

# Mechanical removal of floating petroleum from a freshwater river reach

## 1. Scope and Applicability

This PCR covers a contractor's implementation of an authority-approved remediation stage for pre-existing floating petroleum in one delineated freshwater river reach. The service begins with resources mobilized under that stage and ends when the approved stage endpoint is accepted and the last qualifying recovered-liquid lot reaches its first documented, authorized custody transfer. The contractor performs mechanical surface collection and may provide incidental containment, temporary covered holding, and endpoint verification within the same service.

UNSD CPC 3.0 subclass 94412 covers on-site implementation of approved surface-water remediation plans. This route is narrower because it limits the medium, contaminant, collection method and gate. The Enbridge records document collection of floating oil at freshwater control points, separate work for submerged oil and waste handling, and chemically informed oil accounting. The recovery plan defines reach-specific closeout and signoff conditions for the Kalamazoo River divisions. The studied site's applicable work plan supplies its own endpoint, jurisdiction, verification method and authorized recipient. (`unsd-cpc-3-2025`, `epa-enbridge-plan-2010`, `epa-enbridge-qa`, `epa-enbridge-fosc-2016`)

Stand-alone prevention, containment or monitoring (CPC 94420), plan design, source repair, bank-soil and groundwater remediation (94413), sediment dredging, and separately provided post-handover haulage or treatment sit outside this gate. In-situ burning, chemical dispersion and seawater response also fall outside this route. The service purchaser receives the verified stage outcome. The receiving custodian takes the oily liquid under the applicable custody record and any material title arrangements remain those documented for the incident.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.community-social-and-personal-services.sewage-and-waste-collection-treatment-and-disposal-and-other-environmen-da21c207.site-remediation-and-clean-up-services-surface-water |
| classification_refs | CPC 3.0 94412, narrower. Consult the canonical mapping for the acceptance decision. |
| covered_products | Approved on-site mechanical collection and verified handover of floating petroleum from a delineated freshwater river reach. |
| excluded_products | Design alone, source repair, independent containment or monitoring, bank-soil and groundwater remediation, sediment dredging, chemical or thermal response, seawater recovery, and post-handover transport or treatment. |
| representative_product | One completed and accepted freshwater surface collection stage, quantified by the empirically confirmed petroleum content of its first transferred recovery-liquid lots. |
| production_route | Stage-specific mobilization, mechanical surface collection, segregated temporary liquid holding, site verification and authorized custody handover. |
| market_state | Contractor service delivered to the purchaser at the approved stage gate. The oily liquid crosses the physical gate under a separate custody record. |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Implement and complete one defined on-site mechanical floating petroleum removal stage in a freshwater river reach. |
| How much | 1 kg of empirically confirmed petroleum represented in eligible recovery-liquid lots at their first authorized handover. |
| How well | Satisfy the applicable approved reach-specific stage endpoint and verification method, and document acceptance and the authorized receiving custodian. |
| How long or cycle | Complete matched reach-stage cohort from attributable mobilization through the later of endpoint acceptance or its final first authorized liquid handover. |
| reference_flow_link | accepted_removal_service |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Mechanical freshwater surface petroleum removal service |
| Reference flow property | Mass `93a60a56-a3c8-11da-a746-0800200b9a66` |
| Reference unit group | Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` |
| Reference unit | kg |
| Required qualifiers | incident and reach identifier and mapped limits; documented baseline oil class and surface condition; freshwater flow and water level context; approved plan version and jurisdiction; endpoint and actual verification method; collection and staging configuration; observation and gate dates; acceptance and first transfer identifiers; actual phase and petroleum measurement basis; uncertainty and coverage; responsibility and custody at the handover |

Declare the qualifiers in dataset metadata, process notes, the reference-flow comment or equivalent evidence fields. Use this mass as the quantity of the service meeting the declared endpoint. The reference communicates the measured floating petroleum delivered through the gate. Claims about total original spill mass, cleanup percentage or environmental restoration need independent evidence.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| petroleum_mass | reference_product | Mass `93a60a56-a3c8-11da-a746-0800200b9a66` | kg | Use each unique accepted lot's measured petroleum mass across its sampled phases at first custody transfer. Keep wet mixture, co-recovered water and any other material on independently declared bases. |
| match_stage | all inventory rows | Declared numerator property | Declared row unit | Match all quantities to the same completed reach-stage cohort and report them per 1 kg reference flow. Retain unique identifiers, original units and unnormalized evidence. |
| align_units | all inventory rows | Measured mass or energy | kg or MJ | Convert litres or other volume records only with a documented density for the corresponding stream, phase and measurement conditions. Convert metered kWh to MJ with 3.6 MJ/kWh. Retain the original reading, conversion and applicable conditions. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Pre-existing floating petroleum of identified origin or defensibly bounded class in a mapped freshwater reach, with baseline condition, relevant flow/water levels, response stage designation, and approved plan and endpoint. |
| starting_condition_role | Pre-existing contamination is a site condition. The foreground is the contractor's remediation activity and actual stage-caused exchanges. |
| product_classification_scope | On-site approved surface-water remediation by mechanical collection of floating petroleum in one freshwater reach. |
| recursive_input_rule | Record evidenced purchased support as its actual input with declared activity and provider coverage. Consolidate work within the same stage by reach, task and asset; pre-existing site conditions and prior independently delivered stages enter through the baseline record. |
| upstream_dataset_requirement | Link supplied fuel, grid electricity, consumables and any purchased support to representative backgrounds with declared technology, geography and inclusion. Check the division of transport, fuel supply and direct operation before chaining datasets. |
| disclosure | State site/staging boundaries, plan version, ownership and first accepted liquid custody transfer, stage window, actual observation conditions, resource attribution, stock carry, unresolved measurements and independently documented subsequent handling. |

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| b_gate | reach_stage | Begin with attributable mobilization under the approved plan. Include mechanical collection, integral containment, temporary holding, assigned equipment cleaning and actual endpoint checks. Close only with the approved stage endpoint accepted by its designated authority or documented delegate and the last eligible first liquid handover signed by the authorized receiver. | `unsd-cpc-3-2025`, `epa-enbridge-plan-2010`, `epa-enbridge-qa` |
| b_route | reach_stage | Apply to a floating petroleum collection route that retains the recovered liquid for transfer, including natural phase stratification in holding. Exclude reaches whose claimed output depends on bank or sediment removal, submerged oil agitation, chemical or thermal treatment, or routine decanting before custody transfer. | `epa-enbridge-fosc-2016`, `noaa-skimming-mixture` |
| b_fate | reach_stage | Keep vessel-to-tank and tank-to-tank movements under the same custodian in the internal ledger. Use the first documented handover to the authorized receiving custodian, even when that receiver's next action is temporary storage. Classify actual waste and recipient from custody and characterization evidence. Represent attributable releases crossing to an environmental compartment as separate elementary flows and carry off-site transport and treatment in the recipient's system where studied. | `epa-enbridge-fosc-2016`, `noaa-skimming-mixture` |
| b_stage_duties_and_coverage | reach_stage | Include road support, vessel propulsion or auxiliaries, recovery machinery and actual stationary generation only for documented duties assigned to the approved stage through its existing endpoint and liquid handoff. Keep travel, pumping, transfers and others' responses outside that assignment separate. Match engine source class before applying any emissions method. Where a purchased complete workboat or vehicle operation covers fuel and direct emissions, record the actual provider coverage and suppress duplicate foreground exchanges for the same duties. | `ipcc-mobile-combustion-2006` `epa-mobile-ghg` `epa-port-emission-guidance-2022` `epa-moves6-overview-2026` `epa-nonroad-ci-exhaust` `epa-stationary-ghg` `epa-ap42-industrial-engines` |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| reach_stage | Stage mobilization, collection, verification and first handover | required | An approved freshwater reach stage with both verified endpoint and first authorized custody transfer | foreground | accepted_removal_service, 1 kg |

### Process: Stage mobilization, collection, verification and first handover (`reach_stage`)

Meter actual support and operating inputs throughout the stage, including local vessel and vehicle activity, required inspection, sampling and attributable demobilization within the stage gate. Use disaggregated asset logs for shared supplies and retain the underlying work records even where exchange identities require confirmation. Add separate chemically or physically specific rows for any other actual purchased service, fuel, consumable, sampled waste, or direct pollutant. An actual quantified release or waste transfer remains reportable whether its native identity has been verified or still needs review.

#### Inputs

##### Product flows

###### Diesel for mobilization (`mobilization_diesel`)

Include fuel for geographically attributable mobilization, demobilization and local support trips in the approved stage.

- Selected flow: Diesel fuel
- Flow property / unit: Mass / kg
- Amount rule: Reconcile the grade-specific upstream fuel supplied for documented trips, including attributable burn and identified unburned losses once. Keep unused returns and other-duty fuel out. Include only the supply uncovered by a complete provider operation. Divide the matched-stage quantity by Q.
- Value mode: Calculated from actual stage records (`calculated_value`)
- Specificity: site_specific
- Normalization basis: per 1 kg reference flow
- Basis kind: reference_flow
- Evidence kind: Method formula (`method_formula`)
- Collection protocol: `cp_stage_engine_activity`
- Sources: `epa-enbridge-fosc-2016` `epa-mobile-ghg` `epa-moves6-overview-2026`

###### Diesel for recovery equipment (`recovery_diesel`)

Include fuel for diesel-powered collection and transfer equipment, including logged idle time within the stage.

- Selected flow: Diesel fuel
- Flow property / unit: Mass / kg
- Amount rule: Use records for actual skimmer, pump, workboat propulsion and auxiliary engines and generators. Attribute upstream supply for burn plus evidenced unburned losses, excluding unrelated or full-use provider coverage. Electricity produced by a foreground generator is internal. Divide the matched-stage quantity by Q.
- Value mode: Calculated from actual stage records (`calculated_value`)
- Specificity: site_specific
- Normalization basis: per 1 kg reference flow
- Basis kind: reference_flow
- Evidence kind: Method formula (`method_formula`)
- Collection protocol: `cp_stage_engine_activity`
- Sources: `epa-enbridge-fosc-2016` `epa-port-emission-guidance-2022` `epa-stationary-ghg`

###### Grid electricity for recovery and staging (`staging_electricity`)

Include grid electricity delivered to recovery pumps, tanks, decontamination or stage-attributable quality checks.

- Selected flow: Purchased grid electricity
- Flow property / unit: Energy / MJ
- Amount rule: Use submetered consumption or validated time-linked metering and record the actual supplying grid and voltage. Divide the matched-stage quantity by Q.
- Value mode: Calculated from actual stage records (`calculated_value`)
- Specificity: site_specific
- Normalization basis: per 1 kg reference flow
- Basis kind: reference_flow
- Evidence kind: Method formula (`method_formula`)
- Collection protocol:
- Sources: `epa-enbridge-fosc-2016`

###### Water supplied to equipment cleaning (`cleaning_water`)

Include potable water used for equipment cleaning attributable to this stage where this supply is used.

- Selected flow: Potable water
- Flow property / unit: Mass / kg
- Amount rule: Record actual drawn mass or convert a metered volume using documented water density and conditions. Divide the matched-stage quantity by Q.
- Value mode: Calculated from actual stage records (`calculated_value`)
- Specificity: site_specific
- Normalization basis: per 1 kg reference flow
- Basis kind: reference_flow
- Evidence kind: Method formula (`method_formula`)
- Collection protocol:
- Sources: `epa-enbridge-fosc-2016`

###### Polypropylene sorbent pad consumed (`polypropylene_pad`)

Include polypropylene pads where used for collection-adjacent control or equipment handling.

- Selected flow: Polypropylene oil sorbent pad
- Flow property / unit: Mass / kg
- Amount rule: Verify pad material and dry unit mass by stock and use records. Reconcile issued, unused returned and closing quantities. Divide the matched-stage quantity by Q.
- Value mode: Calculated from actual stage records (`calculated_value`)
- Specificity: site_specific
- Normalization basis: per 1 kg reference flow
- Basis kind: reference_flow
- Evidence kind: Method formula (`method_formula`)
- Collection protocol: `cp_stage_sorbent_material`
- Sources: `epa-enbridge-fosc-2016` `epa-ncp-sorbents`

###### Polypropylene sorbent boom supplied to the stage (`polypropylene_sorbent_boom`)

Use only for independently identified sorbent boom with verified polypropylene construction used in the approved mechanical recovery stage. Confirm the sorbent core and cover construction from actual product evidence. If a distinct composite assembly is used, inventory it under its verified identity or its evidenced constituent mass bases. Keep dry inputs distinct from pads, reusable non-sorbent barriers and captured liquid. Subtract unused returns; count a shared reusable boom using its documented service coverage and exclude any coverage already purchased with the equipment service.

- Selected flow: Polypropylene oil sorbent boom
- Flow property / unit: Mass / kg
- Amount rule: Attributed dry polypropylene sorbent boom kg divided by Q
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol: `cp_stage_sorbent_material`
- Sources: `epa-enbridge-recovery-plan-approved`; `epa-enbridge-waste-plan`; `epa-ncp-sorbents`

#### Outputs

##### Product flows

###### Accepted freshwater surface petroleum removal service (`accepted_removal_service`)

This product exchange quantifies the completed stage service. Only confirmed petroleum in uniquely accepted handover lots supplies the mass basis.

- Selected flow: Mechanical freshwater surface petroleum removal service
- Flow property / unit: Mass / kg
- Amount rule: 1 kg
- Value mode: Fixed reference quantity (`fixed_value`)
- Specificity: site_specific
- Normalization basis: per 1 kg reference flow
- Basis kind: reference_flow
- Evidence kind: Method formula (`method_formula`)
- Collection protocol:
- Sources: `unsd-cpc-3-2025` `epa-enbridge-fosc-2016` `noaa-skimming-mixture`

##### Waste flows

###### Recovered oily liquid at first authorized handover (`recovered_oily_liquid`)

Record the actual whole liquid handed into the named authorized recipient's custody. Batch petroleum content remains a service measurement attribute while whole-stream mass represents the physical transfer.

- Selected flow: Petroleum-contaminated recovery liquid
- Flow property / unit: Mass / kg
- Amount rule: Use each signed lot's net wet mass, including water, once. Keep tank-to-tank movement internal and link the recorded waste classification and receiving route. Divide the matched-stage quantity by Q.
- Value mode: Calculated from actual stage records (`calculated_value`)
- Specificity: site_specific
- Normalization basis: per 1 kg reference flow
- Basis kind: reference_flow
- Evidence kind: Method formula (`method_formula`)
- Collection protocol:
- Sources: `epa-enbridge-fosc-2016` `noaa-skimming-mixture`

###### Equipment washwater sent to authorized handling (`equipment_washwater`)

Record the separately collected oily washwater from attributable equipment cleaning when it crosses into authorized handling.

- Selected flow: Petroleum-contaminated equipment washwater
- Flow property / unit: Mass / kg
- Amount rule: Use net measured wet mass at transfer and keep washwater and associated petroleum in the operating-waste ledger. Disclose any remaining stock and establish destination with actual records. Divide the matched-stage quantity by Q.
- Value mode: Calculated from actual stage records (`calculated_value`)
- Specificity: site_specific
- Normalization basis: per 1 kg reference flow
- Basis kind: reference_flow
- Evidence kind: Method formula (`method_formula`)
- Collection protocol:
- Sources: `epa-enbridge-fosc-2016`

###### Used polypropylene sorbent pads sent to authorized handling (`waste_polypropylene_pad`)

Record used pads as a separate waste stream when transferred. Uptake on pads is recorded separately from the liquid service basis.

- Selected flow: Petroleum-contaminated polypropylene sorbent pad
- Flow property / unit: Mass / kg
- Amount rule: Use net transferred wet mass after container tare. Reconcile used pad stocks, loading evidence, and documented recipient and routing. Divide the matched-stage quantity by Q.
- Value mode: Calculated from actual stage records (`calculated_value`)
- Specificity: site_specific
- Normalization basis: per 1 kg reference flow
- Basis kind: reference_flow
- Evidence kind: Method formula (`method_formula`)
- Collection protocol: `cp_stage_sorbent_material`
- Sources: `epa-enbridge-fosc-2016` `epa-enbridge-waste-plan`

###### Spent polypropylene sorbent boom transferred separately (`waste_polypropylene_sorbent_boom`)

Use when the actual spent boom of verified construction is transferred under a distinct authorized waste record. Count net wet mass after container tare, including attached oil and water. Deduplicate co-managed wet wastes against the authority's actual transfer classification. Keep retained, reused and cleaned equipment in the appropriate site ledgers, and account for any separated liquid only at its actual eligible route and gate. Sorbent petroleum remains outside the accepted liquid service basis while held on the boom.

- Selected flow: Petroleum-contaminated polypropylene sorbent boom
- Flow property / unit: Mass / kg
- Amount rule: Attributed separately transferred wet boom kg divided by Q
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol: `cp_stage_sorbent_material`
- Sources: `epa-enbridge-recovery-plan-approved`; `epa-enbridge-waste-plan`; `epa-ncp-sorbents`

##### Elementary flows

###### Direct fossil carbon dioxide from diesel combustion (`diesel_carbon_dioxide`)

Account for direct combustion of diesel within the foreground when the linked dataset covers fuel supply alone.

- Selected flow: Carbon dioxide, fossil, to air
- Flow property / unit: Mass / kg
- Amount rule: Use actual compatible site measurement or a source-matched fossil carbon factor on reconciled actual burn. Account for the same carbon only once with the biogenic combustion row and provider scope. Divide the matched-stage quantity by Q.
- Value mode: Calculated from actual stage records (`calculated_value`)
- Specificity: site_specific
- Normalization basis: per 1 kg reference flow
- Basis kind: reference_flow
- Evidence kind: Method formula (`method_formula`)
- Collection protocol: `cp_stage_engine_activity`
- Sources: `epa-enbridge-fosc-2016` `ipcc-mobile-combustion-2006` `epa-port-emission-guidance-2022` `epa-stationary-ghg`

###### Stage-attributable benzene released to air (`benzene_to_air`)

Apply when evidence identifies a benzene release attributable to in-scope collection or staging.

- Selected flow: Benzene to air
- Flow property / unit: Mass / kg
- Amount rule: Use a stage-specific mass measurement or an independently supported estimate separating attributable releases from ambient incident levels. Report any unresolved release explicitly. Divide the matched-stage quantity by Q.
- Value mode: Calculated from actual stage records (`calculated_value`)
- Specificity: site_specific
- Normalization basis: per 1 kg reference flow
- Basis kind: reference_flow
- Evidence kind: Method formula (`method_formula`)
- Collection protocol:
- Sources: `epa-enbridge-fosc-2016`

###### Stage-attributable benzene released to freshwater (`benzene_to_freshwater`)

Apply when an evidenced stage-caused freshwater release contains benzene. River contamination before mobilization is a starting condition.

- Selected flow: Benzene to freshwater
- Flow property / unit: Mass / kg
- Amount rule: Pair the actual escaped liquid quantity with representative analytical evidence for the release when available and carry uncertainty. Record the applicable recipient compartment. Divide the matched-stage quantity by Q.
- Value mode: Calculated from actual stage records (`calculated_value`)
- Specificity: site_specific
- Normalization basis: per 1 kg reference flow
- Basis kind: reference_flow
- Evidence kind: Method formula (`method_formula`)
- Collection protocol:
- Sources: `epa-enbridge-fosc-2016`

###### Biogenic carbon dioxide from stage diesel equipment (`stage_biogenic_co2_exhaust`)

Use for the evidenced biogenic exhaust fraction only. Require the actual fuel blend and documented biogenic carbon basis. Balance fossil and biogenic fractions to the same total CO2 using disjoint carbon amounts. Apply only to the actual foreground engine and activity class with an independently matched coverage record.

- Selected flow: Biogenic carbon dioxide from diesel equipment to air
- Flow property / unit: Mass / kg
- Amount rule: Attributed direct exhaust biogenic carbon dioxide kg divided by Q
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol: `cp_stage_engine_activity`
- Sources: `epa-mobile-ghg`; `ipcc-mobile-combustion-2006`; `epa-port-emission-guidance-2022`; `epa-stationary-ghg`

###### Methane from stage diesel equipment (`stage_ch4_exhaust`)

Use source-specific CH4 measurement or an activity and factor matched to the actual engine, fuel and operating mode. Keep exhaust distinct from any noncombustion release. Apply only to the actual foreground engine and activity class with an independently matched coverage record.

- Selected flow: Methane from diesel equipment to air
- Flow property / unit: Mass / kg
- Amount rule: Attributed direct exhaust methane kg divided by Q
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol: `cp_stage_engine_activity`
- Sources: `epa-mobile-ghg`; `ipcc-mobile-combustion-2006`; `epa-port-emission-guidance-2022`; `epa-stationary-ghg`

###### Nitrous oxide from stage diesel equipment (`stage_n2o_exhaust`)

Use source-specific N2O measurement or a matched factor and activity explicitly covering this engine and duty. MOVES nonroad results do not include N2O. Keep an uncovered amount unresolved. Apply only to the actual foreground engine and activity class with an independently matched coverage record.

- Selected flow: Nitrous oxide from diesel equipment to air
- Flow property / unit: Mass / kg
- Amount rule: Attributed direct exhaust nitrous oxide kg divided by Q
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol: `cp_stage_engine_activity`
- Sources: `epa-mobile-ghg`; `ipcc-mobile-combustion-2006`; `epa-moves6-overview-2026`; `epa-port-emission-guidance-2022`; `epa-stationary-ghg`

###### Carbon monoxide from stage diesel equipment (`stage_co_exhaust`)

Use pollutant-specific exhaust evidence covering the actual engine controls, cold or warm state, and load. Keep measurements of other CO sources separate. Apply only to the actual foreground engine and activity class with an independently matched coverage record.

- Selected flow: Carbon monoxide from diesel equipment to air
- Flow property / unit: Mass / kg
- Amount rule: Attributed direct exhaust carbon monoxide kg divided by Q
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol: `cp_stage_engine_activity`
- Sources: `epa-moves6-overview-2026`; `epa-nonroad-ci-exhaust`; `epa-port-emission-guidance-2022`; `epa-ap42-industrial-engines`

###### Nitrogen oxides expressed as nitrogen dioxide from stage diesel equipment (`stage_nox_exhaust`)

Use only for an aggregate exhaust result with a documented compatible NO2-equivalent mass basis. Do not substitute it for released NO2 alone, or sum it with NO or NO2 amounts covering the same exhaust. Where reporting individual species, use measured or validated separate species and disjoint coverage. Apply only to the actual foreground engine and activity class with an independently matched coverage record.

- Selected flow: Nitrogen oxides expressed as nitrogen dioxide from diesel equipment to air
- Flow property / unit: Mass / kg
- Amount rule: Attributed direct exhaust nitrogen oxides expressed as nitrogen dioxide kg divided by Q
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol: `cp_stage_engine_activity`
- Sources: `epa-moves6-overview-2026`; `epa-nonroad-ci-exhaust`; `epa-port-emission-guidance-2022`; `epa-ap42-industrial-engines`

###### Sulfur dioxide from stage diesel equipment (`stage_so2_exhaust`)

Use measured SO2 or a matched method with the actual fuel sulfur and documented sulfur conversion and control coverage. A fuel purchase or limit does not establish SO2 released. Apply only to the actual foreground engine and activity class with an independently matched coverage record.

- Selected flow: Sulfur dioxide from diesel equipment to air
- Flow property / unit: Mass / kg
- Amount rule: Attributed direct exhaust sulfur dioxide kg divided by Q
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol: `cp_stage_engine_activity`
- Sources: `epa-moves6-overview-2026`; `epa-nonroad-ci-exhaust`; `epa-port-emission-guidance-2022`; `epa-ap42-industrial-engines`

###### Exhaust particulate matter no larger than 2.5 micrometres from stage diesel equipment (`stage_pm25_exhaust`)

Use only the measured or modeled exhaust PM2.5 fraction on the method's compatible aerodynamic cut and filterable or condensable basis. Record aftertreatment and regeneration where relevant. Exclude abrasion and resuspension. Do not sum overlapping particle size fractions or count separately reported constituents twice. Apply only to the actual foreground engine and activity class with an independently matched coverage record.

- Selected flow: Exhaust particulate matter no larger than 2.5 micrometres from diesel equipment to air
- Flow property / unit: Mass / kg
- Amount rule: Attributed direct exhaust PM2.5 kg divided by Q
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol: `cp_stage_engine_activity`
- Sources: `epa-moves6-overview-2026`; `epa-nonroad-ci-exhaust`; `epa-port-emission-guidance-2022`; `epa-ap42-industrial-engines`

## 7. Allocation and Co-product Handling

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| a_assign | reach_stage | Assign dedicated trip fuel, collection effort, staging, verification and demobilization directly from traceable logs. Subdivide shared assets or allocate residual shared totals using a documented causal driver such as assigned operating hours or metered duty. Reconcile assigned and other-task shares to the raw total and disclose allocation uncertainty. | `epa-enbridge-fosc-2016` |
| a_attempts | reach_stage | Keep repeated passes, no-recovery shifts and repeat tests needed for this reach-stage in its numerator. If closure is deferred, keep stocks and associated burdens with their original cohort until gate completion. For a cancelled or separate stage without qualified output, disclose its activities and zero qualified mass outside the normalized output of other stages. | `epa-enbridge-plan-2010`, `epa-enbridge-fosc-2016` |
| a_waste | recovered_oily_liquid, equipment_washwater, waste_polypropylene_pad, waste_polypropylene_sorbent_boom | Attribute the foreground to the removal service. The liquid and other wastes follow their documented custody route. Later recovery value, treatment benefits and avoided spill damages require separate downstream or consequential analysis. | `epa-enbridge-fosc-2016`, `noaa-skimming-mixture` |

## 8. Foreground Data Collection, Calculation, and Quality Rules

Collect numerator observations and signed gate records using one reach-stage identifier, distinct activity and lot identifiers, and the full service calendar. Use auditable calibrated measurement records. If a job crosses a reporting cut, retain physical inventory and attributable burden carryovers by cohort. A sample taken from one phase, or one convenience sample from a heterogeneous lot, establishes the sampled phase or portion only. Require a representative whole-lot sample where defensible or sample and quantify each oil-rich, aqueous and emulsion phase separately. Use method targets and analyte coverage compatible with the petroleum present, including the treatment of matrix interference, non-petroleum hydrocarbons, blanks and quantification limits. Preserve uncertainty or withhold normalization when verified petroleum mass cannot be established. The cited case reports support the distinction among petroleum, oily water and other streams. Use actual site evidence for the endpoint, fraction, resource use, direct emissions and subsequent handling; a transferable case-specific quantitative range is unavailable.

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_stage_gate | reach_stage | Reach, endpoint and eligible completion | Approved plan, inspection and acceptance register | reach ID and mapped limits; initial floating petroleum and water conditions; applicable plan/version and approved endpoint; observations and method; authority/delegate and signature; timing; deviations; lot and receiver IDs | Verify the plan approval and permit conditions when relevant; match time- and location-stamped observations, testing where specified, and actual authorized endpoint signoff to the reach and custody register | stage, dated event | Baseline, each required verification and each gate event | First attributable mobilization through acceptance and final first liquid handover | Declared freshwater reach and its designated staging and handover points | One qualified cohort with the complete set of unique first handover lots | Approved plan, inspection and deviation records, signed acceptance and first receiver records |
| cp_liquid_mass | reach_stage | Bulk liquid, phase composition and accepted petroleum | Transfer, tank and analytical records | unique lot, tank and phase IDs; time; gross and tare or volume and density at measured conditions; phase mass or shares; measured petroleum and water mass fractions; solids or other documented constituents; method, uncertainty and custody | Pair calibrated weight or volume and density with traceable representative samples and documented phase coverage. Match signed manifests and actual first transfers to tank movements and sample chain of custody | kg, kg/kg, m3, kg/m3 | Each capture lot, tank stock boundary, relevant phase sample and first handover | Earliest capture through final first transfer, including stock carryover at reporting cuts | Reach-linked recovery tanks and receiving handover points | Sum eligible phase petroleum mass once per accepted first transfer, keeping whole wet mass and water separate | Calibration and field logs, laboratory report with detection limits and uncertainty, signed net mass, manifest and sample custody records |
| cp_resources | reach_stage | Inputs, support and assigned equipment use | Asset, meter, stock and trip records | task, shift and asset IDs; actual activity and idle hours; fuel grade and readings; trip scope; purchased kWh and grid; cleaning-water quantity; dry pad stock and returns; bought support scope; allocation driver | Meter use when possible; reconcile inventory changes and utilization logs to deliveries and invoices; verify provider and direct coverage before normalizing | kg, kWh, MJ, h | Each trip and shift, with stock reconciliation at every reporting cut | Attributable mobilization and support through completion, including assigned demobilization and repeated attempts | Declared reach, local staging and identified service-related travel | Sum attributable unnormalized quantities by exchange and cohort before dividing by qualified petroleum mass | Meter or stock records, matched dispatch logs, invoices, asset duties and allocation reconciliation |
| cp_fates | reach_stage | Residual stocks, waste custody and direct releases | Waste, balance and incident register | stream/lot IDs; opening and closing wet mass and composition; unique movements; washwater, pads and samples; recipient and treatment status; spills or losses; release substance, compartment, quantity and method | Reconcile gross/tare or calibrated volume-based measurements and sampled composition against the stock and transfer ledgers. Link actual destination and retain measured or method-supported direct emissions independently of the balance gap | kg, dated event | Each material custody change, stock boundary and documented release | From first capture through first handover and the matched activity window | Foreground staging tanks, handling, points of authorized transfer and actual release points | Reconcile stock movements and transfers by stream and preserve distinct environmental releases and unresolved variances | Transfer tickets, stock ledger, authorized custody, incident reports and method evidence |
| cp_stage_engine_activity | reach_stage | Fuel supply, actual diesel burn, equipment duty and exhaust | Fuel reconciliation, engine and trip records, source tests or model runs and provider inventory | asset, owned or contracted duty, vehicle class or vessel and propulsion/auxiliary engine ID, power and model year, emission tier and controls, grade and blend, carbon and fuel sulfur where relevant, fuel meters and stock returns, loss and fate, starts, idle or load and runtime, engine work or trip distance, duty and reach ID, model or measurement basis and coverage | Record attributable trip segments, vessel operating observations and engine duty directly or with evidenced allocations. Reconcile supply versus net burn and record fuel conversions, unrelated work and full-use coverage separately. | L, kg, h, km, kWh | per trip or shift, source window and stock cut | all assigned mobilization, recovery, verification and in-scope demobilization | road segments, reach-stage vessel and support assets and actual land equipment | per 1 kg reference flow | asset and power records, calibrated meters, fuel grade and documented source-method validity and supplier coverage |
| cp_stage_sorbent_material | reach_stage | Actual dry sorbent supplies and separately transferred wastes | Product specifications, issue and return logs and signed waste manifests | sorbent type and product ID, core and cover composition, dry net mass, issues and unused returns, reuse and common-duty hours or placements and burdens, wet net weight and tare, run or reach, first distinct custody transfer, receiver, treatment route, any recovered oil or water and stock change | Trace supplied and used mass separately from whole wet transferred waste. Trace reused boom and separately recovered liquids to actual fates. Link split or mixed consignments to approved classification and enter them only once. | kg | each issue, reuse or stock cut and actual waste handoff | same approved stage through the existing acceptance and handoff gate | recovery gear, local staging and documented solid-waste transfer | per 1 kg reference flow | supplier or manufacturer specification, original duty logs, weighed and signed independent custody, opening and closing amount reconciliation |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| calc_lot_petroleum | accepted_removal_service, recovered_oily_liquid | For lot j, correct measured wet mass for tare. Use m_jk for the measured wet mass of each phase k and f_jk for its measured petroleum mass fraction. Determine P_j = sum over k of (m_jk × f_jk). Use one phase encompassing the lot only when whole-lot representativeness is supported. Verify phase mass totals against independently measured whole wet mass and use separately measured water fractions to check water and other constituents. Apply uncertainty at the actual measurement basis. | cp_liquid_mass; cp_fates | Accepted-lot petroleum in kg, whole wet kg, water kg and uncertainty | `epa-enbridge-fosc-2016` `noaa-skimming-mixture` |
| calc_stock_reconcile | reach_stage | Reconcile wet mass and petroleum and water separately: opening stock + measured captures + evidenced stage additions = signed first handovers + other documented dispositions + closing stock + separately quantified losses, within justified measurement uncertainty. Cancel paired internal movements when aggregating. Keep oil in separately discarded pads, sorbent boom and washwater outside the signed recovery-liquid denominator and distinguish recorded movements into these streams from environmental loss. Investigate unreconciled differences and preserve them with stated uncertainty. | cp_liquid_mass; cp_fates | Reconciled stocks, transfers and measured losses by compartment and constituent | `epa-enbridge-fosc-2016` `noaa-skimming-mixture` |
| stage_fuel_supply_burn_and_exhaust | Stage mobile and fixed diesel assets | By actual grade and asset reconcile opening usable stock plus receipts and transfers in with closing stock, unused returns and transfers out, verified combustion and verified noncombustion losses. Attribute both to the eligible duty and subtract unrelated work. Use verified grade-specific density or heating value only for compatible conversions. For upstream-only fuel inputs record actual attributable burn plus evidenced attributable unburned losses once, with their actual containment, waste or environmental fate recorded separately. Loading, dispensing or metering establishes actual burn only when unused returns, drainage, bypass or recirculation and other noncombustion uses are ruled out or quantified and subtracted. Preserve unexplained balances as gaps. For each source and species use valid measured exhaust mass or multiply the matching factor and activity. Fuel-based factors use burned fuel only. Work factors use evidenced engine work or power times measured or justified stage load and operating time on the offered basis. Distance and mode factors use actual road segments, starts and idle periods with a compatible duty basis. Distinguish vessel propulsion and auxiliaries, portable nonroad machinery and stationary generators or pumps. Check engine class, year, size, emission controls and sulfur or carbon basis as applicable. Match intervals and fuel blend, and record fossil and evidenced biogenic CO2 separately without overlapping carbon accounting. Keep full-use provider coverage and foreground segments disjoint. | Duty and fuel ledger, matched fuel and equipment records, source measurements or factors, method-appropriate modes and conversions, known unburned fate and auditable supplier scope | Unnormalized attributable fuel inputs, net burn or other compatible activity and released exhaust kg by species and source, with gaps | `ipcc-mobile-combustion-2006` `epa-mobile-ghg` `epa-port-emission-guidance-2022` `epa-moves6-overview-2026` `epa-nonroad-ci-exhaust` `epa-stationary-ghg` `epa-ap42-industrial-engines` |
| stage_sorbent_and_containment_fates | Sorbent inputs and actual net waste transfers | Track each pad or sorbent boom by actual material, dry mass, new issue, usable stock, unused returns and documented consumption. Attribute reusable equipment once over actual covered duty or documented service life. Record actual wear or measured waste transfer; gross wet mass less container tare is not dry material consumed. Identify any spent boom separately on verified transfer. Cancel paired internal relocations and record the first distinct external transfer of each physical material only once. Keep liquid recovered within scope on its own trace, with contaminated sorbents and washwater excluded from Q. Never derive an environmental release from net uptake or an unreconciled amount. | Dry stock and duty ledger, product construction, actual wet tare and receiver records and matched stage ID | Unnormalized attributable dry supplied or allocated mass and separately conveyed wet waste mass by actual identity | `epa-enbridge-recovery-plan-approved` `epa-enbridge-waste-plan` `epa-ncp-sorbents` |
| calc_service_basis | all inventory rows | Q is the sum of P_j across unique eligible first handover lots for the complete accepted reach-stage. Count only contents traced to this stage; segregate pre-existing or other-reach contents in shared equipment, and withhold unresolvable lots. Where using an unadjusted ledger, apply attributable opening carry and current measured quantities less closing carry and other-task shares once. Use reconciled raw numerator quantities from source-specific rules without another adjustment. For each exchange report its reconciled assigned numerator divided once by Q, where Q is positive and empirically supported. Verify receiver corrections or returned/rejected loads by restating the original lot outcome before any subsequent eligible handover is counted. | cp_stage_gate; cp_liquid_mass; cp_resources; cp_fates | Exchange quantity per 1 kg reference flow | `epa-enbridge-plan-2010` `epa-enbridge-fosc-2016` `noaa-skimming-mixture` |
| calc_direct_emissions | stage-caused noncombustion releases and diesel source integration | Quantify only actual stage-attributable material release. For air use measured source mass or validated net source flux or compatible concentration and measured discharged gas volume matched to the stage, with incident background separated. For freshwater use actual attributable escaped quantity and matched representative constituent analysis on that liquid's mass or volume basis. Use measured compound concentration multiplied by the matching escaped volume or mass with applicable unit conversion. Do not substitute a whole-lot petroleum assay, overlapping hydrocarbon totals, ambient concentrations, starting river contamination or material in managed containment. Keep other named constituents as individual species only where actual evidence identifies and quantifies them. For engines use the source-specific raw output and provider coverage above. Preserve unsupported quantities, detection limits and measured incident and baseline distinctions. | cp_resources; cp_fates | Attributed pollutant mass by substance and receiving compartment, provider coverage and disclosed gaps | `epa-enbridge-fosc-2016` |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| q_gate | accepted_removal_service | The authority-approved endpoint applies to this reach and this stage, with the outcome and actual duties signed by a designated entity. Every included liquid lot is linked to unique first authorized receipt and an accountable custodian. | Approved plan and geography, time-linked inspection or tests, gate signoff and signed transfer register |
| q_sampling | accepted_removal_service, recovered_oily_liquid | Demonstrate representative coverage of free oil, water and emulsion where present, an analysis compatible with the actual petroleum, unit/density traceability and uncertainty sufficient to support positive qualified petroleum mass. | Independent weight and phase evidence, sample plan and chain of custody, analytical results, reporting limits and balance |
| q_coverage | all inventory rows | Reconcile the numerator and denominator to the same complete cohort, including repeated work, stock carryovers, residue disposition and actual direct or purchased support. Every material missing or unresolved exchange remains identifiable and materiality is documented before use. | Cohort task and meter logs, baseline and closing inventory, provider boundary review, custody and uncertainty records |
| q_comparability | accepted_removal_service | Comparison needs equivalent reach and starting condition classes, petroleum, hydrology, endpoint performance, evidence quality and downstream boundary coverage. Declare route variation that changes any of these dimensions. | Mapped reach, baseline observations, stage acceptance, laboratory scope and destination records |

## 9. Validation Rules

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| v_gate | accepted_removal_service | Require approved plan, dated and location-matched verification, authorized stage acceptance and traceable signed first liquid handovers. Hold results when either gate condition is pending or an allocated cohort remains open. | `unsd-cpc-3-2025`, `epa-enbridge-plan-2010`, `epa-enbridge-qa` |
| v_denominator | accepted_removal_service, recovered_oily_liquid | Reproduce Q from unique reach-attributed lots on a consistent petroleum basis. Check the phase coverage, fractions, net weights, analytical limits, uncertainty, independently checked water and petroleum balances, and duplicate or reversed transactions. Reject whole oily liquid mass, reported original spill volume and assumed removal percentages as bases. | `epa-enbridge-fosc-2016`, `noaa-skimming-mixture` |
| v_inventory | all inventory rows | Verify numerator assignment and provider coverage and retain actual directly caused emissions in the correct compartment. Keep first custody transfers separate from environmental releases and later treatment. Document measurement gaps and why any remaining variance is acceptable under the declared uncertainty, or withhold the affected result. | `epa-enbridge-fosc-2016`, `noaa-skimming-mixture` |
| v_identity | accepted_removal_service | Verify the native service flow and the actual property and unit-group link before using a database-linked exchange. Verify the site requirements and applicability separately. | `unsd-cpc-3-2025` |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | foreground_dataset |
| downstream_use | Link the stage-specific service inventory to a remediation assessment with separately documented downstream handling. |
| allowed_use | One qualified freshwater reach-stage through verified endpoint acceptance and first liquid custody transfer, on measured petroleum mass with traceable composition. |
| excluded_use | Spill-wide oil budget, percentage removed, ecological restoration, submerged or soil remediation, generic oil-collection production, cross-route comparison without matched endpoints, or authorization for treatment. |
| required_metadata | Reach, petroleum and water context, scope and jurisdiction, approved endpoint and verification results, dates, equipment and staging, signed custody, petroleum and water measurement basis, and inventory attribution. |
| required_quality_disclosure | Phase representativeness and uncertainty, accepted lot coverage, reversible transfers and stock carryovers, actual stream fate, missing data, linked-flow compatibility and downstream exclusions. |
| update_trigger | Changed plan, stage endpoint, reach or petroleum, collection or custody route, phase sampling or mass measurement basis, or allocation of shared support. |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc-3-2025 | official_guidance | [UNSD CPC Version 3.0 Explanatory Notes, 30 June 2025, p. 516](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=516) | Approved on-site surface-water remediation boundary and neighboring soil/groundwater, containment and monitoring scopes. |
| epa-enbridge-plan-2010 | official_guidance | [U.S. EPA Enbridge Administrative Record, Oil Recovery and Containment Plan, AR-0008, §§5 and 6.3–6.5](https://archive.epa.gov/region5/enbridgespill/ar/web/pdf/enbridge-ar-0008.pdf), and [final approved August 2010 work plans](https://www.epa.gov/enbridge-spill-michigan/final-approved-enbridge-work-plans-august-2010) | Reach-specific endpoint and signoff conditions, documented operations and recovery in a freshwater response, with a separate plan for waste transport and treatment. |
| epa-enbridge-qa | official_guidance | [U.S. EPA Enbridge response questions and answers, river system and containment](https://archive.epa.gov/region5/enbridgespill/web/html/qanda.html) | Floating oil collection at river control points and its distinction from protective or submerged-oil containment. |
| epa-enbridge-fosc-2016 | official_guidance | [U.S. EPA Federal On-Scene Coordinator Desk Report for the Enbridge Line 6B Oil Spill, 2016, §§5.1.4–5.1.5 and 5.10.1–5.10.3](https://www.epa.gov/sites/default/files/2016-04/documents/enbridge-fosc-report-20160407-241pp.pdf) | Actual freshwater mechanical recovery, holding and waste streams, and use of analytical evidence paired with measured waste quantity to estimate recovered oil. |
| noaa-skimming-mixture | official_guidance | [NOAA Office of Response and Restoration, What Does It Take to Clean up the Cleanup From an Oil Spill?](https://response.restoration.noaa.gov/node/1312) | Mechanical surface skimming collects water together with oil. Supports separate petroleum and mixture accounting, with site-specific quantities and freshwater eligibility determined independently. |
| ipcc-mobile-combustion-2006 | official_guidance | [2006 IPCC Guidelines, Volume 2, Chapter 3, §§3.2.1 and 3.3.1](https://efdb.ipcc-nggip.iges.or.jp/public/2006gl/pdf/2_Volume2/V2_3_Ch3_Mobile_Combustion.pdf) | Road and nonroad GHG methods, by actual source and activity basis. No default factor is selected by this PCR. |
| epa-mobile-ghg | official_guidance | [U.S. EPA, Direct Emissions from Mobile Combustion Sources, §§2.1–2.4 and 4](https://www.epa.gov/sites/default/files/2020-12/documents/mobileemissions.pdf) | Road and nonroad CO2, CH4 and N2O methods, biogenic carbon and measured activity, and reconciliation of fuel purchases versus combustion. |
| epa-moves6-overview-2026 | method_factor | [U.S. EPA, Overview of MOVES6, EPA-420-R-26-005, Table 1-1 and §§3.1–3.3, 4.1](https://www.epa.gov/system/files/documents/2026-10/420r26005.pdf) | Pollutant coverage by model and source, and separate running, start and idle modes. Nonroad N2O requires other compatible evidence. No local rates are transferred. |
| epa-nonroad-ci-exhaust | method_factor | [U.S. EPA, Exhaust and Crankcase Emission Factors for Nonroad Compression-Ignition Engines in MOVES3.0.2, §§2 and 4–6](https://nepis.epa.gov/Exe/ZyPURL.cgi?Dockey=P1013KWQ.TXT) | Documents nonroad engine power, model year, control, modeled pollutants and activity basis. Use any factor only when applicability and version are demonstrated. |
| epa-port-emission-guidance-2022 | method_factor | [US EPA Port Emissions Inventory Guidance, §§4.2–4.6, 6 and 7](https://nepis.epa.gov/Exe/ZyPURL.cgi?Dockey=P1014J1S.TXT) | Distinguishes the spill-response workboat category, propulsion and auxiliaries, and other mobile regimes. Use actual engine sizing, controls and duty and verify that methods apply. No fleet-average values are assigned. |
| epa-ap42-industrial-engines | method_factor | [US EPA AP-42 §§3.3 and 3.4, Industrial and Large Stationary Diesel Engines](https://www.epa.gov/air-emissions-factors-and-quantification/ap-42-fifth-edition-volume-i-chapter-3-stationary-0) | Source-method screening for an actual stationary diesel generator or pump. Establish engine size, control, duty and pollutant basis before use, including measured size-specific exhaust if the factor is incompatible. |
| epa-stationary-ghg | official_guidance | [US EPA, Direct Emissions from Stationary Combustion Sources, §§1–2](https://www.epa.gov/sites/default/files/2020-12/documents/stationaryemissions.pdf) | Describes source measurement and fuel-based accounting of fuel carbon, stationary CH4 and N2O. Stationary applicability is independent of mobile-source methods. |
| epa-enbridge-recovery-plan-approved | official_guidance | [US EPA approved Enbridge Oil Recovery and Containment Plan, August 2010, §§6.2–6.5](https://www.epa.gov/sites/default/files/2016-06/documents/enbridge_final_oilrecovcontain_20100819.pdf) | Documents absorptive boom as distinct from containment and recovery equipment, its inspection and replacement. Does not establish actual polymer grade or use at another site. |
| epa-enbridge-waste-plan | official_guidance | [Enbridge Line 6B Waste Treatment, Transportation and Disposal Plan, waste characterization and solid waste handling](https://nepis.epa.gov/Exe/ZyPURL.cgi?Dockey=P1016WAV.txt) | Identifies impacted boom, pads and sorbents as potentially managed solid waste streams. Use actual transfer, routing and waste characterization for this reach-stage. |
| epa-ncp-sorbents | official_guidance | [US EPA National Contingency Plan Subpart J product guidance, Chapter 5](https://nepis.epa.gov/Exe/ZyPURL.cgi?Dockey=P101AQ0I.TXT) | Lists polypropylene as one possible sorbent material. Verify actual construction and do not infer polymer from use or waste type. |
