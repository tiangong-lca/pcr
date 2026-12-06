---
pcr_id: pcr.business-and-production-services.manufacturing-services-on-physical-inputs-owned-by-others.bearing-gear-gearing-and-driving-element-manufacturing-services
language: en-US
status: candidate
content_maturity: authored_methodology
sync_with: pcr.zh-CN.md
---

# Contract tooth cutting and finishing of customer-owned steel spur gears

## 1. Scope and Applicability

Apply this PCR to a separately contracted workshop service that turns newly prepared, untoothed, owner-supplied carbon-steel blanks into identifiable external cylindrical spur gears for conventional civilian stationary machinery. The customer holds title to the blanks and to the resulting articles throughout. The accepted order must identify the gear article, the civil application and the separately payable service before processing. The gate is the first signed, contract-authorized factory release of an inspected, conforming finished gear article. Require the release record to establish that the returned article has the completed tooth-form and part state specified in the order. Hold rough-cut, partly finished or unidentified articles outside this scope if further manufacture of the gear itself is necessary for that state. Later assembly into the owner's machinery is a separate activity.

Forest City Gear documents a quoted route from receipt of customer blanks to gear-specific manufacture, inspection and return. It identifies repeat customers and spur-gear work. Commercial Gear independently documents tooth finishing on supplied spur-gear blanks and inspection of manufactured gears for industrial equipment. These sources establish a viable route. The actual order, title evidence, invoice and first release establish applicability to an individual job. [fcg-cut-teeth; fcg-cto-brochure-2021; commercial-gear-spur]

The Division 88 note on CPC 3.0 p. 473 ties the manufacturing service to third-party ownership of inputs and outputs and to a service fee. The bearing, gear, gearing and driving element manufacturing services subclass on p. 483 refers to that note. ISIC Rev. 4 class 2814 independently identifies gear and gearing manufacture. CPC group 433 describes the corresponding physical family, including separately identified parts. The finished article here is the individual gear wheel at the agreed gate. It is modelled as a customer-owned physical return alongside the fee service, without assuming the goods classification of a complete gearing assembly. This service scope is narrower than the cited CPC subclass. [unsd-cpc3-2025; unsd-cpc3-gear-goods; unsd-isic4-2814]

Exclude blank preparation, general machining sold without producing an identified finished gear article, standalone inspection, independently commissioned heat treatment or coating, repair or reconditioning of used gears, gearset and complete machinery manufacture, own-account goods sales, and unverified or out-of-scope applications including automotive, aviation, defense and weapon applications. Separately contracted metal treatment and general machining have separate CPC entries. This PCR covers retrospective foreground accounting. [unsd-cpc3-2025; unsd-isic4-2814]

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.manufacturing-services-on-physical-inputs-owned-by-others.bearing-gear-gearing-and-driving-element-manufacturing-services |
| classification_refs | CPC 3.0 Bearing, gear, gearing and driving element manufacturing services, narrower. See the manifest and canonical mapping for the acceptance decision. |
| covered_products | Separately paid tooth finishing of one declared type and revision of new customer-owned external cylindrical carbon-steel spur gear for civilian stationary machinery through first conforming factory release. |
| excluded_products | Blank manufacture, generic or unfinished machining, independent treatment or inspection, used-gear repair, gearing assemblies or machinery, provider-owned goods sales and out-of-scope applications. |
| representative_product | Service for first release of one new external cylindrical carbon-steel spur gear for a conventional stationary machine tool, made from its owner's prepared blank. |
| production_route | Site receipt and stock traceability, attributable workshop conversion and finishing, inspection, any included protection, and signed first release. |
| market_state | Completed, separately charged contract manufacturing service with the accepted, customer-owned article available for authorized return at the workshop gate. |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Complete the contracted tooth-finishing service for an owner-supplied blank through first conforming release of its identified spur gear. |
| How much | One service for one unique accepted finished spur gear. Count each once, including an initially rejected item that subsequently passes within the same job. |
| How well | Use the declared order, part revision and customer-authorized acceptance record. Retain inspection coverage, instrument verification, actual disposition and release signature. Record the acceptance decision and reference the governing document. [fcg-cut-teeth; commercial-gear-spur] |
| How long or cycle | One item history within the matched cohort, from first attributable receipt through first signed, conforming workshop release, including all attributable attempts before release. |
| reference_flow_link | spur_gear_service |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Contract tooth-manufacturing service for a first-accepted customer-owned steel spur gear |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | item |
| Required qualifiers | Contractor site and reporting period; customer title evidence for blank and released article; order and separate service fee record; part family and revision; carbon-steel grade and prepared blank state; declared civil stationary application; documented workshop route and first acceptance gate; unique release item or traceable released sublot counts; disposition of rework and rejected or open work; supply and residual boundary; data coverage and attribution |

