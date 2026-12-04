---
pcr_id: pcr.business-and-production-services.manufacturing-services-on-physical-inputs-owned-by-others.domestic-appliance-manufacturing-services
language: en-US
status: candidate
content_maturity: authored_methodology
translation_status: canonical
sync_with: pcr.zh-CN.md
---

# Fee-based factory assembly of household canister vacuum cleaners

## 1. Scope and Applicability

Use this PCR for the separately charged first factory assembly of a new, complete, corded, non-networked household canister vacuum cleaner for dry pickup. The customer already owns the identified principal kit, including the body and motor–fan assembly, before the factory receives it and retains title to the principal inputs, work in progress and completed appliance. Incidental provider-supplied fasteners, consumables or release packaging are eligible when documented separately and they do not replace any principal input. The factory transfers custody of the completed customer-owned appliance at first accepted handback. The reference output is the service completed for that appliance.

CPC 3.0 Division 88 identifies manufacturing on physical inputs held in ownership by a unit other than the service provider, with the output also owned by another unit and the value of the service measured by its fee. Subclass 88757 applies this note to domestic appliance manufacturing. ISIC Rev. 4 class 2750 includes household electric vacuum cleaners and excludes commercial, industrial and institutional vacuum cleaners. Biazet's archive identifies actual manufacture of named Philips vacuum lines, its current appliance page lists vacuum implementation, and an industry association site visit independently confirms manufacture of finished vacuums. Its assembly offer expressly allows a customer to supply their own components and describes completed products, outgoing inspection, testing, traceability and delivery. Its cooperation offer describes agreeing the scope, costs and production stages. The Philips Performer specification provides an example of a complete dry canister configuration. These sources substantiate the product and commercial service route. Establish the title chain, separate service fee and accepted handback for each cohort from contemporaneous order and site records. See `unsd-cpc3-notes-2025`, `unsd-isic4-2750`, `biazet-production-archive`, `biazet-household-appliances`, `applia-biazet-visit-2022`, `biazet-assembly-service`, `biazet-cooperation` and `philips-performer-specification`.

