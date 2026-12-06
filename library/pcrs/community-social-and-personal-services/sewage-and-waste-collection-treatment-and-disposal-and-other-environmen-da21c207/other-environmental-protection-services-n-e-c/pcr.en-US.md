---
pcr_id: pcr.community-social-and-personal-services.sewage-and-waste-collection-treatment-and-disposal-and-other-environmen-da21c207.other-environmental-protection-services-n-e-c
language: en-US
status: candidate
sync_with: pcr.zh-CN.md
---

# Contract operation of an acidifying wet-deposition monitoring station

## 1. Scope and Applicability

The service operates one named, existing wet-only precipitation chemistry station under a documented work order or funded service agreement. It begins with assignment of the station and monitoring period and ends with first authorized acceptance of a station-period dataset for the defined wet-chemistry report. It covers field visits and routine servicing, wet-only collection, sample custody, logistics, laboratory analysis, linked quality assurance (QA), and delivery of the validated station data and coverage record. The commissioning entity specifies the data deliverable and acceptance requirements. The wet-chemistry report must declare the acidity measurement basis, such as pH, and individually identify the acidifying ions in scope, such as sulfate and nitrate. Preserve field precipitation depth and each applicable analytical result with the reported unit and detection qualifier. The operator and laboratory are custodians of the samples and records under the agreement. An authorized agency may release the accepted data publicly.

The United Nations explicitly includes monitoring of acidifying deposition in the broader category cited in the manifest. The USGS contract reported by SUNY Fredonia for continued operation of the Chautauqua County monitoring station and the NADP National Trends Network (NTN) site product for NY10 illustrate the existing-station service and a distinct station data deliverable. The USDA NIFA award also documents sponsored analytical, validation and data provision functions. These sources demonstrate the route. Each foreground study requires its own commission, dates and sign-off.

The service excludes site-specific monitoring of soil or groundwater remediation effectiveness (CPC 94420), weather-only observation, dry or total deposition assessment, new station installation and the supply or sale of instruments, active pollutant removal, and stand-alone laboratory analysis or processing of a dataset commissioned separately from station operation. Subsequent interpretation, modelling and damage assessment also fall outside the first delivery gate.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.community-social-and-personal-services.sewage-and-waste-collection-treatment-and-disposal-and-other-environmen-da21c207.other-environmental-protection-services-n-e-c |
| classification_refs | The official CPC leaf in the manifest covers this narrower operated-monitoring route. See the canonical mapping for the acceptance decision. |
| covered_products | Commissioned operation, wet chemistry measurement, QA and accepted station-period delivery from one existing wet-only collector and its collocated gauge. |
| excluded_products | Remediation performance, weather-only, active removal, equipment supply or installation, stand-alone testing or data processing, and later interpretation. |
| representative_product | Accepted QA-qualified station-period dataset for a defined wet-chemistry report under an existing-station operating commission. |
| production_route | Operate and service the assigned wet-only station, transfer identified samples, test and review results and coverage, and hand off one controlled dataset version. |
| market_state | Commissioned monitoring service at first authorized acceptance of its station-period dataset. |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Operation of the declared existing wet-only monitoring station and delivery of traceable precipitation chemistry and coverage data for the specified acidifying wet-deposition report. |
| How much | One accepted dataset for one predeclared station-period, counted once per commissioned report specification. |
| How well | An authorized recipient accepts the matched field records, laboratory results and qualifiers, QA disposition and completeness statement against the commissioned protocol. Confirmed dry intervals may substantiate completeness only under the declared protocol, with no chemistry result for those intervals. |
| How long or cycle | One declared monitoring period with dated sampling intervals and one closure cycle through first acceptance, including attributable retries and associated closeout. |
| reference_flow_link | `accepted_station_period` |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Contracted acidifying wet-deposition station operation and accepted data delivery service |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | item |
| Required qualifiers | commission and acceptance authority; station identity with location and operating configuration; period bounds with time zone and interval schedule; wet-only method and protocol versions; target analytes with units and reporting limits; linkage from field records through custody to laboratory and QA records; validity and completeness dispositions; dataset version and first acceptance; closed inventory cohort and exclusions |

Declare the required qualifiers in the dataset metadata, reference-flow description or linked auditable ledger. The `item` unit corresponds to the native count unit Item(s). A visit, a physical sample, an individual lab result or a published copy cannot independently yield a service output.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| station_period_count | Accepted service | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` | item | Count distinct accepted station-period keys once. Map corrected copies, repeated shipments, subdivisions and QA replicates to their original key. |
| matched_station_cohort | Inventory denominator | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` | item | Divide attributable quantities for the closed cohort by its positive accepted station-period count. Keep unaccepted closed cases in the activity ledger and count their output as zero. |
| metered_energy | Purchased electricity | Energy `93a60a56-a3c8-11da-a746-0800200c9a66` | MJ | Retain metered kWh and the site allocation evidence. Use 1 kWh = 3.6 MJ once when expressing the amount in MJ. |
| net_material_mass | Packaging, supplies and mass-based residuals | Mass `93a60a56-a3c8-11da-a746-0800200b9a66` | kg | Record net mass after deducting tare, using direct weighing or counts multiplied by a verified unit mass for the recorded specification. Separate unused stock, reuse and actual discard. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | An existing station with identified wet-only collector and collocated gauge, declared service dates, and work order or funding instrument that assigns its operation and defines reporting and acceptance. |
| starting_condition_role | Establishes access, instrument condition, responsibility and in-scope wet-chemistry deliverable. It establishes the baseline for attributing operating resources. |
| product_classification_scope | Commissioned wet-only measurement of acidifying atmospheric deposition through accepted station-period data and its QA record. |
| recursive_input_rule | Attribute servicing and repeat operations to the original station-period. Record an outsourced stage once as a verified supplier service or its disaggregated data, with matching coverage. |
| upstream_dataset_requirement | Link documented supply, travel, courier, analysis, consumables and waste fate once at their actual boundaries. Where the governing study requires existing capital burdens, report them separately on an evidenced station-use basis. New installation stays outside the commissioned operations gate. |
| disclosure | State commissioning, ownership and custody, site and protocol versions, attributed activities, stage coverage, missing observations and quantities, acceptance evidence and residual treatment responsibility. |