The item measures a completed service event. The gear article has a separate physical transfer entry. If the owner model already includes steel and blank formation, retain the documented owner transfer in the service ledger and count its upstream burdens through the owner model only. A compatible native service product flow remains unresolved.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| reference_count | reference product | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` | item | Count one unique, fully accepted, documented first release per physical gear. Reconcile partial releases and retain the first valid record even when a release or shipment is reissued. |
| normalization | all inventory rows | Declared row property | Declared row unit per reference flow | For the same site, part family and revision, route and release cohort, divide attributed amounts once by the positive count of unique first-accepted gears. Preserve actual masses and invoice units independently. |
| steel_basis | incoming and outgoing steel and chips | Mass | kg | Use the same net steel basis before and after, excluding packaging, fixtures and liquid on articles and chips. Retain gross and tare, scale identity and any evidence-backed correction for liquid or contamination. |
| electricity_basis | lv_electricity | Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` | MJ | Preserve primary kWh readings and use 1 kWh = 3.6 MJ. Apply the selected flow only to the matched end-use supply boundary and reconcile meter intervals before conversion. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Traceable new prepared carbon-steel blanks in site custody under an independently priced order with verified owner title and known incoming state. |
| starting_condition_role | foreground_boundary |
| product_classification_scope | Narrow contract service ending at verified release of an identified finished steel spur gear for a declared civilian stationary machine. |
| recursive_input_rule | Track the principal's prepared blank as an owner-material transfer upstream. Keep the same article and its accumulated attempts in the existing job history through internal moves and rework. A separate production order has its own verified scope and linkage. |
| upstream_dataset_requirement | Reuse the owner's documented steel and blank-preparation inventories and separately link transport in the broader gear model. Link site-specific supply and actual external treatment at their recorded interfaces. Reconcile all links so the same owner material, supply, transport or treatment burden is counted once. |
| disclosure | State custody and release points, service and material linkage, site and reporting window, active and support operations, checks and metering coverage, rework and stock treatment, residual ownership and disposition, and all exclusions. |

| rule_id | Applies to | rule | source_ids |
| --- | --- | --- | --- |
| b_order | qualifying service | Match the customer-owned blanks and released articles to a prior independently priced contract, receipt and eventual service invoice. Require continuing third-party title and evidence of a distinct service fee. Treat authorized custody of the gear as part of the service boundary. | unsd-cpc3-2025; fcg-cto-brochure-2021 |
| b_workshop | spur_finishing | Include onsite receipt and staging, attributable conversion and integral finishing, inspections and repeats, relevant extraction and other attributable support, plus release preparation and any protection applied before the signed gate. Exclude inbound and outbound freight, post-release storage, separately contracted treatment, installation and use. | fcg-cut-teeth; fcg-cto-brochure-2021; commercial-gear-spur |
| b_cohort | matched release cohort | Define a cohort by one site, part family and revision, route and release reporting window. Trace its history back to receipt, including earlier-period burdens of released items and closed attributable rejects. Carry open work and its burdens forward with linked identifiers, and avoid charging it to the released cohort. | fcg-cto-brochure-2021; fcg-wip-2024; ec-pef-2021 |
| b_residuals | actual releases and residuals | Identify where each material crosses the site boundary. Distinguish internal reuse, custody returns, intercepted waste, treatment transfers and direct environmental releases. Capture actual individual substances and receiving compartments if measured or otherwise defensibly quantified. Treat an unmeasured applicable release as a data gap and keep utilities' upstream emissions in their linked supply models. | epa-metal-products-2003; ec-pef-2021 |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| spur_finishing | Customer-owned spur gear workshop finishing and release | required | One independently paid workshop service through first conforming release; activity and meter records distinguish work, inspection and attributable support. | foreground | spur_gear_service |

### Process: Customer-owned spur gear workshop finishing and release (`spur_finishing`)

#### Inputs

##### Product flows

###### Prepared steel blank for machining (`owner_blank`)