Exclude factory sales of provider-owned appliances, standalone motors, harnesses, molded parts or accessory manufacture, assembly of an appliance submodule only, and standalone design, inspection, packing or logistics. Exclude repair, remanufacture and rebuilding of a used or previously released appliance, built-in systems, commercial or industrial cleaners, battery, robotic, network-enabled and wet-pickup cleaners, and other domestic appliances. Separate product distribution, household use and end-of-life treatment of released units from this factory inventory.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.manufacturing-services-on-physical-inputs-owned-by-others.domestic-appliance-manufacturing-services |
| classification_refs | Narrower relationship within CPC 3.0 domestic appliance manufacturing services. Consult the canonical mapping for the acceptance record. |
| covered_products | Separately charged first factory assembly of a complete new mains-powered, dry-only, non-networked household canister vacuum cleaner from customer-owned principal assemblies. |
| excluded_products | Provider-owned goods sales, parts or standalone operations, repair or reuse of existing appliances, ineligible vacuum types, other appliances and off-site stages. |
| representative_product | Completed assembly service for one accepted new dry canister vacuum cleaner in the agreed household configuration. |
| production_route | Verified component intake, site assembly, inspection and acceptance disposition, attributable pre-acceptance rework, and accepted factory handback. |
| market_state | Separately charged manufacturing service completed at accepted factory handback of the customer's appliance. |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | First factory assembly service on the customer-owned principal kit to deliver a complete qualified household canister vacuum cleaner. |
| How much | One completed service for one accepted appliance. |
| How well | The full new agreed configuration, including the components and standard accessories in the order, has a traceable conformance disposition and one evidenced accepted handback. |
| How long or cycle | One verified intake-to-first-accepted-factory-handback cycle. Close the cohort with all attributable attempts reconciled. |
| reference_flow_link | vacuum_assembly_service |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Accepted household canister vacuum cleaner factory assembly service |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | item |
| Required qualifiers | service order and separately identifiable assembly fee evidence; prior and continuous customer title to principal assemblies and resulting appliance; owner and site and period and cohort; principal assembly lot IDs and final serial or equivalent unique IDs; declared model and revision and included standard accessories; approved release specification and linked conformance disposition; accepted factory handback record and authorized recipient and event timestamp; coverage of factory inputs and stock and residual fates |

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| count_first_accepted | vacuum_assembly_service | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` | item | Count a unique eligible appliance once only after first qualifying handback. Keep inspection passes, retests, dispatch and subsequent returns as separate events. |
| custody_net_mass | physical component and appliance transfers | Mass | kg | Use calibrated weighing or verified lot-specific net mass tied to the order. Record tare, configuration and traceable IDs. The accepted appliance mass includes the agreed standard accessories and excludes transport and release packaging. Use exact component counts and verified lot-specific net mass when converting count-based stock records. |
| attributable_grid_energy | factory_electricity | Energy | kWh | Use actual active electrical energy readings attributable to operations from intake through the release gate. Retain the metered unit. Where MJ is required, convert at 3.6 MJ per kWh. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Documented site receipt of the new, identified customer-owned principal assemblies against the service order and its title terms. |
| starting_condition_role | Incoming physical transfers into temporary factory custody for a separately charged manufacturing service. |
| product_classification_scope | Site assembly of first-release, standalone, mains-powered, non-networked dry household canister vacuum cleaners. Partition the study by site, compatible configuration and defined cohort. |
| recursive_input_rule | Carry component and appliance IDs through the stock and disposition ledgers. Internal work in progress and reissued items stay within the site gate. Prior component manufacture belongs to the component dataset and does not initiate a second instance of the assembly service. |
| upstream_dataset_requirement | Use declared supplier or background references for electricity, provider inputs and treatment. Retain upstream inventories for customer-owned principal assemblies in the consuming study under a consistent convention, linking each once, even though ownership and purchase cost sit outside the service provider. |
| disclosure | Declare the owner, contract scope, fee evidence, site, period, configuration, handback gate, accepted count, open stock, attribution basis, residual routes and uncovered data. Use traceable references to commercially sensitive evidence. |

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| owner_input_and_service_fee | Eligibility | Match the order, custody receipts and principal kit to independently traceable title records for the input lots, work in progress and final appliances. Match a fee line or equivalent settlement evidence to this service. Customer shipping labels, component sourcing services and brand labels alone establish neither legal title nor the fee basis. | `unsd-cpc3-notes-2025`, `biazet-assembly-service`, `biazet-cooperation` |
| foreground_gate | Factory conversion and release | Include attributable intake, internal movement, assembly, factory checks, internal rework before acceptance, site support and packing required for this handback. Close the gate at the first physical transfer to the owner or authorized recipient with a matching order-specific accepted release. A recorded convention may designate the recipient at the site gate. An inspection pass or carrier pickup alone is insufficient. Keep off-site freight and distribution separate. | `biazet-assembly-service`, `biazet-household-appliances`, `eu-ilcd-general-lca` |
| residual_boundary | Material custody and documented treatment | Record actual reusable owner returns and transfers separately from waste. Identify waste by condition, documented receiver and actual treatment route. Record only measured or substantiated elementary releases using the relevant receiving compartment. A waste shipment handed to a handler is a waste flow. | `eu-ilcd-general-lca` |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| vacuum_factory_assembly | Contract canister vacuum cleaner assembly | required | A closed, identifiable eligible order cohort within one factory and compatible configuration. | Assembly and initial acceptance, including attributable intake, handling, testing, rework and handback. | vacuum_assembly_service |

Model one foreground process, keeping separate site records for custody, component issues, energy, inspection and handback. Cards below cover documented examples or core exchanges. Add one atomic exchange per separately identified actual stock item, utility, packaging material, residual or elementary release that applies. A BOM defines what to investigate and provides identity and configuration evidence. Actual issues, returns and stock records determine inventory. Count a verified single stock assembly as one physical exchange and avoid counting its embedded components again. Retain the route and fate of any non-listed separate materials, inputs for factory tests and releases where substantiated. Document observed absence, missing measurement and unverified flow mapping separately. Public sources provide no representative foreground quantities, yield ranges, rejection rates, or energy or allocation factors.

### Process: Contract canister vacuum cleaner assembly (`vacuum_factory_assembly`)

#### Inputs

##### Product flows

###### Customer-owned vacuum cleaner body assembly (`owner_body`)

Record this casing assembly only if physically received as one identified stock item.

- Selected flow: Customer-owned vacuum cleaner body assembly
- Flow property / unit: Mass / kg
- Amount rule: Capture the identified casing assembly received from the owner when carried as one stock item. Use cohort-attributed net received mass divided by N, including replaced units explicitly linked to the order.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 item reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `biazet-assembly-service`

###### Customer-owned vacuum cleaner motor–fan assembly (`owner_motor_fan`)

This principal assembly crosses into site custody while remaining customer property.

- Selected flow: Customer-owned vacuum cleaner motor–fan assembly
- Flow property / unit: Mass / kg
- Amount rule: Track receipts of the principal motor–fan assembly as a verified stock item by lot and order. Divide cohort-attributed inbound net mass by N. If separately stocked, use separate verified constituent exchanges.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 item reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `biazet-assembly-service`

###### Customer-owned vacuum cleaner mains cord set (`owner_mains_cord`)

A cord set belongs in this row when it enters as a separately received item.

- Selected flow: Customer-owned vacuum cleaner mains cord set
- Flow property / unit: Mass / kg
- Amount rule: Record separately received mains cord sets when present, excluding any integral set counted inside an incoming higher assembly. Divide the attributable net received mass by N.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 item reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `philips-performer-specification`

###### Customer-owned vacuum cleaner suction hose (`owner_hose`)

This is the hose included in the declared handback configuration.

- Selected flow: Customer-owned vacuum cleaner suction hose
- Flow property / unit: Mass / kg
- Amount rule: Use this exchange for the separately received suction hose included in the accepted configuration. Divide its attributable received net mass by N.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 item reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `philips-performer-specification`

###### Customer-owned vacuum cleaner wand (`owner_wand`)

This is the separate tube or wand in the agreed configuration.

- Selected flow: Customer-owned vacuum cleaner wand
- Flow property / unit: Mass / kg
- Amount rule: Use for a separately received wand included in the accepted configuration. Divide its attributable received net mass by N.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 item reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `philips-performer-specification`

###### Customer-owned vacuum cleaner floor nozzle (`owner_floor_nozzle`)

This is the designated floor nozzle supplied with the appliance.

- Selected flow: Customer-owned vacuum cleaner floor nozzle
- Flow property / unit: Mass / kg
- Amount rule: Record compatible floor nozzles that are separately received as part of the agreed configuration. Divide the attributable received net mass by N.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 item reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `philips-performer-specification`

###### Owner-issued washable HEPA 13 exhaust filter assembly for the Philips Performer FC9170/67 (`owner_washable_exhaust_filter`)

Use only for the separately received, BOM-matched original washable HEPA 13 exhaust-filter assembly installed or consumed during eligible first factory assembly. The actual grade and compatibility must be backed by the build record. A filter already included in the owner body is accounted in its BOM without a second input. A separately marketed spare is outside the service.

- Selected flow: Owner-issued washable HEPA 13 exhaust filter assembly for the Philips Performer FC9170/67
- Flow property / unit: Mass / kg
- Amount rule: Verified kg of filter assemblies actually issued and consumed within the closed cohort divided by N.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 item reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `philips-performer-specification`

###### Customer-owned vacuum cleaner dust bag (`owner_dust_bag`)

This flow applies to the installed original bag of an eligible bagged model.

- Selected flow: Customer-owned vacuum cleaner dust bag
- Flow property / unit: Mass / kg
- Amount rule: Use where the agreed bagged model includes a separately received new installed bag. Record its cohort-attributed received net mass divided by N. Separately marketed spare bags fall outside the service.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 item reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `philips-performer-specification`

###### Provider-supplied steel assembly screw (`provider_steel_screw`)

An incidental fastener is a separate input when issued from provider stock.

- Selected flow: Provider-supplied steel assembly screw
- Flow property / unit: Mass / kg
- Amount rule: Use only where stock records substantiate separately provider-supplied steel screws consumed by the same cohort. Reconcile issued and unused returned net mass and divide the consumed cohort mass by N.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 item reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `eu-ilcd-general-lca`

###### New corrugated fibreboard handback carton (`release_carton_in`)

This exchange covers a separately issued fibreboard carton for the agreed release.

- Selected flow: New corrugated fibreboard handback carton
- Flow property / unit: Mass / kg
- Amount rule: Include only cartons actually consumed as required for this factory handback. Divide reconciled issued mass, after unused returns to stock, by N. Model other packaging items separately if present.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 item reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `biazet-assembly-service`

###### Purchased grid electricity at the assembly factory (`factory_electricity`)

This is the active electrical energy imported across the factory boundary.

- Selected flow: Purchased grid electricity at the assembly factory
- Flow property / unit: Energy / kWh
- Amount rule: Divide actual cohort-attributed active electrical energy by N. Keep measured assembly, checks, rework and relevant support within the matched factory window. Reconcile dedicated and shared measurement without overlap.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 item reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `eu-ilcd-general-lca`

##### Waste flows

##### Elementary flows

#### Outputs

##### Product flows

###### Accepted household canister vacuum cleaner factory assembly service (`vacuum_assembly_service`)

This quantitative reference represents the separately charged service completed for one qualifying new appliance.

- Selected flow: Accepted household canister vacuum cleaner factory assembly service
- Flow property / unit: Number of items / item
- Amount rule: 1 item
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 item reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `unsd-cpc3-notes-2025`

###### Accepted customer-owned dry canister vacuum cleaner (`owner_appliance_out`)

The finished appliance crosses the site gate in the documented condition without a change of title.

- Selected flow: Accepted customer-owned dry canister vacuum cleaner
- Flow property / unit: Mass / kg
- Amount rule: Divide the verified net mass of eligible accepted appliance transfers by N. Include standard accessories in the agreed configuration and record release packaging in a separate exchange. This physical custody stream carries no second factory service charge or burden.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 item reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `philips-performer-specification`

###### Corrugated fibreboard carton transferred with handback (`release_carton_out`)

This carton crosses the site gate with the accepted appliance when used.

- Selected flow: Corrugated fibreboard carton transferred with handback
- Flow property / unit: Mass / kg
- Amount rule: Divide actual transferred carton net mass by N. Reconcile it against packing issues, damaged material and retained stock. This is a physical packaging transfer.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 item reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `biazet-assembly-service`

###### Unused customer-owned vacuum cleaner motor–fan assembly returned to owner (`owner_motor_return`)

This is a documented outward return of customer property in reusable condition.

- Selected flow: Unused customer-owned vacuum cleaner motor–fan assembly returned to owner
- Flow property / unit: Mass / kg
- Amount rule: Use when the original unused assembly leaves factory custody for return to its owner in verified reusable condition. Divide returned net mass by N.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 item reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `biazet-assembly-service`

##### Waste flows

###### Discarded washable HEPA 13 exhaust filter assembly for the Philips Performer FC9170/67 (`rejected_washable_exhaust_filter`)

Count only a separately taken-out filter identified to the actual eligible assembly and independently accepted into waste. A filter left inside a discarded complete vacuum remains in the whole-appliance waste exchange.

- Selected flow: Discarded washable HEPA 13 exhaust filter assembly for the Philips Performer FC9170/67
- Flow property / unit: Mass / kg
- Amount rule: Confirmed net kg of the independently transferred filter waste divided by N.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 item reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `philips-performer-specification`

###### Rejected complete canister vacuum cleaner sent to waste treatment (`rejected_appliance_waste`)

A pre-acceptance reject belongs here after an actual waste handoff.

- Selected flow: Rejected complete canister vacuum cleaner sent to waste treatment
- Flow property / unit: Mass / kg
- Amount rule: Use only when the identified rejected complete unit actually leaves custody as waste. Divide dispatched net mass by N. Exclude reworked, held or physically returned goods and any dismantled, separately inventoried parts.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 item reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `eu-ilcd-general-lca`

###### Discarded corrugated fibreboard carton (`corrugated_carton_waste`)

Use a separate row for actually discarded corrugated cartons.

- Selected flow: Discarded corrugated fibreboard carton
- Flow property / unit: Mass / kg
- Amount rule: Use when separately identified rejected carton stock leaves the site for waste treatment. Divide actual outbound net mass by N. Include only stock attributable to the cohort and record observed receiver and treatment.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 item reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `eu-ilcd-general-lca`

##### Elementary flows

## 7. Allocation and Co-product Handling

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| separate_custody_and_service | Service and physical flows | Attribute the site's conversion burden to the accepted manufacturing service. Carry customer-owned components, WIP and the returned appliance in the physical ledger. For an integrated product model, give the appliance its component inventory and the conversion service once each. The physical handback has no separately sold co-function. | `unsd-cpc3-notes-2025`, `eu-ilcd-general-lca` |
| partition_measured_energy | Shared site resources | Prefer separate job readings, dedicated feeder data or separately measured intervals. Where a meter covers several orders or services, allocate the measured pool using justified causal physical records, such as measured load-weighted logged equipment occupation across all benefiting jobs. Document window boundaries, driver observations, eligible and ineligible shares, idle or standby treatment, conservation and sensitivity. Where physical attribution is unsupported, report a gap. Do not allocate by goods value or nominal equipment power. | `eu-ilcd-general-lca` |
| attribute_pre_acceptance_attempts | Rework, rejected jobs and delayed releases | Capture actual attempts, repeated checks and irrecoverable rejects attributable to the cohort. Count an eligible reworked appliance once when accepted. For units still held at cut-off, carry their traced resource use forward or reconcile an explicit opening and closing burden, excluding them from the completed count. Assign a failed attempt only once by traceable causal cohort. A zero-acceptance cohort has no per-service result. | `biazet-assembly-service`, `eu-ilcd-general-lca` |
| trace_waste_fate | Treatment and recovery | Charge documented waste handling and treatment linked to the cohort. Record returned usable stock separately, and require receiver and treatment evidence for any resource recovery claim. If a separately sold recovery output establishes a genuine co-function, disclose the boundary and method and reassess allocation before claiming a credit. | `eu-ilcd-general-lca` |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_order_gate | vacuum_factory_assembly | Eligibility and first accepted service | Service order, title records, release and physical transfer | site; cohort; order; principal lot IDs; title at receipt, WIP and release; fee document reference; configuration; unit ID; inspection disposition; authorized acceptance and handback event; date; recipient | Join independent order and fee records to lot custody, production history, signed acceptance or equivalent authorization, and physical handback proof by traceable IDs | item | Every order, candidate appliance and event | Verified intake through first qualifying handback or documented final disposition | Declared factory and eligible model revision | Count only first eligible accepted handbacks as N. Keep reworked, held, rejected and repeat records in the cohort reconciliation | Redacted traceable title, fee, quality release, recipient and receipt records with versioned acceptance specification |
| cp_custody_stock | vacuum_factory_assembly | Owner kit, provider issues, appliance handback and material returns | Inventory ledger, goods receipt, calibrated weighing and lot mass records | order; stock item; lot; owner; unit or lot ID; opening stock; receipt; issue; return; final disposition; closing stock; net mass; tare or item mass basis; accessory scope; filter part number and maker data, BOM revision, separate issue or preassembly, actual installed, net mass or count and matched unit weight, retentions and unused returns or separately received waste | Reconcile transaction histories to physical stock and calibrated net weights or verified lot-specific weights. Join consumption and replacements to unit, order and final disposition | kg | Each stock movement or documented weighable lot, plus opening and closing stock checks | Same cohort and attributed opening and closing stocks | Receiving, line stock, rework, quarantine and release gate at the declared site | Aggregate by item identity and ownership. Remove internal returns and count crossings once. Resolve recorded open stock before assigning to completed units | Calibrated scale or weight records, cut-off stock reconciliation, item lineage and stock discrepancy explanation |
| cp_factory_energy | vacuum_factory_assembly | Attributable active factory electricity | Meter extracts and equipment occupation records | meter and feeder; period; start and end readings; unit; operations; model and order; measured load; runtime or occupancy; standby; meter gaps; pool shares | Join dedicated meter or submeter readings with order timestamps and equipment logs. For mixed windows, retain measured pool and measured physical allocation drivers | kWh | By job or metering interval and shift reconciliation | Matched intake, manufacture, testing, rework and release windows | Factory equipment, test benches and relevant shared site services within the disclosed perimeter | Sum dedicated readings and justified shared pool shares attributable to the closed cohort. Reconcile all shared loads and divide attributed kWh by N | Meter register and calibration or plausibility check, intervals, weights, coverage, idle treatment and sum of allocated shares |
| cp_material_fates | vacuum_factory_assembly | Pre-acceptance rejects, packaging and residuals | Stock and quality disposition plus treatment and recovery records | unit or lot ID; material and condition; owning party; net mass; returned, reused, held or removed status; receiver; collection date and treatment evidence | Join rejection and return records to the weighed outbound material and treatment receipt. Retain open stock or unknown treatment until it is resolved | kg | Each return, reject disposition, waste shipment or count close | Same cohort with treatment lag and open stock disclosed | Factory gate and identifiable downstream receivers | Separate actual owner returns and internal reuse from documented waste shipments. Assign each physical quantity once and normalize attributable flows by N | Verified stock entries, handback or disposal record, manifests or receiver confirmation and treatment linkage |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| derive_service_count | vacuum_assembly_service | N equals the count of distinct eligible unit IDs with evidence of first accepted factory handback. Retain the complete cohort with attributable rejected attempts. Report no per-service amounts when N is zero. | `cp_order_gate` | Completed assembly services and matched denominator | `unsd-cpc3-notes-2025`, `biazet-assembly-service` |
| reconcile_physical_flows | Custody inventory | For each individual stock balance, opening stock plus receipts equals closing stock plus net issues, outward returns and recorded losses. Deduct unused internal returns from gross issues. For the whole-gate material balance, reconcile opening material stock and WIP plus physical receipts with closing material stock and WIP plus actual outward mass. Include appliances, packaging, owner returns, treatment shipments and other documented outward mass when applicable. Eliminate internal recirculation and reissue from the whole-gate balance. For an eligible physical exchange use its reconciled cohort amount divided by N. | `cp_custody_stock`, `cp_material_fates`, N | Reconciled observed exchange amounts per service | `eu-ilcd-general-lca` |
| reconcile_exhaust_filter | owner_washable_exhaust_filter; rejected_washable_exhaust_filter | For the verified separately issued washable exhaust filter, reconcile inventory change and new issues to fitted quantities, distinct serviceable returns and evidenced rejects by part and revision. Measure net filter mass directly or multiply verified item count by net mass per item of the same lot. Use the actual receiver and remove no estimated amount from a mixed whole-appliance reject. Normalize the two eligible filter exchanges once against the same first accepted count. | cp_custody_stock; cp_material_fates; derive_service_count | kg per first accepted complete unit | `philips-performer-specification` |
| attribute_and_normalize_energy | factory_electricity | Sum dedicated attributable energy and each measured shared pool multiplied by the cohort's justified driver share. Driver share equals the measured eligible driver divided by the measured driver total for every benefiting job or activity in the window. Divide cohort energy by N, with MJ conversion only if required. | `cp_factory_energy`, N | Attributed factory electricity per service | `eu-ilcd-general-lca` |
| assign_observed_dispositions | Custody returns and waste outputs | Sum the net mass of each actual, atomically identified outbound transfer or waste stream using its final disposition. Use the linked outbound mass divided by N. Retain held and internally recovered material in the stock reconciliation until an actual external crossing. | `cp_custody_stock`, `cp_material_fates`, N | Recorded outgoing physical masses per service by fate | `eu-ilcd-general-lca` |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| order_and_title_quality | Eligibility and reference count | Verify continuity of principal material and product title, distinct fee and authorized first accepted handback. Sample back from accepted serials and forward from receipt lots. | Matched order clauses, evidence of customer ownership, assembly charge, stock receipts, QC disposition and handback records |
| closed_cohort_quality | Stock, output and attempts | The accepted IDs, full cohort build and check attempts, physical stock, reworks, rejects and remaining WIP reconcile within a disclosed measurement tolerance. Review any unexplained deficit or surplus. | Serialized event export, stock ledger with tare, scrap and return records, cut-off and documented reconciliation |
| actual_energy_quality | Shared and dedicated activity | Show scope and coverage of measured energy intervals and basis of any causal driver, including excluded loads and sensitivity of assigned shared energy. Explain estimated or missing data and their effects. | Meter read and confidence checks, line and testing logs, driver calculation and shared-pool checks |
| verified_fate_quality | Waste, recovery and absence claims | Use traceable receiver and actual treatment evidence. Distinguish unverified treatment, observed absence, unavailable data and background modelling choices. | Weight docket, waste receipt, treatment confirmation or recorded unavailable evidence, and site survey |

## 9. Validation Rules

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| validate_eligible_service | Eligibility and reference | Reject applicability when title to the principal components or issued appliance transfers to the provider, the assembly charge is not identifiable, the scope is limited to assembly of an accessory or replacement module, or the product is outside the declared dry household configuration. Mark missing or insufficient fee, title or release evidence as unresolved and withhold a qualified dataset result. | `unsd-cpc3-notes-2025`, `unsd-isic4-2750`, `biazet-assembly-service` |
| validate_gate_and_count | Quantitative reference and custody | Confirm one unit ID per accepted first factory handback. Cross-check conformance, written acceptance authority and physical transfer. Require a positive N over the same cohort as the inventory and reconcile separately reported physical goods with the counted units. Reject counts based on intake, cartons, attempted builds, retests or dispatch alone. | `biazet-household-appliances`, `biazet-assembly-service` |
| validate_stock_and_power | Inventory coverage | Check opening/closing stock, owner physical receipts, separately identified provider inputs, actual metered consumption, treatment, timing and net mass bases. For shared loads verify each assigned share, total coverage and reproducibility. Flag unreconciled stock, physical plus service double counting, unsupported zeroes, nameplate-energy estimates and unjustified allocation. | `eu-ilcd-general-lca` |
| validate_residuals_and_limits | Output scope and quality | Check actual custody transfer or waste disposition and treatment references. Reject speculative recovery credits or duplicated returns in waste. Report absent data and qualifiers as coverage gaps. Review unresolved native flow matches before using the dataset as interoperable guidance. | `eu-ilcd-general-lca` |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Attributional gate-to-gate unit process for separately charged factory assembly of a new household dry canister vacuum cleaner. |
| downstream_use | Direct input when modelling an appliance supply chain. Carry actual upstream customer component inventories independently as needed and include factory conversion only once. |
| allowed_use | Same declared service route, title basis, site, qualified complete configuration and first accepted factory release boundary. |
| excluded_use | Appliance sale, full appliance cradle-to-grave or use-phase inventory, other cleaner routes, field repair, process instructions, regulatory or product conformity claims, and comparison of unverified factory data. |
| required_metadata | Owner and provider site and region, configuration and accessories, contract/fee/title and accepted handback evidence references, representative period, cohort definition, accepted count, physical mass basis and inventory coverage. |
| required_quality_disclosure | Primary data and scope, metering, shared attribution and sensitivity, stock reconciliation, rework and reject handling, provider selection and waste fate, unresolved identities, omitted flows and uncertainties. |
| update_trigger | Another model or component ownership route, site or line change, metering or allocation perimeter change, changed acceptance gate, material energy mix or documented treatment change. |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-notes-2025 | official_guidance | [UNSD CPC Version 3.0 Explanatory Notes, 30 June 2025, pp. 473 and 482](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf) | Division 88 ownership and fee rules, subclass 88757. |
| unsd-isic4-2750 | official_guidance | [UNSD ISIC Rev. 4, class 2750](https://unstats.un.org/unsd/classifications/Econ/Detail/EN/27/2750) | Household electric vacuum cleaner manufacture and adjacent exclusions. |
| biazet-production-archive | literature | [Biazet S.A. brochure, Production, p. 4, 10 February 2014 archive capture](https://web.archive.org/web/20140210232137id_/http://www.biazet.pl:80/pol/pdf_pol.pdf) | Actual manufacture of Philips Specialist, Universe and Mobilo ranges. |
| biazet-household-appliances | literature | [Biazet household appliance production, examples of implementations](https://www.biazet.pl/en/agd/) | Vacuum cleaner implementation, finished devices, outgoing quality and delivery context. |
| applia-biazet-visit-2022 | literature | [APPLiA site visit to Biazet S.A., 28 March 2022](https://applia.pl/z-wizyta-w-biazet-s-a-firmie-czlonkowskiej/) | Independent site observation of finished vacuum cleaner manufacture. |
| biazet-assembly-service | literature | [Biazet product assembly service, product assembly, quality control, traceability and FAQ](https://www.biazet.pl/en/usluga-montazu/) | Distinct customer-owned-parts option, complete assembly, incoming/outgoing quality, tests and client delivery. |
| biazet-cooperation | literature | [Biazet cooperation, project analysis and commercial offer](https://www.biazet.pl/en/wspolpraca/) | Project-specific proposal, scope, costs and delivery stages. |
| philips-performer-specification | literature | [Philips Performer FC9170/67 product specification, pp. 1 and 3](https://www.documents.philips.com/assets/20230414/b6b3c3437bcc4c28901fafe4005fa460.pdf) | Example of a complete corded household dry canister configuration. |
| eu-ilcd-general-lca | handbook | [European Commission JRC ILCD Handbook, General guide for life cycle assessment, 2010, §§7.4, 7.6, 7.9.3](https://eplca.jrc.ec.europa.eu/uploads/ILCD-Handbook-General-guide-for-LCA-DETAILED-GUIDANCE-12March2010-ISBN-fin-v1.0-EN.pdf) | Boundary, inventory, attribution hierarchy and physical allocation guidance. |
