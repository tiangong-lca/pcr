---
pcr_id: pcr.business-and-production-services.maintenance-repair-and-installation-except-construction-services.installation-services-of-professional-medical-machinery-and-equipment-and-precision-and-83520362
language: en-US
status: candidate
sync_with: pcr.zh-CN.md
---

# Physical installation of a professional digital cinema projector

## 1. Scope and Applicability

Apply to a separately identifiable and charged onsite service to fit one professional digital cinema projector at one prepared cinema booth. The customer furnishes the projector or makes a previously delivered projector available under documented custody and authority to install it. Its existing owner retains title throughout the service. Include attributable mobilization, onsite handling and unpacking, placement and securing at a prepared support, attachment of existing detachable leads at their designated points, initial physical optical fit-up, a local picture check, first signed physical handoff, and attributable closeout.

The UN Statistics Division explicitly includes installation of cinematographic projectors in the professional medical, precision and optical equipment installation subclass. This method covers a narrower physical cinema service. The Village of Bensenville’s signed resolution authorizes a digital replacement project whose itemized JGH quotation separates installation from equipment, freight and old-equipment removal. The selected quotation’s installation line covers two projectors with servers and the sound interface. A separate comparison in the same packet quotes installation plus travel and expenses for two systems. In SEC filings, Christie’s signed framework agreement differentiates installation charges and equipment purchase amounts. Carmike confirms entry into a separate service agreement, whose publicly filed copy documents site readiness and the operability demonstration as part of a broader deployment, including network cabling. These sources support identifying a service role and charge. Eligibility still requires an order, suborder or documented agreed breakdown establishing the physical-only charge and attributable work for each unit, and a job-level acceptance record. A quotation, financing certificate requirement or system-wide signoff alone cannot qualify a job. The sources for the commercial and technical boundary are registered in Section 11.

Exclude equipment manufacture, sale, hire and inbound delivery, old projector removal or disposal, medical equipment and other optical instrument installation, and installation of other cinema or audiovisual equipment. Screen or booth construction, port-window and HVAC work, permanent wiring and new circuits have separate boundaries. Exclude audio, server and automation integration, network provisioning, software, content, licences, credentials, keys and decryption, repair, stand-alone calibration or commissioning, training, and ordinary exhibition. The method sets an environmental accounting gate. Use the actual job’s optical acceptance evidence without prescribing installation procedures, numerical settings, operating tolerances or security information.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.maintenance-repair-and-installation-except-construction-services.installation-services-of-professional-medical-machinery-and-equipment-and-precision-and-83520362 |
| classification_refs | The official CPC subclass in the manifest includes installation of cinematographic projectors. The paid physical-installation route for one professional digital cinema projector is a narrower subset. See the canonical mapping for the classification acceptance decision. |
| covered_products | Separately charged physical installation and first accepted local optical check of one externally owned professional digital cinema projector in a prepared booth. |
| excluded_products | Projector sales, rental and freight, other equipment installation, construction, permanent wiring, AV or network integration, software and content, repairs, stand-alone calibrations or operational tests, and post-handoff exhibition. |
| representative_product | One paid and accepted physical cinema projector installation service, with the same identifiable projector handed over in its prepared booth. |
| production_route | Verify staging and booth readiness, place and fit the projector at the existing support and connection points, perform a local optical check, and obtain physical handoff. |
| market_state | Onsite installation service accepted by the customer or its authorized representative. The projector stays under its existing owner's title. |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Physical installation of one professional digital cinema projector in an existing prepared cinema booth. |
| How much | One accepted installation for one identified projector at its designated booth position. |
| How well | A qualified technician records the condition of the fitted assembly and the local projected test image against the job checklist, including evidence of the agreed optical fit check. An authorized recipient first signs or electronically accepts the physical handoff, identifying the same projector and booth. |
| How long or cycle | One work order from first attributable dispatch and site receipt through first accepted physical handoff, including failed attempts and attributable closeout. Record actual dates and time windows. |
| reference_flow_link | `accepted_projector_installation` |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Physical installation service for a professional digital cinema projector |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | item |
| Required qualifiers | separately charged physical scope and burden attribution; site geography and booth with prepared support and connection points; job and attempt identifiers plus projector serial or stable asset ID; evidence of staging and installation authority and title and custody; local optical checklist with result and acceptance time and authorized recipient; cohort and rework coverage; coverage of travel and handling and test energy and consumables and residual fates |