### Boundary Rules

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `start_and_commission` | Eligibility and contract start | Require an operating assignment for the named in-service collector and gauge, the period and analyte schedule, the report specification and a designated recipient and acceptance procedure. Retain the original location and instrument configuration, including any recorded changes. Include attributable first mobilisation. | `unsd-cpc3-wet-deposition-2025`; `fredonia-ny10-contract-2021`; `usda-nifa-nadp-award` |
| `field_to_lab` | Field operation and sample custody | Include schedule-bound gauge and collector checks, documented servicing and sample changeout, checks for operation and contamination, and the processing, storage and carriage actually needed to deliver identified samples. Trace each sample or dry record to the interval and equipment log. Treat physical samples as custody and reconcile split samples and reruns without new service outputs. | `nadp-ntn-field-2024`; `nadp-ntn-weekly-metadata` |
| `lab_qa_gate` | Laboratory, QA and first handoff | Include actual laboratory analyses and repeats, sample validity review and any attributable field audit or interlaboratory QA under the commission. Join field, lab and QA identifiers and record excluded data and completeness. End with first authorized acceptance of the versioned dataset and its QA record for the specified report. Include linked residual handling and attributable closeout, even if occurring after acceptance. | `nadp-ntn-validity`; `usgs-ntn-external-qa-2024`; `usda-nifa-nadp-award` |
| `gasoline_visit_boundary` | Provider-operated gasoline road vehicles | For provider-operated gasoline road visits, include the upstream supply of fuel burned and documented fuel lost within the foreground boundary. Quantify tailpipe releases from fuel burned and matched vehicle activity. Trace each documented loss to its actual fate and count the associated exchanges once. Use supply data excluding vehicle use. For an external transport service covering a complete leg, record that service once and omit any overlapping foreground fuel and tailpipe inventory. If primary data replace part of a supplier leg, reconcile the disjoint coverage. | `epa-mobile-combustion-2023`; `ghgp-product-standard-2011` |
| `distinguish_observation_and_release` | Physical sampling and waste fate | Keep observed precipitation and acidifying constituents in the monitoring evidence. Record actual provider releases only with separate boundary, quantity, substance and receiving compartment evidence. Record sample residues, used containers and their actual transfers once by verified fate. Measured environmental deposition earns no removal or avoidance credit. | `nadp-ntn-field-2024`; `usgs-ntn-external-qa-2024`; `ghgp-product-standard-2011` |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| field_operation | Station operation and sample handling | required | For all intervals at the assigned station, including dry, missed and invalid intervals. | Operate, service, log and transfer identified samples where present. | Attributable field activity for each assigned station-period |
| sample_courier | Sample transport to the laboratory | conditional | Where the operator ships a physical sample or attributable QA material. | Link dispatch and receipt. Split provider route coverage. | Attributable shipment activity by service mode |
| lab_analysis | Laboratory processing and linked QA | conditional | Where a testable sample, repeat test or attributable QA task is present. | Analyse and qualify the contracted analytes with traceable methods, and close the linked QA actions. | Records of analyses and applied QA activities by station-period |
| data_delivery | Data review, report preparation and acceptance | required | Where a station-period is closed with an acceptance or nonacceptance disposition. | Reconcile intervals, sample and lab records, disposition and delivery version. Count only the first accepted deliverable. | `accepted_station_period` |
| residual_closeout | Residual handling | conditional | Where the foreground operator or primary laboratory discards a documented residual. | Reconcile containers and liquid residues against their actual handoff; reconcile provider responsibility. | Verified mass of each disposed stream |

### Process: Station operation and sample handling (`field_operation`)

Field visits include dedicated and return legs, service callbacks, attributable shares of joint trips and the staff activity supporting those visits. Record actual distance, time, vehicle, fuel or electricity and route attribution. Apply the gasoline input and associated exhaust cards only to actual provider-operated gasoline road visits. Use separately evidenced exchanges for diesel, electric, nonroad or external transport routes. Site maintenance includes only actual items and energy used, documented by equipment and task. Keep instrument replacements and other material supplies as individual verified inputs when applicable.

#### Inputs

##### Product flows

###### Motor gasoline for station visits (`field_gasoline`)

This exchange records the motor gasoline supply attributable to provider-operated station visits.