Record the original receipt of each owner-supplied prepared blank. Establish its lot, carbon-steel grade and net mass. Do not re-enter a blank on a later internal transfer.

- Selected flow: Prepared steel blank for machining `a511bdc0-a8ac-443f-8dab-fc185d29aec3`
- Flow property / unit: Mass / kg
- Amount rule: Attributable cohort exchange amount divided by Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol: `cp_steel`
- Sources: fcg-cto-brochure-2021

###### Electricity, alternating current (low voltage, <1 kV end-use supply) (`lv_electricity`)

Use this flow when purchases match the low-voltage end-use supply defined by the dataset. Include attributable metered load without counting internal transmission twice. Use a separate verified flow for other actual supply boundaries.

- Selected flow: Electricity, alternating current (low voltage, <1 kV end-use supply) `0e7a3092-5262-5f04-9ed7-a97cb9806b75`
- Flow property / unit: Net calorific value / MJ
- Amount rule: Attributable cohort exchange amount divided by Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol: `cp_power`
- Sources: ec-pef-2021

###### Tap Water (`tap_water`)

Use when municipal tap water is actually supplied as make-up. Record new external water crossing the boundary. Keep recirculated water inside the workshop and use a separate verified flow for other sources.

- Selected flow: Tap Water `e5fef5ef-cb14-4e50-b037-cbf93e30b87c`
- Flow property / unit: Mass / kg
- Amount rule: Attributable cohort exchange amount divided by Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol: `cp_water`
- Sources: epa-metal-products-2003

###### Water-miscible cutting-fluid concentrate (`fluid_concentrate`)

Use only where this identified as-supplied formulation is consumed. Reconcile stock, returns and additions. Keep in-use mixture and other formulations on their own recorded basis.

- Selected flow: Water-miscible cutting-fluid concentrate
- Flow property / unit: Mass / kg
- Amount rule: Attributable cohort exchange amount divided by Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: epa-metal-products-2003

###### High-speed steel gear-cutting tool (`cutting_tool_steel`)

Record the attributable consumed share of this named tool only where the actual route uses it. Use verified stock issues, returns and service-life records. Identify other tool materials or abrasives in separate exchanges if present.

- Selected flow: High-speed steel gear-cutting tool
- Flow property / unit: Mass / kg
- Amount rule: Attributable cohort exchange amount divided by Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: fcg-cto-brochure-2021

###### Corrugated fibreboard box (`corrugated_box`)

Record the mass of new boxes used before signed release when evidenced. Track reusable owner packaging by its actual use and returns. Add separate rows for other protection materials.

- Selected flow: Corrugated fibreboard box
- Flow property / unit: Mass / kg
- Amount rule: Attributable cohort exchange amount divided by Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: fcg-cto-brochure-2021

#### Outputs

##### Product flows

###### Contract tooth-manufacturing service for a first-accepted customer-owned steel spur gear (`spur_gear_service`)

One service is recorded per unique factory-released gear. An invoice or shipment line alone is insufficient to establish first release.

- Selected flow: Contract tooth-manufacturing service for a first-accepted customer-owned steel spur gear
- Flow property / unit: Number of items / item
- Amount rule: 1 item
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: unsd-cpc3-2025; fcg-cut-teeth; commercial-gear-spur

###### Released external cylindrical carbon-steel spur gear (`accepted_gear`)

Record the measured net steel mass of the accepted article available for return. Tie its identification and count to the same signed release as the service.

- Selected flow: Released external cylindrical carbon-steel spur gear
- Flow property / unit: Mass / kg
- Amount rule: Attributable cohort exchange amount divided by Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: unsd-cpc3-2025; commercial-gear-spur

###### Prepared steel blank for machining (`unused_blank`)

Record the unused prepared blank returned unchanged to the owner. Link it to the original issue and keep it out of the accepted service count.

- Selected flow: Prepared steel blank for machining `a511bdc0-a8ac-443f-8dab-fc185d29aec3`
- Flow property / unit: Mass / kg
- Amount rule: Attributable cohort exchange amount divided by Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol: `cp_unused`
- Sources: fcg-cto-brochure-2021

###### Rejected carbon-steel spur gear returned to its owner (`rejected_gear_return`)

Record returned rejected pieces in their documented condition for owner evaluation. Use the waste outlet if the actual disposition is discard. Neither case adds a service unit.

- Selected flow: Rejected carbon-steel spur gear returned to its owner
- Flow property / unit: Mass / kg
- Amount rule: Attributable cohort exchange amount divided by Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: unsd-cpc3-2025; fcg-cut-teeth