Declare the qualifiers in dataset metadata, process notes or the auditable evidence ledger referenced by the dataset. The token item denotes the native count unit Item(s). Multiple visits, repeated picture checks and later software or system commissioning contribute no additional service items.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| first_accepted_installation_count | reference flow | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` | item | Count the first signed physical acceptance for each authorized installation, matched by work order, booth position and projector identifier. Reconcile cancelled work, asset substitution, change orders and duplicate signoffs before counting. |
| separately_metered_installation_energy | attributable handling, fit-up and optical checks | Energy `93a60a56-a3c8-11da-a746-0800200c9a66` | MJ | Retain the readings and intervals in kWh. Use only distinct attributable consumption and convert once using 1 kWh = 3.6 MJ when expressing the exchange in MJ. Measured incremental temporary loads may enter with an explicit basis and a check for overlap. |
| net_material_by_fate | actual consumables and residuals | Mass `93a60a56-a3c8-11da-a746-0800200b9a66` | kg | Retain traceable net quantities by atomic material. Subtract tare from gross where weighed, and reconcile the issue, installed portion, unused returns and documented residual destinations. Do not use the projector mass as a service denominator. |
| matched_installation_cohort | all exchanges | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` | item | Use the same defined closed-order cohort for inputs, waste, direct releases and accepted installations. Include in-scope resources from failed and cancelled work already performed. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | A separately identifiable and charged physical job, a professional digital cinema projector already available at the customer's onsite staging point, and an existing booth with prepared support, usable connection points and an existing projection surface. The service mobilization ledger starts at first attributable dispatch. |
| starting_condition_role | Establish equipment custody and a site ready for non-construction fit-up. Record the existing support, connections and surface as site facts and the projector and any pre-existing leads or optics under custody. |
| product_classification_scope | Onsite physical fit-up and first accepted local optical verification of one customer-furnished or previously delivered professional digital cinema projector. |
| recursive_input_rule | Treat failed tests and repeat visits as job attempts. For outsourced in-scope stages, use attributable activity and exchange data or a verified supplier stage dataset with equivalent boundary. Disclose and reconcile overlaps. |
| upstream_dataset_requirement | Link attributable utility supplies, travel, incremental lifting or rental use, actual consumables and waste routes once. Carry equipment manufacture, equipment licence or supply, pre-service delivery and existing infrastructure in their separate systems. |
| disclosure | Declare fee and physical scope, title and custody, geography and booth readiness, first acceptance, closure period, allocation and meter coverage, transport, handling and residual responsibilities, gaps and excluded burdens. |

### Boundary Rules

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| establish_separable_job | scope and custody | Require the job order or agreed breakdown and billing evidence for physical work, even when invoiced with other services. Match projector ID, ownership and custody at staging and handoff. Require evidence of ready support, existing connections and existing projection surface before physical fit-up. Retain attributable unsuccessful mobilization for a covered order whose readiness later fails. | `unsd-cpc3-projector-2025`, `bensenville-r18-2013`, `christie-signed-framework-2005`, `carmike-christie-service-2005` |
| physical_fit_and_first_handoff | onsite fit-up and output gate | Include only attributable site handling, fit-up at prepared supports and existing interfaces, and the local optical check. Tie actual check result and the signed physical handoff to the same projector and booth. Include associated closeout and attributable return travel even when they follow the handoff. | `carmike-christie-service-2005`, `christie-acceptance-amendment-2007`, `christie-cinema-setup-2025` |
| exclude_other_work | shared projects and site utilities | Segregate new infrastructure, old-equipment removal, screen work, installation of other equipment, AV and network integration, software or credential work and ordinary operation at activity level. Include only measured or defensibly attributed temporary service load. A project-wide expense or electricity total without underlying allocation evidence cannot quantify this service. | `bensenville-r18-2013`, `carmike-christie-service-2005`, `ghgp-product-standard-2011` |
| account_closeout_fate | packing and consumables | Track distinct materials removed or consumed in the installation by custody and actual fate. Connect responsible treatment once when waste was generated. Retained or returned owner equipment, packaging and reusable handling aids remain custody movements unless their waste status and transfer are documented. | `ghgp-product-standard-2011` |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| projector_mobilization | Installer mobilization and equipment-handling travel | conditional | A trip leg, revisit or separate purchased transport falls within the covered service. | Attribute direct and shared trip resources and reconcile fuel, charging or purchased transport. | Attributable travel resources per reference flow |
| projector_installation | Onsite projector handling, fit-up and optical verification | required | There is an authorized physical installation at a prepared booth or an eligible attempt on that work order. | Verify custody and readiness, collect handling and check resources, and measure accepted output. | `accepted_projector_installation` |
| projector_closeout | Installation closeout and residual handover | conditional | The work generates packing movements, rejects, consumables or other cleanup requiring a record. | Reconcile custody, net masses and waste fates. | Net waste transfers per reference flow |

### Process: Installer mobilization and equipment-handling travel (`projector_mobilization`)

#### Inputs

##### Product flows

###### Motor gasoline (`trip_gasoline`)

Use separately inventoried gasoline only for an actual attributable contractor trip and verified supplied grade and blend. Preserve the observed phase and visit boundary.

- Selected flow: Motor gasoline
- Flow property / unit: Volume / L
- Amount rule: Actual attributable litres burned plus documented attributable unburned losses, divided by N. Record the actual blend supply once.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Collection protocol:
- Sources: `epa-mobile-combustion-2023`, `ghgp-product-standard-2011`