- Selected flow: Motor gasoline for station visits
- Flow property / unit: Volume / L
- Amount rule: Use litres of the documented gasoline blend burned in the provider-operated road vehicle plus documented net non-combustion losses attributable to the same cohort. Attribute dedicated field legs, returns and callbacks plus reconciled shares of joint legs. Exclude unconsumed carryover stock, transfers out and losses assigned to other cohorts. Use a fuel supply dataset that excludes vehicle use.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_station_gasoline`
- Sources: `epa-mobile-combustion-2023`; `ghgp-product-standard-2011`

###### Low-voltage grid electricity (`field_grid_electricity`)

The station supply can serve the collector continuously between visits as well as the collocated gauge.

- Selected flow: Low-voltage grid electricity
- Flow property / unit: Energy / MJ
- Amount rule: Use metered station electricity where grid supplied, reconciled to collector, gauge, attributed field processing and actually operating coverage. Include dry and failed intervals in the same assigned cohort. Inventory any other verified supply separately.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Collection protocol:
- Sources: `nadp-ntn-field-2024`; `ghgp-product-standard-2011`

###### Deionized water (`field_deionized_water`)

Water supplied for an authorized blank or cleaning procedure has a different purpose from collected precipitation.

- Selected flow: Deionized water
- Flow property / unit: Volume / m3
- Amount rule: Include recorded water supplied to the field preparation or maintenance stage if the applicable procedure and site stock log confirm its use. Attribute any QA rinse use once.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Collection protocol:
- Sources: `nadp-ntn-field-2024`; `usgs-ntn-external-qa-2024`

###### Polyethylene precipitation sample bag (`field_polyethylene_sample_bag`)

The bag is the clean liner deployed in the collector for the declared bag sampling method.

- Selected flow: Polyethylene precipitation sample bag
- Flow property / unit: Mass / kg
- Amount rule: For a bag route of verified polyethylene construction, tally actual bags deployed, including replacements before successful collection. Weigh by specification. Identify and add individually verified alternatives only where used.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Collection protocol:
- Sources: `nadp-ntn-field-2024`

###### Polyethylene sample shipment bottle (`field_polyethylene_sample_bottle`)

The bottle provides separate transport containment after sample decanting from the collector.

- Selected flow: Polyethylene sample shipment bottle
- Flow property / unit: Mass / kg
- Amount rule: If the shipping bottle is verified as polyethylene, inventory the actual bottles issued for shipment net of unused returns. Account for documented reuse and avoid counting a reusable issue as an automatic discard.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Collection protocol:
- Sources: `nadp-ntn-field-2024`

#### Outputs

##### Elementary flows

For an applicable gasoline route, assess fossil CO2, biogenic CO2, CH4, N2O and material tailpipe pollutants as separate air exchanges. Apply the collection and calculation rules in section 8 to the same attributable visit activity. Add other evidenced material tailpipe pollutants as individual species exchanges. Document the evidence for absence or inapplicability. Flag unknown amounts or carbon origin as gaps and leave them unquantified.

###### Fossil carbon dioxide to air (`field_gasoline_co2_fossil`)

This exchange records fossil carbon dioxide released at the vehicle tailpipe.

- Selected flow: Fossil carbon dioxide to air
- Flow property / unit: Mass / kg
- Amount rule: Use the measured, origin-resolved fossil CO2 mass or calculate it from the fossil carbon in the gasoline blend actually burned on the attributed route. Apply the road-fuel CO2 rule in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_station_gasoline`
- Sources: `ipcc-road-mobile-combustion-2006`; `epa-mobile-combustion-2023`

###### Biogenic carbon dioxide to air (`field_gasoline_co2_biogenic`)

This exchange records biogenic carbon dioxide released at the vehicle tailpipe when a verified biogenic component is present.

- Selected flow: Biogenic carbon dioxide to air
- Flow property / unit: Mass / kg
- Amount rule: Include when documented biogenic carbon, such as verified bioethanol in the actual gasoline blend, is burned. Use measured, origin-resolved mass or calculate from the attributable biogenic carbon burned. Report it separately from fossil CO2.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_station_gasoline`
- Sources: `ipcc-road-mobile-combustion-2006`; `epa-mobile-combustion-2023`

###### Methane to air (`field_gasoline_ch4`)

This exchange reports methane as the mass of CH4 in tailpipe exhaust.

- Selected flow: Methane to air
- Flow property / unit: Mass / kg
- Amount rule: Use measured tailpipe CH4 mass or an applicable gasoline road-vehicle CH4 factor on matching activity. Include supported start exhaust where the running factor omits it.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_station_gasoline`
- Sources: `ipcc-road-mobile-combustion-2006`; `epa-mobile-combustion-2023`

###### Nitrous oxide to air (`field_gasoline_n2o`)

This exchange reports nitrous oxide as the mass of N2O in tailpipe exhaust.

- Selected flow: Nitrous oxide to air
- Flow property / unit: Mass / kg
- Amount rule: Use measured tailpipe N2O mass or an applicable gasoline road-vehicle N2O factor on matching activity. Include supported start exhaust where the running factor omits it.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_station_gasoline`
- Sources: `ipcc-road-mobile-combustion-2006`; `epa-mobile-combustion-2023`

###### Carbon monoxide to air (`field_gasoline_co`)

This exchange reports combustion carbon monoxide released at the vehicle tailpipe.

- Selected flow: Carbon monoxide to air
- Flow property / unit: Mass / kg
- Amount rule: Where material, use measured tailpipe CO mass or a matched gasoline road-exhaust CO factor and its applicable activity by exhaust phase.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_station_gasoline`
- Sources: `epa-moves5-light-duty-exhaust-2024`

###### Nitric oxide to air (`field_gasoline_no`)

This exchange represents nitric oxide specifically in the tailpipe air release.

- Selected flow: Nitric oxide to air
- Flow property / unit: Mass / kg
- Amount rule: Where material, use a measured or evidence-backed speciated tailpipe NO mass. If deriving it from NOx, apply compatible speciation and convert the source reporting basis to actual NO mass.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_station_gasoline`
- Sources: `epa-moves5-light-duty-exhaust-2024`

###### Nitrogen dioxide to air (`field_gasoline_no2`)

This exchange represents nitrogen dioxide specifically in the tailpipe air release.

- Selected flow: Nitrogen dioxide to air
- Flow property / unit: Mass / kg
- Amount rule: Where material, use a measured or evidence-backed speciated tailpipe NO2 mass. An aggregate NOx result expressed as NO2-equivalent requires compatible speciation before estimating the NO2 species.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_station_gasoline`
- Sources: `epa-moves5-light-duty-exhaust-2024`

###### Particulate matter up to 2.5 µm to air (`field_gasoline_pm25`)

This exchange covers primary tailpipe particles with aerodynamic diameter up to 2.5 µm.