##### Waste flows

###### Steel chips (`steel_chips_recycled`)

Use for segregated machining chips actually transferred as waste for recycling. Record the net as-transferred mass and documented liquid carryover separately from dry steel content. Use a separate verified exchange when a contaminated chip stream has another actual destination.

- Selected flow: Steel chips `b3da8cf4-e443-449d-aa6a-860bc8b21fb8`
- Flow property / unit: Mass / kg
- Amount rule: Attributable cohort exchange amount divided by Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol: `cp_chips`
- Sources: epa-metal-products-2003

###### Discarded carbon-steel spur-gear workpiece (`discarded_workpiece`)

Record whole scrapped workpieces directed to documented waste treatment. Exclude their mass from accepted and rejected physical returns and keep separate from chips.

- Selected flow: Discarded carbon-steel spur-gear workpiece
- Flow property / unit: Mass / kg
- Amount rule: Attributable cohort exchange amount divided by Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: ec-pef-2021

###### Waste metalworking fluid (`spent_fluid`)

Use for untreated spent cutting fluid sent offsite for further handling. Record the net mass of the waste in the condition handed over and the actual treatment destination. Reconcile carried liquid with chip and waste ledgers.

- Selected flow: Waste metalworking fluid `bf97f4ae-2c9f-4d3e-be86-911597e353aa`
- Flow property / unit: Mass / kg
- Amount rule: Attributable cohort exchange amount divided by Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol: `cp_spent_fluid`
- Sources: epa-metal-products-2003

###### Separately transferred machining mist condensate (`captured_cutting_fluid_condensate`)

Use only for a separate actual waste transfer of condensate or liquid drained from the documented cutter or finisher extraction system. Reused fluid stays in the internal ledger. Condensate blended into the spent-fluid shipment follows that shipment once.

- Selected flow: Separately transferred machining mist condensate
- Flow property / unit: Mass / kg
- Amount rule: Divide measured or otherwise verified attributable mass for the same cohort by positive Q.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: niosh-machining-mist-2000; epa-metal-products-2003

##### Elementary flows

###### Mineral oil fraction of metalworking mist to outdoor air (`air_mineral_oil_mist`)

Use only for an identified actual mineral-oil fraction of a cutting or finishing aerosol with chemically compatible final environmental evidence. Keep total mist, water and other formulation constituents on their actual analytical bases.

- Selected flow: Mineral oil fraction of metalworking mist to outdoor air
- Flow property / unit: Mass / kg
- Amount rule: Divide measured or otherwise verified attributable mass for the same cohort by positive Q.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: niosh-machining-mist-2000; niosh-mineral-oil-mist-method

###### Machining particulate iron to outdoor air, as Fe (`air_machining_particulate_iron`)

Record particulate Fe as Fe only if the actual gear operation and final environmental measurement or validated species estimate establish the matching fraction. Keep chips, captured material and any specifically identified compound on separate documented bases.

- Selected flow: Machining particulate iron to outdoor air, as Fe
- Flow property / unit: Mass / kg
- Amount rule: Divide measured or otherwise verified attributable mass for the same cohort by positive Q.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: niosh-steel-grinding-evaluation

The named rows identify frequently relevant exchanges and their conditions. Add one distinct row for each other observed material, utility, residual or elementary flow. For example, track an outsourced wastewater treatment transfer independently from direct emissions and independently from the spent-fluid row. Preserve the exact environmental receiving compartment, substance and amount basis for any applicable direct emission. Document evidenced absence and unresolved data separately. Public route and sector evidence supplies no defensible electricity, consumables, yield or waste ranges for this cohort. Use site records and preserve their uncertainty. [epa-metal-products-2003; ec-pef-2021]

