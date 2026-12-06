---
pcr_id: pcr.business-and-production-services.maintenance-repair-and-installation-except-construction-services.installation-services-of-office-and-accounting-machinery
language: en-US
status: candidate
sync_with: pcr.zh-CN.md
---

# Onsite physical installation of a customer-owned retail cash register

## 1. Scope and Applicability

Apply this PCR to a separately identifiable paid onsite service that physically places and fits one already delivered customer-owned fixed retail cash register or checkout register eligible for checks without a payment connection at one prepared counter. The declared set comprises the register and its customer-owned power accessories and direct local peripherals, where present, such as a receipt printer and cash drawer. Begin onsite at documented custody intake. Include attributable installer mobilization, movement within the site, unpacking when required, placement and secure fit-up using the prepared counter and existing outlet, direct local physical connections, and the first authorized and signed physical readiness and local output check. Include the attributable closeout and return leg where they follow signoff.

The CPC explanatory notes include installation of cash registers and point-of-sale terminals, as well as ATMs and ticket-issuing machines. This PCR covers the specified cash-register route. Keep premises electrical or telecommunications wiring, separate personal computer installation, and subsequent office or accounting equipment maintenance and repair under their own classification boundaries. Exclude ATMs, ticket machines, payment-only terminals, mobile checkout equipment, register supply and inbound delivery, counter construction, new outlets or cabling, separate removal, software and training, network work, payment or fiscal configuration, transactions and subsequent use. Apply only where the authorized local physical check can be observed and signed without live transactions, operational connections, accounts, credentials or configuration. Preserve only results and environmental activity evidence.

Solmio separately quotes onsite installation. Metropolitan Cash Register requires the quotation to specify installation and treats network cabling, training and support separately. EPoS Systems describes physical component hookup onsite and assigns premises trades separately. The North West Business Machines dispatch at Esthwaite Water identifies actual onsite fitting of a register set, with other work outside this scope. Its published case omits a stand-alone charge, asset title, local signed gate and measured resources. Establish these facts for each modeled job from the actual contract and records. Where the paid physical work, quantities or acceptance cannot be identified apart from other contracted work, the bundled job is outside the applicable dataset population.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.maintenance-repair-and-installation-except-construction-services.installation-services-of-office-and-accounting-machinery |
| classification_refs | The official office and accounting machinery installation leaf encompasses this narrower cash-register route. See the canonical mapping for the acceptance decision. |
| covered_products | Separately identifiable paid physical installation and local acceptance of one already delivered customer-owned fixed retail cash register at a prepared counter. |
| excluded_products | Equipment supply, other equipment and payment terminal installation, premises works, maintenance, network or software work, operational commissioning and subsequent equipment use. |
| representative_product | One accepted onsite fit-up of one identified register at one counter, with a signed physical readiness and authorized local output check. |
| production_route | Mobilize, receive the customer set at the site, handle and fit it at the prepared counter, record authorized checks, transfer installed custody and record closeout dispositions. |
| market_state | Paid physical installation accepted onsite. The customer retains title to the register, its supplied leads and the declared peripherals throughout. |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Onsite physical installation and local acceptance of one customer-owned fixed retail cash register or eligible checkout register at one prepared counter. |
| How much | One accepted physical installation for one identified register set under one authorized work order at one counter. |
| How well | A qualified authorized installer records stable placement, physical fit and existing power readiness, and the approved local nontransaction output result for the actual set, such as a visible ready indication, an identified test print or safe drawer movement as applicable. A customer-authorized recipient signs the same set and its recorded acceptance specification and outcome. |
| How long or cycle | One closed work order, from the first attributable dispatch and site intake to first signed acceptance, with attributable retries, closeout and return travel included. Record actual dates and duration. |
| reference_flow_link | `accepted_register_installation` |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Onsite physical retail cash register installation service |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | item |
| Required qualifiers | separable paid physical scope and continuity of customer title; service geography and protected counter ID with existing counter and power readiness; order and register identifiers and IDs of any attached peripherals; authorized readiness and output criteria with results and timestamp and recipient signoff; cohort and attempt history and closure period; resource coverage and closeout disposition |