###### Road diesel (`trip_diesel`)

Use separately inventoried road diesel only for an actual attributable contractor trip and its verified supplied grade and blend. Preserve the observed phase and visit boundary.

- Selected flow: Road diesel
- Flow property / unit: Volume / L
- Amount rule: Actual attributable litres burned plus documented attributable unburned losses, divided by N. Record the actual blend supply once.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Collection protocol:
- Sources: `epa-mobile-combustion-2023`, `ghgp-product-standard-2011`

###### Electricity at an electric van charging point (`trip_charging`)

Use traceable charging records or compatible measured vehicle energy with a documented charging boundary and losses. Allocate only supporting trips.

- Selected flow: Electricity at an electric van charging point
- Flow property / unit: Energy / MJ
- Amount rule: Sum attributable charging energy and divide by the accepted count.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Collection protocol:
- Sources: `ghgp-product-standard-2011`

###### Purchased road transport by a service van (`trip_van_service`)

Use where carrier evidence and the selected vehicle-distance transport dataset represent the same attributable trip leg and coverage. Treat separately other actual transport modes on the appropriate basis.

- Selected flow: Purchased road transport by a service van
- Flow property / unit: Length / km
- Amount rule: Sum assigned service-van kilometres and divide by the accepted count.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Collection protocol:
- Sources: `ghgp-product-standard-2011`

#### Outputs

##### Elementary flows

###### Fossil carbon dioxide to air (`trip_fossil_co2`)

Report measured or compatibly calculated fossil CO2 from actual attributable combustion. Match fuel grade and verified fossil carbon share for the burned fuel. Report verified biogenic CO2 separately and disclose an unresolved split with any supported total.

- Selected flow: Fossil carbon dioxide to air
- Flow property / unit: Mass / kg
- Amount rule: Sum attributable fossil CO₂ mass and divide by the accepted count.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Collection protocol:
- Sources: `epa-mobile-combustion-2023`, `ghgp-product-standard-2011`

###### Methane from road tailpipe to air (`trip_methane`)

Use a compatible measured or calculated tailpipe CH4 mass. Account for evaporative releases separately where identified and supported.

- Selected flow: Methane from road tailpipe to air
- Flow property / unit: Mass / kg
- Amount rule: Supported attributable quantity divided by N
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `epa-mobile-combustion-2023`

###### Nitrous oxide from road tailpipe to air (`trip_nitrous_oxide`)

Use a compatible measured or calculated tailpipe N2O mass. Track separately from NOx.

- Selected flow: Nitrous oxide from road tailpipe to air
- Flow property / unit: Mass / kg
- Amount rule: Supported attributable quantity divided by N
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `epa-mobile-combustion-2023`

###### Biogenic carbon dioxide from road tailpipe to air (`trip_biogenic_co2`)

Use the documented biogenic carbon content of the actual burned fuel blend, such as bioethanol in gasoline or biodiesel in diesel, or a compatible origin-resolved measurement. Keep the fossil share separate.

- Selected flow: Biogenic carbon dioxide from road tailpipe to air
- Flow property / unit: Mass / kg
- Amount rule: Supported attributable quantity divided by N
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `epa-mobile-combustion-2023`

###### Carbon monoxide from road tailpipe to air (`trip_carbon_monoxide`)

Use measured or calculated CO mass matched to the attributable vehicle and operating phases.

- Selected flow: Carbon monoxide from road tailpipe to air
- Flow property / unit: Mass / kg
- Amount rule: Supported attributable quantity divided by N
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `epa-moves6-road`

###### Nitrogen oxides from road tailpipe to air (`trip_nox`)

Match the supported mass convention, such as mass as NO2, to the actual factor, result and selected flow. Use an aggregate or identified constituents only once for their common coverage.

- Selected flow: Nitrogen oxides from road tailpipe to air
- Flow property / unit: Mass / kg
- Amount rule: Supported attributable quantity divided by N
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `epa-moves6-road`

###### Primary road tailpipe particulate matter ≤ 2.5 µm to air (`trip_exhaust_pm25`)

Use a compatible primary exhaust PM2.5 mass and size cut. Separate brake and tyre wear and resuspended dust. Do not add overlapping particulate size fractions or totals.

- Selected flow: Primary road tailpipe particulate matter ≤ 2.5 µm to air
- Flow property / unit: Mass / kg
- Amount rule: Supported attributable quantity divided by N
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `epa-moves6-road`

###### Sulfur dioxide from road tailpipe to air (`trip_sulfur_dioxide`)

Use measured SO2 mass or a compatible source-specific estimate. For a fuel sulfur balance verify sulfur content in actual burned fuel, the emitted gaseous share and S-to-SO2 basis. Exclude sulfur counted as particulate sulfate.

