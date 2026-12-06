---
pcr_id: pcr.business-and-production-services.manufacturing-services-on-physical-inputs-owned-by-others.tank-reservoir-and-metal-container-manufacturing-services
language: en-US
status: candidate
content_maturity: authored_methodology
sync_with: pcr.zh-CN.md
---

# Contract shop fabrication of stationary horizontal mild-steel liquid storage tanks

## 1. Scope and Applicability

Apply this rule to a separately payable shop order that converts a purchaser's principal mild-steel shell and end plates into a new, complete, stationary horizontal liquid storage tank intended for unpressurized service. The purchaser retains ownership of the principal plates, work in progress and completed tank. The fabricator has custody and delivers the fabrication service at the first signed dry shop release of the accepted tank, before transport. Require an executed order showing title and the distinct fabrication fee and link it to the same tank's material issues and release.

CPC 3.0 identifies tank, reservoir and metal container manufacturing services and refers to the Division 88 ownership and fee conditions. ISIC Rev. 4 class 2512 independently places stationary storage tanks in the relevant manufacturing activity. The route is narrower than the CPC subclass. A tribunal record documents actual factory work and a separately billed labour line for fabrication and welding of horizontal mild-steel storage tanks. A later purchaser BOQ preview separately documents purchaser-issued shell and end plates for workshop orders. These sources evidence the commercial and physical route separately from the title and acceptance evidence required for each dataset. A different tax ruling documents a bundled tank supply with free-issued plate and supplier-procured components. Treat such a supply as outside this PCR if executed terms do not establish continuing customer title and a separable conversion fee. [unsd-cpc3-2025; unsd-isic4-2512; cestat-sai-2018; iocl-tank-boq-2022; gst-meera-2020]

Exclude merchant tank manufacture and sale, standalone processing of sheet or tank components, vertical or field-erected tanks, pressure vessels, transport tanks, repair, engineering and design, standalone inspection or finishing, installation, transport, post-release storage, commissioning and use. This PCR governs retrospective environmental accounting for completed work. [unsd-cpc3-2025; unsd-isic4-2512; iocl-tank-shop-2024]

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.manufacturing-services-on-physical-inputs-owned-by-others.tank-reservoir-and-metal-container-manufacturing-services |
| classification_refs | CPC 3.0 Tank, reservoir and metal container manufacturing services, narrower. See the manifest and canonical mapping for the acceptance decision. |
| covered_products | Separately payable shop fabrication of one declared configuration of new, complete, stationary unpressurized horizontal mild-steel liquid storage tank from purchaser-owned shell and end plate through signed dry shop release. |
| excluded_products | Merchant tanks, component-only fabrication, vertical or field-erected tanks, pressure vessels, transport tanks, repair, engineering and design, standalone finishing or inspection, transport, installation, post-release storage, commissioning and use. |
| representative_product | Shop fabrication service for a complete horizontal mild-steel tank of one declared stationary unpressurized liquid-storage configuration. |
| production_route | Receipt of purchaser plate, shop assembly and integral finish where performed, attributable acceptance work, and first signed dry shop release. |
| market_state | Payable shop service at first accepted dry release of the purchaser's complete tank before outbound transport. |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Complete the ordered shop fabrication service through the first signed dry shop release of the purchaser's conforming tank. |
| How much | Service for one complete accepted tank of the one declared configuration. |
| How well | Meet the order's recorded acceptance criteria. Require a same-tank signed shop release that records acceptance, dry condition, date and any closed defects. Pending or conditional releases remain open. |
| How long or cycle | One fabrication and release cycle from documented shop receipt of the purchaser's principal plates through first eligible signed dry release. Include attributable earlier attempts and pre-release rework. |
| reference_flow_link | tank_fabrication_service |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Contract shop fabrication service for a first-accepted stationary horizontal mild-steel liquid storage tank |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | item |
| Required qualifiers | executed order and separate payable shop line; principal plate and finished tank title; site and reporting period; tank serial and material trace keys; declared build specification and revision; stationary horizontal unpressurized liquid-storage class; first signed dry release and acceptance evidence; opening and closing work in progress; residual disposition and measurement coverage |

