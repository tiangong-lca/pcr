---
pcr_id: pcr.business-and-production-services.manufacturing-services-on-physical-inputs-owned-by-others.computer-and-peripheral-equipment-manufacturing-services
language: en-US
status: candidate
content_maturity: authored_methodology
sync_with: pcr.zh-CN.md
---

# Fee-based first physical assembly of new desktop towers from customer-owned parts

## 1. Scope and Applicability

This PCR covers a separately paid workshop service for first physical assembly of a new, complete, general-purpose non-server desktop tower without an integrated display. The customer supplies compatible, previously manufactured, separate new principal components, retains title to those inputs and the resulting tower, and receives first documented acceptance and physical release. The provider holds the hardware in custody during the job. Limited production checks enter the inventory only when the physical work and its resources are evidenced and separately attributable. [unsd-cpc3-notes, unsd-isic4-2620, microcenter-new-parts, sirius-customer-parts, diamond-build-terms]

UNSD CPC Division 88 describes manufacturing on physical inputs and outputs owned by units other than the service provider and values the service by the fee. The computer and peripheral equipment manufacturing services subclass refers to that Division 88 note. ISIC Rev. 4 class 2620 includes physical assembly of desktops and distinguishes the manufacture of electronic components, modules and communications equipment. A complete tower as a separate automatic data processing machine has contextual goods classification under CPC 45250 when the machine meets that goods boundary. This PCR covers one narrower manufacturing service. It excludes own-account tower or component sales, complete systems presented as sets, display-integrated computers, portable computers, servers, standalone peripheral or module manufacture, existing-machine teardown and rebuild, repair, and upgrades. The gate excludes transport after workshop release, customer operation, and end of life of the tower. [unsd-cpc3-notes, unsd-isic4-2620, unsd-cpc3-separate-tower]

Micro Center documents labour charging separate from component cost, acceptance of compatible new parts bought elsewhere and a separate rebuild offer. Its complete build offer and Sirius Power PC's distinct fee for builds with customer-supplied components may bundle physical and software work. Diamond Computers' direct booking terms also describe taking in customer-supplied parts for builds, recording the parts at intake, and installing software when requested. These sources substantiate the commercial route. A study must demonstrate the actual hardware condition, title, fee, authorized acceptance, physical release and segregation at its own site. Component selection or advice, networking, access or security, handling data, settings, configuration, firmware and any software use or help are outside scope. If a mixed test or mixed service cannot be separated with records, mark the affected boundary unresolved and withhold a complete route dataset. [microcenter-new-parts, microcenter-complete-build, sirius-customer-parts, diamond-build-terms]

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.manufacturing-services-on-physical-inputs-owned-by-others.computer-and-peripheral-equipment-manufacturing-services |
| classification_refs | CPC 3.0 Computer and peripheral equipment manufacturing services, narrower service boundary recorded in the manifest. |
| covered_products | Separately paid first physical assembly of a new, complete, separate general-purpose non-server desktop tower from the customer's new compatible principal components. |
| excluded_products | Finished goods sales, complete systems in sets, integrated-display and portable computers, servers, standalone components and peripheral equipment, existing-machine work, and excluded software or digital work. |
| representative_product | Completed physical assembly service for one new customer-owned general-purpose desktop tower first accepted and physically released by the workshop. |
| production_route | Receipt into custody, documented physical first assembly and separately attributable hardware checks, pre-release exception closure, first signed acceptance and physical release. |
| market_state | First accepted, physically released tower under continuous customer title with a separately stated, settled physical assembly fee. |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Complete first physical assembly service for a new separate desktop tower from the customer's new principal hardware. |
| How much | One delivered service for one unique complete tower first accepted and physically released. |
| How well | A signed or authenticated acceptance record from the customer or authorized recipient and the responsible shop record confirm matching physical build identity, completeness, agreed physical check outcomes and closure of holds. |
| How long or cycle | From documented custody intake through first signed acceptance and physical release. Count retrospectively when fee settlement can also be verified. Include attributable pre-release repeats and corrections. |
| reference_flow_link | desktop_assembly_service |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Fee-based first physical assembly service for an accepted new desktop tower |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | item |
| Required qualifiers | Job and tower IDs; declared tower build category and material component boundaries; new separate compatible principal parts at intake; continuous customer title; separately stated settled assembly fee; dated signed acceptance and physical release; site and cohort window; attributable physical checks and segregation; rework and reject boundary; measurement coverage and actual residual fates. |