Declare these qualifiers in dataset metadata or a linked auditable ledger. The item token represents the native count unit Item(s). A visit, equipment item, test print, unsigned check or equipment movement cannot yield a service unit by itself. A local output check must be specified for the actual set and remain within the authorized physical boundary. If the agreed check cannot be completed inside that boundary, close or retain the order as unaccepted, with its eligible physical work recorded.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| accepted_register_count | reference flow | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` | item | Count only the first qualifying signed acceptance for the same order, counter and complete declared set. Reconcile revisions, repeats and failed attempts before summing. |
| metered_service_electricity | onsite fit-up, checks and attributable vehicle charging | Energy `93a60a56-a3c8-11da-a746-0800200c9a66` | MJ | Retain attributable meter or charging-session energy and original kWh. Convert once at 1 kWh = 3.6 MJ when expressing the exchange in MJ. |
| isolated_material_mass | consumed fit-up supplies and material transfers | Mass `93a60a56-a3c8-11da-a746-0800200b9a66` | kg | Retain traceable net mass by material, use and fate with measured tare or measured lot mass. Keep custody quantities separate from modeled supply and waste. |
| matched_register_cohort | all exchanges | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` | item | Normalize eligible resources and transfers to the accepted count of the same closed cohort, including eligible activity of failed or cancelled closures. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | A separable paid physical work order, the same already delivered customer set at the agreed onsite staging point, and a prepared retail counter with suitable existing power. Attribute travel from first service dispatch. |
| starting_condition_role | Establish readiness and continuous customer ownership. Attributable service resources enter when consumed or assigned from a verified common activity. |
| product_classification_scope | Onsite fixed retail register fit-up through first signed authorized local physical readiness and output check and custody handback. |
| recursive_input_rule | Internal repeat work and visits stay with the original order. For same-category subcontract work use either its traceable stage inventory or its equivalent attributable service dataset for that work, covering the stage once. |
| upstream_dataset_requirement | Link evidenced attributable trips, supply of service consumables, electricity and treatment once. Account for manufacture, original supply and inbound delivery of customer assets in their own product system. |
| disclosure | Declare fee separation, site readiness, custody, reference gate and cohort, observed travel, supplies and utility coverage, residual recipient and responsibility, exclusions and measurement gaps. |

### Boundary Rules

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| verify_paid_scope | eligibility at the prepared retail counter | Link the paid physical line or separately priced contracted work to the order and signed gate. Verify prior delivery, customer title and custody of the identified register and declared attached accessories. Keep equipment sale, premises work and outside tasks separate. Decline the route when the scope and measured physical work cannot be separated. | `unsd-cpc3-office-installation-2025`, `solmio-till-installation-2026`, `metropolitan-installation-terms` |
| gate_physical_work | onsite fit-up and first signed gate | Track onsite movement, unpacking, condition, fit-up and authorized physical readiness and local output results for the same set. Record only the agreed physical criteria, observed result, eligible timestamps and authorized signoff. Keep live transactions, credentials, access, software, network, payment and fiscal activities outside the boundary. Finalize the single accepted output at first signoff and continue counting attributable closeout and return travel resources. | `epos-systems-installation-faq`, `nwbm-esthwaite-register-dispatch`, `vista-clinkard-installation-case` |
| trace_dispatch_and_handoff | travel, return and waste | Include attributable dedicated and shared legs through return and linked repeats. Exclude routine commuting and separately provided equipment delivery. Record customer equipment handback, attached supplies and actual material fates separately by identified recipient and date. Include accountable treatment of installation-generated waste with evidence of the receiver and scope. Custody returns and reuses remain transfers, with waste classification based on actual disposition. | `metropolitan-installation-terms`, `nwbm-esthwaite-register-dispatch`, `vista-clinkard-installation-case`, `ghgp-product-standard-2011` |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| installer_mobilization | Installer dispatch and return | conditional | Use when installer or subcontract transport is attributable to the service. | Record dedicated and allocated shared legs for the actual dispatch mode. | Attributable travel activity per reference flow |
| physical_register_fitup | Register handling, fit-up and acceptance | required | The declared customer-owned set and a prepared counter are available for the attributable paid physical work. | Record onsite consumables, energy and ancillary tool use, check status and the accepted service output. | `accepted_register_installation` |
| register_closeout | Custody and material closeout | required | Every closed order has a disposition record. Quantified materials apply only where a measured transfer occurs. | Reconcile equipment custody and material fate and link accountable treatment. | Net material transfers per reference flow |

