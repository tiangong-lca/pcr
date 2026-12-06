---
pcr_id: pcr.community-social-and-personal-services.sewage-and-waste-collection-treatment-and-disposal-and-other-environmen-da21c207.hazardous-waste-preparation-consolidation-and-storage-services
language: en-US
status: candidate
sync_with: pcr.zh-CN.md
---

# Facility holding and consolidation of spent vehicle lead-acid batteries

## 1. Scope and Applicability

Apply to a paid, identifiable facility service for temporary custody and consolidation of already closed, intact conventional end-of-life vehicle lead-acid batteries documented as a hazardous waste stream under the applicable regime. The operator accepts qualifying batteries at one declared facility gate, accounts for the intact units in its custody, and completes the service with the first verified outbound handoff of the same waste to an authorized recipient or carrier at the facility. Consolidation means bringing intact accepted lots together for dispatch while retaining lot traceability. The service route leaves the batteries closed and unchanged.

The UNSD explanatory notes include hazardous-waste consolidation, temporary storage and transfer stations. The Columbia County, Oregon, tariff identifies a charge for vehicle lead-acid battery acceptance, its battery program describes interim custody before recycling, and its transfer-station procurement describes site operations, weighing and fees. These records show actual fee-bearing access and the operator's facility context. They do not disclose a separately priced holding stage, a completed vehicle-battery lot or its metered resources. The Environment Agency permit for Grange Mill Lane shows an independently documented hazardous waste receipt-to-transfer activity with no treatment or repackaging and an accepted lead-battery waste stream. It does not prove a commercial charge or observed throughput. Oregon's rules distinguish receipt or storage for recovery from disposal and distinguish waste routes from retail take-back. Each study requires its own fee attribution, site and lot evidence. A household exemption or battery-reclamation route qualifies only if records still identify the specific hazardous stream under the site’s governing system. The county fee establishes no hazardous classification, and the UK permit applies to its own authorized activity.