The service count and the separate tower custody measurement refer to the same released hardware. Use the declared arrival and release condition when linking this service to a physical tower model.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| accepted_count | desktop_assembly_service | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` | item | Count the first qualifying disposition once per unique job and tower pair after signed acceptance, physical release and fee settlement are evidenced. Holds, failed checks, partial builds, invoice-only jobs and repeats yield no count. |
| net_mass | Physical parts, tower, packaging and residuals | Mass | kg | Use measured net quantities with tare on calibrated equipment or verified part-specific net mass when direct weighing is impracticable. Record the mass source, physical state and measurement uncertainty. Use no default mass per tower. |
| electrical_energy | site_electricity_in | Energy | kWh, MJ | Use logged energy for attributable intervals. Where conversion is required, use 1 kWh = 3.6 MJ once and preserve the native readings and scope. |
| matched_basis | Attributable inventory rows | Declared row property | Declared row unit | Divide a matched exchange total by the positive qualified service count for the same site, route and release cohort. Preserve native mass, energy and item measurements. Fee, time and tower mass are inapplicable as the service denominator. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Separate new compatible and complete principal parts arrive on a workshop order, with known condition, customer title and documented custody intake. |
| starting_condition_role | foreground_boundary |
| product_classification_scope | A narrower paid physical first-assembly service on customer-owned inputs ending with first signed acceptance and physical tower release. |
| recursive_input_rule | Link repeat work, tested or replacement parts, custody changes and carried work to their original job and final disposition. Charge each incident and exchange once to the applicable cohort or separate route. |
| upstream_dataset_requirement | Keep customer parts and their transfers on a custody schedule. In a linked tower model assign their actual upstream manufacture and losses once and add the physical assembly service. Include supplier burdens of consumed provider inputs and attributable residual treatment once in the service model. |
| disclosure | Report exact fee and title evidence, site and cohort, physical check scope, associated activity segregation, ownership and quantities across custody changes, meter coverage, residual fates, uncertainty and open balances. |

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| b_intake_title | desktop_assembly | Use an approved order with identifiable origin and title for every principal component and for the resulting tower, a separate assembly charge and itemized custody records. Include attributable receipt, unpacking, physical integration and release handling. Exclude purchase and production of principal hardware from the provider service burden ledger. | unsd-cpc3-notes, microcenter-new-parts, diamond-build-terms |
| b_physical_check | desktop_assembly | Use the recorded purpose, actual check result, tower ID, station and time to attribute physical production checks and repeat checks. Where the physical checks or resources overlap excluded digital or support activities, require separately evidenced intervals and resources. Record unresolved overlap and fail complete coverage if segregation is absent. A market offer, generic test label, assumed percentage or price difference cannot establish the physical-only boundary. | microcenter-complete-build, sirius-customer-parts, diamond-build-terms, ghg-product-standard |
| b_signed_release | desktop_assembly_service | Match the first signed or authenticated unconditional acceptance and physical transfer record to the same complete tower and job. Resolve all holds and verify separate fee settlement for cohort eligibility. A ready-for-pickup notice, paid invoice by itself, authorization without transfer or transfer without acceptance does not establish delivery. | unsd-cpc3-notes, microcenter-complete-build, sirius-customer-parts |
| b_residual_fates | desktop_assembly | Follow rejected and unused owner items, withdrawn parts, reused packing and service-generated residues into their actual custody and destinations. Evidence that a rejected part entered waste requires authorization and receiver records. Include assigned pre-gate handling and treatment once, and keep later tower use, repair and end-of-life out of the service. | diamond-build-terms, sirius-customer-parts, ghg-product-standard |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| desktop_assembly | Physical first assembly of a customer-owned desktop tower | required | The declared site and job cohort have traceable customer-owned new parts, physical assembly and checks, first signed acceptance and physical release. | foreground | desktop_assembly_service |

### Process: Physical first assembly of a customer-owned desktop tower (`desktop_assembly`)

Record customer hardware as custody quantities and reconcile the actual bill of materials without counting a part both separately and inside a measured assembly. Where distinct material identities occur, use one row for each. Record consumed shop inputs, each electricity supply, and each waste and directly observed release in its own exchange. The listed conditional cards establish concrete examples tied to occurrence. Identify temporary check hardware as a custody or shared-equipment record. Count any verified consumed material or residual from that equipment only once, under the responsible physical task and disposition. Apply the same evidence rule to any other observed material, utility or release and document why omitted flows are absent or unmeasured. Public sources provide no transferable ranges, yields, operating electricity, emissions factors or allocation shares for this route.

#### Inputs

##### Product flows

###### New desktop tower chassis (`tower_chassis_in`)

Retain the owner, part identity and measured intake mass. Identify included factory-fitted hardware in the chassis boundary.

- Selected flow: New desktop tower chassis
- Flow property / unit: Mass / kg
- Amount rule: Attributable measured cohort amount divided by N
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: microcenter-new-parts, sirius-customer-parts, diamond-build-terms

###### New desktop motherboard assembly (`motherboard_in`)

Record the board as received and disclose its integral hardware. Track distinct intake items individually.

- Selected flow: New desktop motherboard assembly
- Flow property / unit: Mass / kg
- Amount rule: Attributable measured cohort amount divided by N
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: microcenter-new-parts, sirius-customer-parts, diamond-build-terms

###### New desktop processor (`processor_in`)

Use the received processor identity and net mass when received independently of the board.

- Selected flow: New desktop processor
- Flow property / unit: Mass / kg
- Amount rule: Attributable measured cohort amount divided by N
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: microcenter-new-parts, sirius-customer-parts, diamond-build-terms

###### New desktop memory module (`memory_module_in`)

Reconcile module identity, physical count and matched net mass. Split materially different modules.

- Selected flow: New desktop memory module
- Flow property / unit: Mass / kg
- Amount rule: Attributable measured cohort amount divided by N
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: microcenter-new-parts, sirius-customer-parts, diamond-build-terms

###### New internal solid-state drive (`ssd_in`)

Record the received solid-state drive separately. A different storage technology requires its own actual exchange.

- Selected flow: New internal solid-state drive
- Flow property / unit: Mass / kg
- Amount rule: Attributable measured cohort amount divided by N
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: microcenter-new-parts, sirius-customer-parts, diamond-build-terms

###### New desktop power supply unit (`power_supply_in`)

Reconcile the separate power supply and define any captive parts already in its measured mass.

- Selected flow: New desktop power supply unit
- Flow property / unit: Mass / kg
- Amount rule: Attributable measured cohort amount divided by N
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: microcenter-new-parts, sirius-customer-parts, diamond-build-terms

###### New processor air cooler (`processor_air_cooler_in`)

Record the separately received air cooler where present. Use a separate actual identity for any different cooling assembly.

- Selected flow: New processor air cooler
- Flow property / unit: Mass / kg
- Amount rule: Attributable measured cohort amount divided by N
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: microcenter-new-parts, sirius-customer-parts, diamond-build-terms

###### New desktop graphics card (`graphics_card_in`)

Include only a physically separate card when actually supplied. An integral function stays within its host component identity.

- Selected flow: New desktop graphics card
- Flow property / unit: Mass / kg
- Amount rule: Attributable measured cohort amount divided by N
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: microcenter-new-parts, sirius-customer-parts, diamond-build-terms

###### New tower chassis fan (`chassis_fan_in`)

Record only a fan received separately from the weighed chassis or cooler assembly.

- Selected flow: New tower chassis fan
- Flow property / unit: Mass / kg
- Amount rule: Attributable measured cohort amount divided by N
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: microcenter-new-parts, sirius-customer-parts, diamond-build-terms

###### Customer-owned incoming corrugated fibreboard box (`owner_corrugated_box_in`)

Record incoming box mass and custody when received. Link its actual reuse, return or discarded fate by identity.

- Selected flow: Customer-owned incoming corrugated fibreboard box
- Flow property / unit: Mass / kg
- Amount rule: Attributable measured cohort amount divided by N
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: microcenter-new-parts, sirius-customer-parts, diamond-build-terms

###### Purchased grid electricity (`site_electricity_in`)

Attribute the observed site supply to the eligible physical scope using job meters or justified shared-load evidence. Resolve the actual supply region and voltage before dataset linking.

- Selected flow: Purchased grid electricity
- Flow property / unit: Energy / kWh
- Amount rule: Attributable measured cohort amount divided by N
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: ghg-product-standard

###### New steel assembly screw (`new_steel_screw_in`)

Capture additional provider-stock screws actually consumed, excluding fasteners already included in a received assembly.

- Selected flow: New steel assembly screw
- Flow property / unit: Mass / kg
- Amount rule: Attributable measured cohort amount divided by N
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: ghg-product-standard

###### New corrugated fibreboard box (`new_corrugated_box_in`)

Capture only new provider packaging actually used for in-scope release. Reused owner packaging follows its incoming custody identity.

- Selected flow: New corrugated fibreboard box
- Flow property / unit: Mass / kg
- Amount rule: Attributable measured cohort amount divided by N
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: ghg-product-standard

#### Outputs

##### Product flows

###### Fee-based first physical assembly service for an accepted new desktop tower (`desktop_assembly_service`)

Count the deduplicated first signed and released service for a known settled assembly fee. Use the linked job and tower identities.

- Selected flow: Fee-based first physical assembly service for an accepted new desktop tower
- Flow property / unit: Number of items / item
- Amount rule: 1 item
- Value mode: Fixed value (`fixed_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: unsd-cpc3-notes, microcenter-new-parts