### Process: Installer dispatch and return (`installer_mobilization`)

#### Inputs

##### Product flows

###### Motor gasoline (`travel_motor_gasoline`)

Record actual gasoline on eligible provider-operated legs and reconcile trip use with the fuel log.

- Selected flow: Motor gasoline
- Flow property / unit: Volume / L
- Amount rule: Attributable gasoline consumed, divided by the accepted installation count of the same closed cohort.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Collection protocol:
- Sources: `ghgp-product-standard-2011`

###### Road diesel (`travel_road_diesel`)

Record actual diesel on eligible provider-operated legs and reconcile trip use with the fuel log.

- Selected flow: Road diesel
- Flow property / unit: Volume / L
- Amount rule: Attributable road diesel consumed, divided by the accepted installation count of the same closed cohort.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Collection protocol:
- Sources: `ghgp-product-standard-2011`

###### Electricity supplied at a road vehicle charging point (`travel_charging_electricity`)

Reconcile charging-session and dispatch records for eligible trips in the provider-operated vehicle.

- Selected flow: Electricity supplied at a road vehicle charging point
- Flow property / unit: Energy / MJ
- Amount rule: Attributed energy at the charging supply point, divided by the accepted installation count of the same closed cohort.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Collection protocol:
- Sources: `ghgp-product-standard-2011`

###### Contracted passenger transport by road passenger car (`travel_purchased_car`)

Record the attributable leg when an evidenced contracted car service supplies it. Track other evidenced modes separately.

- Selected flow: Contracted passenger transport by road passenger car
- Flow property / unit: Length / vehicle-km
- Amount rule: Attributed vehicle distance of the purchased passenger car service, divided by the accepted installation count of the same closed cohort.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Collection protocol:
- Sources: `ghgp-product-standard-2011`

#### Outputs

##### Elementary flows

###### Fossil carbon dioxide to air (`travel_fossil_co2_air`)

Use if direct road combustion is inventoried separately for provider-operated trips. Account separately for other applicable pollutants under the same documented emissions scope.

- Selected flow: Fossil carbon dioxide to air
- Flow property / unit: Mass / kg
- Amount rule: Attributed measured or factor-derived fossil carbon dioxide, divided by the accepted installation count of the same closed cohort.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Collection protocol:
- Sources: `ghgp-product-standard-2011`

### Process: Register handling, fit-up and acceptance (`physical_register_fitup`)

#### Inputs

##### Product flows

###### Low-voltage grid electricity (`fitup_grid_electricity`)

Meter electricity drawn by service tools and the declared set in eligible work and check windows, including failed and repeated checks. Count any combined metered draw once.

- Selected flow: Low-voltage grid electricity
- Flow property / unit: Energy / MJ
- Amount rule: Attributed electricity for onsite tooling and physical checks, divided by the accepted installation count of the same closed cohort.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Collection protocol:
- Sources: `epos-systems-installation-faq`, `ghgp-product-standard-2011`

###### Steel mounting screw (`fitup_steel_screw`)