- Selected flow: Sulfur dioxide from road tailpipe to air
- Flow property / unit: Mass / kg
- Amount rule: Supported attributable quantity divided by N
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `epa-road-fuel-sulfur`

### Process: Onsite projector handling, fit-up and optical verification (`projector_installation`)

#### Inputs

##### Product flows

###### Low-voltage grid electricity for powered handling (`onsite_handling_electricity`)

Include actual low-voltage grid energy from distinct handling and fit-up tool intervals, including powered lifting where recorded. Manual handling is an activity record.

- Selected flow: Low-voltage grid electricity for powered handling
- Flow property / unit: Energy / MJ
- Amount rule: Sum distinct attributed handling and fit-up energy and divide by the accepted count.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Collection protocol:
- Sources: `christie-cinema-setup-2025`, `ghgp-product-standard-2011`

###### Portable material lift rental service (`onsite_rented_lift`)

Document actual rented lift and attributable use only if required inside the prepared-booth fit-up. Verify its prime energy, evidence of separately identifiable use and corresponding rental package scope. Retain energy included in a linked full-service boundary once.

- Selected flow: Portable material lift rental service
- Flow property / unit: Time / h
- Amount rule: Sum evidenced lift-use hours on the supplier-compatible basis and divide by the accepted count.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Collection protocol:
- Sources: `ghgp-product-standard-2011`

###### Low-voltage grid electricity for local optical checks (`onsite_test_electricity`)

Use only measured and attributable electricity for the local in-gate optical check and its actual lit technology or device. Keep routine exhibition and unrelated booth loads separate.

- Selected flow: Low-voltage grid electricity for local optical checks
- Flow property / unit: Energy / MJ
- Amount rule: Sum distinct attributed local check energy and divide by the accepted count.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Collection protocol:
- Sources: `christie-cinema-setup-2025`, `ghgp-product-standard-2011`

###### Low-voltage grid electricity for temporary booth ventilation (`onsite_temporary_ventilation_electricity`)

Include actual incremental temporary extraction electricity only when it is part of the defined local check and distinctly measured or supported by a matched attributable observation. Verify actual model, separate equipment and provider and meter coverage.

- Selected flow: Low-voltage grid electricity for temporary booth ventilation
- Flow property / unit: Energy / MJ
- Amount rule: Sum the separately attributed temporary ventilation energy and divide by the accepted count.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Collection protocol:
- Sources: `ghgp-product-standard-2011`

###### Steel mounting bolt (`onsite_steel_bolt`)

Use for newly consumed steel bolts attributable to fit-up at the existing support. Reconcile issued and unused returned stock, including failed uses in the consumed amount. Record the existing support in the site ledger.

- Selected flow: Steel mounting bolt
- Flow property / unit: Mass / kg
- Amount rule: Sum net consumed bolt mass and divide by the accepted count.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Collection protocol:
- Sources: `ghgp-product-standard-2011`

###### Nylon cable tie (`onsite_nylon_tie`)

Use for newly consumed nylon ties within physical fit-up of the projector's existing detachable leads. Exclude materials used in installation of network or permanent wiring.

- Selected flow: Nylon cable tie
- Flow property / unit: Mass / kg
- Amount rule: Sum net consumed nylon tie mass and divide by the accepted count.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Collection protocol:
- Sources: `ghgp-product-standard-2011`

#### Outputs

##### Product flows

###### Physical installation service for a professional digital cinema projector (`accepted_projector_installation`)

Record one service item on the first accepted physical handoff of the identified installed projector, with linked sighted optical-check result and signature. Record continuing equipment title and handoff as custody evidence.