###### Accepted separate desktop tower (`accepted_tower_out`)

Record net physical transfer mass for the exact tower. Exclude external packing mass and maintain the customer ownership link.

- Selected flow: Accepted separate desktop tower
- Flow property / unit: Mass / kg
- Amount rule: Attributable measured cohort amount divided by N
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: microcenter-new-parts, sirius-customer-parts, diamond-build-terms

###### Rejected desktop motherboard assembly returned to its owner (`rejected_motherboard_return`)

When returned, record the rejected board under its original identity and document the receiver. Record other returned component types individually.

- Selected flow: Rejected desktop motherboard assembly returned to its owner
- Flow property / unit: Mass / kg
- Amount rule: Attributable measured cohort amount divided by N
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: microcenter-new-parts, sirius-customer-parts, diamond-build-terms

###### Reused corrugated fibreboard box returned to customer custody (`reused_corrugated_box_out`)

Record the actual returned or reused incoming box separately from discard and from the tower mass.

- Selected flow: Reused corrugated fibreboard box returned to customer custody
- Flow property / unit: Mass / kg
- Amount rule: Attributable measured cohort amount divided by N
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: ghg-product-standard

##### Waste flows

###### Discarded corrugated fibreboard box (`corrugated_box_waste`)

Record discarded mass only where evidenced, with receiver and treatment. Keep polymer inserts outside this row.

