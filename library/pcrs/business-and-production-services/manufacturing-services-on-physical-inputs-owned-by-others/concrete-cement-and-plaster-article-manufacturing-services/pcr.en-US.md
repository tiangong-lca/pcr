---
pcr_id: pcr.business-and-production-services.manufacturing-services-on-physical-inputs-owned-by-others.concrete-cement-and-plaster-article-manufacturing-services
language: en-US
status: candidate
sync_with: pcr.zh-CN.md
---

# Toll forming and factory curing of unreinforced precast concrete kerbs

## 1. Scope and Applicability

This PCR covers a fee-based factory operation that receives a customer's prebatched semi-dry concrete mix for unreinforced kerbs, forms the mix in steel moulds by vibration compaction, demoulds the green units, cures them under documented factory conditions and releases conforming bare units at the plant quality gate. The customer holds title to the principal feed and the kerbs throughout. The service provider has custody and earns a processing fee. The reference measures the amount of work completed by the net mass of accepted kerbs. Keep the physical receipt and return of customer material traceable as separate transfers. The UN CPC Division 88 note and subclass entry identify the ownership and fee test and the relevant article-manufacturing class. `unsd-cpc-3-0-2025`

The selected route covers one declared through-mix formulation and one kerb specification per dataset. Electrical equipment serves forming, handling and any powered climate control of the curing enclosure. Record the actual curing conditions and utility sources. Separate wet casting, steam or fuel-fired curing, autoclaving, deliberate carbon dioxide curing, reinforced kerbs, separately applied coatings and other articles require separate applicability assessment. The Elis Pavaje EPD documents kerb vibration compaction, demoulding, inspection and controlled curing. Its B1 technical sheet documents semi-dry vibropressing in metal moulds and examples of conformity properties. Masa documents kerb-forming equipment that uses vibration and can run without a separate face mix. MPA Precast describes controlled factory production and curing. The toll contract, through-mix configuration, electrical scope, settings and measured results require site evidence. `elis-kerbs-epd-2026`, `elis-b1-technical-sheet-2025`, `masa-kerb-forming`, `mpa-precast-factory`

