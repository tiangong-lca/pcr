---
pcr_id: pcr.business-and-production-services.manufacturing-services-on-physical-inputs-owned-by-others.other-paper-article-manufacturing-services
language: en-US
status: candidate
sync_with: pcr.zh-CN.md
---

# Toll cutting and perforating or punching of customer-owned uncoated paper

## 1. Scope and Applicability

Apply this method to a separately paid toll order at one converter. The customer owns the uncoated graphic paper rolls of one declared grade at intake and retains title to the paper throughout conversion and handoff. The converter mechanically cuts the roll into sheets and applies the order's designed line perforation or hole-punch pattern. The order specifies the cut dimensions, the pattern and acceptance tolerances for a ready-to-use unprinted paper article. The converter hands conforming sheets to the same owner or its authorized recipient after documented first conformance and acceptance. [Sources: `unsd-cpc3-88329`, `unsd-cpc3-division88`, `usitc-uncoated-paper-tolling`]

CPC 3.0 subclass 88329 refers to the Division 88 ownership and service fee rule. This specialty article route is a narrower part of that subclass. ISIC Rev.4 class 1709 includes ready-to-use printing and writing paper and excludes bulk manufacture and printing. CPC 32199 describes relevant cut-to-size or cut-to-shape goods, while ordinary uncoated graphic paper stock may remain in class 3212. Size alone does not establish a finished specialty article. Verify the actual specified perforation or punch, intended ready-use function and paid ownership arrangement. [Sources: `unsd-cpc3-88329`, `unsd-cpc3-division88`, `unsd-cpc3-32199`, `unsd-cpc3-3212`, `unsd-isic4-1709`]

USITC Publication 4522 documents independent toll conversion for odd-size and perforated or hole-punched sheets and reports financial evidence from four toll converters. The customer keeps title to supplied sheeter rolls and gets the finished paper back against a conversion charge distinct from sales revenue. Matthias Paper documents toll sheeting and cutting, and Midwest Converting documents specialty-paper sheeting and dust collection capability. These supplier descriptions demonstrate general equipment and business capability. A qualifying order requires its own ownership, payment, pattern and acceptance evidence. [Sources: `usitc-uncoated-paper-tolling`, `matthias-paper-toll-cutting`, `midwest-converting-sheeting`]

Exclude own-account production and goods sales, generic plain stock sheeting or slitting only, mixed grades, paperboard articles and carton production, base pulp, paper or paperboard production, printing, coating, laminating, binding and standalone packaging or logistics. CPC 88321 covers upstream pulp, paper and paperboard manufacturing services, 88322 covers corrugated paper and paperboard manufacturing services, and 891 includes fee or contract printing. [Sources: `unsd-cpc3-88329`, `unsd-cpc3-3212`, `unsd-cpc3-891`, `unsd-isic4-1709`]

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.manufacturing-services-on-physical-inputs-owned-by-others.other-paper-article-manufacturing-services |
| classification_refs | CPC 3.0 88329 (narrower) |
| covered_products | Paid toll cutting and specified perforating or punching of one customer's own declared grade of uncoated graphic paper for a ready-to-use specialty article |
| excluded_products | Own-account goods, generic plain stock, mixed-grade orders, base pulp or paper production, corrugated or carton manufacture, printing, coating, laminating, binding, and independent logistics |
| representative_product | Accepted toll conversion of one declared grade of uncoated graphic paper into unprinted specialty sheets with a designated line perforation or hole pattern |
| production_route | Owner roll receipt and work authorization → mechanical sheeting and specified perforation or punching → inspection and documented accepted handoff |
| market_state | Separately paid converting work completed. Conforming specialty sheets are ready for their designated use and released to their continuing owner. |

## 3. Reference Flow

### Functional Unit