Use where a documented provider-supplied steel screw is used in approved fit-up at a prepared mounting point. Record installed, spoiled and returned quantities separately.

- Selected flow: Steel mounting screw
- Flow property / unit: Mass / kg
- Amount rule: Attributed net mass of steel screws consumed or installed, divided by the accepted installation count of the same closed cohort.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Collection protocol:
- Sources: `ghgp-product-standard-2011`

###### Nylon cable tie (`fitup_nylon_tie`)

Use when provider-supplied nylon ties are consumed for local cord arrangement within the declared set. Record installed or discarded fate.

- Selected flow: Nylon cable tie
- Flow property / unit: Mass / kg
- Amount rule: Attributed net mass of nylon ties consumed, divided by the accepted installation count of the same closed cohort.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Collection protocol:
- Sources: `epos-systems-installation-faq`, `ghgp-product-standard-2011`

###### Thermal receipt paper (`fitup_thermal_paper`)

Record paper consumed for eligible nontransaction output checks, including retries. Record who supplied it and distinguish usable stock or remainder retained by the customer.

- Selected flow: Thermal receipt paper
- Flow property / unit: Mass / kg
- Amount rule: Attributed net mass of thermal paper consumed, excluding core mass, divided by the accepted installation count of the same closed cohort.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Collection protocol:
- Sources: `nwbm-esthwaite-register-dispatch`, `ghgp-product-standard-2011`

#### Outputs

##### Product flows

###### Onsite physical retail cash register installation service (`accepted_register_installation`)

The first qualifying signed local physical acceptance for the same installed set yields one service unit. The customer retains title and receives custody of its equipment.