The subclass covers more than this method. Fee-based binder manufacture and stone cutting, shaping or finishing belong to different subclasses. Ready-mixed concrete supplied as a good and precast kerbs manufactured for the provider's own account belong to the goods side. Separate freight, site placement and installation fall outside the factory transformation. Contract and work records govern the decision when purchase orders bundle these activities. `unsd-cpc-3-0-2025`

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.manufacturing-services-on-physical-inputs-owned-by-others.concrete-cement-and-plaster-article-manufacturing-services |
| classification_refs | The manifest records the narrower CPC scope. The canonical classification mapping holds any accepted relationship and decision reference. |
| covered_products | Toll forming, factory curing and first quality release of bare unreinforced precast concrete kerbs from customer-owned prebatched semi-dry mix. |
| excluded_products | Binder manufacture, ready-mixed concrete goods, own-account concrete kerb goods, natural stone work, mould manufacture or mix batching before handoff, reinforced units, alternative forming/curing routes, separate surface coatings, packing and dispatch, freight and installation. |
| representative_product | Toll service to make unreinforced moulded concrete kerbs for delineating paved edges to a declared drawing and acceptance specification. |
| production_route | Receipt of prebatched mix, steel-mould vibration compaction, green demoulding and checks, controlled factory curing, post-cure inspection and unique first release. |
| market_state | Processing service completed and accepted at the plant before packing and dispatch. The kerbs remain customer property. |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Fee-based forming, controlled factory curing and acceptance of unreinforced precast concrete kerbs from customer-owned mix. |
| How much | Service attributable to 1 kg net mass of accepted bare cured kerbs. |
| How well | Conforming to the specified kerb drawing, visual and dimensional tolerances and required performance criteria, evidenced by the contracted quality release. |
| How long or cycle | From documented custody receipt of the matched mix through first post-cure release of the kerbs for customer collection. Record the actual cure cycle and release time. |
| reference_flow_link | `reference_product` |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Toll forming and factory curing service for unreinforced precast concrete kerbs |
| Reference flow property | Mass `93a60a56-a3c8-11da-a746-0800200b9a66` |
| Reference unit group | Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` |
| Reference unit | kg |
| Required qualifiers | plant and reporting period; processing contract, fee and feed/output ownership evidence; customer mix specification and receipt lots; kerb drawing, configuration and acceptance specification; forming and demoulding sequence; recorded curing regime and energy supplies; unique release records and net as-released mass basis; cohort and WIP reconciliation; water and reject destinations; physical transfer and upstream burden ownership; service flow property compatibility before native exchange use |

Declare all required qualifiers in dataset metadata, process notes or the reference-flow comment. The mass property and unit group describe the measured service basis. Confirm the native service flow and its mass-property and unit compatibility independently before binding the exchange.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| accepted_net_mass | reference_product | Mass `93a60a56-a3c8-11da-a746-0800200b9a66` | kg | Weigh the bare cured kerbs on a calibrated scale at first post-cure acceptance or use traceable net weighing records for exactly that release lot. Remove carriers, moulds and packing tare. Retain the documented as-released moisture condition. A count reconciles lot identity and completeness. An actual same-configuration, same-release-condition measured net mass per piece may convert counts only with documented sampling coverage and uncertainty. |
| electric_energy | forming_electricity, curing_electricity, washout_electricity | Energy `f6811440-ee37-11de-8a39-0800200c9a66` | MJ | Preserve the original interval kWh meter evidence. Convert applicable kWh to MJ once using 1 kWh = 3.6 MJ. Assign only nonoverlapping loads to the relevant process or shared utility pool. |
| wet_mass_basis | mix_received, kerbs_returned, fresh_concrete_reject, hardened_kerb_reject, washout_sludge | Mass `93a60a56-a3c8-11da-a746-0800200b9a66` | kg | Record mass at each actual state, including retained moisture and whether sludge measurements are wet or dry. Record recorded water additions, evaporation and stock change separately. Use recorded density at the relevant state if converting volumetric washwater to mass, and do not infer wet feed from accepted cured mass. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Identified prebatched semi-dry customer concrete mix in the provider's custody, with documented formulation reference and net receipt weight. |
| starting_condition_role | Physical feed for the contracted forming operation, with ownership and upstream burden assigned separately. |
| product_classification_scope | Fee-based manufacture of a narrow type of concrete article using physical feed owned by the customer. |
| recursive_input_rule | Preserve the real incoming mix and any separately accepted prior manufacturing service in customer-side composition. Keep intra-contract WIP and permitted rework as internal transfers. Advance neither as another instance of the reference service. |
| upstream_dataset_requirement | Link compatible upstream suppliers of provider utilities, consumables and treatment to this service. Attach the customer mix production and its inbound transport once in the downstream kerb product system. |
| disclosure | Record site, contract evidence, starts and release ends, actual materials, route and curing condition, separate physical return, excluded operations and burden ownership. |

### Boundary rules

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| custody_and_cut | order and foreground | Establish principal feed and output title and a separable service fee with the contract and receipt/release records. Begin at physical handoff of prebatched mix. Include site receipt, forming, green checks, curing, post-cure inspection, handling needed for release, cleanup and treatment attributable to that work. End production at the first authorized plant quality release before packing or dispatch. Link material custody return to that release without reopening the production gate. | `unsd-cpc-3-0-2025`, `elis-kerbs-epd-2026`, `mpa-precast-factory` |
| feed_and_return | customer material and upstream links | Quantify gross accepted mix receipts and the actual physical kerb and unused mix returns independently of the one reference service. Keep customer feed and its inherited upstream impacts identified for the customer kerb product model. If the native service graph cannot express a custody leg without importing its material burden or treating the returned kerbs as a market co-product, record that leg in a linked physical ledger with no service-provider attribution. | `unsd-cpc-3-0-2025`, `ec-pef-2021` |
| release_gate | formed units | Require recorded green checks followed by the prescribed curing, post-cure visual/dimensional checks and applicable lot tests or traceable valid factory-control evidence before release. Use the approved drawing, acceptance specification, method and applicable class. Check flexural performance and weathering properties where required by that specification. Distinguish a gate hold, rework, rejection and destruction from a signed or traceable authorized release. | `elis-kerbs-epd-2026`, `elis-b1-technical-sheet-2025`, `bsi-en-1340-2003` |
| loads_and_discharge | provider exchanges | Include attributable provider electricity, actual process water, consumed supplies, mould service and route-specific cleanup, waste handling and treatment. Account for each evidenced external discharge or residual according to medium and destination. Preserve internal recirculation and rework in physical ledgers and consolidate internal transfers only once. Check provider geography, native properties, technology and the treatment route. | `mpa-precast-factory`, `mpa-precast-resource-efficiency`, `ec-pef-2021` |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| forming | Receipt and vibration forming | required | From custody acceptance of the batch through steel-mould forming, demoulding and green checks. | Customer feed custody and physical transformation | per 1 kg reference flow |
| cure_release | Controlled curing and first release | required | From green units entering the chamber to first post-cure release. | Curing, conformity and reference service output | per 1 kg reference flow |
| washout | Equipment cleaning and washout handling | required | Cleaning and residual handling attributable to the same order and manufacturing cohort. | Service support, water and residual fate | per 1 kg reference flow |

Each card represents one atomic exchange. Green units, recovered water and permitted rework between stages are traceable internal transfers. Consolidate them so the service retains only system-boundary exchanges. Identify each other actual supply or release separately with compatible native property and unit. Keep independent site evidence while flow identities are unresolved.

### Process: Receipt and vibration forming (`forming`)

#### Inputs

##### Product flows

###### Customer-owned semi-dry concrete mix (`mix_received`)

Weigh the one approved prebatched through-mix on receipt. Keep its formulation identifier, lot and net mass distinct from any provider water or supply. This is a customer custody leg.

- Selected flow: Customer-owned semi-dry concrete mix
- Flow property / unit: Mass / kg
- Amount rule: Net weighed receipt
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `unsd-cpc-3-0-2025`, `elis-kerbs-epd-2026`

###### Grid electricity for the forming line (`forming_electricity`)

Record the actual grid electricity input for receipt, dosing, vibration compaction, demoulding and associated handling and green checks. Include attributable start-up and idle load.

- Selected flow: Grid electricity for the forming line
- Flow property / unit: Energy / MJ
- Amount rule: Attributed electricity in MJ
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `elis-kerbs-epd-2026`, `masa-kerb-forming`, `ec-pef-2021`

###### Reusable steel kerb mould (`kerb_mould`)

Confirm the actual contact mould material and trace installed mould mass and service life evidence. Use the allocated share of the mould burden where covered by the declared inventory boundary.

- Selected flow: Reusable steel kerb mould
- Flow property / unit: Mass / kg
- Amount rule: Tool mass corresponding to the evidenced usage share
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `elis-b1-technical-sheet-2025`, `ec-pef-2021`

###### Mineral-oil concrete mould release formulation (`mould_release_oil`)

Conditional on a plant record confirming this type of whole formulation is actually applied to the mould. Weigh or reconcile stock use. Record an evidenced absence for dry demoulding without agent. If a different agent is used, identify that actual formulation individually instead.

- Selected flow: Mineral-oil concrete mould release formulation
- Flow property / unit: Mass / kg
- Amount rule: Actual application mass
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `elis-b1-technical-sheet-2025`, `ec-pef-2021`

#### Outputs

##### Product flows

###### Unused customer semi-dry concrete mix (`mix_returned`)

Count only net unused feed actually returned to the customer as such under the custody terms. Identify the original lot and condition. Keep material sent to waste treatment on its separate fate record.

- Selected flow: Unused customer semi-dry concrete mix
- Flow property / unit: Mass / kg
- Amount rule: Actual unused mix return mass
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `unsd-cpc-3-0-2025`, `ec-pef-2021`

##### Waste flows

###### Rejected unhardened concrete (`fresh_concrete_reject`)

Include only uncured concrete diverted to a waste route with a declared destination. Keep internal recovery and customer custody returns in their separate records.

- Selected flow: Rejected unhardened concrete
- Flow property / unit: Mass / kg
- Amount rule: Weighed wet fresh concrete sent to waste handling
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `mpa-precast-resource-efficiency`

### Process: Controlled curing and first release (`cure_release`)

#### Inputs

##### Product flows

###### Grid electricity for curing and inspection (`curing_electricity`)

Record meter-assigned power for the chamber, handling and required inspection through release. Record actual temperature and humidity history and justify any shared chamber allocation.

- Selected flow: Grid electricity for curing and inspection
- Flow property / unit: Energy / MJ
- Amount rule: Attributed electricity in MJ
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `elis-kerbs-epd-2026`, `mpa-precast-factory`, `ec-pef-2021`

###### Mains water for curing (`curing_mains_water`)

Record actual mains-supplied make-up specifically for the chamber or moisture-retention operation, where used. Keep water entering in the mix and internal recirculation separately traceable. Qualify any different supply independently.

- Selected flow: Mains water for curing
- Flow property / unit: Volume / m3
- Amount rule: Metered make-up water
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `mpa-precast-factory`, `mpa-precast-resource-efficiency`

#### Outputs

##### Product flows

###### Toll forming and factory curing service for unreinforced precast concrete kerbs (`reference_product`)

The sole reference product exchange measures the service by positive net, bare, cured kerb mass at unique first acceptance. Track the physical customer return independently.

- Selected flow: Toll forming and factory curing service for unreinforced precast concrete kerbs
- Flow property / unit: Mass / kg
- Amount rule: 1 kg
- Value mode: Fixed value (`fixed_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `unsd-cpc-3-0-2025`, `elis-kerbs-epd-2026`, `bsi-en-1340-2003`