- Selected flow: Discarded corrugated fibreboard box
- Flow property / unit: Mass / kg
- Amount rule: Attributable measured cohort amount divided by N
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: ghg-product-standard

###### Rejected desktop motherboard assembly sent to waste treatment (`rejected_motherboard_waste`)

Record only an authorized waste transfer. A return for replacement, temporary hold or unresolved destination remains a separate custody event.

- Selected flow: Rejected desktop motherboard assembly sent to waste treatment
- Flow property / unit: Mass / kg
- Amount rule: Attributable measured cohort amount divided by N
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: microcenter-new-parts, sirius-customer-parts, diamond-build-terms

## 7. Allocation and Co-product Handling

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| a_direct | desktop_assembly | Assign job-specific physical electricity, consumed supplies and residual handling directly. Subdivide shared work by measured branches, job intervals and identified load states. Document any common physical support load, allocate its measured remainder using an observed causal driver and reconcile the shares across every served job and activity. An inseparable mixed digital and physical interval remains unresolved. | ghg-product-standard |
| a_custody | desktop_assembly | Record the fee-based service as the sole reference product. Physical returns of customer property are custody transfers. They carry neither a share of the service burden based on goods value nor an avoided production credit. Report actual waste treatment by responsibility and actual destination. If treatment creates a recovered output, disclose its separate treatment accounting in the linked study. | unsd-cpc3-notes, ghg-product-standard |
| a_failed_work | desktop_assembly | Assign repeated work, inspections and correction to the relevant original jobs. Include the physical burdens of terminal failed eligible attempts from the same comparable production cohort in the route numerator and report their outcomes separately from the accepted count. Keep out-of-scope work and open jobs in auditable separate records. | ghg-product-standard |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_gate | desktop_assembly | Cohort eligibility and delivered service | Order, title and release ledger | Order ID, tower ID, site, physical build category, intake date, principal part IDs and new condition, ownership evidence, agreed physical scope, fee line and settlement, signed acceptance, transfer event, closure status | Reconcile work order and owner records to fee settlement and timestamped first acceptance and physical release. Link the authorized signer and recipient. | item | Each job and closure | Declared reporting window with prior open jobs and later confirmation trace | Named workshop and homogeneous physical route | Count each eligible tower once by its first eligible physical release date or its later acceptance date when acceptance follows release. Fee settlement verifies eligibility without creating a new delivery date. Reconcile all started, open, separately routed, failed and closed jobs to a disposition. | Signed records, invoice and settlement match, release receipt, immutable IDs and exception log |
| cp_physical | desktop_assembly | Physical events and segregation | Workstation and check ledger | Job and tower IDs, physical task label, station, event window, outcome, failed attempts, rework link, overlapping excluded work, attributable supplies and resource readings | Tie each event to actual job and check records and audit overlap against activity timestamps and independent resource readings. Log unresolved intervals rather than estimating a subtraction. | h, item | Each attempt and correction | Every eligible production interval including evidence for carried work | Declared stations and corroborating records | Combine traceable physical events once per closed cohort. Identify unresolved overlap and its affected exchanges. | Signed issue closure, timestamp concordance, coverage and overlap review |
| cp_custody | desktop_assembly | Owner inputs, tower transfer, rejects and fates | Itemized custody, weighing and destination ledger | Item identity and title, opening and closing stock by item, receipts and reissues, net mass and tare, component boundaries, withdrawals, accepted tower ID, authorized return and receiver, waste and treatment ticket | Match receipt, issue, installation or return and terminal fate using part and tower IDs. Use a calibrated scale or verified part-specific masses. Preserve authorization and destination evidence. | kg, item | Each receipt, stock movement and outbound event | Opening holdings through terminal dispositions and qualified cohort cutoff | Workshop and first evidenced receiving party | Reconcile owner receipts and opening holdings to installed constituents, returns, held stock and assigned waste, using distinct material balances. | Custody signatures, scale checks, parts list, cross-check of net weights and receiver confirmations |
| cp_shop_input | desktop_assembly | Provider minor inputs and assigned residuals | Stock issue and residual ledger | Item identity, ownership, purchased, issued, unused and consumed quantity, site, work order or cohort, packaging identity, residual type, mass, receiver and route | Reconcile stock issues, verified net quantity and packaging records to the job or physical cohort. Match actual residual collection to transfer and treatment evidence. | kg | Each issue, use or transfer, reconcile over each cohort | Cohort plus actual treatment evidence dates | Workshop stores and documented receiving parties | Sum attributable consumed inputs, retained recovered stock and residuals separately by identity. | Weighing records, supplier and stock records, return slips and waste tickets |
| cp_electricity | desktop_assembly | Physical work and checks electricity | Meter and activity record | Supply region and voltage, meter ID and calibration, interval and readings, load state, job/station IDs, scope, already submetered channels and overlapping activity | Read job-level or identified branch meters over eligible operation and check intervals. Match synchronized activity logs. For the independently measured common physical load, retain the causal driver and reconcile its coverage. | kWh, h | Each attributable metered interval and utility reconciliation period | Matched work intervals including attributable repeats and carried jobs | Named assembly site and explicit meter coverage | Sum direct physical kWh and justified shares of common physical electricity, accounting for metered components once. | Native readings, meter verification, interval log, total-supply reconciliation and uncertainty record |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| count_release | desktop_assembly_service | N equals the count of distinct eligible job and tower pairs first unconditionally accepted, physically released and verified settled. Include terminal failed eligible attempts closed in the same site, route and reporting window in the matched numerator only. Hold open work in a job ledger and carry its prior resources to the cohort where the disposition closes. If there are no eligible deliveries, retain the absolute quantities in the cohort record. | cp_gate, cp_physical | N, in item, and reconciled eligible cohort | unsd-cpc3-notes |
| normalize_exchange | all inventory rows | Divide each applicable exchange's measured attributable cohort total by N when N is positive and the population is reconciled. Match the periods and all work attached to closing jobs. Publish no normalized value for an unresolved material boundary or zero count. | cp_gate, cp_custody, cp_shop_input, cp_electricity, N | Exchange quantity per reference flow | ghg-product-standard |
| reconcile_mass | desktop_assembly | For each physical ledger and identity, reconcile opening holdings plus receipts to transfers, retained quantities, actual losses or wastes, and closing holdings. At the tower level reconcile its measured net mass to installed owner components plus retained provider material. Investigate differences outside the stated combined measurement uncertainty. | cp_custody, cp_shop_input | Separate owner and provider balances, physical tower closure and open differences | ghg-product-standard |
| attribute_energy | site_electricity_in | Sum eligible direct interval kWh and the justified shares of independently measured common physical load. Account for already submetered use once. Divide by N and convert with 3.6 MJ per kWh only if the dataset requires MJ. | cp_electricity, cp_physical, N | Attributable per-service electricity and reconciliation | ghg-product-standard |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_cohort | Release and scope | Match continuous title, separate paid scope, signed first acceptance and release, exclusion of used or partly assembled intake, and technical route class for each counted tower. | cp_gate and cp_physical, operator and recipient review, and job disposition reconciliation |
| dq_segregation | Mixed work and meter intervals | Record evidenced physical scope and coverage, retain measured split provenance, and flag unresolved overlap when attribution is unavailable. | Job timestamps, check scope and outcome, calibrated meter intervals and supply reconciliation |
| dq_balances | Hardware, supplies and residuals | Retain masses, units, ownership, fate and chain of custody. Describe the form of uncertainty, its basis and its effect on balances and results. Investigate significant open balances and provide no unsupported zero or default yield. | cp_custody and cp_shop_input, weighing checks, ledger closure, authorized returns and receiving or treatment records |
| dq_representative | Study use | Declare site, time period, observed build mix and shared resource coverage. Report detected gaps, uncertainty sources including meter, mass and shared attribution, and sensitivity where these drive conclusions. | Measurement and allocation records, scope of coverage and reviewed uncertainty disclosures |