## 7. Allocation and Co-product Handling

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| a_direct | exclusive and shared activities | Assign dedicated measurements to their jobs directly. Partition meters and time intervals into mutually exclusive loads before allocation. Where shared loads remain, use a physically relevant recorded driver that reflects the measured load, such as equipment-state-specific occupancy with observed load variation. Share the full measured pool over all beneficiaries in the same interval, including unrelated jobs. Reconcile allocated, exclusive and unassigned amounts to the meter and retain the reason and uncertainty for the unassigned part. | ec-pef-2021 |
| a_material | owner material and residuals | Track accepted and other owner material returns physically and retain the service as the sole quantitative reference. Record the actual residual owner, any recorded proceeds and the treatment or reuse route separately. Treat discards as waste transfers, including documented waste sent to recycling. A recovered output with a documented independent product function requires a declared and justified multifunctionality treatment in the linked model. Keep substitution credits out of the measured service inventory and prevent duplicate treatment or credit across the owner and contractor models. | unsd-cpc3-2025; epa-metal-products-2003; ec-pef-2021 |
| a_rework | attempts, rejects and work in process | Keep all attempts and reinspection tied to their physical item or traceable sublot through acceptance. Include irrecoverable rejects tied to the same closed eligible cohort and disclose those without an eligible allocation group separately. Carry work in process forward with its burdens until disposition. Invoice value and nominal production counts do not set physical burden shares. | fcg-wip-2024; ec-pef-2021 |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_order_release | spur_finishing | Service eligibility and unique first acceptance | Contract, custody and inspection release ledger | Order ID, separately priced line and invoice, title term and custody record, part ID and revision, civil application, blank lot, unique item or sublot and quantity, contract criteria reference, result, disposition, signature and release date | Join the actual contract, custody, inspection, reinspection, authorized release and billing records. Resolve partial releases and duplicate event keys before counting. | item | Each receipt and release event | Full job history through the reporting window's first accepted releases and documented dispositions | Declared contracting site and eligible jobs | Count each unique first acceptance once to form Q | Signed release and authentic title, order and invoice records linked to billable work |
| cp_steel | spur_finishing | Owner blank and steel reconciliation | Lot genealogy and scale record | Order, blank lot and grade, original receipt and issued quantities, item or sublot IDs, opening and closing work, net accepted and returned steel weights, whole-piece scrap, separate chip steel weight, gross, tare and scale ID | Weigh or retrieve linked calibrated readings for every steel stock movement and residual. Check packing, adhered liquids and retained samples against the same basis. Record terminal rejects, and trace opening and closing work by key. Compare measured stock, receipt, returns, accepted steel, closed rejects and waste. Divide attributable material quantities by Q only after reconciliation. | kg and item | Each receipt, issue, return, disposition or measurement interval | Full cohort histories and stock boundaries for all contributing periods | Declared site receiving, production, inspection and physical return points | Per reference flow | Calibrated scale trace, both custody directions, tagged stock and reject records |
| cp_power | spur_finishing | Direct and shared electricity | Meter readings and attributable load records | Supply interface, meter ID and feeder hierarchy, time stamps, beginning and end readings, job and support activity, physically relevant driver by job, loads and coverage | Join meter intervals to actual jobs and separate measured exclusive loads from shared support. Reconcile meter parent and submeter hierarchies and preserve setup, repeat and inspection consumption. Sum disjoint attributable electricity, convert to MJ and divide by Q | kWh, converted to MJ | Each metered or attributable interval | Same full histories as Q, with opening and closing work separated | Declared line, inspection equipment, utility feeders and attributable support | Per reference flow | Calibrated or verified meter, intervals, upstream totals and archived allocation evidence |
| cp_water | spur_finishing | Municipal make-up water | Meter or container measurement | Supply identity, metered volume or container net mass, time, job and observed water density if converting, external make-up and reuse | Use calibrated measurements and verify the physical supply. Convert a metered volume only with a matching measured or documented density and retain the raw value. Sum attributable new water mass and divide by Q | kg | Each meter interval or issue | Same full histories as Q | Declared supply and shop line | Per reference flow | Meter or weigh record, density basis when used, proof of supply |
| cp_consumables | spur_finishing | Fluids, tooling and other input materials | Issue log and attributable stock reconciliation | Identified item, supplier and formulation or material, issue and return mass, opening and closing stock, recorded use or replacement, job link | Separate each as-supplied material and verify job use from stock movements. For shared stock, use measured issues or a documented physical service share with actual replacement or usage records. | kg | Each issue, return or stock reconciliation interval | Same full histories as Q | Declared line, fluid stock, tooling and release packing | Sum each actual material quantity separately, reconcile shared use, and divide each by Q | Purchase and stock records, formulation identity, usage and shared-stock evidence |
| cp_unused | spur_finishing | Original blank return | Custody return and weighing record | Linked blank lot and issue, destination, count, gross, tare and net mass | Join original issue to the acknowledged unchanged return and use calibrated weighing records. Sum net unused blank mass in the cohort and divide by Q | kg | Each return | Same full histories as Q | Declared return gate | Per reference flow | Matching issue and return receipt and weighing evidence |
| cp_chips | spur_finishing | Steel chips sent as waste for recycling | Container ledger and recycler handover | Lot or machine interval, container ID, net shipment weight, carryover fluid and dry steel basis, stock movements, custody and recycler receipt | Trace segregated chip pots to the producing interval and receiver. Weigh each container without tare and determine the dry steel and liquid split by measured or evidenced means. Attribute supported net transfer mass and dry steel quantities to their matched cohort, using the dry figure only for steel balance. Divide exchange quantity by Q. | kg | Each container change and handover | Same full histories as Q with residue stock matched at the period ends | Declared site chip segregation and waste dispatch | Per reference flow | Scale and stock records, segregation proof, recycler acceptance and treatment evidence |
| cp_spent_fluid | spur_finishing | Untreated spent metalworking fluid | Fluid ledger and waste handover | Fluid identity, stock movements, net waste weight, container ID, interval, job, chip carryover, receiver and treatment route | Reconcile removals and shipments against opening and closing levels. Use measured amounts and align mixed or shared collections with the same physical drivers and time windows as their jobs. Sum attributable net as-transferred waste and divide by Q | kg | Each relevant removal, stock check and dispatch | Same full histories as Q with residue stock matched at the period ends | Declared site fluid collection and waste dispatch | Per reference flow | Scale record, stock ledger, waste receipt and evidenced destination |
| cp_machining_fume | spur_finishing | Cutting and finishing fluid and aerosol fate | Job, machine, fluid, outlet and transfer records | actual operation, machine, job and interval, dry or wet mode and formulation, fluid issue or reuse, chip carryover, condensate or media, managed transfer, recirculation and outdoor path, control, species and particle fraction, paired concentration and gas volume, reference conditions and detection limit | Match actual cutting and finishing separately to controlled or fugitive final outlets. Verify fluid reuse, removal of media or condensate, atmospheric coverage and shared attribution. | kg, mg/m3, m3 | Each machining mode and actual capture or transfer interval | Same histories as Q including linked maintenance windows | Actual in-gate cutting and finishing, control and final outlets | Disjoint reuse, managed waste and atmospheric coverage with gaps | Machine, fluid, flow-path and cohort records and actual outlet sampling |
| cp_other_outlets | spur_finishing | Other site releases, physical returns and waste outlets | Custody records, outlet monitoring and disposal manifests | Item or substance identity, unit and amount, condition, direct compartment or receiver, date, sampling and coverage, net or as-transferred basis | Reconcile returns and whole-piece scrap with the corresponding job. For each other waste or direct release, use outlet-specific monitoring or a validated material balance and retain a distinct record of its destination and boundary. | Actual recorded unit by distinct exchange | Each transfer or monitored interval | Same full histories as Q | Declared site and applicable outlets | Sum each attributable outlet independently and divide each measured or otherwise supported exchange by Q | Receiver or monitoring records, sampling and quantification scope, and explicit gaps |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| calc_q | spur_gear_service | Q is the positive sum of distinct qualifying first release counts after reconciling one item or nonoverlapping traceable sublot to each release. Repeat inspection or return paperwork and terminal rejects do not add counts. With no eligible acceptance, retain the actual records without forming an intensity. | cp_order_release; cp_steel | Q, unique accepted items | fcg-cto-brochure-2021; commercial-gear-spur |
| calc_allocate | attributable shared utilities and consumables | For each interval, the attributable share of a measured shared pool is the pool quantity times the job's measured physical driver divided by the sum of driver amounts for all benefiting jobs. Confirm positive driver total, complete coverage and disjoint loads before using the allocation. Keep unsupported shares as gaps. | cp_power; cp_water; cp_consumables | Attributed exchange amounts and unassigned share by interval | ec-pef-2021 |
| calc_power | lv_electricity | Sum disjoint directly measured and physically allocated electricity kWh for the matched cohort. Multiply by 3.6 to convert the cohort total to MJ before normalization. | cp_power; calc_allocate | Electricity burden in MJ for normalization | |
| calc_balance | steel inputs, returns, rejects and chips | Compare opening steel plus net receipts against closing steel, net accepted steel, unchanged blank returns, rejected returns, whole-piece scrap, measured dry chip steel and any other verified steel outlets. Retain the signed difference and its measurement uncertainty. Resolve material differences by investigating records, keeping any residual unexplained amount visible. Do not infer a chip shipment or count from that difference. | cp_steel; cp_unused; cp_chips; cp_other_outlets | Reconciled steel movements and disclosed difference | epa-metal-products-2003; ec-pef-2021 |
| calc_fluid_and_air_fates | Actual cutting and finishing mist, particulate and capture | Reconcile actual wet or dry regime and fluid grade with net makeup, recirculation and stock, chip carryover, spent liquid, capture and final release. Use matched final-outlet species mass or concentration times net discharged volume on the same interval and conditions converted to kg. Any estimate must match actual operation, material, particle fraction, control and outdoor coverage. Indoor exposure, total mist, captured mass and steel balance differences do not establish a particular outdoor release. Count actual net captured waste transfer once. Material retained by media or in a combined spent-fluid transfer is part of that same waste. Reconcile total particulate and constituent coverage, and retain unresolved amounts and uncovered periods. | cp_machining_fume; cp_consumables; cp_chips; cp_spent_fluid; cp_other_outlets; calc_allocate | Attributable fluid and species fates, emitted mass and gaps | niosh-machining-mist-2000; niosh-steel-grinding-evaluation; niosh-mineral-oil-mist-method; epa-metal-products-2003 |
| calc_normalize | all inventory rows | Report 1 item for the reference service. Divide each other attributable exchange amount for the same cohort by Q. Numerator units remain those of each reported exchange. Retain raw quantities and the accepted count for reconstruction. | calc_q; calc_allocate; calc_power; calc_balance; calc_fluid_and_air_fates; all applicable collection ledgers | One reference service and attributable exchanges per reference flow | ec-pef-2021 |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_eligibility | qualifying service | Show continuous customer title, separately billed service, the civil application and the first accepted factory release of a finished gear matching the order. A shipment or bill alone establishes no eligible acceptance. | Order, custody, item and invoice records with signed release and inspection trace |
| dq_cohort | denominator and all attributed burdens | Match part revision, site, route, reporting window and complete work history. Quantify coverage of meter, release, stock, rework and residual records. Resolve repeat records and disclose unmatched records and period carryover. | Cohort join, interval list, work-in-process log and cross-period roll-forward |
| dq_trace | weight and electricity | Preserve nonoverlapping measured electricity and the supply boundary. Preserve scale and weighing-state trace for the stock and every outgoing material. Publish the basis, uncertainty and handling of unresolved amounts for each material balance. | Meter hierarchy, scale checks, steel ledger, liquid carryover records and reconciliation |
| dq_streams | applicable materials and outlets | State exchange specific identity, supplier or receiver, unit and evidence for each form and destination. Distinguish measured, physically allocated, credibly absent, applicable but unresolved, and outside gate. Quantify material gaps when evidence allows and retain them explicitly when it does not. | Inventory, substance records, waste custody and release monitoring, and coverage statement |