###### Bare unreinforced precast concrete kerbs returned to the customer (`kerbs_returned`)

Trace the custody return to accepted lot records with net kerb mass and any retained released stock. The return is a separate material ledger leg with no second service amount. Never use dispatch quantity to stand in for first acceptance.

- Selected flow: Bare unreinforced precast concrete kerbs returned to the customer
- Flow property / unit: Mass / kg
- Amount rule: Actual bare kerb return mass on the recorded custody basis
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `unsd-cpc-3-0-2025`, `elis-kerbs-epd-2026`

##### Waste flows

###### Hardened concrete kerb rejects (`hardened_kerb_reject`)

Weigh rejected cured units sent to the declared waste destination. Include consumed test pieces only where they enter this same stream. Trace any permitted rework separately before any subsequent first release.

- Selected flow: Hardened concrete kerb rejects
- Flow property / unit: Mass / kg
- Amount rule: Weighed mass at waste handoff
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `elis-kerbs-epd-2026`, `mpa-precast-resource-efficiency`

### Process: Equipment cleaning and washout handling (`washout`)

#### Inputs

##### Product flows

###### Grid electricity for washout collection (`washout_electricity`)

Record electricity for actual pumps or powered cleaning equipment where used, with meter scope separated from forming and curing.

- Selected flow: Grid electricity for washout collection
- Flow property / unit: Energy / MJ
- Amount rule: Attributed electricity in MJ
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `mpa-precast-resource-efficiency`, `ec-pef-2021`