- Selected flow: Particulate matter up to 2.5 µm to air
- Flow property / unit: Mass / kg
- Amount rule: Where material, use measured primary tailpipe PM2.5 mass or a matched gasoline road exhaust factor for that particle-size class. Account for non-exhaust road dust, brake wear and tyre wear separately where applicable.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_station_gasoline`
- Sources: `epa-moves5-light-duty-exhaust-2024`

### Process: Sample transport to the laboratory (`sample_courier`)

Trace shipment ID, package weight, mode, transport legs and laboratory receipt to the originating interval or QA record. A carrier-supplied activity or dataset covering the same complete leg can substitute for the corresponding primary transport inventory. Confirmed dry intervals generate no physical sample shipment, although previously dispatched QA materials can still be attributable.

#### Inputs

##### Product flows

###### Road parcel transport service (`road_parcel_courier`)

This purchased exchange covers the documented road movement of the parcel and its actual payload.

- Selected flow: Road parcel transport service
- Flow property / unit: Transport activity / t·km
- Amount rule: For a separately supported road carriage leg, use verified shipment mass including carriage packaging and carrier-specific distance or a documented equivalent allocation. Calculate road tonne-kilometres by summing attributed transported tonnes multiplied by the distance in kilometres for each disjoint carrier road leg. Reconcile shared shipments and model separately evidenced non-road portions on their own modes.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Collection protocol:
- Sources: `nadp-ntn-field-2024`; `ghgp-product-standard-2011`

### Process: Laboratory processing and linked QA (`lab_analysis`)

Use one representation of each lab stage: an evidenced supplier service with a specified boundary or direct foreground quantification. For direct modelling record each measured utility, reagent, vial, filter and residual individually when used. Keep sample ID, aliquot and QA roles, method, quality handling and review evidence with each run. USGS field audits and laboratory comparisons support the type of QA work. Use only applicable activities documented for the cohort, including shared QA where a physical basis is available.

#### Inputs

##### Product flows

###### Contracted wet-precipitation chemistry analysis service (`contracted_precipitation_analysis`)

The laboratory result is matched to the scheduled site sample and the defined report analytes.

- Selected flow: Contracted wet-precipitation chemistry analysis service
- Flow property / unit: Number of items / item
- Amount rule: When using the contracted analysis representation, use actual analysed sample runs by matched method and analyte scope, including repeated analysis and attributable QA covered by the supplier. Verify the per-run dataset and account for any bundled logistics or waste only once.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Collection protocol:
- Sources: `usda-nifa-nadp-award`; `usgs-ntn-external-qa-2024`

###### Low-voltage grid electricity (`lab_grid_electricity`)

This grid supply is an input to the direct lab activity model, covering attributable instrument and bench use.

- Selected flow: Low-voltage grid electricity
- Flow property / unit: Energy / MJ
- Amount rule: For the directly inventoried laboratory stage at a grid-supplied laboratory, attribute metered or measured-power and logged duration for sample work and attributable QA runs. Start-up and idle loads are included when linked to the applicable runs and allocated on a documented physical basis.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Collection protocol:
- Sources: `usda-nifa-nadp-award`; `usgs-ntn-external-qa-2024`; `ghgp-product-standard-2011`

###### Deionized water (`lab_deionized_water`)

Lab-supplied deionized water is an operational input for authorized preparation or testing, with the laboratory's grade recorded.

- Selected flow: Deionized water
- Flow property / unit: Volume / m3
- Amount rule: For the directly inventoried laboratory stage, use actual lab or QA batch water records for the water supplied. Retain its grade and include attributable blanks, repeat tests and documented rinsing. Keep separately verified reagent inputs as individual exchanges.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Collection protocol:
- Sources: `usda-nifa-nadp-award`; `usgs-ntn-external-qa-2024`

###### Contracted interlaboratory precipitation chemistry comparison service (`separate_interlaboratory_qa`)

A comparison supports review of analytical reproducibility from traceable testing against other participants.

- Selected flow: Contracted interlaboratory precipitation chemistry comparison service
- Flow property / unit: Number of items / item
- Amount rule: If purchased separately and attributable to the same commission, assign the evidenced share of interlaboratory comparison runs to the batches they support. If covered in the verified laboratory representation, count it there once.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Collection protocol:
- Sources: `usgs-ntn-external-qa-2024`; `ghgp-product-standard-2011`

### Process: Data review, report preparation and acceptance (`data_delivery`)

Use a controlled dataset and coverage ledger linked to the commissioned report specification and first acceptance. The product flow represents delivery of monitoring service. A sample, a lab result, a visit, a report copy and a QA event each have their own trace records but cannot independently yield a reference output.

#### Inputs

##### Product flows

###### Low-voltage grid electricity (`report_grid_electricity`)

The report producer's attributable grid power covers review, compilation and controlled handoff activity within the commission.

- Selected flow: Low-voltage grid electricity
- Flow property / unit: Energy / MJ
- Amount rule: Where material and evidenced, assign measured electricity for project data checking and delivery under the actual power supply and approved allocation rule. Exclude downstream report interpretation or long-term network-wide hosting unrelated to the commission.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Collection protocol:
- Sources: `usda-nifa-nadp-award`; `ghgp-product-standard-2011`

#### Outputs

##### Product flows

###### Contracted acidifying wet-deposition station operation and accepted data delivery service (`accepted_station_period`)

This is the reference service output upon documented first acceptance of the defined station-period dataset and QA record.

- Selected flow: Contracted acidifying wet-deposition station operation and accepted data delivery service
- Flow property / unit: Number of items / item
- Amount rule: 1 item
- Value mode: Fixed value (`fixed_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Collection protocol:
- Sources: `fredonia-ny10-contract-2021`; `nadp-ntn-site-ny10`; `nadp-ntn-validity`

### Process: Residual handling (`residual_closeout`)

Keep the actual fate, receiver and transfer evidence. Separate returned or reused items from disposed materials, and split distinct material streams and containment or treatment routes. A transfer to contracted treatment or sewer remains a transfer; enter any independently evidenced direct emission separately with its receiving compartment.

#### Outputs

##### Waste flows

###### Used polyethylene sample bag waste (`discarded_polyethylene_bag`)

The used liner passes to the actual waste destination under the provider's responsibility for site or laboratory handling.

- Selected flow: Used polyethylene sample bag waste
- Flow property / unit: Mass / kg
- Amount rule: Where actually discarded by the foreground, weigh or calculate the net mass of identified used polyethylene bags. Document residual contamination status and the separate material and destination.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Collection protocol:
- Sources: `nadp-ntn-field-2024`; `ghgp-product-standard-2011`

###### Used polyethylene sample bottle waste (`discarded_polyethylene_bottle`)

The shipment bottle becomes waste only after a documented decision at the responsible transfer point.