## 9. Validation Rules

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| v_scope | desktop_assembly | Flag a tower that is not new, complete and separate, lacks continuous customer title or includes principal hardware sold as part of the service. Flag any claimed output that lacks a distinct settled fee for eligible work, signed first acceptance or physical release. | unsd-cpc3-notes, unsd-isic4-2620, microcenter-new-parts |
| v_attribution | desktop_assembly | Require source records linking checks, repeats and resources to the physical work. An unresolved overlap, proxy software subtraction or denominator from a different cohort invalidates complete coverage. | sirius-customer-parts, diamond-build-terms, ghg-product-standard |
| v_count | desktop_assembly_service | Require one positive deduplicated accepted-service count on the declared item basis and exclude failed, conditional, open and repeated counts. Reconcile completed and failed job numerators, and carry open work once. | ghg-product-standard |
| v_balances | desktop_assembly | Flag duplicate nested part masses or upstream double counting, electricity totals outside verified meter scope, and unsupported waste or reuse destinations. Reconcile balances against documented uncertainty. Keep an unknown as unresolved. | unsd-cpc3-notes, ghg-product-standard |
| v_links | desktop_assembly | Verify every reported exchange has a matching physical or fee-service identity, compatible reference property and unit, source provenance and proper custody or burden treatment. Generic hardware cannot stand in for the fee service. | ghg-product-standard |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Workshop foreground service unit process per first accepted and physically released complete desktop tower, with linked owner custody schedule. |
| downstream_use | Link once to a compatible, independently declared physical tower model with its actual component production and losses. |
| allowed_use | Matching site or representative site class, hardware build scope, continuous owner title, fee, acceptance gate and independently evidenced physical activity. |
| excluded_use | Product manufacturing mix or sales proxy, incomplete mixed service, post-release configuration or support, customer use or lifetime footprint. |
| required_metadata | Named site and study period, build/part boundaries, contract and fee evidence, ownership and gate records, material and electricity bases, exclusions and disposition coverage. |
| required_quality_disclosure | Cohort matching, retained and excluded records, split and measurement uncertainty, evidence coverage, residual fates and unresolved balances or identities. |
| update_trigger | Material changes to build scope, stage segregation, release criteria, ownership, meter boundary, resource use or waste routes. |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-notes | official_guidance | https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf | Central Product Classification Version 3.0 Explanatory Notes, pp. 473 and 481. Title, fee and manufacturing-service scope. |
| unsd-isic4-2620 | official_guidance | https://unstats.un.org/unsd/classifications/Econ/Detail/EN/27/2620 | ISIC Rev. 4 class 2620 for desktop assembly and its manufacturing boundaries. |
| unsd-cpc3-separate-tower | official_guidance | https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/45250 | CPC 3.0 other automatic data processing machines, goods context for an eligible separate tower. |
| microcenter-new-parts | extension_guidance | https://microcenter.zendesk.com/hc/en-us/articles/32943893334679-Custom-Build-Service-FAQ | Provider terms for separate labour cost and compatible new parts bought elsewhere, distinct from rebuilds. |
| microcenter-complete-build | extension_guidance | https://www.microcenter.com/site/service/instore-service-complete-build.aspx?rd=1 | Complete build offer, acceptance of outside parts and potential inclusion of excluded work in a service package. |
| sirius-customer-parts | extension_guidance | https://siriuspowerpc.com/product/custom-build-fee/ | Independent provider with a distinct customer-parts build fee, hardware verification and bundled activities. |
| diamond-build-terms | extension_guidance | https://www.diamondcomputers.co.uk/book?service=5 | Provider's custody intake terms, customer-supplied build parts, exception handling and software by request. |
| ghg-product-standard | standard | https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf | GHG Protocol Product Life Cycle Accounting and Reporting Standard. Foreground data, subdivision and causal attribution, allocation, and uncertainty principles. |