###### Mains water for equipment cleaning (`cleaning_mains_water`)

Record mains-supplied make-up for actual tool and plant cleaning. Separate internally returned water and other water sources if evidenced. Record point and frequency of use.

- Selected flow: Mains water for equipment cleaning
- Flow property / unit: Volume / m3
- Amount rule: Metered cleaning water
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `mpa-precast-resource-efficiency`

#### Outputs

##### Waste flows

###### Concrete washwater to external treatment (`concrete_washwater`)

Record the actual liquid washout stream only when it is sent to treatment outside the plant. Identify destination and whether suspended solids remain in this stream. Direct discharge needs its own real medium and relevant elementary constituents.

- Selected flow: Concrete washwater to external treatment
- Flow property / unit: Volume / m3
- Amount rule: External washwater volume
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `mpa-precast-resource-efficiency`

###### Dewatered concrete washout sludge (`washout_sludge`)

Record the separately measured dewatered sludge that leaves the system and its waste treatment. Record the solids state. Avoid including its separated mass again in the liquid leg.

- Selected flow: Dewatered concrete washout sludge
- Flow property / unit: Mass / kg
- Amount rule: Measured sludge mass and moisture state
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `mpa-precast-resource-efficiency`

## 7. Allocation and Co-product Handling

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| assign_direct | order and line activities | Assign receipt, forming, cure, handling, QC, cleaning and rejects directly by order and batch where possible. Subdivide shared equipment and meter scopes before assigning shared loads. Where direct separation is unavailable, justify exchange-specific physical drivers against records for the same interval. Examples are measured draw and active/idle cycle for forming, justified chamber occupancy and time with observed load for cure, and measured water or attributable wash events for cleanup. Reconcile shares to each pool and explain start-up, standby and missing data. | `ec-pef-2021` |
| allocate_tooling | shared moulds | Use traceable mould mass, actual usage and evidenced total service capacity to assign the share of the embodied mould burden for the modelled cohort. Track maintenance and retirement separately. Avoid combining an amortized mould burden with a whole mould purchase in the same service result. | `ec-pef-2021` |
| attribute_losses | rework rejects and material return | Keep failed attempts, destructive tests, attributable rework and final waste treatment on their causative order or documented matched cohort. A recovered internal stream retains its history and cancels on consolidation. A returned customer article is a custody return. Waste management or return earns no avoided-product credit in this service. If a separately sold recovered output exists, review the changed multifunctional boundary and burden assignment under the study method before reuse. | `unsd-cpc-3-0-2025`, `mpa-precast-resource-efficiency`, `ec-pef-2021` |