| Field | Value |
| --- | --- |
| What | Paid mechanical cutting and actual specified perforating or punching of a customer's own single grade of uncoated graphic paper to a ready-to-use unprinted paper article |
| How much | Service on 1 kg net of conforming sheets first accepted and handed back, on the declared conditioned or as-handover moisture basis |
| How well | Verify grade and grammage, cut length and width, the actual pattern and position, and applicable tear or hole completeness, alignment and edge or defect criteria against the approved order specification. Use documented sampling and inspection. Keep raw results and disposition by lot. |
| How long or cycle | From intake acceptance of the owner's roll to first documented qualifying handoff, including linked setups, failed attempts and rework. Track residuals to their evidenced transfer or closing holding. |
| reference_flow_link | `accepted_conversion` |

### Reference Flow Definition

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Accepted toll paper converting service |
| Reference flow property | Mass `93a60a56-a3c8-11da-a746-0800200b9a66` |
| Reference unit group | Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` |
| Reference unit | kg |
| Required qualifiers | Converter site and order and lot keys; evidence of continuous customer title and separate paid fee; input grade and grammage; sheet dimensions; actual perforation or punch geometry and tolerances; conditioning or as-handover moisture basis and tare; first conformance and qualifying owner handoff; eligible closed cohort; metering and dust scope; residual custody and fates |

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| `measure_accepted_mass` | reference product | Mass `93a60a56-a3c8-11da-a746-0800200b9a66` | kg | Weigh first conforming accepted sheets on a calibrated scale. Remove pallets, wrap and other actual tare and keep rolls, cores, remnants, rejects and waste out of the accepted mass. Keep the measured accepted sheet count for reconciliation only. |
| `match_paper_mass_basis` | paper custody and losses | Mass | kg | Record weighing and conditioning conditions, converting grams to kilograms by dividing by 1,000. Use a common declared moisture basis or make a traceable measured adjustment before comparing paper masses. Record actual grammage in g/m2 and cut geometry in mm as qualifiers. Nominal grammage or unperforated face area cannot replace net mass. |
| `measure_electricity_and_dust` | converting_electricity, airborne_paper_particulate | Energy and Mass | kWh, kg | Preserve electricity readings in kWh and use kWh × 3.6 only for a compatible MJ dataset. For an outdoor mass calculated from concentration in mg/m3, multiply by the matched gas volume in m3 on the same sampling basis and divide by 1,000,000 for kg. Record fraction, outlet and interval. Keep collected solids and overlapping size metrics distinct from the chosen emission quantity. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | The site's receiving record identifies customer-owned manufactured uncoated graphic paper rolls of one declared grade, verified custody, actual roll mass and core tare, separate paid conversion terms and the order-specific cut and perforation or hole drawing. |
| starting_condition_role | foreground_start |
| product_classification_scope | Separately paid mechanical cutting and perforation or punching of the customer's owned manufactured paper roll to a ready-to-use unprinted specialty article for approved handoff. |
| recursive_input_rule | Record the owner paper as physical custody and reconcile it separately from the conversion reference. Link actual upstream production of the paper embodied in the conforming output or permanently consumed once in a combined goods study, at its declared boundary. Do not substitute a recursive converting service for the roll supplier or re-add upstream paper in the service unit. |
| upstream_dataset_requirement | Match linked electricity, included provider-supplied consumables, packaging and treatment to the actual period, geography, technology and boundary. Record paper grade, supplier and production boundary for a combined study, with explicit gaps where unresolved. |
| disclosure | Report site, observation and closure periods, grade and pattern, selected moisture basis, electricity coverage, capture and exhaust paths, owner input and return quantities, packaging, residual fate and any missing or separately modelled upstream links. |

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `boundary_qualifying_run` | toll_sheet_conversion | Include receiving and staging, setup and setup scrap, sheeting, edge trimming, actual line perforation or punching, applicable in-scope rework, inspection, any in-scope handoff packaging and onsite return staging. Include attributable handling and dust extraction. Preserve the same site's documented equipment and pattern stratum. | usitc-uncoated-paper-tolling, doe-pulp-paper-profile, midwest-converting-sheeting |
| `boundary_goods_and_handoff` | toll_sheet_conversion | Close the service at evidenced qualifying handoff to the owner or its authorized recipient. Keep the paper and core custody quantities distinct from the fee service. Upstream paper manufacture, inbound and outbound transport beyond site handoff, later printing, article use and article end of life have separate boundaries. Preserve physical residual custody, and disclose any downstream waste treatment and transport linked to the actual documented fate. | unsd-cpc3-division88, usitc-uncoated-paper-tolling, doe-pulp-paper-profile, ghg-product-standard |
| `boundary_dust_paths` | toll_sheet_conversion | Identify where each cutter, perforator, punch and extraction system discharges. Distinguish captured solids, indoor recirculation, outdoor point discharge and plausible fugitive outdoor discharge. Record fractions and basis and investigate attributable outdoor paths before claiming zero. The postpress source describes physically similar finishing operations and supplies neither printing operations for this scope nor a paper converting emission factor. | epa-postpress-particulate, midwest-converting-sheeting |
| `boundary_rework_gate` | toll_sheet_conversion | Retain all attempts from eligible orders through terminal closure. Track held work and its inputs forward together, and include terminated attempts with zero accepted mass and their measured resource and waste burdens in the matched closed cohort. Keep off-scope jobs separate. | ghg-product-standard |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| toll_sheet_conversion | Customer paper receiving, mechanical conversion, acceptance and handoff | required | Single site and documented grade, cut and pattern stratum with qualifying owner orders | foreground_production | per 1 kg reference flow |

### Process: Customer paper receiving, mechanical conversion, acceptance and handoff (`toll_sheet_conversion`)

Model any additional observed attributable input or output as one specific exchange per material, utility, consumable, waste stream or release. Retain its site evidence. Record the supplier and unit after identity verification. Split actual paperboard cores, reusable packaging and conversion auxiliaries from paper quantities.

#### Inputs

##### Product flows

###### Customer-owned uncoated graphic paper roll (`owner_paper_roll`)

The qualifying grade enters in custody. Measure paper separately from the core, wrappings and other tare.

- Selected flow: Customer-owned uncoated graphic paper roll
- Flow property / unit: Mass / kg
- Amount rule: Net paper received by roll and lot on the declared conditioning basis
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `usitc-uncoated-paper-tolling`

###### Customer-owned paperboard roll core (`owner_paperboard_core`)

Record the paperboard core if present. It has a separate custody balance and never contributes to paper throughput.

- Selected flow: Customer-owned paperboard roll core
- Flow property / unit: Mass / kg
- Amount rule: Tared mass of the actual paperboard cores received
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `ghg-product-standard`

###### Grid electricity for conversion (`converting_electricity`)

Use one non-overlapping site electricity amount. The ledger separates sheeting and perforating or punching, idle or setup, extraction, and other attributable auxiliary duty.

- Selected flow: Grid electricity for conversion
- Flow property / unit: Energy / kWh
- Amount rule: Attributable meter total after reconciling line and support coverage
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `doe-pulp-paper-profile`, `ghg-product-standard`

###### Kraft paper wrapping (`paper_wrap`)

If used for the in-scope handoff, record the actual kraft wrapping consumed, including packing retries. Record other actual materials as separate atomic inputs.

- Selected flow: Kraft paper wrapping
- Flow property / unit: Mass / kg
- Amount rule: Net kraft wrap issued less unused returns
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `usitc-uncoated-paper-tolling`, `ghg-product-standard`

#### Outputs

##### Product flows

###### Accepted toll paper converting service (`accepted_conversion`)

This quantitative reference measures qualifying work by the net mass of fully conforming paper first accepted and handed to its owner or authorized recipient. Record the physical paper handoff separately.

- Selected flow: Accepted toll paper converting service
- Flow property / unit: Mass / kg
- Amount rule: 1 kg
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `unsd-cpc3-division88`, `usitc-uncoated-paper-tolling`

###### Accepted perforated or punched uncoated paper sheets returned to the owner (`accepted_owner_sheets`)

Carry the actual paper mass separately for custody reconciliation and optional downstream linkage. This physical movement does not confer title on the converter or add another service output.

- Selected flow: Accepted perforated or punched uncoated paper sheets returned to the owner
- Flow property / unit: Mass / kg
- Amount rule: Net accepted paper mass at first conforming handoff
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `unsd-cpc3-32199`, `usitc-uncoated-paper-tolling`

###### Usable unprocessed uncoated graphic paper returned to the owner (`unused_owner_paper`)

Track customer paper returned unused by lot and record the custody decision. Exclude returns from the service denominator.

- Selected flow: Usable unprocessed uncoated graphic paper returned to the owner
- Flow property / unit: Mass / kg
- Amount rule: Net mass of unused, usable paper returned
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `usitc-uncoated-paper-tolling`, `ghg-product-standard`

###### Reusable paperboard roll core returned to the owner (`returned_paperboard_core`)

Record a reusable core only with a documented handoff. Close its separate custody balance.

- Selected flow: Reusable paperboard roll core returned to the owner
- Flow property / unit: Mass / kg
- Amount rule: Net mass of usable paperboard cores returned
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `ghg-product-standard`

###### Reusable nonconforming uncoated paper returned to the owner (`usable_nonconforming_paper`)

Where the owner accepts a non-waste use for nonconforming material, track its separate physical return and evidence of that use. This return contributes no accepted service mass.

- Selected flow: Reusable nonconforming uncoated paper returned to the owner
- Flow property / unit: Mass / kg
- Amount rule: Net mass of reusable nonconforming paper returned with documented owner disposition
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `usitc-uncoated-paper-tolling`, `ghg-product-standard`

##### Waste flows

###### Uncoated paper edge trim waste (`paper_trim`)

Weigh segregated edge and setup trim, excluding separately logged punch chads and rejects.

- Selected flow: Uncoated paper edge trim waste
- Flow property / unit: Mass / kg
- Amount rule: Net mass of irreversibly discarded edge and setup trim
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `doe-pulp-paper-profile`, `epa-postpress-particulate`

###### Uncoated paper punch chad waste (`paper_punch_chads`)

Where a punch removes discrete pieces, weigh the separated chads. For a slit perforation with no detached chads, document absence and still screen for dust.

- Selected flow: Uncoated paper punch chad waste
- Flow property / unit: Mass / kg
- Amount rule: Net chad mass where generated and separately measured
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `usitc-uncoated-paper-tolling`, `epa-postpress-particulate`

###### Rejected uncoated paper sheet waste (`paper_rejects`)

Record finally discarded paper from failed work or destroyed test samples, after tracing recoverable in-process rework separately. Count collected paper once.

- Selected flow: Rejected uncoated paper sheet waste
- Flow property / unit: Mass / kg
- Amount rule: Net mass of finally discarded nonconforming or test paper
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `ghg-product-standard`

###### Discarded paperboard roll core (`spent_paperboard_core`)

Assign discarded actual paperboard cores to the documented receiving route on the core balance only.

- Selected flow: Discarded paperboard roll core
- Flow property / unit: Mass / kg
- Amount rule: Net mass of discarded paperboard roll cores
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `ghg-product-standard`

###### Captured paper particulate waste (`captured_paper_dust`)

Weigh dust captured within the converter boundary without gross bag, filter or unrelated material mass. Separate it from edge trim and outdoor emissions.

- Selected flow: Captured paper particulate waste
- Flow property / unit: Mass / kg
- Amount rule: Measured net captured paper dust mass
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `epa-postpress-particulate`

##### Elementary flows

###### Total suspended paper particulate released to ambient air (`airborne_paper_particulate`)

Record supported outdoor releases only. Preserve size fractions and their measurement boundaries in the dust ledger. Never sum nested metrics or equate indoor recirculation with outdoor release.

- Selected flow: Total suspended paper particulate released to ambient air
- Flow property / unit: Mass / kg
- Amount rule: Site-supported outdoor total suspended paper particulate mass for the covered intervals
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `epa-postpress-particulate`, `ghg-product-standard`

## 7. Allocation and Co-product Handling

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `assign_direct_conversion` | toll_sheet_conversion | Assign grade-specific roll stock, direct materials, line power, setup, rework, inspection and the corresponding residual quantities to their actual orders. For failed eligible orders at terminal closure, keep the burdens in the cohort numerator and count zero accepted mass. Carry held orders and all their burdens to the cohort where they close. Keep other grades, patterns, stages and off-scope orders separately traceable. | ghg-product-standard |
| `allocate_shared_support` | converting_electricity | Use direct submetering first. Subtract separately measured and unrelated loads from the shared parent meter for identical time windows. Share the verified nonnegative remainder across all served jobs by a causal measured driver. Use mode-specific measured active power times logged duration for equipment with changing load. Use running time alone only after documenting comparable demand. Preserve the full meter reconciliation and withhold representative results where coverage or a causal allocation is unresolved. | ghg-product-standard |
| `exclude_customer_property_credit` | toll_sheet_conversion | The single reference is the converting service. Reconcile customer papers and cores in separate custody balances. Record any demonstrated reuse or recycling fate without assigning avoided virgin production or scrap revenue as a credit in this service profile. If an independently marketed co-product exists, separate the route or require case-specific subdivision and documented treatment before reuse. | unsd-cpc3-division88, usitc-uncoated-paper-tolling, ghg-product-standard |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_order_scope | toll_sheet_conversion | ownership, fee and eligible cohort | order, intake and settlement dossier | order and protected owner keys, roll and grade codes, title and custody terms, work specification revision, converting fee and settlement, recipient authorization, dates and terminal state | Join executed work order, roll receipts, evidence of title before and through handoff, separately settled fee, run tickets and terminal decisions by order. Retain open and excluded order lists. | order, date | Every intake, change, handoff and closure | Full history of eligible terminal orders, with open jobs and burdens tracked through carryover | Single converter, documented line and specification stratum | One eligible record per order and distinct closure of all accepted, failed and still-open lots | Matched order, material receipt, ownership terms, fee settlement and authorized recipient record |
| cp_paper_custody | toll_sheet_conversion | paper, core and packaging custody | weighing, issue and inventory ledger | lot and roll, grade and grammage, gross and tare, actual paper moisture basis, opening and closing unprocessed stock and work in process, receipts, issues, reusable returns, core receipts and fates, packaging issues | Use verified scales and traced actual tare or separate core weighing. Record the paper conditioning and match bases. Trace within-site transfers, stock and paper laid aside for rework. Record packaging kept on finished goods independently of paper mass. | kg, g/m2 | Each material receipt, issue, return and stock close | Selected closed order histories and reconciled holding periods | Intake, conversion, stores and handoff at selected site | Reconcile net paper and core balances separately per order and lot with all applicable opening and closing stocks and non-overlapping dispositions | Roll tag, verified scale and tare records, stock counts and movement signatures |
| cp_acceptance | toll_sheet_conversion | accepted sheets and service reference | inspection, weighing and handoff log | order and lot, sheet grade and grammage, drawing revision, cut and perforation dimensions and tolerances, instrument, sample plan, raw results, rejects and repeat attempt codes, gross and tare and conditioned net, accepted sheet count, first acceptance and receiver record | Test actual cut and pattern against the approved specification. Weigh conforming accepted output on calibrated scales and match each weighed sublot to first accepted custody transfer. Keep failed lots, withdrawn acceptance records and all repeat inspections. | kg, mm, g/m2, sheet count | Each inspection and first accepted sublot handoff | Complete accepted, failed and reworked histories of the closed cohort | Identified inspection station and release point | Sum positive net mass for unique first conforming accepted handoffs. A linked repeat attempt on the same material adds no accepted mass. | Drawing, calibration and sampling records, raw results, weighing tickets and authorized receipt |
| cp_electricity | toll_sheet_conversion | direct line and auxiliary electricity | meter and operating mode ledger | device and boundary, meter IDs and timestamps, direct and shared kWh, served orders, setups and idle, extraction and handling duty, measured active power, runtimes and unrelated loads | Read submeter intervals and reconcile against the parent meter. If a device lacks a submeter, use measured representative power by run mode and logged time. Identify overlapping loads and unusable gaps. | kWh, W, min | Each metered interval and power mode covering selected runs | Entire dated observed window for the eligible closed orders, including attributable setup and retry time | Conversion line, identifiable dust extraction, inspection, handling and onsite packaging support | Attribute direct kWh and physical shares of verified non-overlapping common kWh to the matched cohort | Meter boundary diagram, calibration or verification, readouts, runtime and parent-meter reconciliation |
| cp_residuals | toll_sheet_conversion | trim, chads, rejects, dust and cores | segregated residual and destination ledger | order and lot, stream ID, net mass and tare, scale, event date, closing holding, owner direction, recipient and transfer record, actual fate where known | Weigh segregated residuals by stream. Follow custody to first evidenced transfer or closing holding. Separate reusable returned material of any condition, spent cores, and permanently lost paper. Keep unknown destinations and treatment visible. | kg | Each stream collection, stock change and transfer | All eligible closed orders and their mass dispositions during the declared tracking window | Conversion and residual collection points at selected site | Reconcile physical residual categories without duplicating internally handled or captured paper | Net scale tickets, collection labels, recipient or storage evidence and treatment receipt where available |
| cp_dust_paths | toll_sheet_conversion | captured dust and outdoor particulate | equipment, exhaust and dust evidence ledger | machine or capture ID, run mode, outlet and indoor or outdoor path, report date, covered time, measurement method and particle fraction, net captured mass, concentration and gas volume or directly measured mass, detection limit and uncertainty | Survey exhaust routing and outdoor fugitive paths. Log net captures separately. For an emitting path use supported site measurement or a documented site-specific estimate with coverage and applicability stated. Preserve TSP, PM10 and PM2.5 readings and metadata separately where available. | kg, mg/m3, m3 | Each applicable stream or mode measurement and whenever the route or controls change | Representative activity-matched intervals with any uncovered portion disclosed | Actually served line, extraction discharge points and plausible attributable fugitive pathways | Aggregate valid non-overlapping intervals for the same particle metric and outdoor boundary. Keep indoor observations and captured mass separately. | Route diagram, test or measurement report, matched volume and time, detection limits and net captured-mass records |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `calc_accepted_mass` | accepted_conversion, accepted_owner_sheets | Derive net paper per eligible sublot from its measured gross handoff quantity less actual packaging and other tare. Sum unique first conforming handoffs with continuing owner link and a paid conversion fee to obtain accepted kg for the closed cohort. Failed and repeated handoffs add zero accepted mass. A nonpositive denominator blocks normalization. | cp_order_scope, cp_paper_custody, cp_acceptance | Accepted cohort mass in kg and separately reconciled physical handoff | usitc-uncoated-paper-tolling, ghg-product-standard |
| `calc_paper_and_core_balance` | toll_sheet_conversion | At the shared declared paper moisture basis, opening paper holding plus receipts equals accepted paper, usable returns, closing paper holding and irreversible paper loss. Track reusable returns after failed conversion on a separate line where present. Loss contains trim, chads, rejected paper, captured paper dust and supported outdoor paper dust, each counted once. Quantify measured inventory changes and disclose the remaining balance difference and uncertainty. Use separate opening, receipts, returns, waste and closing stock terms for cores. Treat rework transfers as internal. Never assign the unexplained difference to air emissions. | cp_paper_custody, cp_acceptance, cp_residuals, cp_dust_paths | Reconciled net paper and core balances, and separately evidenced loss categories and unexplained difference | usitc-uncoated-paper-tolling, epa-postpress-particulate, ghg-product-standard |
| `calc_direct_shared_electricity` | converting_electricity | Sum non-overlapping attributable direct kWh and shared kWh assigned by the measured driver. Where supported, calculate device kWh as measured average active watts multiplied by operating minutes and divided by 60,000 by mode. Reconcile the shared remainder and all served orders to the matching parent interval. | cp_electricity, cp_order_scope | Attributable closed-cohort electricity, kWh | ghg-product-standard |
| `calc_outdoor_paper_dust` | airborne_paper_particulate, captured_paper_dust | For each supported outdoor outlet and non-overlapping interval, use the directly measured mass or calculate mass as same-basis concentration times matched gas volume with the unit conversion in section 4. Aggregate only like size metrics for non-overlapping outdoor pathways. Document actual coverage and the basis of any fugitive estimate. Keep captured mass as a waste quantity and report nested size results as companion observations. If the site lacks a supported total metric, disclose the gap. | cp_dust_paths, cp_residuals | Measured captured paper dust, supported outdoor paper particulate by metric, and documented coverage or gap | epa-postpress-particulate, ghg-product-standard |
| `calc_cohort_intensity` | toll_sheet_conversion | Divide each applicable quantity summed across the eligible closed cohort by that cohort's positive accepted kilograms from calc_accepted_mass. Include repeats, waste and terminal failures for the same cohort in the appropriate numerators. Keep the physical owner paper quantities and upstream link scope as companion balances. | cp_order_scope, cp_acceptance, cp_paper_custody, cp_electricity, cp_residuals, cp_dust_paths | Inventory per 1 kg reference flow and separately identified owner-material records | ghg-product-standard |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_qualifying_toll_order | cp_order_scope, cp_acceptance | Verify continuing original owner title through release, payment for service, designated ready-use grade and the actual applied pattern. Preserve approved tolerances, sampling and failed observations. Record protected keys that permit independent joins. | Ownership and work order evidence, proof of fee settlement, signed inspection and handoff documents |
| dq_cohort_and_paper_closure | cp_paper_custody, cp_acceptance, cp_residuals | Match grade, site, pattern and conditioning basis throughout the cohort. Define and justify an uncertainty-based balance tolerance before applying closure checks. Report unexplained variance and incomplete stocks. Track counts, packaging and core tare separately from net paper. | Scale checks, lot joins, calculated balances with tolerance basis, retry and closing holding ledgers |
| dq_meter_and_dust_coverage | cp_electricity, cp_dust_paths | Record instrument checks, modeled quantities, missing intervals and uncovered emission pathways. Distinguish demonstrated zero from unknown, non-detect and non-applicable flows. Treat captured paper dust, emitted particulate and particle size fractions as distinct observations. | Meter and routing diagrams, interval reconciliation, weighing and air test records, detection limits and allocation drivers |
| dq_actual_fate | cp_residuals | Confirm physical transfer and recipient by stream where documented. Treat unknown fate and stored material explicitly. Attach treatment only for a verified route and disclose its separate boundary. | Segregated weighing, inventory and dispatch logs, recipient and treatment receipts where applicable |

## 9. Validation Rules

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `validate_order_scope` | toll_sheet_conversion | Require executed evidence of separate payment, continuous customer title, single grade, actual specified perforation or punch, and intended ready-use function. Reject plain stock cutting, paid printing, mixed-grade runs, and conversion on paper that the converter owns during the work. Record missing applicable evidence as inconclusive and withhold representative reuse. | unsd-cpc3-88329, unsd-cpc3-division88, unsd-isic4-1709, usitc-uncoated-paper-tolling |
| `validate_first_handoff` | accepted_conversion | Reconcile positive net kg on the common declared basis with actual tare, release test against the current drawing, documented first conformance and accepted own-property handoff. Reject output counts that duplicate retries or substitute gross stock, purchased weight or nominal geometry. | usitc-uncoated-paper-tolling, ghg-product-standard |
| `validate_cohort_mass_and_power` | toll_sheet_conversion | Verify matched dates, site, grade and pattern; a positive denominator; complete closure and carryover; stock and residual balances within the site's justified tolerance; and traceable non-overlapping line and auxiliary energy. Retain failures and keep owner roll burdens from entering twice in any combined article model. | doe-pulp-paper-profile, ghg-product-standard |
| `validate_dust_and_fate` | airborne_paper_particulate, captured_paper_dust, toll_sheet_conversion | Verify that each included release is a supported outer-boundary air exchange with consistent metric and no overlapping mass. Check segregated captures and disposal, reuse or custody evidence. Record unresolved applicable quantities or routes as incomplete and prevent unsupported environmental assumptions. | epa-postpress-particulate, midwest-converting-sheeting, ghg-product-standard |
| `validate_downstream_claim` | toll_sheet_conversion | Confirm compatible native identity and units and the actual scope of each linked dataset before native export. Record observed zero, applicability and missing evidence separately. This service profile can represent a qualified conversion step. A complete article footprint requires separately matched upstream paper, transport and downstream scenarios. | unsd-cpc3-division88, unsd-cpc3-32199, ghg-product-standard |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | secondary_dataset when evidence establishes comparable toll conversion by grade, pattern, equipment, site and data coverage |
| downstream_use | Link the verified conversion against the correct mass plus the actual upstream paper consumed once in a combined article study. Follow separately declared packaging, utility and treatment scope to avoid overlapping burdens. |
| allowed_use | Comparable mechanical sheeting and actual required paper perforation or punching on one customer-owned uncoated paper grade through accepted ready-to-use article handoff |
| excluded_use | Whole article footprint in isolation, base paper supply, generic stock cutting, carton manufacture, printing, paperboard, other conversion technologies and unsupported geography, dimensions, patterns or use cases |
| required_metadata | Site, observation and cohort closure, input grade and grammage, cut and pattern criteria, title and fee, evidence identifiers, weighing basis, matched denominator, metering coverage, dust pathways, packaging and downstream residual routing |
| required_quality_disclosure | Unresolved native identities, actual failed and unfinished orders, mass reconciliation and tolerance, meter method and missing coverage, dust metric and detection boundary, actual versus unverified fates and upstream paper linkage. There are no supported representative conversion yields, kWh, dust factors or waste ranges for this profile. |
| update_trigger | Evidence changes in grade, perforation or punch, line or control technology, ownership and fee arrangement, acceptance criteria, site, baseline scope or actual measured activity and destinations |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-88329 | official_guidance | [UNSD CPC 3.0 Explanatory Notes, p. 477](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=477) | Subclass and adjacent paper manufacturing services |
| unsd-cpc3-division88 | official_guidance | [UNSD CPC 3.0 Explanatory Notes, p. 473](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=473) | Division 88 ownership and service fee definition |
| unsd-cpc3-32199 | official_guidance | [UNSD CPC 3.0 Explanatory Notes, p. 148](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=148) | Physical goods cut to size or shape |
| unsd-cpc3-3212 | official_guidance | [UNSD CPC 3.0 class 3212](https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/3212) | Excluded ordinary uncoated graphic paper stock |
| unsd-cpc3-891 | official_guidance | [UNSD CPC 3.0 group 891](https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/891) | Separately classified printing services |
| unsd-isic4-1709 | official_guidance | [UNSD ISIC Rev.4 class 1709](https://unstats.un.org/unsd/classifications/Econ/Detail/EN/27/1709) | Ready-to-use printing and writing paper, with distinct bulk paper and printing exclusions |
| usitc-uncoated-paper-tolling | official_guidance | [USITC Publication 4522, March 2015, pp. VI-12–VI-14](https://www.usitc.gov/publications/701_731/pub4522.pdf) | Actual toll conversion questionnaire evidence for specialty sizes and perforation or punching, retained ownership, finished return and separate fee |
| matthias-paper-toll-cutting | literature | [Matthias Paper, converting capability](https://matthiaspaper.com/) | First-party corroboration of toll sheeting and guillotine cutting capability |
| midwest-converting-sheeting | literature | [Midwest Converting, precision sheeting capabilities](https://www.midwestconverting.com/converting-services/) | First-party corroboration of specialty paper sheeting and dust collection capability |
| epa-postpress-particulate | official_guidance | [US EPA Technical Support Document for Title V Permitting of Printing Facilities, Appendix A, p. A-6](https://nepis.epa.gov/Exe/ZyPURL.cgi?Dockey=P101E9VX.txt) | Physical finishing analogy for paper dust generation, capture and indoor or outdoor exhaust paths |
| doe-pulp-paper-profile | literature | [US DOE Energy and Environmental Profile of the U.S. Pulp and Paper Industry, section 7.1, pp. 68–69](https://www1.eere.energy.gov/manufacturing/resources/forest/pdfs/pulppaper_profile.pdf) | Separation of manufactured paper reel and downstream trimming and sheeting |
| ghg-product-standard | standard | [WRI and WBCSD GHG Protocol Product Life Cycle Accounting and Reporting Standard, chapters 7–9](https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf) | Attributable scope, site data quality, subdivision and defensible physical allocation |