Exclude generator-side storage, upstream collection and haulage, after-dispatch road legs, standalone brokerage, trade-in or buying batteries, reusable or new batteries, nonhazardous streams, mixed chemistries, damaged or open batteries at intake, whole-vehicle dismantling, opening or breaking batteries, treatment, material recovery and disposal. Waste ownership and physical custody can transfer at different times. Record both as evidenced by contracts and handoff records. The facility supplies a service, and the batteries retain their waste status at outbound transfer.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.community-social-and-personal-services.sewage-and-waste-collection-treatment-and-disposal-and-other-environmen-da21c207.hazardous-waste-preparation-consolidation-and-storage-services |
| classification_refs | See the single narrower hazardous waste preparation, consolidation and storage reference in the manifest. |
| covered_products | Identifiable paid facility holding and consolidation of closed, intact conventional hazardous end-of-life vehicle lead-acid batteries with verified first outbound transfer |
| excluded_products | Collection, post-dispatch haulage, storage at the generator, battery trading, nonhazardous streams, deconstruction, treatment, recovery and disposal |
| representative_product | Completed holding and consolidation service for one kg of verified net qualifying batteries loaded and handed over |
| production_route | Accepted gate entry, traceable temporary custody of intact qualifying units, consolidation without transforming the units, and documented outbound custody transfer |
| market_state | Site-delivered service for the completed part of a reconciled cohort, with a separately evidenced paid scope |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Completed facility holding and consolidation service for intact spent vehicle lead-acid batteries |
| How much | 1 kg of directly weighed net qualifying waste loaded for verified first outbound transfer |
| How well | Accepted waste identity, intake and stock lineage, scale net weight, dispatch and transfer of custody agree for the completed cohort |
| How long or cycle | From accepted facility gate entry through first verified outbound handoff, with the stock at both limits of the reporting period reconciled |
| reference_flow_link | `completed_holding_service` |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Verified completed vehicle lead-acid battery holding and consolidation service |
| Reference flow property | Mass `93a60a56-a3c8-11da-a746-0800200b9a66` |
| Reference unit group | Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` |
| Reference unit | kg |
| Required qualifiers | Facility and jurisdiction; operator and paying party with paid scope; declared cohort and reporting dates; qualifying chemistry and waste determination with intact end-of-life state; intake gate and IDs for opening and closing inventory; matching net scale and tare records; signed outbound record and first authorized custodian; waste title and downstream responsibility; excluded events and rework with unresolved differences |

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| `reference_mass` | reference product | Mass `93a60a56-a3c8-11da-a746-0800200b9a66` | kg | Sum the directly weighed net qualifying batteries loaded onto the same verified outbound transfers in the reconciled cohort. Use a documented scale net or measured gross mass less measured tare, matching the load and excluding any non-battery material. For shared loads require a separate directly measured qualifying portion. Battery counts, fees, container capacities and assumed weights cannot establish the reference. |
| `stock_mass` | intake and inventory | Mass `93a60a56-a3c8-11da-a746-0800200b9a66` | kg | At both cutoffs count intact units and retained exception stock separately by traceable lot and substantiate their net mass from the same weighed-state record or contemporaneous direct weighing. Use measured intake net mass on that same basis. Retain original units, conversion, scale ID, tare record, rounding and uncertainty. |
| `meter_basis` | site electricity | Energy | kWh | Keep matched meter interval, site, meter coverage, units and observed readings. Use separate activity records to support any attribution of shared use. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | A separately identified lot of discarded, intact closed conventional vehicle lead-acid batteries, shown by site records to qualify as a hazardous waste stream, at signed acceptance into the declared facility's custody. |
| starting_condition_role | Waste enters as a material transfer. Prior battery production, use, discard, collection and inbound transport are outside the service. |
| product_classification_scope | Identifiable paid facility holding and consolidation through documented first authorized outbound custody, including attributable in-facility movement and loading. |
| recursive_input_rule | For subcontracted gate or holding activity at the facility, identify the task and contract scope. Count compatible purchased-service inventory or the subcontractor resources disaggregated into this inventory once. |
| upstream_dataset_requirement | Match each actual supplied product or purchased service to a compatible upstream inventory by identity, unit, geography, period and task scope. Identify downstream ownership at first custody and link further movement or treatment outside this foreground. |
| disclosure | Declare site, paid scope, accepted input state, intake and stock lineage, outbound gate and custodian, legal title and custody distinctions, and actual or unverified downstream destination. Record exceptions, exclusions and meter coverage. |

### Boundary Rules

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `eligible_paid_stage` | battery_holding_transfer | Require a contract, operator schedule, order or invoice that identifies a paid holding and consolidation stage. For bundled services require a documented non-overlapping allocation of the paid scope and independent site activity evidence. A bundled gate charge or regulated facility status alone cannot establish either stage attribution or the hazardous classification of the lot. | unsd-cpc-30-notes; columbia-transfer-fees; columbia-transfer-rfp-2025; oregon-ors-459; oregon-deq-waste-batteries |
| `gate_cutoffs` | battery_holding_transfer | Include accepted gate activities, attributable custody, intact-lot consolidation, in-facility movement and loading, record reconciliation and the authorized first outbound handoff. Exclude pre-acceptance collection and producer storage, downstream transportation and processing, and any battery purchase or sorting and treatment transaction. | unsd-cpc-30-notes; columbia-battery-program-2026; ea-grange-mill-ar8-2026; oregon-ors-459 |
| `failed_and_residual_scope` | battery_holding_transfer | Keep attributable attempts, rejected dispatches and repeated internal moves in the resource ledger. Intake refusals remain outside the accepted stock. After acceptance, isolate newly nonqualifying units and any measured residuals in accounting records and track their actual separate fate. An unexplained stock difference is neither a waste output nor a direct emission. | ea-grange-mill-ar8-2026; jrc-ilcd-inventory-2010 |
| `in_custody_electrolyte_exception` | Incidental leakage after intact acceptance | Keep any in-custody breakage, contained leak or verified environmental escape linked to the original accepted lot. This exception covers documented containment, retained waste and actual first handoff only. Deliberate draining, opening, neutralization as treatment and after-dispatch processing lie outside the service. A closed, unchanged battery remains the qualifying dispatch. | ea-grange-mill-ar8-2026; ea-battery-damage-exceptions; ea-battery-storage; ea-battery-chemistry |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| battery_holding_transfer | Facility holding, consolidation and first outbound transfer | required | Verified paid scope and acceptance-to-transfer records for the intact qualifying cohort | Accounts for facility resources and stock from accepted intake to the first matched custody transfer | 1 kg net qualifying waste loaded and transferred |

### Process: Facility holding, consolidation and first outbound transfer (`battery_holding_transfer`)

Use one foreground process with stage IDs for intake, holding, consolidation, dispatch and exceptions. The cards represent individually identifiable exchanges. Add any other substantiated, attributable input, waste or elementary output as its own atomic row. Record quantities from the actual site and scope. A zero or not-applicable entry requires evidence of absence, and missing observations remain disclosed.

#### Inputs

##### Product flows

###### Purchased grid electricity (`facility_grid_electricity`)

Record the actual attributable grid supply for the declared activities and repeat work. Account for shared meter coverage before normalization.

- Selected flow: Grid electricity
- Flow property / unit: Energy / kWh
- Amount rule: Sum the directly attributed and supported allocated metered electricity, then divide by the same cohort's verified net outbound kg.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `source_rule`
- Sources: `jrc-ilcd-inventory-2010`

###### Polypropylene chemical spill sorbent pad (`polypropylene_electrolyte_sorbent`)

Record only separately issued pads with documented polypropylene identity and suitable actual-product use for a qualifying in-custody electrolyte exception. Verify lot, net dry mass and use; exclude unused stock and other response materials. Model another product by its actual identity.

- Selected flow: Polypropylene chemical spill sorbent pad
- Flow property / unit: Mass / kg
- Amount rule: Verified attributable kilograms divided by D.
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol: `cp_electrolyte_exception`
- Sources: `brady-polypropylene-chemical-pad`; `ea-battery-storage`

###### Newly used wooden pallets (`wooden_pallet_input`)

Include attributable purchases consumed by this stage when inventory records substantiate them. When pallets are kept in a reusable pool, allocate the documented share by recorded use and close the pool ledger.

- Selected flow: Wooden pallet
- Flow property / unit: Number of items / item
- Amount rule: Deduct recorded unused returns and assign documented shares of reusable pallets on actual usage, then divide by the same cohort's verified net outbound kg.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `source_rule`
- Sources: `jrc-ilcd-inventory-2010`

##### Waste flows

###### Accepted spent vehicle batteries (`received_vehicle_battery_waste`)

Record only actual accepted intact qualifying waste crossing into facility custody. Track the retained opening stock as an inventory state, with no duplicate intake exchange.

- Selected flow: Intact spent vehicle lead-acid battery waste
- Flow property / unit: Mass / kg
- Amount rule: Use net measured kg for actual qualifying accepted intakes attributable to the completed cohort. When a covered lot entered before the reporting window, link its original intake once from the opening stock history without creating a second intake. Keep the period stock ledger separately.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `source_rule`
- Sources: `columbia-transfer-fees`, `ea-grange-mill-ar8-2026`

#### Outputs

##### Product flows

###### Completed holding and consolidation (`completed_holding_service`)

The service output is measured on the verified net mass transferred. One kg of qualifying waste loaded and handed over corresponds to one kg of completed service on its declared mass basis. Keep the service exchange distinct from the same battery mass leaving as waste.

- Selected flow: Verified completed vehicle lead-acid battery holding and consolidation service
- Flow property / unit: Mass / kg
- Amount rule: 1 kg
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `source_rule`
- Sources: `unsd-cpc-30-notes`, `ea-grange-mill-ar8-2026`

##### Waste flows

###### Qualifying outbound spent vehicle batteries (`dispatched_vehicle_battery_waste`)

Include each directly weighed lot once at the first documented outbound custody transfer. Preserve the waste status and downstream owner.

- Selected flow: Intact spent vehicle lead-acid battery waste
- Flow property / unit: Mass / kg
- Amount rule: Sum the verified loaded net kg of the matched qualifying lots once. On the service reference basis this same physical handoff equals 1 kg of waste per reference flow.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `source_rule`
- Sources: `ea-grange-mill-ar8-2026`, `oregon-ors-459`

###### Separately transferred spent vehicle batteries that became damaged in custody (`damaged_vehicle_battery_waste`)

When an initially qualifying unit is later documented as damaged and leaves on an independent exception route, retain its distinct transfer evidence and actual net remaining battery mass. If battery, captured electrolyte and response media are transferred inseparably, measure the actual mixed waste once. No in-facility status change alone constitutes an outbound exchange.

- Selected flow: Damaged spent vehicle lead-acid battery waste
- Flow property / unit: Mass / kg
- Amount rule: Use directly weighed actual net kg transferred through the documented exception route. Exclude this mass from qualifying completion.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `source_rule`
- Sources: `jrc-ilcd-inventory-2010`

###### Separately transferred leaked lead-acid battery electrolyte (`leaked_battery_electrolyte_waste`)

Use for the separately contained liquid from incidental leakage after qualifying intact intake, where actually handed to a documented receiver. Record measured net liquid, composition and disposition without inferring a pure acid mass. Keep retained stock, captured liquid and actual external releases separate. If capture streams are mixed, model the verified mixed waste once and keep downstream treatment outside this stage.

- Selected flow: Separately transferred leaked lead-acid battery electrolyte
- Flow property / unit: Mass / kg
- Amount rule: Verified attributable kilograms divided by D.
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol: `cp_electrolyte_exception`
- Sources: `ea-battery-chemistry`; `ea-battery-storage`

###### Lead-acid battery electrolyte-contaminated polypropylene pad waste (`spent_electrolyte_sorbent_pad`)

Use only for a separately weighed waste pad fraction with verified first receiver. Record wet net mass, excluding container tare and separately drained liquid. If packed together and inseparable from the damaged battery or free electrolyte, record one identified mixed waste at its actual net mass. Use independently verified constituent splits only in the material ledger.

- Selected flow: Lead-acid battery electrolyte-contaminated polypropylene pad waste
- Flow property / unit: Mass / kg
- Amount rule: Verified attributable kilograms divided by D.
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol: `cp_electrolyte_exception`
- Sources: `brady-polypropylene-chemical-pad`; `ea-battery-storage`

##### Elementary flows

###### Lead from a battery custody incident to freshwater (`battery_exception_lead_to_freshwater`)

Only use for an independently verified facility-caused release to freshwater from an in-custody exception with a documented path beyond containment. Use attributable lead mass on a documented compatible elemental Pb reporting basis. Preserve the measured dissolved or recoverable fraction and never sum overlapping fractions. Neither waste mass nor receiving-medium concentration alone establishes released lead mass.

- Selected flow: Lead to freshwater
- Flow property / unit: Mass / kg
- Amount rule: Verified attributable kilograms divided by D.
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol: `cp_electrolyte_exception`
- Sources: `ea-battery-chemistry`; `ea-battery-storage`; `epa-method-200-8`

###### Lead from a battery custody incident to soil (`battery_exception_lead_to_soil`)

Only use for an independently verified facility-caused release to soil from an in-custody exception with a documented path beyond containment. Use attributable lead mass on a documented compatible elemental Pb reporting basis. Preserve the measured dissolved or recoverable fraction and never sum overlapping fractions. Neither waste mass nor receiving-medium concentration alone establishes released lead mass.

- Selected flow: Lead to soil
- Flow property / unit: Mass / kg
- Amount rule: Verified attributable kilograms divided by D.
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol: `cp_electrolyte_exception`
- Sources: `ea-battery-chemistry`; `ea-battery-storage`; `epa-method-200-8`

###### Sulfuric acid from a battery custody incident to freshwater (`battery_exception_sulfuric_acid_to_freshwater`)

Only use for an independently verified facility-caused release to freshwater from an in-custody exception with a documented path beyond containment. Require validated sulfuric acid mass in the actual released stream on the confirmed environmental path, accounting for any containment or chemical transformation before it reached the receptor. pH, sulfate or total electrolyte mass alone does not establish this quantity.

- Selected flow: Sulfuric acid to freshwater
- Flow property / unit: Mass / kg
- Amount rule: Verified attributable kilograms divided by D.
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol: `cp_electrolyte_exception`
- Sources: `ea-battery-chemistry`; `ea-battery-storage`

###### Sulfuric acid from a battery custody incident to soil (`battery_exception_sulfuric_acid_to_soil`)

Only use for an independently verified facility-caused release to soil from an in-custody exception with a documented path beyond containment. Require validated sulfuric acid mass in the actual released stream on the confirmed environmental path, accounting for any containment or chemical transformation before it reached the receptor. pH, sulfate or total electrolyte mass alone does not establish this quantity.

- Selected flow: Sulfuric acid to soil
- Flow property / unit: Mass / kg
- Amount rule: Verified attributable kilograms divided by D.
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol: `cp_electrolyte_exception`
- Sources: `ea-battery-chemistry`; `ea-battery-storage`

## 7. Allocation and Co-product Handling

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `direct_then_shared` | battery_holding_transfer | Assign measured resources directly before allocating any shared pool. Use attributable occupied area-time for space-related pools and metered equipment duty or attributable active time for movement and loading pools when supported by observed use. Define disjoint pools with all users and periods covered and reconcile each measured total. Do not apply a fee share as a substitute for physical attribution. | jrc-ilcd-inventory-2010 |
| `matched_numerators` | battery_holding_transfer | Retain failed and repeated activity associated with the completed cohort in its numerators with no extra completed kg. Record separately identifiable unfinished jobs and attribute their measured burdens once in a later completed cohort. Record actually abandoned accepted stock and attributable work in the reconciled exception and resource ledgers. A report with no qualifying completed weight has no per-kg result. | jrc-ilcd-inventory-2010 |
| `no_recycling_credit` | completed_holding_service | The outbound batteries are a waste transfer. Record any documented ownership transition separately. Assign subsequent transport and recovery to their declared downstream inventories with no avoided primary-battery or recovered-material credit in this service inventory. | unsd-cpc-30-notes; oregon-ors-459; jrc-ilcd-inventory-2010 |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `cp_paid_scope` | `battery_holding_transfer` | Paid facility stage and eligibility | Commercial scope and gate acceptance ledger | Site and jurisdiction; operator and payor; contract or invoice line; included and excluded stages; allocation evidence for bundles; lot ID; source and waste determination; intact end-of-life state; gate date; rejection or exception; title and custody terms | Match commercial documents and authorization to the actual site and lot records. Document disjoint stage attribution and apply the lot-specific hazardous waste determination. | Contract lines and lot records | Each contract revision and acceptance event | Contract active period and reported intake and handoffs | One identified site and paid stage | Group unique lot events under their valid paid stage and reject generic program records that cannot identify the lot and activity. | Approved scope, itemized or split charge, signed gate acceptance, matching permit scope and waste determination |
| `cp_stock` | `battery_holding_transfer` | Opening and closing stock and actual intake | Inventory and scale register | Parent and child lot IDs; event type and time; observed units in stock; gross, tare and net; weigh ticket and unit; battery condition and chemistry; hold, rework or exception status; exchange flags | Reconcile a dated physical count to identifiable net weigh records for inventory at both cutoffs. Use independently recorded gross and tare or traceable net for each intake. Preserve lot lineage when dispatch groups combine. | kg and unit count | Each acceptance, change of recorded status and both cutoffs | The declared cohort period, extending through linked opening-stock history | Actual inventory and accepted gate at the named facility | Ledger by lot and mutually exclusive disposition. Track active status, exception stock and variance independently of material exchange totals. | Scale calibration and tare evidence, dated physical counts, lot trace, matching state and uncertainty |
| `cp_handoff` | `battery_holding_transfer` | Loaded qualifying net mass and separate outbound exceptions | Dispatch scale and signed custody records | Unique dispatch, component lot and carrier IDs; gross, tare, net and qualifying fraction measurement; timestamp; custody signature and authorization; fallback, refusal or return marker; holder of legal title; planned and later confirmed destination when available | Match scale and custody records to accepted lot and opening-stock lineage. Record refusals and returns against original dispatches. Use later destination confirmation as traceability evidence outside the gate. | kg and custody record | Every attempted and actual outbound event | Through first verified facility handoff and later documentary verification | Named facility transfer gate and first authorized receiving party | Deduplicate records and count each fulfilled qualifying dispatch once. Separately total measured exceptions and reconcile any boundary corrections. | Instrument and tare record, unique signed handoff, authorization, traceable corrections and return evidence |
| `cp_site_resources` | `battery_holding_transfer` | Site resources, repeat effort and shared pools | Meter, activity and stores ledger | Meter and unit; boundary and timestamps; opening and closing readings; inventory purchases, use and returns; equipment duty and area-time records; repeat event ID; all shared pool uses and unaffected work; evidence on missing quantities | Collect actual metered and traceable site purchases and issues. Match the attributable activities to the lot/stage/period, quantify repeat work once, and preserve physical drivers for shared pools. | Native exchange units and observed activity units | Each meter interval, stores change and attributed operational event | Same cohort and stage span, with attributable earlier opening-stock use retained and checked for prior attribution | Dedicated site resources and measured portions of shared site pools | Partition assigned and unresolved amounts by resource identity and matched cohort before normalization. | Calibrated meter or supplier readings, activity coverage, purchase and return reconciliation and pool closure |
| `cp_exception_evidence` | `battery_holding_transfer` | Residuals and releases | Exception, receiving record and measurement ledger | Event and time; affected lot; identified material or substance and receiving compartment; measured mass or documented calculation and factor; actual authorized recipient or retained state; uncertainty and source record | Compare independently evidenced exception or release quantities with stock and handoff records. Preserve additions, transfers and unresolved differences as distinct states. | kg by identified material or emitted substance | Each exception and subsequent reconciliation | From accepted gate entry through first handoff of each affected item, with dated stock at cutoffs | Declared facility boundary and the documented disposition interface | Sum each attributable material and compartment once with measured or supported evidence. Keep unknown quantities separate. | Observed event, scale or traceable measured basis, compartment or custody evidence and missing-data status |
| `cp_electrolyte_exception` | `battery_holding_transfer` | Actual electrolyte exceptions and independent residuals | Incident, lot, scale, stock and monitoring ledger | intact-at-acceptance and affected lot, timing, breach and containment path, sorbent specification and dry issue/return, net leaked liquid, material retained inside battery or pad, mixed stock, tare and actual receiver, leak/discharge volume and chemical basis, sampled fractions, controls, detection limit and evidence of receiving soil or water | Track contemporaneous lot, containment and actual receiving evidence. Weigh net whole damaged units and separately held streams independently or obtain a verified net split in a combined package. Match any measured release to the actual environmental source interface, sampling conditions and quantity released, and distinguish retained material or any separate later recovery using physical interface evidence. | kg by material or verified substance, L or m3 for paired liquid measurement | each custody incident, measurement interval, stock cutoff and handoff | first acceptance through disjoint exits and traceable later evidence | actual storage, containment, facility gate and observed receptor | per reference flow | authority and receiver records, calibrated mass, composition and pathway documentation, analytical basis, uncertainty and gap log |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `net_qualified_dispatch` | completed_holding_service | For each matched authorized first transfer use a scale net or N = G − T from measured gross G and tare T on the same load. Exclude any independently weighed ineligible mass from N and require a directly weighed qualifying portion on mixed loads. D is the sum of unique eligible N values in kg after evidenced reversals of premature handoffs. Require D to be finite and greater than zero. | cp_paid_scope; cp_stock; cp_handoff | D, verified net qualifying loaded mass in kg | unsd-cpc-30-notes; columbia-transfer-rfp-2025; ea-grange-mill-ar8-2026 |
| `close_mass_ledger` | battery_holding_transfer | U = O + I − D − E − C, where O and C are counted opening and closing stock supported by net kg records, I is net accepted intake, and E is independently substantiated nonqualifying outbound mass or a separately substantiated physical loss from the same original battery stock. Opening and closing stock include retained exceptions, identified separately. Keep a failed dispatch in closing stock if still present at cutoff and remove it from D. Correct duplicate tickets using original event links. Propagate measurement uncertainty and retain unexplained difference U explicitly. | cp_stock; cp_handoff; cp_exception_evidence; D | kg reconciliation with source-linked exceptions and signed U | columbia-transfer-rfp-2025; jrc-ilcd-inventory-2010 |
| `allocate_metered_pools` | facility_grid_electricity; wooden_pallet_input | For each independently reconciled shared pool, allocate the observed quantity times the attributable physical driver divided by the same driver summed across all users. Add directly measured quantities once. Document window, attribution rationale, uncertainties and equality of allocated and observed pool totals. | cp_site_resources; cp_paid_scope | Attributable quantity for each atomic exchange in its native unit | jrc-ilcd-inventory-2010 |
| `exception_mass_and_release` | Separately handled electrolyte incident and receiving compartment | Link the affected material and dry response media by event and lot. For the original battery balance E, count net remaining battery mass and separately evidenced battery-origin content in each distinct transferred or lost stream once. Keep the measured gross material stream net of tare at its actual handoff. Exclude added pads, diluent and packaging from the battery-origin calculation. Measure stock of retained material in C. If composite weights cannot be resolved independently, preserve the composite physical waste and flag the battery-only split. For a verified environmental exit use measured pollutant mass, representative substance concentration times actual discharged fluid volume, or substantiated equivalent inventory of material that reached that compartment. Keep captured waste, direct release and transport to a treatment provider distinct. If verified environmental release is followed by collection, trace any re-entry and subsequent waste separately without counting the original battery mass twice in E. Recovery outside this service is evidence of subsequent fate only. No end-of-life treating, unexplained battery difference, pH or site ambient concentration alone quantifies a release. Pass distinct quantities to normalize_completed_cohort. | cp_handoff; cp_stock; cp_exception_evidence; cp_electrolyte_exception | Disjoint stock and handoff quantities and actual environmental mass by substance and compartment before normalization | ea-battery-storage; ea-battery-chemistry; epa-method-200-8; jrc-ilcd-inventory-2010 |
| `normalize_completed_cohort` | battery_holding_transfer | For each actual exchange use Q / D, where Q is the attributable exchange quantity matched to the same closed cohort, scope and original unit. Reconcile the reporting-period movements separately. Carry documented earlier quantities for completed opening stock into its cohort calculation only when unallocated elsewhere, and carry the quantities of unfinished closing stock forward. Include rework tied to the completed cohort. Pool compatible independent cohorts by adding their quantities and qualifying masses before dividing. Report missing or non-reconcilable quantities without extrapolating from fees or counts. | D; cp_stock; cp_handoff; cp_site_resources; cp_exception_evidence; exception_mass_and_release | Each attributable exchange per 1 kg of verified net qualifying waste loaded and transferred | jrc-ilcd-inventory-2010 |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| `paid_and_hazardous` | battery_holding_transfer | Require independently traceable payment attribution, waste classification and intact accepted state for the declared route. Separate site legal status from the waste determination for each covered lot. | Contract or invoice and measured stage split, authorization, signed acceptance and classification record |
| `weighing_and_closure` | completed_holding_service | Use traceable calibrated weighing and document method, tare, unit conversions, uncertainty and physically counted opening and closing stock. Treat a material variance beyond the documented measurement uncertainty or unresolved lot eligibility as incomplete. | Calibration record, scale tickets, inventory counts, actual handoff evidence, declared uncertainty and variance review |
| `resource_and_exception_coverage` | battery_holding_transfer | Assess attributable and shared resource coverage and the actual presence of each waste and release. Report unsupported quantities as missing and retain verifiable zeros only with evidence. | Meter and stores records, measured driver balances, stock and exception reconciliation, authorized handoff, direct evidence or stated gap |

## 9. Validation Rules

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `validate_scope_custody` | battery_holding_transfer | Reject unverified payment attribution, ambiguous waste classification, mixed or damaged-at-intake batteries, no identifiable authorized first outbound custody, or a claimed service that includes collection, treatment or downstream travel. Check gate chronology and reconcile signed transfer IDs and waste title without presuming they change at the same time. | unsd-cpc-30-notes; columbia-transfer-fees; ea-grange-mill-ar8-2026; oregon-ors-459 |
| `validate_denominator` | completed_holding_service | Require 1 kg on the native Mass basis, verified D greater than zero and all intake, stock, tare, exception and transfer records reconciled. Check duplicates, negative net weights, removals without custody and unexplained variance greater than documented uncertainty. Report an incomplete result if any such finding remains unresolved. | columbia-transfer-rfp-2025; jrc-ilcd-inventory-2010 |
| `validate_attribution` | battery_holding_transfer | Confirm comparable in-boundary activities, resource and service coverage, and disjoint attribution across shared pools and other operators. Check evidence for all declared values and exclusions. Keep the service and physical waste output traceable and remove any double-counted downstream loads or recycling credit. | jrc-ilcd-inventory-2010 |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Gate-to-gate foreground inventory for one paid facility holding and consolidation service, on 1 kg net qualifying matter transferred |
| downstream_use | A bounded service component in a disclosed waste-service chain or a site-level comparison under compatible gates and evidence |
| allowed_use | Actual paid separate stage for the declared facility and intact qualifying cohort, with closed measurement, custody and site resource evidence |
| excluded_use | Battery manufacture, all-site waste averages, waste characterization by proxy, full collection, logistics or recycling chains, hazardous treatment and disposal |
| required_metadata | Site, jurisdiction, operator and payer, dates, fee scope, eligibility and intact condition, stage allocation, mass-state and meter coverage, custody and title transfer, actual or unverified onward route |
| required_quality_disclosure | Measured D, stock counts and kg, tare and instrument uncertainty, physical allocation and shared pools, exceptions, deviations, exclusions, unexplained mass and missing evidence. Public examples establish no representative throughput, energy, waste or emission range. |
| update_trigger | Change in facility, paid or authorized scope, battery state or regime, transfer gate, metering scope, allocation basis or material uncertainty |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc-30-notes | official_guidance | [UN Statistics Division, CPC 3.0 Explanatory Notes, pp. 514–515](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=514) | Basis for the narrower hazardous-waste consolidation, temporary storage and transfer boundary and the separation from dismantling, nonhazardous routes, treatment and disposal. |
| columbia-transfer-fees | official_guidance | [Columbia County, Oregon, Transfer Station Information](https://www.columbiacountyor.gov/departments/solidwaste/transfer-station-information) | Actual gate fee listing that includes vehicle lead-acid batteries. A fee or per-item tariff is not a per-kg inventory, price split or custody record. |
| columbia-battery-program-2026 | official_guidance | [Columbia County, 15 May 2026 battery program notice](https://www.columbiacountyor.gov/news/post/22695/) | Interim custody before recycling in the battery program and separate paid acceptance of vehicle lead-acid batteries. It supplies no vehicle-lot dispatch or stage-specific resource data. |
| columbia-transfer-rfp-2025 | official_guidance | [Columbia County transfer station operations RFP S-C00055-00015489, Section III](https://www.columbiacountyor.gov/media/Public%20Works/Procurement/RFPTransferStationOperations2025Packet.pdf) | Requested division of operator duties, weighing, fee collection and site utilities. It is procurement evidence, with no vehicle-battery measured results. |
| oregon-ors-459 | standard | [Oregon Revised Statutes 459.247, 459.420 and 459.422](https://www.oregonlegislature.gov/bills_laws/ors/ors459.html) | Jurisdiction example distinguishing acceptance or storage for recovery from disposal, and statutes distinguishing used battery delivery and retail or wholesale take-back. |
| oregon-deq-waste-batteries | official_guidance | [Oregon DEQ, Management of Waste Batteries under the Universal Waste Rule](https://www.oregon.gov/deq/FilterDocs/UWBatteryManagement.pdf) | Distinguishes waste status, lead-acid reclamation regimes and other exemptions from blanket universal-waste applicability. |
| ea-grange-mill-ar8-2026 | standard | [Environment Agency permit variation EPR/KB3902KR/V003, activity AR8 and Table S2.6](https://assets.publishing.service.gov.uk/media/6a86d5fab0504df9f2c89859/Permit_Review_-_Variation_Notice_-_14082026.pdf) | A distinct authorized receipt, storage and off-site transfer activity at a multi-activity site, with lead batteries listed as an accepted hazardous waste and treatment and repackaging excluded for AR8. The permit supplies no commercial terms or actual inventory. |
| jrc-ilcd-inventory-2010 | handbook | [European Commission JRC, ILCD Handbook general LCA guide, 2010](https://publications.jrc.ec.europa.eu/repository/handle/JRC48157) | Measured inventory collection, foreground boundary and separate attribution of actual inputs, wastes and releases. |
| ea-battery-chemistry | official_guidance | [Environment Agency, Waste batteries appropriate measures, 1. When appropriate measures apply, lead-acid chemistry](https://www.gov.uk/guidance/waste-batteries-appropriate-measures-for-permitted-facilities/1-when-appropriate-measures-apply) | Describes dilute sulfuric acid and distinct forms of lead in batteries. It establishes neither a spill composition nor facility amounts. |
| ea-battery-storage | official_guidance | [Environment Agency, Waste batteries appropriate measures, 4. Storage and handling, liquid containment provisions](https://www.gov.uk/guidance/waste-batteries-appropriate-measures-for-permitted-facilities/4-waste-storage-and-handling-appropriate-measures) | Distinguishes captured electrolyte and other retained liquids at storage or handling. It does not extend this route to battery treatment or establish local permits. |
| brady-polypropylene-chemical-pad | handbook | [Brady SPC BASIC Series Chemical Absorbent Pad, material and product characteristics](https://www.bradyid.com/absorbents/chemical-spill-pads/basic-chemical-absorbent-pad-cps-brus-10844) | Primary product specification identifies a polypropylene chemical sorbent material. Verify the actual product and deployment independently. |
| ea-battery-damage-exceptions | official_guidance | [Environment Agency, Waste batteries appropriate measures, 3. Waste pre-acceptance, acceptance and tracking, paragraph 16](https://www.gov.uk/guidance/waste-batteries-appropriate-measures-for-permitted-facilities/3-waste-pre-acceptance-acceptance-and-tracking) | Supports separate custody when a damaged battery is identified during storage. Does not establish actual leak or eligibility for damaged intake. |
| epa-method-200-8 | official_guidance | [U.S. EPA Method 200.8, Rev. 5.4, §1.1 and element list](https://nepis.epa.gov/Exe/ZyPURL.cgi?Dockey=P1017DGY.txt) | Identifies method-defined lead reporting and distinguishes dissolved and total recoverable elemental bases by sampled matrix. Incident source and actual transported quantity require separate evidence. |