## 8. Foreground Data Collection, Calculation, and Quality Rules

Keep the following site ledgers as stand-alone evidence. For each physical exchange retain its original unit, state, timestamp, custody and treatment route. Preserve opening and closing raw stock and WIP and reconcile them by batch across reporting periods. Conditional records require affirmative evidence of application or absence. The sources support the operating sequence and method. They provide no transferable service quantity ranges, mix composition, water use, expected yield, curing settings or QA threshold for this candidate.

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_order | forming | Custody and forming | contract_and_batch_record | contract and fee; owner; feed specification and lot; gross and tare weight; work order; mould identifier; cycles; start/end; green acceptance and rejection; stock; customer return | Match signed records and calibrated weights with line and stock logs. Review mould condition and actual release agent purchases, use and inventory when present. | kg, cycle, h | per receipt, order and shift | sampled production through release plus opening and closing balances | plant receiving and forming line | Preserve event totals and trace batch quantities to the cohort and material disposition. | contract, lot ticket, calibration and mould records |
| cp_gate | cure_release | Curing and first acceptance | cure_and_release_record | batch and configuration; chamber and dates; recorded temperature and humidity; test methods and results; trial/sample mass; status and release signature; net bare kg; scale and time; return lot | Trace each recorded chamber cycle to the release record and sum calibrated net weights only for uniquely first-accepted lots. Retain evidence for sampled lots and all holds, rework, rejects and transfers. | kg, h, °C, % RH | per curing cycle, QC test and release | from first entry to cure through recorded release and custody return | chamber, quality station and plant handoff | Sum eligible net mass once for the matched cohort. Track released stock as distinct from new work. | chamber log, drawing, test report, scale calibration, release record |
| cp_utilities | forming | Electricity and shared service | submeter_and_activity_record | meter point and readings; equipment; timestamps; production, idle and cleaning intervals; chamber occupancy; event identifiers; allocation driver | Capture meter increments and reconcile against facility bills and the other device records. Document independently evidenced physical drivers for pooled amounts. | kWh, MJ, cycle, h | per shift or interval and invoice cycle | production, cure and cleanup windows matching cohort and WIP | forming, curing, handling and cleanup equipment, with meter limits | Assign same-interval nonoverlapping totals to cohort before dividing by accepted kg. | meter calibration and reconciled interval ledger |
| cp_water_residual | washout | Water, reject and residual fate | water_and_residual_record | water supply makeup, use and use point; internal recovery, stock changes, discharge volume and destination; fresh reject and cured reject masses; washwater volume; sludge mass and moisture; treatment receipt | Read water meters and weigh solids separately. Reconcile the observed water and concrete balances with independently documented stock, reuse, loss and treatment records. Trace rejected lots and sample disposal. | kg, m3 | per cleaning event, reject transfer or discharge and period close | matching receipt, processing, cure and loss windows | forming, curing, cleanup and the first external treatment handoff | Preserve destination-specific gross quantities and avoid double-counting separated sludge, liquid and internally recovered streams. | meter record, scale record, haulier receipt, treatment record and discharge evidence where applicable |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| normalize_service | non-reference inventory rows | For a cohort c released in a defined period, Q_c is the sum of unique accepted net as-released kg. For each exchange e, reconcile A_e as its attributable raw amount carried into c, plus new site activity, including attributable losses and treatment, minus amounts carried out to unreleased stock or other traced cohorts. Divide A_e by Q_c once. If Q_c is zero or the inherited activity is unresolved, retain the records and block a normalized result for that cohort. | cp_order, cp_gate, cp_utilities, cp_water_residual | exchange amount per 1 kg reference flow | `ec-pef-2021` |
| close_balance | custody and water | Use a consistent wet mass basis. Reconcile gross mix received plus external water and any other measured additions against bare factory releases, unused material returned, rejected solids, separated residuals, evaporated water and the increase in raw or WIP stock. Count each term only once and quantify measured differences in equivalent states. Confirm the individual destinations and record retained water in kerb and reject mass. Reconcile water makeup and reuse ledgers independently with outflows and stock. Treat unresolved discrepancies as gaps and give the observed error and its uncertainty. | cp_order, cp_gate, cp_water_residual | cohort balance and unresolved differences | `mpa-precast-resource-efficiency` |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| qa_traceability | site and cohort | Link the fee order and ownership, feed batch, green lots, chamber history, test and release, balances and returned custody lots. Distinguish any mixed orders and valid allocation drivers. | Signed work order and custody records, timestamped QC and meter ledger |
| qa_measurement | quantification | Preserve as-measured conditions and original values. Disclose measurement accuracy, missing loads, representativeness, observed variability, uncertainty and the basis for any acceptable closure tolerance. Retain rejected lots and opening/closing carryovers. | Instrument checks, reconciliation and sampling record |
| qa_native | background and native links | Resolve individual service, ancillary, returned-material and residual identities and chosen property, unit and provider compatibility using real site supplies and destinations. Record gaps and keep any unsupported links pending. | Direct records and evidence of geographic, temporal and technology representativeness |