- Selected flow: Used polyethylene sample bottle waste
- Flow property / unit: Mass / kg
- Amount rule: Where actually discarded by the foreground, measure the net mass of segregated used polyethylene bottles. Record unemptied residue separately, reconcile returns or reuse, and document the receiver.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Collection protocol:
- Sources: `nadp-ntn-field-2024`; `ghgp-product-standard-2011`

###### Discarded aqueous precipitation sample residue (`residual_precipitation_sample`)

Separate wet sample residue from reagent-bearing waste and document responsibility at the physical handoff.

- Selected flow: Discarded aqueous precipitation sample residue
- Flow property / unit: Mass / kg
- Amount rule: Quantify actually discarded, separately collected precipitation sample residue by batch from weighing or a documented volume and density basis. Link verified controlled transfer or sewer handoff as applicable. Keep distinct reagent-bearing streams in separate cards. Omit residues already included in a verified purchased service.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Collection protocol:
- Sources: `usgs-ntn-external-qa-2024`; `ghgp-product-standard-2011`

## 7. Allocation and Co-product Handling

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `subdivide_operator_and_laboratory` | Shared electricity, staff activity, lab and reporting resources | Prefer direct, station-linked readings or disaggregated runs. For remaining joint activity use an evidenced physical driver such as instrument power by occupied time, run-specific analytical workload, or actual station time for like activities. Reconcile all assigned and unassigned shares to the measured total and disclose incomplete data. A funding amount alone supplies no physical allocation basis. | `ghgp-product-standard-2011` |
| `attribute_travel_and_qa` | Shared visits, shipments and QA batches | Assign dedicated travel, transport and QA directly. For joint visits, match measured leg fuel or use documented vehicle-distance shares for running activity and appropriate time or start-event shares for idling or start exhaust. Assign returns and callbacks to the original station-period. Use payload and leg coverage for shared shipments and covered batches or workload for shared QA. Reconcile used shares and transport boundaries. Require evidence for equivalent use before any equal share. | `nadp-ntn-field-2024`; `usgs-ntn-external-qa-2024`; `ghgp-product-standard-2011` |
| `closed_station_period_cohort` | Attempts, corrections and undelivered records | Retain attributable activity for invalid and missed events, failures, repeats and abandoned cases in the closed study cohort. A corrected copy has the same output key. Carry open cases, including their consumed resources, to their documented closure cohort and prevent duplicate counting. Reject a unit result when the closed cohort has no accepted service output. | `nadp-ntn-validity`; `ghgp-product-standard-2011` |
| `sample_and_report_outputs` | Sample custody, data copies and waste | Treat split, retained, returned or discarded samples and containers as custody or waste. Link actual treatment once. Replicates, internal analytics, individual observations and downstream data republication are not independently allocated co-products. Do not credit avoided pollution or infer treatment from the data release. | `nadp-ntn-field-2024`; `nadp-ntn-validity`; `usgs-ntn-external-qa-2024` |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_station_interval | field_operation | Commission, interval and instrument records | Commission, field observer form, gauge and servicing logs | Station, work order, equipment configuration, onset and close times and zone, gauge observations and coverage, collector operation, visit tasks, failures, corrections and dry confirmation | Match each planned interval against the observer form, the gauge and operations record. Log actual servicing, including checks for a dry interval and evidence of exceptions. | interval, mm, h | At each scheduled interval, visit and equipment event | Full declared monitoring period, with gaps and closeout | One station and the collocated gauge | Build the unique scheduled interval ledger and retain status per interval. Reconcile start/end and any gaps before joining other records. | Approved work order, identified gauge and collector, instrument uptime and documented exceptions |
| cp_station_resources | field_operation | Field electricity, maintenance and travel activity | Meter, trip and maintenance registers, stock and weighing logs | Meter ID, utility and scope, reads and time window, GPS or odometer legs, route, mode, fuel or charge, work duration, individually identified materials issued and returned, unit counts and tare | Read metered electricity over the operating interval and reconcile startup and standby where attributable. Match visits and material issues to the assigned station-period, keeping actual return or repeat legs, materials and corrections. | kWh, km, L, kg, m3, h | Per applicable meter interval, visit, issue and return | All attributable operation and service calls through closeout | Declared station, field preparation area and attributable travel legs | Sum nonoverlapping assigned readings and dedicated or allocated activity by resource, and reconcile physical total, exclusions and carryover. | Meter and equipment checks, trip record, issue/return and net mass evidence |
| cp_station_gasoline | field_operation | Gasoline supply, fuel burned, loss fate and direct tailpipe mass | Trip logs, fuel and vehicle records, exhaust measurements or documented factor inputs | Station-period ID, visit purpose, route legs and allocated shares, return and callback links, vehicle class and model year, engine and emissions controls, fuel grade, blend composition and carbon origin, opening and closing stock, receipts, transfer volumes, measured fuel burned, documented loss identity, quantity, attribution and fate, road type, vehicle distance, relevant start or idle activity, exhaust species and measured mass or factor provenance, units and uncertainty | Match fuel and exhaust data to the vehicle, trip and assigned station-period. Use measured fuel burned or calculate it from opening stock plus additions less closing stock, transfers out and documented net non-combustion losses. Identify the share of each documented loss attributable to the cohort separately. Retain verified reuse or stock recovery in the stock or transfer balance. Record verified net loss releases by substance and receiving compartment, or recovered waste by actual handoff, as separate exchanges where applicable. Match any exhaust measurements or factor activity to disjoint operating phases and retain the fuel supply and transport dataset boundaries. Sum dedicated legs and physical shares of shared legs by fuel and pollutant. Retain unmatched quantities and uncertainty. Divide the resulting cohort totals by positive N from the accepted station count once. | L, kg fuel, MJ, vehicle-km, start, h, kg emitted | Each attributable trip and callback. Reconcile fuel and route totals at cohort closeout. | Matched closed station-period cohort including attributable failed cases and repeats | Provider-operated gasoline road vehicles on attributable station visits | per reference flow | Route and vehicle logs, stock and purchase reconciliation, loss and receiving records, blend and origin records, calibrated exhaust measurements or factor method and applicability, and written supplier coverage |
| cp_sample_custody | sample_courier | Sample custody and shipping | Field form, chain of custody, carrier and lab receipt | Station-period and interval ID, bottle and sample IDs, condition, time, net sample mass or volume, shipment mass, packaging, modes, legs and receipt discrepancy | Match site withdrawal through lab receipt. Assign shared carriage by physical basis, preserve receipt exceptions and avoid duplicate internal and purchased transport accounting. | mL, kg, km, t·km | Every sample, transfer, failed shipment and associated QA shipment | All eligible sample or QA transfers for the assigned period | From declared station or field preparation address to documented receiving laboratory | Join sample, shipment and receipt IDs; sum attributable disjoint covered legs or verified equivalent service, keeping sample custody quantities distinct from packaging and shipped mass. | Matched chain of custody, shipment manifest and signed or electronic receipt |
| cp_lab_qa | lab_analysis | Analytical results, direct or purchased laboratory activity and QA | Laboratory information system, supplier service statement, lab logs and QA register | Sample, interval, aliquot and method IDs, result and units, detection qualifier and limit, sample volume, validity, run and repeat IDs, measured utility and consumables, QA batch, disposition and supplier coverage | Join raw analytical and QA results to the corresponding sample custody entry. For direct inventory collect separate measured resources by run. For purchased analysis collect supplier activity, conditions and boundary; attribute shared QA only with traceable assignment. | pH, mg/L, mL, kWh, run, kg, m3 | Each test, QA check, repeat and release | Applicable runs through first delivery and linked final handling | Named receiving or comparison lab and attributable batches | Resolve sample/run duplicates and preserve qualifiers, QA and invalid statuses. Sum disjoint primary or supplier activity and link the applicable QA workload once. | Method and batch records, approved laboratory review, controls and deviations, supplier coverage and QA disposition |
| cp_report_gate | data_delivery | Dataset reconciliation, acceptance and report effort | Versioned delivery, completeness ledger, approval and attributed processing logs | Commission and period, station and report spec, all planned and resolved interval IDs, codes, affected analytes, QA result and version, acceptor and date, exceptions, accepted key, processing energy and basis | Reconcile all scheduled intervals and accepted records against the applicable signed specification. Preserve version, metadata and authorized first acceptance, or pending or rejected status. Collect directly evidenced review and handoff activity. | item, kWh | Each submitted or corrected dataset and first acceptance or other closure | Whole cohort including failed and abandoned work, through attributable closure | Commissioned station, operator and designated recipient | Count first accepted station-period keys once after reconciling superseded, failed and open records. Sum unique attributable processing intervals. | Versioned record, accountable review and signed or recorded first approval |
| cp_residual_fate | residual_closeout | Residual packaging and liquid fate | Waste ledger and receiving evidence | Linked cohort, material, source and contamination status, gross mass, tare, net mass, route, receiver, date, and whether covered by purchased service | Match measured residuals to separate reuse, return, storage, waste transfer or verified discharge records. Confirm the party and treatment responsibility. | kg, m3 | Each documented material movement or treatment handoff | Attributable residuals from assigned operations and linked closeout | Declared station and laboratory and their documented receiving destinations | Summarize nonduplicated net amounts by material and receiving route, carrying disclosed closing stock forward. Use volume for mass only with documented density. | Weighing and custody documents, receiving record and supplier boundary |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `accepted_station_count` | Closed cohort and service output | Define N as the count of distinct first-accepted keys made from the commissioned scope, station identifier and predeclared period and report specification. Replacements of the same deliverable and failed or open cases add zero. Reconcile pending cases to their later closure cohort. | cp_station_interval, cp_report_gate and station-period keys | N accepted service items for the closed cohort | `fredonia-ny10-contract-2021`; `nadp-ntn-validity`; `ghgp-product-standard-2011` |
| `cohort_inventory` | All inventory rows | For each exchange sum measured and physically attributed activity across the same closed cohort, including attributable failed cases and repeat attempts. Divide by N only if positive, after reconciling duplicates and the parameters of the individual exchange. For gasoline and its exhaust, use the same N in the row-specific calculation rules and apply the division once. | N and attributed records from cp_station_resources, cp_station_gasoline, cp_sample_custody, cp_lab_qa, cp_report_gate and cp_residual_fate | Attributable quantity per reference flow | `ghgp-product-standard-2011` |
| `station_gasoline_supply` | Attributable gasoline input and loss fate | Sum the attributable litres actually burned and the documented net non-combustion loss litres within the same closed cohort by observed blend. Convert mass records to litres using a compatible documented blend density. Exclude unused and carried stock, transfers out and other cohorts' losses. Assign the supply burden for each attributable net loss once. Link any verified release or recovery and treatment exchange once by actual fate. Divide each applicable cohort total by positive N. | cp_station_gasoline, N | L of attributable motor gasoline and separately tracked loss-fate exchanges per accepted station-period item | `epa-mobile-combustion-2023`; `ghgp-product-standard-2011` |
| `road_gasoline_co2` | Origin-specific direct CO2 | For the attributed road legs, sum actual litres burned by fuel blend. Exclude spills and other non-combustion losses from combustion activity. Determine separate fossil and biogenic CO2 from measured exhaust with verified carbon-origin attribution, or calculate each as attributable burned component quantity multiplied by its matching direct CO2 factor. For carbon-content calculation use kg of carbon oxidized to CO2 by origin multiplied by 44/12. Obtain component quantities from the documented blend and apply a compatible density or heating value if converting fuel volume. Use the source's oxidation and higher or lower heating-value basis. A blend volume percentage alone does not establish the carbon split or the origin of ethanol. Divide each cohort total by positive N. | cp_station_gasoline, N | Separate kg fossil CO2 and kg biogenic CO2 per accepted station-period item | `ipcc-road-mobile-combustion-2006`; `epa-mobile-combustion-2023` |
| `road_gasoline_exhaust_species` | Direct CH4, N2O and other material tailpipe pollutants | For each species use integrated measured mass or sum matched activity multiplied by its factor over disjoint route phases. For measured concentration and exhaust flow, integrate the mass rate over matched intervals. For example, use vehicle-km times g per vehicle-km, adding starts times g per start or idling hours times g per hour only if outside the running factor. A fuel-energy factor in kg per MJ requires MJ actually burned, excluding spills and other non-combustion losses, on the same heating-value basis and documented suitability for the gasoline road route. Use compatible units and convert the result to kg of the species before summing. Apply measured or evidenced NOx speciation on its original reporting basis and avoid counting both the aggregate and component masses. Use the attributed route shares, then divide each closed-cohort total by positive N once. | cp_station_gasoline, N | kg of each reported species or PM2.5 exchange per accepted station-period item | `ipcc-road-mobile-combustion-2006`; `epa-mobile-combustion-2023`; `epa-moves5-light-duty-exhaust-2024` |
| `coverage_by_period_and_analyte` | Report completeness | Against the full scheduled period, retain duration by status and by reporter-defined analyte qualification. Count only demonstrably dry intervals as confirmed zero for precipitation, leaving chemistry absent. For the declared report, use only qualified precipitation or chemistry coverage in its prescribed metrics. Keep unknown precipitation amounts separate and disclose undefined coverage ratios, including a measured precipitation denominator of zero. | cp_station_interval, cp_sample_custody, cp_lab_qa, cp_report_gate, scheduled duration and accepted precipitation and chemistry flags | Resolved coverage ledger by interval and analyte, distinct from N | `nadp-ntn-validity`; `nadp-ntn-weekly-metadata` |
| `electricity_and_net_mass` | Electricity and measured solid or liquid flows | Convert attributed kWh to MJ with the factor 3.6 only once. Calculate net mass as measured gross minus verified tare, or received units times verified per-unit net mass. Keep separate inventory, return and waste movements. | cp_station_resources, cp_lab_qa, cp_report_gate and cp_residual_fate | Disjoint attributable totals in MJ or kg | `ghgp-product-standard-2011` |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| commission_evidence | Service and monitoring plan | Use the executed or accepted commission, station ID, schedule, protocol versions, target analytes and designated acceptance authority. | Commission, station metadata and authorized reporting specification |
| validity_trace | Field-to-laboratory records | Require unique station-interval links, identifiable handling and shipment, recorded equipment condition and valid analytical qualification. Preserve raw and corrected status, low-volume suitability by analyte, trace precipitation and exceptions without recoding missing or invalid results as zeros. | Gauge records, observer form, custody and matching receipt, run log with validity flags and detection qualifiers |
| qa_release_trace | QA and acceptance | Show which sample, batch and version each control or external QA finding covers, disposition and reviewer, and first authorized acceptance. Distinguish regional or network performance from batch-specific evidence. | QA batch or audit identifiers, linked review disposition, controlled dataset and acceptance record |
| quantity_and_fate | Foreground coverage and quantities | Use actual and disjoint measurements or attributed records and route-specific supplier coverage. Distinguish a verified absence from an unmeasured amount, and disclose exclusions, uncertainty and the reconciliation status. | Meter and trip records, supplier scope, stock and residual ledger, tare and receiver documentation |
| road_exhaust_factor_applicability | Gasoline road-vehicle exhaust | Retain source/version, species, units, geography, period, actual fuel blend, vehicle class and model year, engine and control technology, and driving conditions including applicable cold and hot starts, stop-and-go operation and idling. Use a representative road factor for those conditions. Diesel, off-road and upstream fuel factors provide no direct measurement or factor for this route. Flag unmatched factors and unknown values. | Dated vehicle and fuel records, documented factor selection, measured or modeled cycles, uncertainty and exclusions |