## 9. Validation Rules

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| v_applicability | service boundary | Require traceable order and receipt, distinct service fee, retained title, a named conventional civilian stationary-machine application and a conforming release of a completely formed identified spur gear. Hold an ambiguous gate, owner or application unresolved. | unsd-cpc3-2025; unsd-isic4-2814; fcg-cto-brochure-2021; commercial-gear-spur |
| v_reference | spur_gear_service | Verify exactly one count-based service reference. Reconstruct Q from unique accepted items or disjoint sublots, including the split of accepted, rejected and open status. Reject denominators based on attempted pieces, inspection events, shipping count alone, invoice value or whole gear mass. | fcg-cut-teeth; commercial-gear-spur |
| v_join | foreground quantities | Require all applicable quantities to share the declared eligibility and attribution basis. Check scales, liquid carryover, meters and meter overlap, rework, open work and steel reconciliation. Flag any unsupported gap or allocation under the disclosed uncertainty and tolerance. | epa-metal-products-2003; ec-pef-2021 |
| v_exchanges | exchanges and downstream linking | Check one identity, flow type, unit and destination per exchange, with any unresolved flows visible. Verify owner returns and separate external treatments, avoid double-counted material and utility supply, and check direct releases against actual pathways. A dataset with material unresolved identity or measurement gaps cannot claim validated complete inventory. | epa-metal-products-2003; ec-pef-2021 |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Site-specific gate-to-gate foreground service inventory with linked owner material transfers and one accepted service reference. |
| downstream_use | Link the measured workshop service to its owner-supplied blank and received gear in a broader manufacturing model. Connect actual supply and treatment inventories once at their stated boundaries. |
| allowed_use | Documented environmental inventory of eligible completed workshop service for a matched civilian stationary machinery gear cohort. |
| excluded_use | Product footprint of a whole gear or machine, generic per-piece factor across unmatched part families or routes, design or machining guidance, or evidence of product certification or operating performance. |
| required_metadata | Contractor site and period, owner title, fee and order evidence, part and route, final accepted state, normalization count, material ownership and outlet links. |
| required_quality_disclosure | Coverage, source geography, measurement units and scope, attribution evidence and uncertainty, balance differences, open work, nonconformities, direct-release coverage and any unresolved flow identity. |
| update_trigger | Change in part family or revision, accepted state, title or fee structure, route or site, material supply, utility boundary, or residual disposition affecting the inventory. |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-2025 | official_guidance | [UNSD, CPC 3.0 Explanatory Notes, 30 June 2025, pp. 473, 481 and 483](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=473) | Division 88 title and fee criteria, separately classified general machining and metal treatment, and gear manufacturing service subclass. |
| unsd-cpc3-gear-goods | official_guidance | [UNSD, CPC 3.0 group 433 and classes 4332 and 4333](https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/433) | Identify the physical gear and parts family independently of the delivered service. |
| unsd-isic4-2814 | official_guidance | [UNSD, ISIC Rev. 4 class 2814](https://unstats.un.org/unsd/classifications/Econ/Detail/EN/27/2814) | Independent scope for manufacture of gears and gearing and distinction from identifiable vehicle and aircraft assemblies. |
| fcg-cut-teeth | literature | [Forest City Gear, Cut Teeth Only Gear Manufacturing](https://forestcitygear.com/cut-teeth-only/) | Actual customer-supplied blank route, spur gear capability and inspection and return. |
| fcg-cto-brochure-2021 | literature | [Forest City Gear, company brochure, Cut Teeth Only sequence](https://forestcitygear.com/wp-content/uploads/2022/06/FCG_Brochure_2021.pdf) | Quotation, purchase order, customer blank intake, workshop stages and outgoing inspection. |
| fcg-wip-2024 | literature | [Forest City Gear, warehouse announcement, 22 October 2024](https://forestcitygear.com/forest-city-gear-breaks-ground-on-new-warehouse/) | Confirms ongoing custody and tracking relevance of in-process items and releases. |
| commercial-gear-spur | literature | [Commercial Gear & Sprocket, Custom Spur Gears](https://commercialgear.com/products/spur-gears/) | Independent supplier evidence for customer-supplied spur gear blanks, completed industrial gears and inspection. |
| epa-metal-products-2003 | official_guidance | [US EPA, Metal Products and Machinery Effluent Guidelines Technical Development Document, 2003, section 4.2.2.1](https://www.epa.gov/sites/default/files/2015-11/documents/mp-m_dd_2003.pdf) | Sector evidence for machining chips and metalworking fluid and wastewater sources, without route-specific factors. |
| niosh-machining-mist-2000 | literature | [NIOSH, Mist Generation at a Machining Center, 2000](https://stacks.cdc.gov/view/cdc/198373), Machining Operation | Experimental dependence of soluble-fluid mist on operation and exhaust. It supplies no qualifying job or outdoor emission mass. |
| niosh-steel-grinding-evaluation | literature | [NIOSH, Grinding particulate and metal constituents, HHE 84-102-1653](https://www.cdc.gov/niosh/hhe/reports/pdfs/84-102-1653.pdf#page=6), §IV.B.1 | Distinguishes grinding particulate and actual workpiece or abrasive constituents. Verify actual operation and receiving path. |
| niosh-mineral-oil-mist-method | official_guidance | [NIOSH Mineral Oil Mist Method 5026](https://www.cdc.gov/niosh/docs/2003-154/pdfs/5026.pdf), Applicability and Interferences | Chemical measurement basis only for compatible oil. Room samples and incompatible fluid formulations cannot supply a final outlet quantity. |
| ec-pef-2021 | method_factor | [European Commission Recommendation (EU) 2021/2279, Annex I, sections 4.4 to 4.6](https://eur-lex.europa.eu/eli/reco/2021/2279/oj/eng) | Use of primary data and physical attribution of shared inventory. |