Model the signed service release and the purchaser's physical tank custody transfer as distinct quantities. Supplemental steel and tank masses describe the custody and environmental records. The service denominator is the accepted count. A count-compatible native service product flow remains unresolved.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| accepted_count | reference product | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` | item | Count each unique eligible serial once at its first signed dry acceptance, using one declared configuration and site. Quoted units, stock issues, inspection repeats, held and ultimately rejected tanks contribute no accepted count. |
| dry_net_mass | principal steel custody and tank return | Mass `93a60a56-a3c8-11da-a746-0800200b9a66` | kg | Record separately the actual net issued plate mass, measured returned and discarded steel, and measured dry released tank mass. Use traceable weighing with actual tare for fixtures and handling equipment. Account for ancillary materials and retained finish before relating assembled dry mass to principal plate. |
| cohort_basis | all inventory rows | Declared row property | Declared row unit | Obtain positive N by counting unique first-accepted serials for the same closed order cohort, configuration and shop. Attribute every numerator to that cohort and divide by N once. Use neither billed mass nor nominal capacity to convert the service count. |
| meter_units | utility and waste evidence | Declared meter property | kWh, MJ, m3 or kg as appropriate | Retain meter units and period and convert only on an evidenced basis. Use 1 kWh = 3.6 MJ where the energy representation changes. Separate purchased test water, internal reuse and actual offsite transfer or discharge. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Custody receipt of purchaser-owned principal mild-steel shell and end plate for one identified new-tank shop order, with traceable mass and plate-to-serial assignment. |
| starting_condition_role | foreground_boundary |
| product_classification_scope | Narrower paid manufacture of a complete conventional stationary unpressurized horizontal liquid storage tank. |
| recursive_input_rule | Treat principal steel as an upstream owner input and keep work in progress, internal movements and attributable rework in the single shop service. Identify any approved separate service by its actual boundary and avoid counting the same activity twice. |
| upstream_dataset_requirement | Link owner steel production and inbound transport separately once in the wider tank study. For shop inputs, link matching meter supply, merchant materials and treatment datasets only to verified quantities, geography and technology. |
| disclosure | Record site, released cohort, contract title and pricing scope, physical custody and waste routes, start and gate timing, measured coverage, allocation, material exclusions and unresolved exchanges. |

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| b_commercial | order eligibility | Require the executed order and pricing line that establish a payable shop conversion independently of merchant supply, installation and logistics. Verify continuing purchaser title to the principal plates, work in progress and finished tank. Free issue, a bank guarantee or an award alone cannot establish all three facts. | unsd-cpc3-2025; cestat-sai-2018; iocl-tank-boq-2022; gst-meera-2020 |
| b_shop | shop_fabrication | Include attributable internal handling, plate preparation and assembly, welding, integral finishing when recorded, shop acceptance and rework through release, and their utilities, capture and on-site waste handling. Preserve activity tags that support measured burden attribution. | iocl-tank-boq-2022; iocl-tank-shop-2024; metallfors-tanks; jrc-ilcd-2010 |
| b_gate | tank_fabrication_service | End at first signed and conforming dry shop release for the same complete serial before any outbound freight. If the only sign-off occurs at installation or delivery, the record lacks the required gate. Keep post-release staging, outbound loading, transport, field work, warranty, and later operation outside. | iocl-tank-shop-2024; metallfors-tanks |
| b_outlets | material and outlet boundaries | Distinguish usable unused plate returned to the owner, offcuts discarded, captured dust, test-water reuse, offsite treatment, and separately evidenced direct emissions. Attribute on-site waste handling within the shop and link verified external treatment once where required by the study scope. | jrc-ilcd-2010 |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| shop_fabrication | Shop fabrication through first dry release | required | Executed fee order, verified retained title, completed same-serial dry shop release | Gate-to-gate fabrication service with internal activity records for receipt, assembly, integral finish, acceptance and rework | tank_fabrication_service |