## 9. Validation Rules

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `validate_operated_station_scope` | Commission, asset and purpose | Require an assigned existing wet-only station and its gauge, the acidifying wet-chemistry purpose, planned dates and a defined reporting recipient and gate. Flag weather-only, site remedy performance, new installation, equipment goods, removal and separately provided lab or data work as out of scope. | `unsd-cpc3-wet-deposition-2025`; `fredonia-ny10-contract-2021`; `nadp-ntn-field-2024` |
| `validate_interval_disposition` | Coverage and qualification | Require evidence for every accepted wet measurement and for any claimed confirmed dry interval. Split qualified wet results, trace events, low-volume or otherwise limited results, invalid results and missing intervals. Preserve actual precipitation independently where known. Accept trace or limited results only for the metrics explicitly allowed by the declared protocol. Do not silently impute chemistry, change detection qualifiers or assign zero to missing or invalid data. | `nadp-ntn-validity`; `nadp-ntn-weekly-metadata`; `nadp-ntn-site-ny10` |
| `validate_acceptance_and_qa` | Sample chain, QA and signed closure | Verify matched field, custody, lab, QA and station-period delivery records, preserving documented dry or excluded entries. Validate report-specific coverage and qualified sign-off for the version submitted. Count one service only when the entire station-period deliverable meets its declared acceptance. An independently accepted dry-only deliverable requires an explicitly eligible coverage-only disposition and carries no wet chemistry results for that period. | `nadp-ntn-field-2024`; `nadp-ntn-validity`; `usgs-ntn-external-qa-2024`; `nadp-ntn-site-ny10` |
| `validate_gasoline_visit_exhaust` | Conditional direct gasoline road inventory | When provider-operated gasoline legs are present, reconcile the input with fuel burned and documented attributable net losses, and trace each loss to its verified fate. Exclude unused stock, transfers out and other cohorts' losses from the input. Exclude all non-combustion losses from exhaust activity. Check shares and callbacks against the original station-period and reconcile both fuel supply and purchased transport with the foreground exchanges. Verify the separate CO2 origins, CH4, N2O and material exhaust evidence, units, air compartment and the positive accepted station-period denominator. Reject duplicate coverage, unsupported factor substitutions and zeros used for missing activity, loss quantities, species amounts or carbon origin. | `ipcc-road-mobile-combustion-2006`; `epa-mobile-combustion-2023`; `epa-moves5-light-duty-exhaust-2024`; `ghgp-product-standard-2011` |
| `validate_inventory_linkage` | Cohort, stage coverage and native links | Require one compatible count-based service reference, a positive matched denominator and attributable disjoint resource records. Reconcile supplier versus direct coverage, actual waste fate, native exchange identities, quantity, unit, and compartment where applicable. Hold claims of native completeness while evidence is missing. Keep monitoring results separate from elementary inventory flows and prohibit removal credits from observations. | `usgs-ntn-external-qa-2024`; `ghgp-product-standard-2011` |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Foreground operations service per accepted acidifying wet-deposition station-period dataset for a defined report. |
| downstream_use | Use one equivalent service unit in the commissioning study or reporting system, with compatible period, analyte coverage and delivery gate. Link later analysis only in the separate downstream stage. |
| allowed_use | One defined, comparable station and period with equivalent wet-only protocol, qualified analyte and temporal coverage, assigned review scope and evidenced inventories. |
| excluded_use | Area-based deposition estimate, atmospheric source attribution, weather service, performance of a remediation remedy, installation or equipment goods, emission or pollution abatement claim. |
| required_metadata | Commission, site and operating condition, period and interval ledger, required analytes and QA method, weather and analytical dispositions, accepted version and authority, allocation, stage coverage, active transport modes and residual fate evidence. |
| required_quality_disclosure | Disclose the coverage date and analyte gaps, failed and dry intervals, justified supplier substitutions, burden overlap and uncertainty, residual route, unresolved quantities or properties and native flow status. Use no site-independent operating quantities or private acceptance values. |
| update_trigger | Change in station or gauge, siting, collector technology, protocol or QA and reporting rules, supply or transport mode, inventory boundaries or waste route. |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-wet-deposition-2025 | official_guidance | [UN Statistics Division, CPC 3.0 Explanatory Notes, PDF p. 518](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=518) | Explicit inclusion of acidifying deposition monitoring under the broader subclass. |
| fredonia-ny10-contract-2021 | literature | [SUNY Fredonia, USGS award for continued operation of the Chautauqua County station, 2021](https://www.fredonia.edu/news/articles/wigdahl-perry-receives-usgs-grant-continue-rain-monitoring-station) | Award recipient's record of an actual funded operating and maintenance service at an existing NADP station. |
| nadp-ntn-site-ny10 | dataset | [NADP NTN site NY10 station data and reports](https://nadp.slh.wisc.edu/sites/ntn-ny10/) | Documented station-level deliverable, analyte coverage and contextual handling of invalid and incomplete data. |
| usda-nifa-nadp-award | official_guidance | [USDA NIFA completed project accession 1020514, award 2019-39132-30121](https://portal.nifa.usda.gov/enterprise-search/projects/1020514) | Actual funded network site support, chemical analyses, quality assurance, data validation and dissemination. |
| nadp-ntn-field-2024 | handbook | [NADP NTN Site Operations Manual, EHD NADP PO GENOP 003, OB v2, 2024](https://nadp.slh.wisc.edu/wp-content/uploads/2024/08/NTN-2000_Operations_Manual_v_OB2.pdf) | Existing wet-only collection and gauge operation, field forms, servicing, sample handling and supplies. |
| nadp-ntn-validity | official_guidance | [NADP NTN Data Validation and Completeness Criteria, sections A–B](https://nadp.slh.wisc.edu/wp-content/uploads/2021/10/ntnDataValidation.pdf) | Protocol-specific wet and dry status, trace and limited samples, and distinct metrics for chemistry validity and coverage. |
| nadp-ntn-weekly-metadata | dataset | [NADP NTN Weekly Metadata v2.2](https://nadp.slh.wisc.edu/filelib/networks/ntn/NTN_Weekly_Metadata_v2_2.pdf) | Station and date fields, measurement units and codes for trace, detection qualification, validity and missing data. |
| usgs-ntn-external-qa-2024 | literature | [Deyette, Wetherbee and Martin, USGS Scientific Investigations Report 2024-5054](https://doi.org/10.3133/sir20245054) | Actual external QA through field audits, interlaboratory comparisons and colocated measurements. Context for contamination and variability, without transferring network findings into site acceptance criteria. |
| ghgp-product-standard-2011 | standard | [GHG Protocol Product Life Cycle Accounting and Reporting Standard, chapters 7–11](https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf) | Traceable primary activities, split and physically attributed common processes, boundary and quality disclosures. |
| ipcc-road-mobile-combustion-2006 | official_guidance | [IPCC 2006 Guidelines for National Greenhouse Gas Inventories, Volume 2, chapter 3, section 3.2](https://www.ipcc-nggip.iges.or.jp/public/2006gl/pdf/2_Volume2/V2_3_Ch3_Mobile_Combustion.pdf#page=10) | Road transport equations 3.2.1 and 3.2.3–3.2.5, fuel carbon and origin, road fuel and distance data, and vehicle- and start-specific factor applicability. |
| epa-mobile-combustion-2023 | official_guidance | [US EPA, Direct Emissions from Mobile Combustion Source, December 2023, sections 1–4](https://www.epa.gov/sites/default/files/2020-12/documents/mobileemissions.pdf) | Direct versus upstream inventory, fossil and biogenic treatment of actual blends, equations 1–4 for CO2 and road CH4 and N2O, and fuel inventory reconciliation and applicable factor units. |
| epa-moves5-light-duty-exhaust-2024 | method_factor | [US EPA, Exhaust Emission Rates for Light-Duty Onroad Vehicles in MOVES5, 2024, chapters 2, 4 and 8](https://nepis.epa.gov/Exe/ZyPURL.cgi?Dockey=P101CUB1.TXT) | Road exhaust CO and PM2.5 emission processes and NO and NO2 speciation by gasoline vehicle and exhaust phase. Use only for compatible vehicle and fleet conditions. |