- Selected flow: Physical installation service for a professional digital cinema projector
- Flow property / unit: Number of items / item
- Amount rule: 1 item
- Value mode: Fixed value (`fixed_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Collection protocol:
- Sources: `unsd-cpc3-projector-2025`, `carmike-christie-service-2005`, `christie-cinema-setup-2025`

### Process: Installation closeout and residual handover (`projector_closeout`)

#### Outputs

##### Waste flows

###### Corrugated cardboard packaging waste (`closeout_corrugated_cardboard`)

Apply to identified corrugated packaging that the in-scope service consigns as waste. Retained, returned or reused packing remains in the custody ledger.

- Selected flow: Corrugated cardboard packaging waste
- Flow property / unit: Mass / kg
- Amount rule: Sum transferred net corrugated waste mass and divide by the accepted count.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Collection protocol:
- Sources: `ghgp-product-standard-2011`

###### Low-density polyethylene film packaging waste (`closeout_ldpe_packaging`)

Apply only to verified LDPE film that the in-scope service transfers as waste. Document other identified polymers separately.

- Selected flow: Low-density polyethylene film packaging waste
- Flow property / unit: Mass / kg
- Amount rule: Sum transferred net LDPE film waste mass and divide by the accepted count.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Collection protocol:
- Sources: `ghgp-product-standard-2011`

###### Steel mounting bolt waste (`closeout_steel_bolts`)

Record rejected job-supplied steel bolts actually consigned as waste. Return of unused stock and customer custody of fittings remain separately logged.

- Selected flow: Steel mounting bolt waste
- Flow property / unit: Mass / kg
- Amount rule: Sum transferred net steel bolt waste mass and divide by the accepted count.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Collection protocol:
- Sources: `ghgp-product-standard-2011`

Use these exchange rows when actual supply, material and route match. Record other confirmed energy carriers, means of transport, consumables and releases separately with one exchange per native flow. A lighting, standby or handling load common to the booth or to an outside-scope activity requires an evidenced incremental share to enter. Keep consumables classified by actual material. Treat missing measurements and unresolved identities as distinct coverage gaps. Retain independently evidenced physical quantities in the activity ledgers pending native flow verification. There are no supported site-independent energy, duration, material, travel, waste or acceptance ranges.

## 7. Allocation and Co-product Handling

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| direct_before_shared | resources shared with other installation or building activities | Assign by dedicated meter, instrumented activity window or separately tracked materials first. For residual shared energy, use measured draws and durations or another measured causal share, including the measured unrelated baseline. Allocation using a project's bundled fee or installed screen count alone is insufficient. Reconcile the total of eligible, excluded and unassigned shares to each source reading and disclose any unresolved load. | `ghgp-product-standard-2011`, `bensenville-r18-2013` |
| travel_by_leg | dedicated and shared trip resources | Assign exclusive and uniquely caused legs directly, including return legs and unladen trips. Attribute an inseparable shared leg using a physical activity driver, such as recorded route detour distance or verified job-specific handling and travel time for comparable jobs. Include other demands in the denominator, disclose the driver and reconcile included, excluded and unassigned distance and energy. Where no causal share is defensible, disclose incomplete coverage. | `ghgp-product-standard-2011` |
| scope_match_supplier | lift use and purchased onsite or transport services | Reconcile the supported usage share of lifts or subcontracted services by job and provider boundary. Use supplier-represented service or its constituent inventory for the same stage and scope, accounting separately only for evidenced burdens outside the purchased dataset. If using vehicle fuel, match upstream fuel to the direct combustion estimate and verify disjoint scopes. | `ghgp-product-standard-2011` |
| retain_attempts | cohort selection and retries | Choose a stated site, installation class and closure period. Include all eligible closed orders and their in-scope attempts in that cohort. Revisions, retries and repeat tests linked to a job contribute resources, with no new reference item. Failed or cancelled closed jobs supply zero accepted items. Keep open orders and their activity together in a carryover ledger until closure and release them once into a cohort. A cohort with no accepted items cannot support per-item values. | `ghgp-product-standard-2011` |
| no_equipment_coproduct | custody, residual fate and treatment | The installed projector, customer-owned accessories and reusable packaging or tools remain in custody accounting. Do not allocate service burdens to them as coproducts or award credits for saved equipment production, assumed recycling or future exhibition. Record measured and transferred waste by material and authorized recipient, and connect treatment once if within the stated responsibility. | `ghgp-product-standard-2011` |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_projector_jobs | projector_installation | Eligible job, custody and reference output | Agreed physical scope and charge, job ledger and signed physical acceptance | order and attempt IDs, billed scope or attributable charge, actual performer and title holder, protected projector ID and booth position, stage and intake evidence, ready support and connection points, local checklist reference and result, acceptance time and authorized handoff party, failures and related closeout | Trace the same equipment from staging to final handoff and match the fulfilled work to a separable paid order. Retain passed, failed or cancelled records, including substitutions, reschedules and charge evidence, and link a non-sensitive copy or evidence ID for each record. | item, event | Each authorization, attempt, custody change or signoff | Entire closed cohort including earlier attempts and later attributable closeout, with open work carried over | Declared cinema site, booth and projector position | Count unique first successful handoffs keyed by authorized installation order, projector and booth. Reconcile aliases, revisions and repeated signoffs. | Order and billing evidence, readiness record, intake and handoff trace, named role and signed or electronic acceptance |
| cp_projector_travel | projector_mobilization | Mobilization energy, transport and direct releases | Trip, fuel, charging and supplier activity records | trip leg and visit IDs, vehicle and mode, distance, purpose and other stops, recorded fuel grade or charging sessions, transport service coverage, fuel data and emission boundary, attribution driver | Match timed trips and revisit logs to orders. Collect odometer or telemetry, relevant fuel or charging measurements and supplier mode data. Verify direct emission factor provenance, fuel basis and compartment only for a separately inventoried direct release. Reconcile the matched fuel stock opening, deliveries, transfers and closing balance, verifying separately actual burned quantity and attributable documented unburned losses and their fates. Exclude unused returned or carried-forward fuel. Disclose unexplained differences. Match measurements or factors to actual vehicle class and model year, powertrain and fitted controls, fuel grade and blend, activity phase and local conditions. Use time, distance, starts, burned fuel or other units only where required by the applicable factor. Convert a volume or energy basis using verified fuel properties as needed. | km, L, kWh, kg | Each relevant trip leg, charging or fuel record and revision | All attributable outbound, return, shared and repeat activity across the closed cohort | Service dispatch point, route, customer site and any separately logged stops | Assign dedicated legs and sum only supported shares of common legs; reconcile all shares to the recorded route and energy by mode. | Dispatch and carrier records, readings or receipts, compatible factor evidence and documented allocation |
| cp_projector_power_lift | projector_installation | Handling and local optical-check power and equipment use | Meter or submeter record, time log and lift record | meter ID and precision, start and end readings or timed intervals, measured idle or unrelated load, site supply, test stage and attempt, duration, lift asset and utilization, rental scope and resources covered | Isolate metered energy by load and time. If shared, document the independently measured or attributable test share and baseline. Check against tool, lift and test logs. Capture standby attributable to the attempt and incremental service-specific ventilation only if separated from routine demand. Record actual projector model and light technology, approved local check phase, test and temporary extraction meter coverage and unrelated booth baseline. Confirm rented handling asset ID, actual prime energy and consumed amount or verified provider scope, and resolve rented supply, test and handling meter overlaps. Do not infer pollutant release or refrigerant loss from the existence of ventilation. | kWh, h | Each relevant power interval and handling asset movement or use | First installation activity, all failed or repeat checks and subsequent applicable closeout | Staging, handling and prepared booth area, including isolated test sockets and relevant temporary utilities | Sum distinct handling, optical and temporary ancillary activity separately. Resolve overlap with rental, test-circuit and booth readings. | Meter identification and calibration or accuracy, validated interval matching, supply and load records, rental terms and use ledger |
| cp_projector_materials | projector_closeout | Fit-up supplies, packing movements and residuals | Stock records, material weighing ledger and custody or receiving ticket | job and material identity, amount issued and returned unused, installed quantity, measured gross and tare, starting and ending stock, reuse or transfer status, receiver and destination, receipt date and treatment responsibility | Match installed and used materials to issue records and weigh or use a traceable supplier net mass for each material. Record retained, returned, reused and disposed packing separately and obtain documented receiving routes where service transfers waste. | kg, event | Each issue, installation, return, storage change and handoff | Staging to attributable closeout, with carryover stock tracked | Installation staging, booth, custody transfer and waste receiving points | Reconcile quantities and net masses by material and fate to the same closed-order cohort. | Spot checks of stock and scale, material identification and qualified receiving or treatment evidence |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| calc_projector_acceptance | `accepted_projector_installation` | N is the number of unique eligible first signed physical acceptances in the closed cohort. Each must match the installed projector, booth and covered order. Count zero for an order closed without a successful physical handoff. | Job, billing, staging, local optical result and signed acceptance records | N in item | `carmike-christie-service-2005`, `christie-acceptance-amendment-2007` |
| calc_projector_cohort | all inventory rows | For each resource, waste or direct release, sum the directly attributed quantities and supported shares for all eligible closed orders and divide by N if N is positive. Preserve numerator units. The reference output is one item. Keep every open order and its associated quantities together until the order closes. | Cohort, accepted count N, exchange quantities and share ledger | Amount of each exchange per reference flow | `ghgp-product-standard-2011` |
| calc_projector_electricity | meter readings | For each isolated activity sum distinct intervals or use end less start on an unbroken cumulative register, after subtracting only evidenced unrelated consumption. Apply causal shares where substantiated. For MJ multiply attributable kWh by 3.6 once. | Readings, timestamps, baseline, supply and causal share | Attributable energy by activity, in MJ if linked on that basis | `ghgp-product-standard-2011` |
| calc_projector_trip_activity | trips, fuel and direct combustion | Sum dedicated travel and evidenced shares per observed mode. For each actual combustion segment, use compatible measured released mass or sum each disjoint supported activity × species-specific factor. Use actual burned fuel alone for fuel-based factors. Separate start, running and applicable idle coverage to avoid overlap. Record each amount by species and receiving compartment. A battery-electric leg has no fuel tailpipe, and mixed powertrains use the actual source mode. Use a complete vehicle operation dataset covering fuel and use once per covered segment, or combine supply-only data with attributed foreground use. Track material quantities and unsupported emissions as gaps. Record zero only with supporting evidence. | cp_projector_travel; actual trip and fuel, grade and origin, matched activity, provider boundary and measurement or factor | Travel by actual representation and supported species kg before division by N | `ghgp-product-standard-2011`; epa-mobile-combustion-2023; epa-moves6-road; epa-road-fuel-sulfur |
| calc_projector_material_balance | handling, consumables and packing | For contractor consumables, reconcile quantities issued to in-place use, used rejects, and unused returns. For packaging, reconcile opening stock and received mass to reuse within boundary, custody returns, retained closing stock and transferred waste, without counting interim moves as transfers. Use net recorded mass or gross less documented tare and link only the verified treatment route. | Material and custody log, scale, tare and receiving records | Measured net amount by material and fate | `ghgp-product-standard-2011` |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_projector_eligibility | physical scope and acceptance | Require independent trace from the commercial line through actual scope, installation authority, ready location and same-asset signed handoff after a passing local optical check. Retain failure histories and use evidence IDs or redacted copies without recording settings, content or credentials. | Contract, cost breakdown and charge, staging log, job checklist, technician and receiving records |
| dq_projector_attribution | power, visits and rentals | Document traceable meters, route records and causal allocation including excluded and unassigned shares. Distinguish measured zero, verified absence and unknown amounts. Assess period and geography and disclose incomplete or uncertain attribution. | Meter and utilization logs, dispatch trail and supplier boundaries, share reconciliation and site evidence |
| dq_projector_fates | consumables and residuals | Confirm identified material, net mass and actual treatment or documented custody. Report unresolved quantities and destinations with their denominator coverage. | Stock and tare records, signed custody ledger, waste acceptance or destination receipt |
| dq_projector_native | native dataset linking | Verify the dedicated service and each applicable atomic native exchange including its property and unit in authoritative direct reads before linking to a native dataset. Preserve the evidence ledger when only measurement support is known. | Verified flow, property and unit-group records and matching scope, region, period and basis |
| dq_projector_cohort | inference and dataset use | State the sampling period, order eligibility, closure count, successful output count and exclusion log. Disclose missing exchanges and representativeness limits. Treat the public references as scope and process evidence. Use actual site records for quantities. | Closed and open order logs, outcome breakdown, inventory coverage, site data records |

## 9. Validation Rules

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| validate_projector_route | eligibility and boundary | Review the charge and work breakdown, prepared booth and authority from equipment owner. Reject a combined projector and system-wide activity if the paid physical scope or environmental burden cannot be separated at activity level. Keep building, infrastructure, equipment supply and content-related services outside the declared inventory. | `unsd-cpc3-projector-2025`, `bensenville-r18-2013`, `christie-signed-framework-2005`, `carmike-christie-service-2005` |
| validate_projector_output | technical acceptance and quantity | Match order, serial or controlled asset ID, location, optical result, authorized signoff and first handoff timestamp. Reject repeat signoffs, failed checks without a later signed pass, and purchases as outputs. Verify that an actual positive accepted count supports the denominator. Verify native service and compatible count support before native data linkage. | `carmike-christie-service-2005`, `christie-acceptance-amendment-2007`, `christie-cinema-setup-2025` |
| validate_projector_resources | cohort coverage, units and allocation | Recompute and compare the count and numerator data against closed cohort records. Reconcile kWh to MJ if required, fuel and travel scopes, shared and excluded loads, materials net of tare, and waste destinations. Verify that no supplier service duplicates covered power, fuel, direct release or treatment. Report inapplicability, uncertainty and missing evidence explicitly. | `ghgp-product-standard-2011` |
| validate_projector_observed_sources | Actual road combustion, lift energy and test ventilation | Match the covered source and interval to actual route records, applicable class and factor conditions. Verify fuel supply versus burn and documented loss, origin and compatible mass conventions, as well as checked provider overlap. Disclose missing possible emissions. Match the observed optical check, actual light technology and any separately measured temporary booth ventilation to the approved short handoff window. Verify any hired-lift supply and operating coverage and distinct measurements. Quantify onsite releases only if an identified actual source, receiving path and independently compatible mass evidence exist. | epa-mobile-combustion-2023; epa-moves6-road; epa-road-fuel-sulfur; christie-xe-extraction; christie-cinema-setup-2025 |
| validate_projector_use | downstream interpretation | Verify declared purpose, scope limits, data quality, native exchange support and site representativeness before downstream use. Do not use an unseparated aggregate contract price, manufacturer rating, exhibition runtime or an unsupported industry average to fill missing inventory. | `ghgp-product-standard-2011`, `bensenville-r18-2013`, `christie-cinema-setup-2025` |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Gate-to-gate installation service foreground with separately linked attributable upstream inputs and residual treatment. |
| downstream_use | A secondary_dataset or background_dataset for this service in an equipment or theatre model if independently verified and representative of its installation route. |
| allowed_use | One physical, separately charged and accepted professional digital cinema projector installation in a comparable prepared booth, with matching site, logistics, operating boundary and evidence coverage. |
| excluded_use | Equipment footprint or rental, construction, old equipment removal, AV integration, ongoing theatre operation and any combined data package without a separable installation gate and measured or attributable service burdens. |
| required_metadata | Cohort and closure dates, authorized charge and physical scope, equipment and booth class and matching evidence IDs, title and custody, readiness, check and first acceptance, energy and travel basis and allocation, consumable and residual fate, native identities and linked background coverage. |
| required_quality_disclosure | Include denominator eligibility, measured activity coverage, treatment responsibility, defensibility of attribution, gaps or unresolved links, temporal and geographical representativeness and uncertainty. Public sources provide no defensible site-independent defaults. |
| update_trigger | Change in installation or booth preparation route, acceptance terms, handling or travel mode, site power supply, consumables or residual route, or materially different bundled work and allocation. |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-projector-2025 | official_guidance | [UN Statistics Division, CPC Ver. 3.0 Explanatory Notes, p. 472](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=472) | Express inclusion of cinematographic projector installation within the parent optical and precision equipment installation subclass. |
| bensenville-r18-2013 | official_guidance | [Village of Bensenville resolution R-18-2013 and supporting procurement packet, PDF pp. 1–3, 9 and 12](https://www.bensenville.gov/DocumentCenter/View/7696/R-18-2013-JGH-Technologies-Purchase-Order_Digital-Projectors) | Signed authorization and equipment, freight, installation and removal line separation. The authorized JGH quotation bundles servers and sound interface in a two-system line, page 9 is comparison evidence, and the packet gives no projector-level activity or completed job acceptance. |
| christie-signed-framework-2005 | literature | [Signed Digital Cinema Framework Agreement with Christie, SEC exhibit 10.1, section 11.01 and signature page](https://www.sec.gov/Archives/edgar/data/1173204/000093244005000574/ex10-1_1040927.txt) | Differentiation of per-projector installation charges, prior paid installation and equipment purchase amounts. Framework evidence spans deployment activities and does not quantify the physical-only job. |
| carmike-executed-agreements-2005 | literature | [Carmike Cinemas Form 10-K for 2005, Item 1, Recent Developments and Exhibit Index](https://www.sec.gov/Archives/edgar/data/799088/000095014406007339/g02730e10vk.htm) | Issuer confirmation of the actual December 16, 2005 license and service agreements. The bundled economics include software and maintenance and supply no price or measured activity for just this PCR scope. |
| carmike-christie-service-2005 | literature | [Carmike Cinemas Form 10-K, Exhibit 10.31, Digital Cinema Service Agreement, section 3.1](https://www.sec.gov/Archives/edgar/data/799088/000095014406007339/g02730exv10w31.txt) | Public filed copy with blank signature lines distinguishes prior delivery and licensing, installation, site readiness and operability demonstration. Its wider service includes network cabling and other work that must be excluded at job level here. |
| christie-acceptance-amendment-2007 | literature | [Executed amendment with Christie/AIX, SEC exhibit 10.1, effectiveness conditions and signatures](https://www.sec.gov/Archives/edgar/data/1173204/000093244007000606/exh10-1_access1243795.htm) | Documentary requirement for signed exhibitor acceptance of installed projectors in actual named deployments. It supplies neither individual certificates nor the narrow physical-only check records. |
| christie-cinema-setup-2025 | literature | [Christie Cinema 2K-RBe Installation and Setup Guide, «Installing and setting up» and «Adjusting the image»](https://www.christiedigital.com/globalassets/resources/public/020-103907-05-Christie-LIT-GUID-SET-Cinema-2K-RBe.pdf) | Representative evidence for physical positioning and local optical verification using a test image. Model-specific values and procedures are outside this PCR. |
| ghgp-product-standard-2011 | standard | [GHG Protocol Product Life Cycle Accounting and Reporting Standard, chapters 8–10](https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf) | Boundary and primary activity data, subdivision and causal allocation, and transparent inventory coverage and reporting. |
| epa-mobile-combustion-2023 | method_factor | [US EPA, Direct Emissions from Mobile Combustion Sources, December 2023, §§1–4](https://www.epa.gov/sites/default/files/2020-12/documents/mobileemissions.pdf) | Fuel reconciliation, separate fossil and biogenic CO2 and separate vehicle-matched CH4 and N2O. |
| epa-moves6-road | method_factor | [US EPA, Overview of the Motor Vehicle Emission Simulator (MOVES6), §§1.1 and 3.1–3.4](https://www.epa.gov/system/files/documents/2026-10/420r26005.pdf) | Road emissions matched to vehicle and duty. Distinguishes running, starts, idle, and non-exhaust wear. |
| epa-road-fuel-sulfur | method_factor | [US EPA, Fuel Effects on Exhaust Emissions from Onroad Vehicles in MOVES3, §9, continued in MOVES6](https://www.epa.gov/sites/default/files/2020-11/documents/420r20016.pdf#page=112) | On-road fuel sulfur, sulfur dioxide and particulate sulfate balance for applicable sources. |
| christie-xe-extraction | handbook | [Christie, Xenon illumination, CineLife+ Xe model-specific exhaust extraction](https://www.christiedigital.com/solutions/cinema/xenon-illumination/) | Manufacturer distinguishes settings with optional or required model-specific external extraction. Use actual equipment and separately measured within-gate demand. |