### Process: Shop fabrication through first dry release (`shop_fabrication`)

#### Inputs

##### Product flows

###### Purchaser-issued principal plate (`principal_plate`)

Record customer-owned shell and end plate for the same job from net intake weights and lot-to-tank assignments. Separate grades into their own exchanges where the study models distinct plate commodities.

- Selected flow: Mild-steel plate
- Flow property / unit: Mass / kg
- Amount rule: Traced net plate mass received into cohort custody, divided by N.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `iocl-tank-boq-2022`

###### Purchased shop electricity (`shop_electricity`)

Record the electricity imported to serve the eligible shop activity. Match the actual grid and voltage before selecting a compatible native exchange.

- Selected flow: Grid electricity
- Flow property / unit: Energy / kWh
- Amount rule: Metered attributable purchase, with a reconciled shared-meter portion where relevant, divided by N.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `jrc-ilcd-2010`

###### Welding electrode input (`welding_electrode`)

Use the job issue balance for the actual electrode if consumed. Keep the electrode product distinct from the metal deposited in the assembly.

- Selected flow: Steel welding electrode
- Flow property / unit: Mass / kg
- Amount rule: Net measured or reconciled electrode mass issued to the covered work, divided by N.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `gst-meera-2020`

###### Integral exterior primer input (`primer`)

Use the actual formulation, lot, supplier and as-supplied state for primer applied in the covered shop order before acceptance. Record different formulations and evidenced separate thinner or cleaner individually.

- Selected flow: Protective steel primer
- Flow property / unit: Mass / kg
- Amount rule: Net attributable as-supplied mass, with unused return and stock changes reconciled, divided by N.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `iocl-tank-boq-2022`

###### Metered tap water for shop acceptance (`tap_test_water`)

Record only externally supplied tap water where the shop used and metered it for acceptance. Use a separate supported exchange if another water source was actually used.