- Selected flow: Onsite physical retail cash register installation service
- Flow property / unit: Number of items / item
- Amount rule: 1 item
- Value mode: Fixed value (`fixed_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Collection protocol:
- Sources: `unsd-cpc3-office-installation-2025`, `nwbm-esthwaite-register-dispatch`

### Process: Custody and material closeout (`register_closeout`)

#### Outputs

##### Waste flows

###### Corrugated paperboard packaging waste (`closeout_corrugated_board`)

Use when unpacking the delivered set produces identified corrugated packaging that enters waste management. Record reusable packaging returned or retained in the custody ledger.

- Selected flow: Corrugated paperboard packaging waste
- Flow property / unit: Mass / kg
- Amount rule: Attributed net mass transferred as corrugated paperboard packaging waste, divided by the accepted installation count of the same closed cohort.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Collection protocol:
- Sources: `vista-clinkard-installation-case`, `ghgp-product-standard-2011`

###### Discarded thermal receipt paper (`closeout_thermal_paper`)

Use for thermal test paper discarded during qualifying work. Record retained evidence samples in the disposition ledger.

- Selected flow: Discarded thermal receipt paper
- Flow property / unit: Mass / kg
- Amount rule: Attributed net mass transferred as waste thermal paper, divided by the accepted installation count of the same closed cohort.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Collection protocol:
- Sources: `ghgp-product-standard-2011`

###### Discarded paperboard receipt-roll core (`closeout_paperboard_roll_core`)

Use only for an identified paperboard core actually transferred to waste management after a roll dedicated to eligible local physical checks is exhausted. Record cores still in the printer, returned, reused or awaiting transfer by their actual fate. Exclude cores from prior work and cores with unverified material.

- Selected flow: Paperboard receipt-roll core waste
- Flow property / unit: Mass / kg
- Amount rule: Divide verified net paperboard core waste transfers attributable to the closed cohort by its accepted installation count N.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_register_roll_core`
- Sources: `kroonpak-cash-register-roll-cores`; `ghgp-product-standard-2011`

###### Discarded nylon cable tie (`closeout_nylon_tie`)

Use for identified discarded nylon ties from covered installation, including separately tracked offcuts when present.

- Selected flow: Discarded nylon cable tie
- Flow property / unit: Mass / kg
- Amount rule: Attributed net mass transferred as waste nylon ties, divided by the accepted installation count of the same closed cohort.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Collection protocol:
- Sources: `ghgp-product-standard-2011`

These cards apply only to evidenced supplies, materials and travel modes. Add other measured activities as separate atomic exchanges once their identities and actual units are verified. Record tool use, site support and check windows in the standalone ledgers. Track attributable electricity, battery charging or verified shared auxiliary use where observed and relevant. Keep reusable tool custody and ordinary labor time as activity evidence and avoid charging an entire tool to one job. Retain provisional exchange names and measured activity in the evidence ledger pending native flow verification. Record a measured zero, verified absence and unavailable evidence as distinct states. The sources support the physical route and accounting method. Obtain quantities, variation and tolerances from the relevant cohort.

## 7. Allocation and Co-product Handling

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| subdivide_service_work | measured electricity, materials, auxiliary use and mixed scopes | Assign dedicated readings, stock withdrawals and documented activity to the actual jobs. Subdivide by activity window before allocation. For inseparable measured loads use a defensible physical driver such as verified power and duration, reconcile all shares and residuals to the whole, and disclose uncertainty. Reject shares based solely on invoice value. Treat a bundled job without traceable scope, acceptance and resource separation as ineligible. | `solmio-till-installation-2026`, `metropolitan-installation-terms`, `ghgp-product-standard-2011` |
| apportion_shared_routes | shared dispatch and return legs | Directly assign causally dedicated travel. For an inseparable shared route allocate using supported distance or time drivers for comparable vehicle activity. Reconcile allocated and excluded fractions to route totals with logged return and revisit legs. Equal allocation requires evidence of comparable demand. Report incomplete coverage if causality cannot be substantiated. | `metropolitan-installation-terms`, `ghgp-product-standard-2011` |
| retain_nonpassing_work | rework and failed or cancelled jobs | Keep failed attempts and repeats linked to the same original order. Include eligible resources consumed in the closed cohort, with zero accepted output for unsuccessful closures. Carry open work and associated quantities forward together. A closed cohort with zero accepted units yields no normalized dataset. | `ghgp-product-standard-2011` |
| transfer_without_coproduct | customer property, installed supplies, waste and retained materials | Record customer assets, reusable packaging, samples and actual transfers by party and outcome. Physical custody and waste transfers yield no coproduct. Count purchased consumables once and record attached consumables in the handback record. Count verified waste treatment once according to responsibility. Assign no avoided equipment supply or recycling credit on the basis of acceptance or transfer alone. | `vista-clinkard-installation-case`, `ghgp-product-standard-2011` |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_register_job | physical_register_fitup | Paid work, asset custody and acceptance | Work order, material custody ledger and signed physical checklist | order and linked attempt IDs, paid scope evidence, protected asset and counter IDs, prior delivery and title, existing site readiness, criteria, safe local output result, timestamps, authorized checker and recipient and closure outcome | Match the paid lines and asset custody events to signed qualifying acceptance or failed and cancelled closure records. Retain status only for local outputs and protect internal identifiers. | item, event | Each attempt, custody and acceptance event | All orders in the closed cohort and linked prior attempts, with open work reconciled separately | Declared retail site and comparable prepared counter class | Deduplicate first acceptance by order, set and counter. Carry closure state and attempt history together. | Scoped quotation or contract, service bill or paid obligation, custody ledger and signed acceptance or closure evidence |
| cp_installer_trips | installer_mobilization | Attributable installer travel | Dispatch and trip log, fuel or charging record and carrier statement | order, trip and leg IDs, stop and mode, date, dispatch origin and return, km, actual fuel or charging, unrelated stops and provider coverage | Reconcile driver or carrier trip evidence, odometer or telemetry and applicable fuel or charging quantities. Document purchased trip boundaries and share drivers. | km, L, kWh | Each dedicated or shared attributable leg | Outbound, returns, revisits and shared trips of the same closed cohort | Dispatch origin, retail site and recorded intermediate stops | Assign dedicated legs and measured causal shares by mode and reconcile all fractions to the whole route. | Trip, supplier and power records with dispatch linkage and allocation reconciliation |
| cp_fitup_activity | physical_register_fitup | Check and auxiliary activity energy | Time-tagged activity log, meter or submeter readings and tool use record | attempt ID, phase, meter or tool ID, start and end times and readings, achieved check status, actual supply, concurrent load, tool and shared usage | Read isolated attributable energy for the fitting and authorized local check windows where feasible. Use documented differences or supported physical attribution for a shared load. Link tool records to actual activity without retaining operating instructions. | kWh, min | Each fitting and check window including retries and incomplete attempts | All in-scope onsite work belonging to the closed cohort | Prepared counter, test outlet and identifiable onsite auxiliary supply | Reconcile metered tool and test loads and overlapping readings before summing attributable amounts. | Meter check, regional supply evidence, verified activity windows, observed tool usage and residual |
| cp_material_fate | register_closeout | Supplies, retained assets, packing and residual handoff | Stock ledger, material weighing log, custody record and receiving ticket | work order, stock and material IDs, supplier, quantity, raw mass and tare, installed use, opening and closing stock, reused or returned goods, condition and fate, recipient and responsibility, receipt date | Match stock issue and return and measure net consumed amounts by material. Reconcile identified equipment and packaging at handback. Verify actual waste transfers with dated receiving records and identify retained or stored material. | kg, custody event | Each issue, use, return, storage change or transfer | Through attributable closeout, with opening and closing stocks reconciled across periods | Staging point, equipped counter, storage location and actual receiving point | Balance material by stock, attached, returned, retained and discarded fate and resolve duplicate internal movements before summing external transfers. | Traceable scale and stock records, material identity, receiving evidence and separation of custody from waste |
| cp_register_roll_core | register_closeout | Receipt-roll paperboard core identity and fate | Roll specification or marking, dedicated issue and check log, scale and waste receipt | job and check attempt IDs, roll lot, core material, dedicated issue and exhaustion, core net mass or gross and tare, storage and transfer fate, recipient and transfer date | Reconcile consumption and core fate for the dedicated roll. Identify and weigh paperboard core, thermal paper and corrugated board separately and verify actual handoff. | kg | Each relevant issue, exhaustion and transfer | Eligible local physical check and its attributable closeout | Installed counter, attributable staging and handoff points | per reference flow | Roll lot and material record, traceable measured mass and dated waste receipt |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| calc_signed_acceptance | `accepted_register_installation` | Count N as the number of unique first signed qualifying acceptances by work order, counter and set in the closed cohort. A failed or cancelled closure adds zero units. | cp_register_job | N in item | `nwbm-esthwaite-register-dispatch`, `ghgp-product-standard-2011` |
| calc_matched_inventory | travel, fitting and closeout exchanges | Sum directly measured quantities and reconciled physical shares by exchange across the same closed order cohort, including eligible consumed quantities at failed or cancelled closures. Divide by N only when N is positive. Carry open jobs and their activity together to closure. | N, cp_register_job, cp_installer_trips, cp_fitup_activity, cp_material_fate | Attributable exchange amount per reference flow | `ghgp-product-standard-2011` |
| calc_electricity | site and charging meters | Aggregate traceable attributable nonoverlapping kWh readings or time-aligned differences after baseline or shared-load reconciliation. Multiply by 3.6 once for MJ. | cp_fitup_activity, cp_installer_trips | Attributable energy by process in MJ | `ghgp-product-standard-2011` |
| calc_trip_resources | travel and direct releases | Sum dedicated amounts and supported segment shares by mode. Where provider-operated combustion is modeled separately, apply verified factors for the actual fuels, vehicle and release boundary. When using an integrated travel process, keep its covered fuel, energy and releases counted once. | cp_installer_trips, applicable factors and verified transport process boundary | Travel activities and independently supported direct releases | `ghgp-product-standard-2011` |
| calc_net_material_fate | installation consumables, packaging and waste | Measure net quantity using gross less tare or a traceable measured lot basis. Reconcile opening stock and eligible receipts to use, returns, documented closing stock and external transfers. Link consumables and resulting identifiable residues without relabeling equipment or reused packaging as waste. | cp_material_fate, traceable net weights, classification and receipt evidence | Material-specific net supply, retained quantities and externally transferred waste | `vista-clinkard-installation-case`, `ghgp-product-standard-2011` |
| calc_register_roll_core_waste | `closeout_paperboard_roll_core` | Sum net paperboard core mass on verified attributable external waste transfers and divide by positive N for the same cohort under calc_matched_inventory. Keep thermal paper and corrugated board mass separate. Check whether the roll supply dataset includes the core and count covered upstream supply once. | cp_register_roll_core, job attribution, N | kg of paperboard receipt-roll core waste per reference flow | `kroonpak-cash-register-roll-cores`, `ghgp-product-standard-2011` |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_order_and_gate | route and output evidence | Every accepted unit requires the documented separable paid work, same-set custody from receipt to handback, observable physical criteria and signed first acceptance. Retain failure and cancellation records. | Scope evidence and separable paid line, staging and custody records, authorized signed check and order ledger |
| dq_observed_resources | coverage of time, trips, utilities and materials | Record source, date, site and mode for each applicable activity, distinguish observed zero, confirmed absence and missing evidence, and disclose uncertainty and any remaining allocations or unsupported shares. | Raw metering, tool or dispatch record, stock or weighing evidence and cohort reconciliation |
| dq_traceable_fate | custody and closeout | Record the actual recipient, material identity or equipment ID, status and dated handoff. Support the responsible treatment link with its receiving route and scope. | Handback record, weighed waste transfer record and receiver evidence |
| dq_verified_native_links | service and other exchanges | Before linking a native dataset identify a dedicated service compatible with the verified item property and unit group and prove each used native supply, waste and elementary exchange on its actual unit and scope. Maintain unresolved quantities in site ledgers and disclose gaps. | Direct native flow and quantitative records, linked energy, travel or waste boundaries and field measurements |

## 9. Validation Rules

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| validate_scope_and_custody | eligibility and physical boundary | Verify a separable paid scope, eligible register and prepared counter, evidence of prior delivery and title and same-set handback. Reject unresolved bundles and require the agreed local physical check to remain separate from transactions, equipment provision, software, premises works and other excluded activities. | `unsd-cpc3-office-installation-2025`, `solmio-till-installation-2026`, `metropolitan-installation-terms`, `epos-systems-installation-faq` |
| validate_reference_and_cohort | one output and matching numerator | Verify exactly one reference product row of 1 item per signed first qualifying acceptance. Confirm matched job and counter, traceable pre-acceptance and closeout resources, all attempts and deduplication. Verify denominator and numerator closure together and reject a normalized result when N is zero. | `nwbm-esthwaite-register-dispatch`, `ghgp-product-standard-2011` |
| validate_material_and_load_balances | custody, energy, travel and treatment | Reconcile direct and shared resources, meter overlap and unit conversion, stock and tare, final fate and accountable recipient. Confirm the chosen transport process and any direct releases cover each leg only once. Flag unknown treatment, unsupported allocation and missing material measurements as coverage gaps. | `vista-clinkard-installation-case`, `ghgp-product-standard-2011` |
| validate_native_release_claim | native data and qualification | Verify declared flow UUIDs, properties, units, treatment links and every material completeness claim. An unavailable flow identity or essential activity quantity leaves native packaging or the affected model incomplete. Do not infer transaction or payment acceptance, certification or broader lifecycle coverage from this physical service record. | `unsd-cpc3-office-installation-2025`, `ghgp-product-standard-2011` |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | `secondary_dataset` or `background_dataset` for the separately modeled physical installation service after applicable evidence and review requirements are met |
| downstream_use | Attach one installation service unit to one comparably accepted register at the customer system's installation stage. Connect separately provided equipment, premises and other stages in their own product systems. |
| allowed_use | Equivalent documented paid fit-up at a prepared retail counter with the same class of customer set, authorized local gate, cohort boundary and representative travel, electricity and material coverage. |
| excluded_use | Equipment supply, premises infrastructure, wider technology rollout, payment or fiscal commissioning, device operation, offsets or full device life cycle claims. |
| required_metadata | Closed cohort and outcome counts, site, scope and readiness, work order and protected equipment and counter identifiers, authority and recorded gate, travel and meter coverage, units and allocations, material recipients and treatment boundary, and native flow links. |
| required_quality_disclosure | Disclose representativeness, source coverage, failed work, actual quantities and exclusions, unresolved links, uncertain shares, cutoff decisions and residual responsibility. Public quotations and case descriptions supply no transferable defaults for installation time, energy, consumables, trip distance, failure or acceptance rates. |
| update_trigger | Change in declared set or fit-up route, site condition, output check, travel mode, electricity supply, consumable composition or residual treatment responsibility. |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-office-installation-2025 | official_guidance | [UN Statistics Division, CPC Ver. 3.0 Explanatory Notes, p. 472](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=472) | Cash-register and point-of-sale installation within the broader classification and its distinction from installation of other electronics and premises wiring. |
| solmio-till-installation-2026 | literature | [Solmio, How much does a point of sale cost?, pricing FAQ](https://solmiokassa.fi/en/oppaat/kassajarjestelma-hinta-yritykselle) | Published offer to quote onsite installation separately from other setup. Establishes commercial separability, with no billed job or resource measures. |
| metropolitan-installation-terms | literature | [Metropolitan Cash Register, Terms and Conditions of Sales, clauses 25–29](https://metropolitan-cash-register.myshopify.com/pages/terms-conditions) | Contract terms for installation specified by quote, potentially attributable travel charges and separate premises cabling, training and support. |
| epos-systems-installation-faq | literature | [EPoS Systems, FAQ, questions 1 and 3](https://www.epossystems.com/faq.php) | Provider's onsite physical component work, and separation of premises wiring and other trades. The onsite offer can include training. |
| nwbm-esthwaite-register-dispatch | literature | [North West Business Machines, Case Studies, Esthwaite Water, Hawkshead](https://www.nwbm.co.uk/case-studies) | Actual onsite fitting of one register, receipt printer and cash drawer after separate offsite work. The case describes a wider engagement and omits stand-alone charge, ownership, local signature and measured inventory. |
| vista-clinkard-installation-case | literature | [Vista Technology Support, Charles Clinkard’s Nationwide EPoS Systems Upgrade](https://vistasupport.com/case-studies/charles-clinkard-nationwide-epos-systems-upgrade/) | Field verification and handling of actual packaging in a broader rollout. The reported wider project and its duration provide no model inventory for this route. |
| kroonpak-cash-register-roll-cores | literature | [Kroonpak, Cash register rolls, core options under Customised for performance](https://kroonpak.com/cash-register-rolls-high-quality-and-sustainable-solutions-from-kroonpak/) | Manufacturer identifies thermal paper rolls with paperboard cores and a coreless option. Job applicability, material, quantity and fate require actual records. |
| ghgp-product-standard-2011 | standard | [GHG Protocol Product Life Cycle Accounting and Reporting Standard, chapters 8–10](https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf) | Boundary-specific activity collection, data quality, subdivision before allocation and transparent inventory reconciliation. |