## 9. Validation Rules

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| verify_service_scope | contract and route | Require retained customer title to feed and kerbs, separate toll fee, traceable input mix, route records and one unreinforced bare kerb specification. Verify that included activities end at the agreed plant release. Escalate a different custody or technology arrangement before applying this method. | `unsd-cpc-3-0-2025`, `elis-kerbs-epd-2026` |
| verify_reference | reference_product and acceptance | Require one service reference and a traceable positive accepted net kg basis. Match post-cure conformity evidence and check unique acceptance times, lot joins, net tare and moisture basis. Exclude pre-release rejects, pending WIP, repeated inspection and mere shipment from the denominator. Check every applied conversion against its matched state. | `elis-kerbs-epd-2026`, `bsi-en-1340-2003` |
| verify_reconciliation | gross streams and service inventory | Reconcile physical ledgers and opening/closing WIP to common cohorts and nonoverlapping meter windows. Confirm that attribution preserves real rejects and treatment. Verify one normalization, distinct washwater/sludge handling, internal reuse without duplicate exchange, and a single ownership assignment for upstream customer mix and its return. | `mpa-precast-resource-efficiency`, `ec-pef-2021` |
| verify_completeness | dataset and limitations | Report checks and gaps. Reject incompatible scope, double counting, unsupported zero and nonpositive denominators. Record missing acceptance or quantity evidence and unresolved identities or providers as incomplete. Check actual water, energy, ancillary, waste and direct release records. A formal native exchange requires a confirmed compatible identity and provider where applicable. | `mpa-precast-factory`, `ec-pef-2021` |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | secondary_dataset |
| downstream_use | Matched kerb study or customer product model needing a separately identified contract forming and curing contribution. |
| allowed_use | Same forming route, acceptance point and configuration with consistent kg basis, geographic and temporal fit and separate ownership of customer feed impacts. |
| excluded_use | Cradle-to-gate kerb result, product declaration, cement or ready-mix dataset, direct substitute for another kerb or thermal route, freight or installation result, or proof of product conformity. |
| required_metadata | Declared plant, period, contract and custody evidence, mix specification, route, reference basis, release evidence, sources, system cut and recipient linkage. |
| required_quality_disclosure | Evidence coverage, uncertainty, stock and loss reconciliation, measurement and allocation limitations, missing ranges, unresolved native identities/providers and any pending scope review. |
| update_trigger | Change in customer ownership, feed or kerb specification, forming or curing route, accepted gate, energy or water supply, residual destination, native flow/provider or boundary allocation. |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc-3-0-2025 | official_guidance | UN Statistics Division, CPC Version 3.0 Explanatory Notes, 30 June 2025, pp. 473 and 479; https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf | Division 88 ownership/fee test and the product transformation boundary relative to adjacent service classes. |
| elis-kerbs-epd-2026 | dataset | S.C. ELIS PAVAJE S.R.L., Precast Concrete Elements: Kerb Units, EPD-IES-0035432:001, 15 October 2026, p. 8; https://www.environdec.com/library/epd35432 | Dosing, vibration compaction, green demoulding/checks, controlled curing, post-cure inspection and separately sequenced packing. |
| elis-b1-technical-sheet-2025 | handbook | S.C. ELIS PAVAJE S.R.L., Residential Kerb B1 technical sheet, B1_V12025; https://new.elis.ro/public/upload/pdf/product/ro_94_fisa_tehnica_Bordura-B1.pdf | Semi-dry concrete vibropressing in metal moulds and examples of specification and conformity properties. The product's layered configuration and values are site examples. |
| masa-kerb-forming | handbook | Masa, Concrete block making machine L 6.1; https://www.masa-group.com/en/products/concrete-block-production/concrete-block-making-machines/economy-l-61/ | Mould filling and vibration compaction of kerbs with or without a separate face mix. |
| mpa-precast-factory | extension_guidance | Mineral Products Association, MPA Precast, Sustainable Precast; https://mpaprecast.org/Precast.aspx | Controlled factory casting and curing and distinction from installation. |
| mpa-precast-resource-efficiency | extension_guidance | Mineral Products Association, MPA Precast, Sustainability credentials; https://mpaprecast.org/Precast/Sustainability-credentials.aspx | Factory process water, slurry and material recovery context. Site records establish actual reuse and residual fate. |
| bsi-en-1340-2003 | standard | BSI, BS EN 1340:2003, Concrete kerb units. Requirements and test methods; https://knowledge.bsigroup.com/products/concrete-kerb-units-requirements-and-test-methods | Unreinforced kerb product scope, dimensional tolerances and conformity assessment context. |
| ec-pef-2021 | official_guidance | European Commission Recommendation (EU) 2021/2279, Annex I, sections 4.2 and 4.5; https://eur-lex.europa.eu/eli/reco/2021/2279/2021-12-30/eng | Boundary and inventory context, subdivision and relevant physical attribution. The site-specific service calculations are defined in this PCR. |