- Selected flow: Tap water `d1e0e36c-07f0-4a75-bdcb-efb5d9e2ac36`
- Flow property / unit: Volume / m3
- Amount rule: Attributable net incoming metered volume. Trace internal reuse separately from new intake, divided by N.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_tap_test_water`
- Sources: `iocl-bihar-shop-2019`; `jrc-ilcd-2010`

#### Outputs

##### Product flows

###### First accepted fabrication service (`tank_fabrication_service`)

Count only a completed qualifying tank with the same-serial signed dry release for the executed fee order.

- Selected flow: Contract shop fabrication service for a first-accepted stationary horizontal mild-steel liquid storage tank
- Flow property / unit: Number of items / item
- Amount rule: 1 item
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `cestat-sai-2018`; `metallfors-tanks`

###### Physical finished tank returned in custody (`customer_tank`)

Record the purchaser's complete dry tank separately at the release gate for the linked product inventory. Its physical handback remains customer property and adds no service denominator or second commercial output.

- Selected flow: Dry stationary horizontal mild-steel liquid storage tank
- Flow property / unit: Mass / kg
- Amount rule: Actual dry net mass after authorized integral additions and measured tare removal, divided by N.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `unsd-cpc3-2025`; `metallfors-tanks`

###### Usable owner plate returned (`usable_plate_return`)

Record unused serviceable plate returned to the purchaser with a stock receipt. Distinguish this custody movement from a waste shipment.

- Selected flow: Mild-steel plate
- Flow property / unit: Mass / kg
- Amount rule: Verified returned net mass from the same plate cohort, divided by N.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `iocl-tank-boq-2022`; `jrc-ilcd-2010`

##### Waste flows

###### Discarded plate offcut (`steel_offcut`)

Separate discarded plate offcuts from inventory held for use or returned as usable owner stock. Preserve custody and verified waste recipient.

- Selected flow: Mild-steel offcut scrap
- Flow property / unit: Mass / kg
- Amount rule: Net weighed discarded offcut material from the covered jobs, adjusted for held stock, divided by N.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `jrc-ilcd-2010`

###### Spent acceptance water sent for treatment (`spent_test_water`)

Record actual externally treated water transferred beyond the gate. Track onsite reuse within the boundary and characterize any direct recipient release separately.

- Selected flow: Spent tank acceptance water
- Flow property / unit: Volume / m3
- Amount rule: Measured discharged-to-treatment volume on the same test-water ledger and period, divided by N.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `iocl-bihar-shop-2019`; `jrc-ilcd-2010`

###### Captured steel fabrication dust (`captured_fabrication_dust`)

Where capture is documented, record dust removed from collection equipment with its actual waste disposition. Keep measured emissions separate.

- Selected flow: Captured steel fabrication dust
- Flow property / unit: Mass / kg
- Amount rule: Net weighed captured dust assigned to the matching source and cohort, with stored residues reconciled, divided by N.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `jrc-ilcd-2010`

###### Discarded primer from integral finishing (`spent_primer`)

Record discarded primer when the actual transfer is evidenced. Keep reusable stock, adherent film, captured overspray and cleaning residues in their actual fate ledgers. Count distinct managed transfers once, including any mixed residue.

- Selected flow: Discarded protective steel primer
- Flow property / unit: Mass / kg
- Amount rule: Attributable net waste mass supported by lot and actual manifest, divided by N.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `iocl-tank-boq-2022`; `jrc-ilcd-2010`

##### Elementary flows

###### Measured particulate release to air (`fabrication_pm10_air`)

Use this row only for a documented PM10 release to the environment from the covered activity. Match particle size, compartment and measurement coverage. Do not derive airborne mass from captured dust alone.

- Selected flow: Particulate matter, PM10
- Flow property / unit: Mass / kg
- Amount rule: Measured emitted mass or documented site calculation for the covered interval and source, with uncertainty, divided by N.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `jrc-ilcd-2010`

###### Manganese in welding particulate to outdoor air, as Mn (`weld_manganese_air`)

Include material manganese only where the actual arc method and consumables support the final outlet measurement or compatible factor. Report elemental Mn mass and establish any specific oxide independently.

- Selected flow: Manganese in welding particulate to outdoor air, as Mn
- Flow property / unit: Mass / kg
- Amount rule: Divide the attributable actual outdoor manganese mass by N.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `epa-ap42-electric-arc-welding`

Add any substantiated additional burden as its own exchange for the actual input, residual or emission. Include fuels, other consumables, fitted components, water sources and wastewater contaminants only on their supported site and cohort bases. Preserve the record even when a native identity requires review.

## 7. Allocation and Co-product Handling

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| a_job | shop_fabrication | Subdivide at the job and activity level first. Charge directly traced accepted work, normal setup, rework, repeat inspection and documented terminal rejects to the causal closed cohort. Carry open work and its traced burdens to disposition. An order with no eligible release has zero service output and requires separate study treatment. | jrc-ilcd-2010 |
| a_shared | shared electricity, other utilities and capture | Subtract nested measurements before allocating the residual measured shared quantity. Match the physical driver to the actual source and period, such as measured equipment load times active time for shared electrical work. Include all competing jobs and attributable standby. Reconcile driver shares and leave unexplained or unrepresentative quantities unresolved. | jrc-ilcd-2010 |
| a_title | purchaser plate and completed tank | Maintain the material-custody ledger separately from the paid service. In the linked product study include supplied upstream steel and attributable losses once. Neither fees, plate value, scrap proceeds nor total wet or dry mass allocates the shop burden by default. | unsd-cpc3-2025; cestat-sai-2018; jrc-ilcd-2010 |
| a_residual | owner-returned material and discarded residual | Track usable plate returns and internal reuse by lot. Resolve discarded material with a measured quantity and verified receiving route. Assess a genuinely useful co-output only where its distinct quality, sale or use, and custody are documented. Apply the declared study allocation method if relevant. A scrap collection slip alone gives no avoided-production credit. | jrc-ilcd-2010 |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

Retain these site evidence ledgers even while individual native exchange identities remain unresolved. Match them by shop, contract, job, tank serial and release cohort.

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_order_release | shop_fabrication | consideration, physical title and accepted serial | signed order, custody and shop release records | Order and payable job line, plate and tank owner, shop, lot, serial, configuration and revision, first acceptance and dry condition, timestamp, signer, failed or held status and subsequent closure | Match executed title and pricing terms, intake custody, internal job card and signed shop release before dispatch | item | Every intake, state change and release | Same closed order cohort with attributable carry-in work | Receiving shop, work bay and release gate | Count unique eligible serials once and retain all zero-count dispositions separately | Signed order, commercial line, linked batch and material tickets, signed dated release and dispatch chronology |
| cp_steel | shop_fabrication | principal plate, physical tank and residual mass | net weight and custody ledger | Plate lot, accepted tank serial, opening and closing steel and work in progress, gross and tare, scale identity, returned unused plate, offcut, captured loss and other material added, waste receiver | Reconcile weigh records, physically traced job issues, verified material composition where used and independent transfer tickets | kg | Each material transfer, tank release and stock close | Same closed jobs including carry-in and later-dated waste movement traced to held stock | Shop stores, work bay and physical handover points | Close mass on a common principal-steel basis and retain mixed composition, measured dry assembly mass and unknown losses separately | Scale verification, material identification, actual tare, stock log, recipient and signed custody evidence |
| cp_utilities | shop_fabrication | purchased energy and shared shop support | meter, duty and consumables ledger | Period, nested meter identifiers and locations, start and end readings, equipment and observed load and duty, users of shared resources, consumable product, lots, issues, returns and stocks | Align readings and supply receipts to covered jobs and operating modes. Check meter hierarchy and actual materials issued and returned | kWh, MJ, h, kW, kg | Each consumption interval, issue and inventory close | Covered jobs, pre-release rework, correlated common intervals and standby | Work bays, utility supply, finishing area and common services within gate | Assign direct use first and then allocate unduplicated shared use to all users. Close against measured totals and unassigned differences | Calibrated meter and scale records, meter map, source invoices, stock statements and physical-driver evidence |
| cp_tap_test_water | shop_fabrication | incoming tap water used for shop acceptance | metered test-water ledger | Supply source, meter readings and interval, job and tank serial, documented reused volume, retained water and timing, known losses and routing | Trace actual purchased tap water to job-meter intervals. Verify tap supply and record shared cycles and return or reuse independently. Sum attributable new intake and divide by N for the same cohort | m3 | Each metered intake and acceptance interval | Same cohort including earlier attributable checks and repeated acceptance work | Shop acceptance bay and associated supply meter | per reference flow | Meter calibration, bill or verified supply record, matching serials and water-balance evidence |
| cp_weld_primer | shop_fabrication | Welding consumables, integral primer and release evidence | Serial traveller, batch, weigh and source records | electrode grade/lot, base material, actual arc method and mode, shielding gas, electrode used and deposits or unconsumed stubs, primer lot and formulation or safety data sheet, actual application and drying, species and particle fraction, recovery and capture, ventilation or fugitive path, final outlet and test coverage | Match applicable operations and issues, returns and stock to serial, lot and interval. Verify actual air and capture boundaries and distinguish retained film, managed residue, fugitive and ducted fates. | kg, mg/m3, m3 | Each relevant weld, application or drying event and monitoring interval | Same order including attributable pre-release rework and drying | Actual in-gate welding and integral exterior primer work stations, controls and final discharge | Reconciled use and terminal fate by consumable lot, action and species | Work traveller, weights and consumable specifications, control coverage and verified sampling or factor basis |
| cp_outlets | shop_fabrication | waste, residual and release evidence | transfer records and outlet measurement ledger | Source, quantity and unit, waste state, recipient, transfer ticket, pathway, interval, concentration and compatible discharge volume, coverage and detection limit | Match actual transfers and measurements to job keys and specific source intervals. Trace destination and distinguish captured mass, treatment transfer, direct release and unknown route | kg, m3, mg/m3 or mg/L as recorded | Each transfer and representative monitoring interval | Same cohort or evidenced compatible shared source period | Shop source, capture system, drain and site boundary | Attribute each physical transfer or elementary release once by stream and compartment with closure and unresolved quantities | Transfer and receiver records, monitoring and calibration, source map, laboratory or calculation evidence and uncertainty |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| c_count | tank_fabrication_service | Sum one eligible serial at its first documented dry shop release to obtain positive N. Scan for repeated IDs, held or rejected states, and prior releases. | cp_order_release | Accepted count N and unique serial list | cestat-sai-2018; metallfors-tanks |
| c_steel | purchaser steel custody | Add actual net plate received to opening tracked steel and work in progress. Reconcile to plate mass embodied in accepted tanks, unused steel returned, discarded and captured steel, and closing tracked stock and work in progress. Include other evidenced fates and report the residual. Derive plate content of assemblies or mixed residues only from traceable component or composition evidence. | cp_order_release; cp_steel; cp_outlets | Principal-plate mass closure, dry tank mass separately and unexplained difference with uncertainty | iocl-tank-boq-2022; jrc-ilcd-2010 |
| c_water | tap water and used water boundaries | Reconcile incoming metered water and opening water stock with verified treatment transfers, direct release, evidenced retained water or other loss, and closing stock. Keep recirculation internal and report any unexplained difference. Tank rated capacity alone supplies no measured water amount. | cp_tap_test_water; cp_outlets | Water balance and separate attributable destination quantities | jrc-ilcd-2010 |
| c_share | electricity, consumables and shared outlet attribution | On matching source intervals add traced values to each compatible shared remainder times the target's documented physical share among all users. Keep the covered and uncovered portions, driver and reconciliation with the measured total. | cp_order_release; cp_utilities; cp_outlets | Source totals, attributable numerators, reconciled shares and unresolved gaps | jrc-ilcd-2010 |
| c_welding_species | Actual welding particulate | Prefer representative species mass at the final outlet, or use matched concentration times discharged volume converted to kg. For a demonstrably applicable species factor, multiply by actual consumed electrode on the matching factor basis. Deduct unused returns, remaining stock and unconsumed stubs; deposited metal remains part of electrode consumed. Match base and electrode material, arc mode, units and controls. Deduct evidenced capture of the same species, interval and fraction only from an uncontrolled estimate. Preserve the measured PM10 coverage and chemical fractions without adding constituents as a second total particulate release. | cp_weld_primer; cp_outlets; c_share | Actual attributable mass of identified welding particulate constituents | epa-ap42-electric-arc-welding |
| c_primer_fate | Integral in-gate primer application and drying for the same order | Reconcile as-supplied net use by formulation from issues and opening stock less unused returns and closing stock. Trace evidenced film retention, usable recovery, captured overspray, managed residues, actual atmospheric discharge and any unexplained balance. Use matched exhaust or fugitive species measurement, or a compatible balance of documented actual species input and known fates. A measured post-control release receives no second capture deduction. Add individual vapour flows only for evidenced chemical identity, reporting basis and actual fate. Total VOC or a formulation fraction alone does not establish any single vapour discharge. Include atmospheric overspray only where a compatible particle fraction is supported. | cp_weld_primer; cp_outlets; c_share | Disjoint primer and related consumable fates and verified released species masses | iocl-tank-boq-2022; epa-eiip-surface-coating |
| c_emission | direct substance release | Where a direct release can be quantified, obtain released mass from measured mass or matched concentration times actual discharge volume at comparable conditions with explicit unit conversion. Track detection limits, unmeasured intervals and direct versus captured or treated pathways. | cp_outlets | Attributable release mass by actual substance and compartment and associated uncertainty | jrc-ilcd-2010 |
| c_normalize | all inventory rows | Divide each attributable numerator by N once in its own unit per reference flow. The service output is one item. Retain the unscaled ledger and the source values for each published quantity. | cp_order_release; cp_steel; cp_utilities; cp_tap_test_water; cp_outlets; cp_weld_primer; c_welding_species; c_primer_fate | Per-reference inventory amounts and linked audit ledgers | jrc-ilcd-2010 |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_eligibility | title, fee and acceptance | Require contemporaneous matched records for continuous title, separate shop consideration and first signed acceptance of a complete dry tank before transport. Retain unresolved reservations and exclude their serials until closure. | Executed order and pricing line, traceable materials and signed release with dispatch chronology |
| dq_cohort | order and companion measurements | Use the same closed cohort, configuration, site and attributable attempt window. Identify carried work, calibration, sampling, basis changes and actual tare. Disclose gaps and investigate material unexplained differences. | Order ledger, unique release list, work-in-progress and weighing records, closure and uncertainty record |
| dq_shared | pooled environmental measurements | Validate shared driver causality and complete user coverage. Reconcile the measured total with direct, allocated and unassigned quantities. | Meter hierarchy, interval joins, recorded user activity, support for driver and reconciliation |
| dq_destination | wastes, emissions and water | Distinguish measured, supported estimated, below detection, evidenced absent and missing quantities. Bind the pathway, recipient, interval and measurement method to each material result. | Outlet and transfer records, source maps, actual receiving route, coverage and uncertainty |

## 9. Validation Rules

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| v_applicability | executed manufacturing service | Confirm separate payable in-shop fabrication, retained title to principal plates and tank, one declared stationary horizontal unpressurized configuration and a new complete accepted output. Escalate any bundled goods sale or mixed freight, installation, engineering or storage charge that cannot be distinguished. | unsd-cpc3-2025; unsd-isic4-2512; cestat-sai-2018; gst-meera-2020 |
| v_release | tank_fabrication_service | Verify same-serial traceability and the first signed conforming dry shop release before outbound handling or transport. Require unique positive N, exclude open and finally rejected units, and trace earlier attempts to their final disposition without duplicated output. | iocl-tank-shop-2024; metallfors-tanks |
| v_closure | inventory reconciliation | Check measured dry net and actual tare, common plate basis and finite per-reference quantities, and match the closed cohort to each utility and outlet numerator. Investigate consequential balance differences, carry-in and unallocated amounts before asserting completeness. | jrc-ilcd-2010 |
| v_release_evidence | waste, water and air | Verify the actual fate and separate material custody, captured residues, treated transfers and direct releases. Preserve uncertainty and missing evidence. No release or avoided burden may be inferred from a residual movement record alone. | jrc-ilcd-2010 |
| v_identity | native model and comparison | Verify native service-flow compatibility and all required exchange identities before claiming a linked native model. Confirm the same boundary, configuration, unit, acceptance, evidence coverage and allocation for comparisons. | jrc-ilcd-2010 |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | secondary_dataset |
| downstream_use | Attribute the measured fabrication stage in an owner's wider tank study or a study of the same separately payable shop service. Link steel production, transport, site installation, operation and end of life separately on their own evidence. |
| allowed_use | A completed, evidenced conversion service with matching ownership, tank configuration, dry acceptance gate and measured cohort and site scope. |
| excluded_use | A complete tank-product inventory or proof of design, performance, test safety, storage suitability, installation, operation or conformity outside the actual order. |
| required_metadata | Order and distinct fee scope, title and custody, tank configuration and material trace, unique released count, dry state, time boundary, site and cohort, measurements and units, method for disaggregation, waste routes, unresolved quantities and identities. |
| required_quality_disclosure | Public evidence establishes classification, commercial and shop-route context. It supplies no transferable consumption, mass loss, energy, water, emission, or recovery range for this matched release basis. Report measured or supported site values, unmatched terms, uncertainty and unresolved native identities. |
| update_trigger | Change in title or charge, product configuration, workshop, gate, process coverage or equipment, material sourcing, allocation, utilities, pollution control or waste destination. |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-2025 | official_guidance | [UNSD, CPC 3.0 Explanatory Notes, 30 June 2025, pp. 473 and 480](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf) | Division 88 fee and ownership, tank manufacturing subclass and separate service boundaries. |
| unsd-isic4-2512 | official_guidance | [UNSD, ISIC Rev. 4, class 2512](https://unstats.un.org/unsd/classifications/Econ/Detail/EN/27/2512) | Independent activity scope for normally stationary metal tanks. |
| cestat-sai-2018 | official_guidance | [CESTAT, CCE Aurangabad v Sai Equipments, appeal E/1429/2010, order 87793/2018, 12 October 2018, paras. 3–7](https://www.casemine.com/judgement/in/5de6bafb46571b2fd68a472f) | Reproduced tribunal account of actual factory work and a separately billed horizontal tank fabrication and welding labour line. The disposition concerns excise limitation. |
| iocl-tank-boq-2022 | official_guidance | [IndianOil, 2022_NRO_156098_1 and PR 7657048, BOQ preview reproduced in the TenderKart archive](https://tenderkart.in/tender/f15325d2-02d2-4d85-8e5a-f534088109cf) | Purchaser-issued principal shell and end plates, assembly, integral finish and shop testing in the advertised order. The preview and award listing leave executed title, lot acceptance and allocation for verification. |
| iocl-tank-shop-2024 | official_guidance | [IndianOil notice SRCC/PT/229/TAPSO/2023-24, signed 28 March 2024, reproduced copy, pp. 3, 10–11 and 30](https://www.scribd.com/document/721135377/Tendernotice-1-2024-03-30T122546-755) | Purchaser's bidder-shop route, shop testing, allocated steel issue locations and priced orders. |
| iocl-bihar-shop-2019 | official_guidance | [IndianOil notice RCC/ERO/37/2018-19/PT-239, signed 6 March 2019, reproduced copy, pp. 9 and 11–12](https://www.scribd.com/document/402935542/Tendernotice-1) | Distinguishes stationary horizontal tanks from transport tanks and pressure vessels, and documents possible shop water and energy use. The pricing in this notice bundles some freight and is ineligible evidence of a distinct shop fee. |
| gst-meera-2020 | official_guidance | [Uttar Pradesh Authority for Advance Ruling, UP_AAR_70, Meera Tubes, 21 December 2020](https://www.gstcouncil.gov.in/hi/node/2656) | Counterexample of free-issued plate in a bundled goods supply and evidence of shop material categories. Domestic tax treatment supplies no CPC decision. |
| metallfors-tanks | handbook | [Metallfors, Steel tanks and reservoirs, horizontal tanks and custom fabrication sections](https://metallfors.ru/en/proizvodstvo/metallokonstruktsii-na-zakaz/metallicheskie-emkosti-i-rezervuary.html) | Provider account of horizontal liquid-storage tanks and distinct shop inspection and signed documentation before shipment. The offer includes other routes and supplies no order-specific title or fee proof. |
| epa-ap42-electric-arc-welding | official_guidance | [US EPA AP-42 §12.19 Electric Arc Welding](https://www.epa.gov/sites/default/files/2020-11/documents/c12s19.pdf), §12.19.2 and Tables 12.19-1 and 12.19-2 | Weld particulate and Mn by verified method and electrode consumed. Match actual conditions, control and chemical mass basis. |
| epa-eiip-surface-coating | official_guidance | [US EPA EIIP Volume II Chapter 7 Surface Coating](https://nepis.epa.gov/Exe/ZyPURL.cgi?Dockey=P101GJ20.txt), §§4.1–4.4 | Supports formulation-specific measurement or compatible mass reconciliation, application, drying, overspray and capture evidence. Supplies no job formulation. |
| jrc-ilcd-2010 | official_guidance | [European Commission JRC, ILCD Handbook, Detailed Guidance, 2010, §§7.4 and 7.9](https://eplca.jrc.ec.europa.eu/uploads/ILCD-Handbook-General-guide-for-LCA-DETAILED-Guidance-2010-ISBN-fin-v1.0-EN.pdf) | Inventory system documentation, subdivision and physical allocation, multifunctionality, representativeness and quality. |
