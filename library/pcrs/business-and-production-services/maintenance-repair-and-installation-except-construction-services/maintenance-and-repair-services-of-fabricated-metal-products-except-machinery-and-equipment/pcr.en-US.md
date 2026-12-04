---
pcr_id: pcr.business-and-production-services.maintenance-repair-and-installation-except-construction-services.maintenance-and-repair-services-of-fabricated-metal-products-except-machinery-and-equipment
language: en-US
status: candidate
sync_with: pcr.zh-CN.md
---

# On-site rolling-function repair of fabricated-steel supermarket carts

## 1. Scope and Applicability

Use this method for a contracted, paid repair of an identifiable customer-owned, manually pushed supermarket cart whose fabricated-steel structure remains in use. The store has withdrawn the cart because a passive wheel or caster is worn or has failed. The provider performs actual wheel or caster restoration at the same store site, then documents the first effective rolling and safety checks and the authorized handoff of the same cart to the store. The service restores the cart's ability to roll and steer for ordinary shopping under the store's recorded release criteria. Ownership stays with the customer throughout temporary repair custody. Record the paid scope with a work order and the related charge or settled service record, including a defensible split when part of a broader contract.

The UNSD explanatory note expressly includes the repair of shopping carts within the wider fabricated-metal repair subclass. Carriage Trade distinguishes repair and return of withdrawn carts from recovery and broader fleet service. CasterHQ documents paid, on-site wheel and caster work, with parts listed separately and fees often based on caster count. Wanzl distinguishes shopping-cart inspection, repair, washing and scrap pickup. These sources substantiate the type of service and its separability. Establish an individual cart's eligibility and outcome from the originating site's records. See `unsd-cpc-shopping-cart-repair-2025`, `carriage-trade-shopping-cart-service`, `casterhq-onsite-wheel-caster-repair`, `wanzl-retail-service-turnkey`.

Exclude new-cart manufacture or sale, resale of refurbished inventory, self-service parts purchases, rental, standalone collection or retrieval, fleet washing and disinfection, general store cleaning, inspection without actual repair, frame rebuilding, and electronic containment-system work. Exclude powered carts and electric mobility aids, as well as primarily plastic or non-retail carts. A held cart, a cart that remains unfit, a scrapped cart and a substituted cart earn no service output. Retain the burdens of actual attributable attempted work on the first three outcomes in the matched cohort.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | `pcr.business-and-production-services.maintenance-repair-and-installation-except-construction-services.maintenance-and-repair-services-of-fabricated-metal-products-except-machinery-and-equipment` |
| classification_refs | See the single narrower classification reference in the manifest and the explanatory note described in §11. |
| covered_products | Paid on-site repair restoring rolling function of the same customer-owned nonpowered fabricated-steel supermarket cart. |
| excluded_products | New, exchanged, rented or provider-owned resale carts, parts-only deliveries, independent retrieval, cleaning or inspection, structural reconstruction, electronic containment work and powered mobility aids. |
| representative_product | One manually propelled steel supermarket cart removed from use for worn or failed rolling gear, repaired and accepted back by its authorized custodian. |
| production_route | Repair order and same-site custody entry, fault confirmation, wheel or caster work, first effective rolling and safety checks with any rework, then authorized handoff at that site. |
| market_state | Completed paid service on the existing asset. A cart returned physically remains the customer's own asset. |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Restore ordinary rolling and steering of a withdrawn manually propelled fabricated-steel supermarket cart by actual on-site wheel or caster repair and return that same cart to the authorized customer representative. |
| How much | One service for one uniquely identified and accepted cart. |
| How well | The same cart passes the customer's documented effective rolling and safety criteria in the declared service configuration, and acceptance and handoff are recorded thereafter. |
| How long or cycle | From withdrawal presented for the authorized service and first attributable dispatch through first effective checked and authorized return. Close the related attempted repairs, material balances and residue records for the declared cohort without implying a use duration. |
| reference_flow_link | `repair_service` |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | On-site rolling-function repair of a fabricated-steel supermarket cart |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | item |
| Required qualifiers | Contract and fee evidence; customer ownership; store and declared period; cart ID, steel configuration and nondriven status; recorded pre-repair wheel or caster fault and withdrawal; actual repair and part configuration; rolling and safety check results; first authorized same-cart return; matched cohort and positive count; dispatch, parts and residue scope; allocation and data coverage. |

The token `item` denotes one service event on one accepted cart. The native count basis is Item(s) at unit factor 1. Verify a dedicated compatible service flow before issuing a native dataset. Keep the physical cart movements, part counts and recorded weights separate from the accepted service count.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| `one_accepted_cart` | reference product | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` | item | Count the first passing and authorized handoff of each distinct asset ID once in the reporting cohort. Include only work ordered and performed on the same customer-owned cart. Inventory amount and unit remain separate from the number of parts, invoices, attempts, and carts presented. |
| `matched_basis` | all inventory rows | Number of items | item | Divide attributable row totals by the strictly positive accepted cart count from the same cohort. Preserve each measured numerator unit and keep parts, net mass, dispatch activity and custody counts distinct. |
| `actual_mass_and_energy` | measured masses, electricity and dispatch | Observed native property | kg, kWh, L, km | Use net weights, tared containers and scale uncertainty. If using quantity times measured unit mass, match the same specification and lot or document representative sampling. Preserve actual meter units. Where conversion is required, 1 kWh equals 3.6 MJ. Convert fuel volume to mass only where required using a traceable fuel-specific density and measurement basis. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | An identifiable defective, nonpowered fabricated-steel supermarket cart owned by the customer, removed from use and listed on a paid repair order at the declared store. Account for the first attributable mobilization. |
| starting_condition_role | Existing asset entering temporary repair custody and the service foreground, with ownership retained by the customer. |
| product_classification_scope | On-site maintenance and repair of rolling function of an existing fabricated-metal shopping cart. Return of the same asset and charges for components do not create a new cart product. |
| recursive_input_rule | Record the cart at entry and exit against the same asset ID as custody movements. Keep internal transfers and retests internal. Do not link custody to prior copies of this repair service or duplicate the cart's original manufacture. |
| upstream_dataset_requirement | Link actual consumed parts, repair consumables, attributable energy and vehicle operation, and actual attributable residue transport and treatment. In a broader cart study, link manufacture of the existing asset once in its separate product system and add the repair service once. |
| disclosure | Declare service site, contract and cohort cutoffs, storage and custody, vehicle and metering coverage, repair versus bundled tasks, background links and exclusions, disposition responsibility and closure. |

### Boundary Rules

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `scope_eligible_order` | work order and custody | Verify the owner and authorized custodian, paid repair, nondriven fabricated-steel construction, withdrawal for a passive wheel or caster fault, and actual work at the designated store. Split any independent task by work record and activity. | `unsd-cpc-shopping-cart-repair-2025`, `carriage-trade-shopping-cart-service`, `casterhq-onsite-wheel-caster-repair`, `wanzl-retail-service-turnkey` |
| `scope_rolling_gate` | site operations and handoff | Include attributable preparation, diagnosis, movement within the site, wheel or caster work, necessary local preparation or cleanup of the work area, checks, rework and handling. Stop the use-facing service at the first documented effective check and subsequent authorized return of that same cart at the same site. Retain evidence of the actual check and authorization with its timestamp and ID. A repaired-part invoice alone cannot establish the gate. | `carriage-trade-shopping-cart-service`, `casterhq-onsite-wheel-caster-repair`, `wanzl-retail-service-turnkey` |
| `scope_dispatch_utility` | service mobilization and actual resources | Include attributable vehicle movements, return and empty legs, recorded idling, electricity for service tools and actual attributable support loads. Where the overall visit also provides washing, retrieval or another unrelated service, split travel and utilities using §7. Report material differences among store footprints and handle missing resources as evidence gaps. | `carriage-trade-shopping-cart-service`, `casterhq-onsite-wheel-caster-repair`, `wanzl-retail-service-turnkey`, `ghg-protocol-product-standard-2011` |
| `scope_failure_fates` | unsuccessful work, stock and waste | Include actual attributable work even when the cart fails or remains held. Follow removed parts and provider-managed waste to verified transfer and treatment. Record owner returns separately and report verified owner-managed downstream treatment only when included in the declared scope and counted once. Account for relevant dispatch return or waste treatment after the physical cart handoff without adding another service unit. | `carriage-trade-shopping-cart-service`, `wanzl-retail-service-turnkey`, `ghg-protocol-product-standard-2011` |
| `scope_existing_asset` | stock and downstream linkage | Use the existing cart as the declared starting condition. Outside the service foreground are original cart manufacture, ordinary shopping use after the accepted handoff, deferred unrelated repairs and eventual end-of-life of released carts. Verified waste from this repair attempt remains attributable. No avoided manufacture or additional use period is credited. | `unsd-cpc-shopping-cart-repair-2025`, `ghg-protocol-product-standard-2011` |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| `dispatch` | Field dispatch | conditional | Travel, empty or return leg, idling or charging attributable to the actual provider visit or repeat visit. Establish a zero travel case with site evidence. | Mobilize and return the service crew, tools and carried stocks. Allocate shared leg burdens to activities once. | Attributable vehicle resource quantity per reference flow |
| `repair` | On-site repair, check and handoff | required | The actual repair and its eligibility, check, return and closure are documented for the matched cohort. | Restore rolling function and document handoff. Include checks, attempted repairs, retained stock and actual disposition pathways. | `repair_service` |

Part and residual cards apply only to the named physical exchange when observed. Record other actual supplies, packaging, equipment loads, waste routes and emissions as separate identified exchanges where material under the declared goal. Keep absent resources distinct from unmeasured ones. Reconcile all material and utility ledgers even while native identity remains unresolved.

### Process: Field dispatch (`dispatch`)

#### Inputs

##### Product flows

###### Diesel fuel (`dispatch_diesel`)

For actual diesel dispatch, identify the purchased grade or blend as supplied, supply geography and the source interval. Keep separate from gasoline.

- Selected flow: Diesel fuel
- Flow property / unit: Volume / L
- Amount rule: Include attributable reconciled litres actually burned plus separately documented attributable unburned losses. Include each supplied blend or its evidenced constituent supplies once.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `epa-mobile-combustion-2023`; `ghg-protocol-product-standard-2011`

###### Motor gasoline (`dispatch_petrol`)

For actual gasoline dispatch, identify the purchased grade or blend as supplied, supply geography and the source interval. Keep separate from diesel.

- Selected flow: Motor gasoline
- Flow property / unit: Volume / L
- Amount rule: Include attributable reconciled litres actually burned plus separately documented attributable unburned losses. Include each supplied blend or its evidenced constituent supplies once.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `epa-mobile-combustion-2023`; `ghg-protocol-product-standard-2011`

###### Low-voltage grid electricity for service-vehicle charging (`dispatch_charging`)

This charging exchange covers the service vehicle's grid draw.

- Selected flow: Low-voltage grid electricity for service-vehicle charging
- Flow property / unit: Energy / kWh
- Amount rule: When battery-electric dispatch occurs, use attributable supply-side charging electricity and include charging losses once. Confirm voltage and grid region.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `ghg-protocol-product-standard-2011`

#### Outputs

##### Elementary flows

###### Fossil carbon dioxide to air (`dispatch_fossil_co2`)

Use the fossil share of the actual fuel carbon or a compatible origin-resolved measurement. Preserve supported total CO2 and disclose any unresolved origin split.

- Selected flow: Fossil carbon dioxide to air
- Flow property / unit: Mass / kg
- Amount rule: Supported attributable tailpipe mass divided by N for separately modelled operation.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `epa-mobile-combustion-2023`

###### Methane to air from vehicle exhaust (`dispatch_methane`)

Use a compatible measured or calculated tailpipe CH4 mass. Account for evaporative releases separately where identified and supported.

- Selected flow: Methane to air from vehicle exhaust
- Flow property / unit: Mass / kg
- Amount rule: Supported attributable tailpipe mass divided by N for separately modelled operation.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `epa-mobile-combustion-2023`

###### Nitrous oxide to air from vehicle exhaust (`dispatch_nitrous_oxide`)

Use a compatible measured or calculated tailpipe N2O mass. Track separately from NOx.

- Selected flow: Nitrous oxide to air from vehicle exhaust
- Flow property / unit: Mass / kg
- Amount rule: Supported attributable tailpipe mass divided by N for separately modelled operation.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `epa-mobile-combustion-2023`

###### Biogenic carbon dioxide from road tailpipe to air (`dispatch_biogenic_co2`)

Use the documented biogenic carbon content of the actual burned fuel blend, such as bioethanol in gasoline or biodiesel in diesel, or a compatible origin-resolved measurement. Keep the fossil share separate.

- Selected flow: Biogenic carbon dioxide from road tailpipe to air
- Flow property / unit: Mass / kg
- Amount rule: Supported attributable quantity divided by N
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `epa-mobile-combustion-2023`

###### Carbon monoxide from road tailpipe to air (`dispatch_carbon_monoxide`)

Use measured or calculated CO mass matched to the attributable vehicle and operating phases.

- Selected flow: Carbon monoxide from road tailpipe to air
- Flow property / unit: Mass / kg
- Amount rule: Supported attributable quantity divided by N
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `epa-moves6-road`

###### Nitrogen oxides from road tailpipe to air (`dispatch_nox`)

Match the supported mass convention, such as mass as NO2, to the actual factor, result and selected flow. Use an aggregate or identified constituents only once for their common coverage.

- Selected flow: Nitrogen oxides from road tailpipe to air
- Flow property / unit: Mass / kg
- Amount rule: Supported attributable quantity divided by N
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `epa-moves6-road`

###### Primary road tailpipe particulate matter ≤ 2.5 µm to air (`dispatch_exhaust_pm25`)

Use a compatible primary exhaust PM2.5 mass and size cut. Separate brake and tyre wear and resuspended dust. Do not add overlapping particulate size fractions or totals.

- Selected flow: Primary road tailpipe particulate matter ≤ 2.5 µm to air
- Flow property / unit: Mass / kg
- Amount rule: Supported attributable quantity divided by N
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `epa-moves6-road`

###### Sulfur dioxide from road tailpipe to air (`dispatch_sulfur_dioxide`)

Use measured SO2 mass or a compatible source-specific estimate. For a fuel sulfur balance verify sulfur content in actual burned fuel, the emitted gaseous share and S-to-SO2 basis. Exclude sulfur counted as particulate sulfate.

- Selected flow: Sulfur dioxide from road tailpipe to air
- Flow property / unit: Mass / kg
- Amount rule: Supported attributable quantity divided by N
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `epa-road-fuel-sulfur`

### Process: On-site repair, check and handoff (`repair`)

#### Inputs

##### Product flows

###### Failed customer-owned fabricated-steel supermarket cart (`cart_for_repair`)

The cart crosses into temporary repair custody without a change of title.

- Selected flow: Failed customer-owned fabricated-steel supermarket cart
- Flow property / unit: Number of items / item
- Amount rule: Record entry into the provider's temporary repair custody by the stable asset ID, including each later failed or open outcome once. This is an owner asset transfer at the same site.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `carriage-trade-shopping-cart-service`

###### Passive replacement shopping-cart wheel (`replacement_wheel`)

A wheel can be supplied independently of the swivel caster that carries it.

- Selected flow: Passive replacement shopping-cart wheel
- Flow property / unit: Mass / kg
- Amount rule: Record actual wheel consumption separately from complete caster assemblies. Record each stock-keeping unit, condition, material evidence and net quantity. Count an integral wheel only as part of the complete caster.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `casterhq-onsite-wheel-caster-repair`

###### Complete passive shopping-cart swivel caster (`replacement_caster`)

The complete swivel caster is a separately procured running-gear assembly.

- Selected flow: Complete passive shopping-cart swivel caster
- Flow property / unit: Mass / kg
- Amount rule: Record actual net consumption of complete passive swivel casters including any integral wheel. Substantiate origin and design with compatible part records and include material used on failed attempts.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `casterhq-onsite-wheel-caster-repair`

###### Steel shopping-cart wheel axle (`replacement_axle`)

A separately issued axle can restore a wheel without replacing the whole assembly.

- Selected flow: Steel shopping-cart wheel axle
- Flow property / unit: Mass / kg
- Amount rule: Record only actually consumed separately issued axle stock, with alloy or grade when known. An axle integrated in a stock wheel or caster stays within that assembly.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `casterhq-onsite-wheel-caster-repair`

###### Steel wheel ball bearing (`replacement_bearing`)

A separate steel bearing can be issued against a wheel repair ticket.

- Selected flow: Steel wheel ball bearing
- Flow property / unit: Mass / kg
- Amount rule: Record a ball bearing only when separately supplied and used. The bearing supplied within a complete wheel or caster remains part of that component.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `casterhq-onsite-wheel-caster-repair`

###### Low-voltage grid electricity for repair tools (`repair_electricity`)

Powered tools and their charging can draw from the store's supply.

- Selected flow: Low-voltage grid electricity for repair tools
- Flow property / unit: Energy / kWh
- Amount rule: Record metered electricity attributable to portable tools, their charging and the repair footprint, where present. Count the metered parent and subsidiary loads once. Record a hand-tool-only visit with evidence when no on-site electricity is consumed.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `ghg-protocol-product-standard-2011`

#### Outputs

##### Product flows

###### On-site rolling-function repair of a fabricated-steel supermarket cart (`repair_service`)

The reference output measures the completed restoration. The accepted event is the first authorized handoff of the same cart after documented effective rolling and safety checks.

- Selected flow: On-site rolling-function repair of a fabricated-steel supermarket cart
- Flow property / unit: Number of items / item
- Amount rule: 1 item
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `carriage-trade-shopping-cart-service`

###### Accepted customer-owned fabricated-steel supermarket cart (`cart_released`)

The accepted cart leaves the provider's temporary repair custody at the same site.

- Selected flow: Accepted customer-owned fabricated-steel supermarket cart
- Flow property / unit: Number of items / item
- Amount rule: Record the physical cart transferred back to the authorized store representative, by matched asset identity and handoff. This movement carries no sale or new manufacture and earns no additional service unit.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `carriage-trade-shopping-cart-service`

###### Unaccepted customer-owned fabricated-steel supermarket cart returned in custody (`cart_returned_failed`)

A failed physical return closes custody without a release to shopping use.

- Selected flow: Unaccepted customer-owned fabricated-steel supermarket cart returned in custody
- Flow property / unit: Number of items / item
- Amount rule: When an unaccepted cart goes back to its owner for disposition, record the condition, identity and explicit hold from use. A cart sent to waste by the provider follows the waste account instead.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `carriage-trade-shopping-cart-service`

##### Waste flows

###### Discarded passive shopping-cart wheel (`removed_wheel`)

A removed wheel may be transferred intact to an identified waste handler.

- Selected flow: Discarded passive shopping-cart wheel
- Flow property / unit: Mass / kg
- Amount rule: Record removed whole wheels handed to a documented treatment operator or waste custodian. Exclude wheels still within a whole removed caster and distinguish a verified non-waste return.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `wanzl-retail-service-turnkey`

###### Discarded passive shopping-cart swivel caster (`removed_caster`)

A removed caster may leave the repair scope as a single waste assembly.

- Selected flow: Discarded passive shopping-cart swivel caster
- Flow property / unit: Mass / kg
- Amount rule: Record removed complete passive caster assemblies as dispatched when managed as waste. Split physically separated fractions only when measured and accounted by distinct fate, instead of also counting the complete assembly.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `wanzl-retail-service-turnkey`

###### Ferrous scrap from separated cart running-gear components (`ferrous_part_scrap`)

Ferrous scrap is a segregated waste only where it exists as a distinct physical stream.

- Selected flow: Ferrous scrap from separated cart running-gear components
- Flow property / unit: Mass / kg
- Amount rule: Record weighed segregated ferrous axle or bearing scrap when released to a documented recipient. Exclude metal still counted inside a transferred caster, wheel or complete cart.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `wanzl-retail-service-turnkey`

###### Discarded fabricated-steel supermarket cart (`terminal_cart_waste`)

A terminally failed cart may leave under documented owner-approved waste disposition.

- Selected flow: Discarded fabricated-steel supermarket cart
- Flow property / unit: Mass / kg
- Amount rule: Record a whole failed cart only if the owner authorizes disposal and the scoped job is responsible for the actual outbound waste transfer. Track its ID and verified destination, remove the cart from accepted count and exclude separately removed parts from the cart net weight.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `wanzl-retail-service-turnkey`

## 7. Allocation and Co-product Handling

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `allocate_direct_first` | carts, parts and shop energy | Subdivide by cart, activity, site and interval where direct records exist. For genuinely shared repair-tool or support electricity, use measured power and run time or another demonstrated physical driver for each beneficiary and reconcile allocated loads to the common meter. Require separate support for repair-only local cleanup in a bundled operation. | `carriage-trade-shopping-cart-service`, `ghg-protocol-product-standard-2011` |
| `allocate_visit_legs` | shared routes, repeat visits and idling | Assign dedicated legs and idling directly. Reconcile all multi-stop legs, depot legs and return travel against route totals. For common legs and shared stops, allocate by documented causal work, for example attributable technician minutes by service activity where these reflect trips serving those activities. Use all supported recipients in the allocation denominator, including other stops and co-served nonrepair tasks. Use measured fuel or charging by leg where available. If only interval totals exist, use measured distance or duty only where compatible with the route and vehicle energy pattern. Record assumptions, alternatives and uncertainty, or flag allocation as incomplete. Cart and caster counts, invoice values and missing vehicle logs alone do not justify a share. | `casterhq-onsite-wheel-caster-repair`, `wanzl-retail-service-turnkey`, `ghg-protocol-product-standard-2011` |
| `allocate_attempts` | failed work, rework and open cases | Assign consumptions and actual trips to the matched repair cohort, including failed and repeated actions. Retests and repeated visits before the first qualifying handoff remain part of the original attempted service. Bound carryover by asset ID and work order and reconcile opening and closing balances. Assign the recorded amounts once when closing a defensibly matched cohort or leave the incomplete case disclosed. A cohort with zero accepted carts cannot yield a unit process intensity. | `carriage-trade-shopping-cart-service`, `ghg-protocol-product-standard-2011` |
| `allocate_returns` | physical custody, scrap and usable returns | Treat same-cart returns and verified owner-retained parts as custody, without co-product credit. For waste, assign the supported transport and treatment route once. A separately sold or diverted useful part needs evidence of product status, a distinct receiving activity and a documented allocation treatment. Keep ordinary segregated recyclable scrap and recovered usable parts distinct and avoid substitution credits in this foreground. | `unsd-cpc-shopping-cart-repair-2025`, `wanzl-retail-service-turnkey`, `ghg-protocol-product-standard-2011` |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

Keep primary ledgers linked by site, work order, asset ID, activity and date. Protocols support evidence independently of any unverified native exchange identity.

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `cp_order_gate` | `repair` | Service eligibility, custody and acceptance | Work order, inspection and authorized handoff ledger | Fee line and owner declaration; site; cart tag and construction; withdrawal condition; fault; work and attempt IDs; applicable check criteria; measured or observed outcomes; gate timestamp and authorized acceptor; final outcome | Match receipts, asset tags and booked work to actual repair records. Obtain dated records of the effective rolling and safety check and confirm the same asset in the first authorized handoff. Record open, failed, repeat and disposal states. | item; dated event | Every cart and attempt, check and handoff | Opening, period events and justified closing evidence for the matched cohort | Declared store, its disclosed repair area and physical custody interface | Deduplicate qualifying handoffs by cart ID, track all attempted cart IDs independently and reconcile all closing statuses. | Contract and fee records, original tags, signed or access-controlled acceptance and exception log |
| `cp_parts` | `repair` | Part use, provenance and transfers | Delivery, vendor specification, stock, issue and installation ledger | Supplier, part number and batch; part type, new or reused; customer or provider stock; composition as supplied; net mass and count; stock issue and return; installed, scrapped and held parts; cart ID and destination | Read invoices, batch and component records and stock movements, confirm actual installation or other fate per attempt. Weigh net items or use matched measured piece masses. Document source and prior status for reused parts and verify where they came from. | item by distinct part, kg net | Each receipt, issue, return, use or disposition | Opening and closing stock and all movements through matched closure | Store or vehicle repair stock and any identified supplier or owner transfer point | Keep parts separate by specification and phase and reconcile issues and returns. Include failed-attempt consumption. Avoid counting a whole assembly and its internal parts twice. | Vendor records, scales and tare, sample coverage, stock reconciliation and cart-tagged work orders |
| `cp_dispatch` | `dispatch` | Vehicle activity, fuel and charging | Dispatch itinerary, time, odometer, telematics, fuel and charger ledger | Vehicle identity and energy type, base and stops, timestamp, route/leg ID, km, drive and idle time, measured fuel or charging, charging region and loss basis, shared activities and service duty, empty legs and returns, unit and factor provenance if used | Record route-level position or odometer, exact stops and activities, measurements and calibration or reconciled fuel records. Match charge meter and source to vehicle use. Reconcile beginning and closing energy stocks if only fills or charges are metered. For a documented model, record geographic, fuel, duty and boundary compatibility and split upstream supply from tailpipe operation without overlap. Reconcile the matched fuel stock opening, deliveries, transfers and closing balance, verifying separately actual burned quantity and attributable documented unburned losses and their fates. Exclude unused returned or carried-forward fuel. Disclose unexplained differences. Match measurements or factors to actual vehicle class and model year, powertrain and fitted controls, fuel grade and blend, activity phase and local conditions. Use time, distance, starts, burned fuel or other units only where required by the applicable factor. Convert a volume or energy basis using verified fuel properties as needed. | km; min; L by fuel; kWh at charge point; kg by identified emission | Each leg, stop, idle interval and refill or charge | Actual outward, shared, repeat and return legs, matched to reporting cohort | Provider base, all connected service stops and vehicle or charger footprint | Subdivide and assign direct legs first, allocate shared activity against all its recipients and reconcile fuel or charge totals against the route ledger. Track supported emissions by substance. | Dispatch records, receipts, telematics, charging logs, calibration, coverage match and documented allocation and emission model |
| `cp_site_energy` | `repair` | Portable tool energy and support utilities | Meter and equipment duty record | Utility type, site and meter, recorded unit, time, opening and closing readings, served area, device, load and operating duty, parent reads, attributable cleanup and shared charge | Meter actual tool and charging energy when applicable. Record matched opening and closing readings, shared duty, and how supplementary loads are treated. Document evidenced manual-only operation and any material unmetered loads. | kWh for electricity; native units for observed additional utilities | Each visit or measured interval, including rework | Matched operating and standby intervals within the cohort | Store repair footprint, portable equipment and identifiable support boundary | Reconcile submeters with parent totals. Allocate genuinely shared use by evidenced cause and count it once. | Timestamped readings and calibration, equipment log, meter map and clear absent versus unmeasured status |
| `cp_residuals` | `repair` | Removed items, custody and disposition | Removed-part, failed-cart, stock and waste manifest ledger | Cart ID or lot, removed item ID, quantity, net weight, composition, condition, storage, approved fate, owner decision, dispatch date, transporter, recipient, ticket and treatment evidence | Track the actual outcome from removal or failed disposition, separating retained/reused, owner return, supplier return and observed treatment. Weigh net items by distinct material, item and actual fate. Verify transfer and receiving evidence and flag unverified downstream fate. | item; kg net by item and fate | Each removal, storage movement, item release or waste pickup | Matched period through documented closure, including stock carried past cutoff | Repair area, holding area, owner handoff and attributable transfer chain | Reconcile exclusive fates and closing stock; sum by physical item and route. Link carts and loose parts without overlap and include attributable waste transport or treatment only once. | Calibrated weights, owner release for disposal, receiving tickets, stock ledger and identity match |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `count_accepted_carts` | repair service and inventory denominator | Count distinct eligible cart IDs with actual repair and the first passing rolling and safety check followed by authorized same-cart handoff. Exclude unresolved and terminally failed outcomes. No intensity is calculated for a zero denominator. | Matched work order, cart ID, repair and check events, handoff and final status from `cp_order_gate` | N, count of accepted service items | `unsd-cpc-shopping-cart-repair-2025`, `carriage-trade-shopping-cart-service`, `casterhq-onsite-wheel-caster-repair`, `wanzl-retail-service-turnkey` |
| `normalize_actual_exchanges` | all inventory rows | For each exchange, divide the reconciled direct plus attributable shared quantity by N. Preserve native numerator units. Include failed and repeated work matched to the cohort and keep asset custody quantities separate from the reference service. | N, opening and closing balances, direct totals and documented shared contributions | Quantity per reference flow by atomic exchange | `ghg-protocol-product-standard-2011` |
| `dispatch_share` | vehicle and crew mobilization | Sum dedicated resource quantities plus each shared leg's measured resource multiplied by the cohort's recorded causal driver divided by that leg's total driver across all served activities. For direct fuel inventory use compatible operation factors for supported emissions only, and remove any duplicate tailpipe or energy already covered by a linked operation dataset. | Route totals, dedicated and shared legs, actual fuel or charging, chosen driver, factor and life-cycle coverage evidence from `cp_dispatch` | Attributable fuel, charge or transport operation and nonoverlapping emission quantities | `casterhq-onsite-wheel-caster-repair`, `ghg-protocol-product-standard-2011` |
| `dispatch_tailpipe` | dispatch_fossil_co2, dispatch_methane, dispatch_nitrous_oxide, dispatch_biogenic_co2, dispatch_carbon_monoxide, dispatch_nox, dispatch_exhaust_pm25, dispatch_sulfur_dioxide | For each actual combustion segment, use compatible measured released mass or sum each disjoint supported activity × species-specific factor. Use actual burned fuel alone for fuel-based factors. Separate start, running and applicable idle coverage to avoid overlap. Record each amount by species and receiving compartment. A battery-electric leg has no fuel tailpipe, and mixed powertrains use the actual source mode. Use a complete vehicle operation dataset covering fuel and use once per covered segment, or combine supply-only data with attributed foreground use. Track material quantities and unsupported emissions as gaps. Record zero only with supporting evidence. | cp_dispatch, actual attributable fuel and covered activity, documented factor or measured mass, actual release and provider coverage | Attributable kg by species and receiving compartment before division by N | `epa-mobile-combustion-2023`, `epa-moves6-road`, `epa-road-fuel-sulfur` |
| `reconcile_assets_and_parts` | asset IDs, part stocks, residuals and custody | Match opening plus receipts to closing hold plus accepted return, failed return and authorized disposal. Match parts by SKU and subassembly to installed, waste, non-waste returns and closing stock. Reconcile net masses at the same configuration and measurement basis, including added and removed parts, and keep measurement uncertainty and unexplained differences visible. | Intake and release events, part counts and masses, opening and closing stock, each distinct approved fate from `cp_order_gate`, `cp_parts` and `cp_residuals` | Custody and parts balance by ID, part, state and fate, with differences | `carriage-trade-shopping-cart-service`, `wanzl-retail-service-turnkey`, `ghg-protocol-product-standard-2011` |
| `reconcile_energy` | site utility and charging | Compute interval consumption from matched readings and retain their source units. Add independently metered loads only outside the parent footprint, and reconcile shared recipient quantities to the shared load. Apply the documented unit conversion only as needed. | Time-aligned readings, served footprint, load and duty driver, routing and charging records from `cp_site_energy` and `cp_dispatch` | Attributable nonoverlapping utilities in stated units with unresolved remainder | `ghg-protocol-product-standard-2011` |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| `quality_traceable_gate` | cohort and completed service | Record the same asset ID from intake through check and authorized return. Preserve ordered timestamps and actual results. Link repeat visits and failed work. Disclose unmatched IDs, open status and cutoffs. | Contract, site repair ticket, asset register, dated check, acceptance log, stock and disposition records |
| `quality_measurements_and_fates` | parts, vehicle, metering and material outcomes | Prefer primary evidence from the actual site, route and period. Record measurement precision, calibration and blank intervals, provenance, observed fates, stock adjustments, the physical allocation basis and sensitivity when consequential. Investigate differences outside a documented uncertainty or acceptance tolerance. An unexplained imbalance is neither a measured emission nor proof of zero loss. | Weighing and meter records, stock audit, dispatch and charger records, supplier evidence, transfer tickets and allocation calculation |
| `quality_limits` | quantities and representativeness | Report missing measurements and incompatibility of background data by site and operating configuration. Public service descriptions provide no transferable quantified parts, energy, trip, failure, waste or useful-life ranges. Use observed data and evidence-backed background factors matched to the declared inventory. | Comparison of evidence scope and site records, completeness statement and sensitivity on substitute data |

## 9. Validation Rules

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `validate_scope_and_gate` | completed service eligibility | Require scoped paid work on a customer-owned and identified nondriven fabricated-steel supermarket cart withdrawn for a passive wheel or caster fault. Require actual restoration work, passing effective rolling and safety checks and authorized handoff at the same store for the same item. Tonnes, part counts, prices, batch averages, duplicated claims, exchanged carts and no-repair inspections cannot establish this output. | `unsd-cpc-shopping-cart-repair-2025`, `carriage-trade-shopping-cart-service`, `casterhq-onsite-wheel-caster-repair`, `wanzl-retail-service-turnkey` |
| `validate_cohort` | denominator and intensity | Require N greater than zero. Agree accepted IDs against the work and handoff ledgers, exclude failed, held or scrapped carts, and reconcile the burdens of attempted services, rework and carryover. Verify joins on store, contract, asset, event and period. A service with missing acceptance is unresolved. | `carriage-trade-shopping-cart-service`, `ghg-protocol-product-standard-2011` |
| `validate_inventory_balance` | resources, disposition and asset linkage | Verify atomic identities and units before linking; confirm native service identity separately. Reconcile parts and transfer fates, net mass, meters and dispatch legs within documented tolerance and no overlap of return travel, parts embedded in assemblies, utilities or treatment. No presumed zero data gap or assumed scrap credit. | `casterhq-onsite-wheel-caster-repair`, `wanzl-retail-service-turnkey`, `ghg-protocol-product-standard-2011` |
| `validate_dispatch_combustion` | Attributable dispatch combustion and energy boundary | Match the covered source and interval to actual route records, applicable class and factor conditions. Verify fuel supply versus burn and documented loss, origin and compatible mass conventions, as well as checked provider overlap. Disclose missing possible emissions. | `epa-mobile-combustion-2023`, `epa-moves6-road`, `epa-road-fuel-sulfur` |
| `validate_valid_use` | data coverage and claims | Verify assumptions and background compatibility, document allocation, evidence completeness and skipped checks. Review significant unresolved quantities, fates or native identities before relying on the dataset. A check at handoff establishes the recorded service gate. General product safety certification, lifetime extension, avoided new cart manufacture and comparative environmental claims require independent evidence and an appropriate additional study. | `carriage-trade-shopping-cart-service`, `wanzl-retail-service-turnkey`, `ghg-protocol-product-standard-2011` |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Foreground unit process for qualified on-site repair service. A reviewed, representativeness-qualified service dataset may serve as `secondary_dataset` or `background_dataset` for compatible studies. |
| downstream_use | Apply one service in a matching cart operation and maintenance model. Preserve continuing asset ownership and one upstream manufacturing linkage in that model. Use the specified waste responsibilities and scope. |
| allowed_use | Environmental inventory of evidenced same-cart paid restoration at qualifying stores for the documented configuration, repair scope, dispatch and acceptance criteria. |
| excluded_use | New cart goods or renting a cart, a different repair or site without comparability evidence, end-of-life of an accepted cart, proof of technical or safety conformity, life extension, or avoided impacts. |
| required_metadata | Site and time, contract and fee evidence, asset class and matching key, scope and checks, acceptance role and time, count and attempt outcomes, actual parts provenance and fates, dispatch and utility footprint, allocation and background links. |
| required_quality_disclosure | Measured coverage and uncertainty, unresolved native identities and balances, allocated and estimated shares, missing energy or fates, post-gate modelling boundary and implications for representativeness. |
| update_trigger | Material change in cart configuration, contracted activity, acceptance evidence, service area, part or site records, dispatch technology or routing, resource allocation or residual treatment. |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc-shopping-cart-repair-2025 | official_guidance | [UNSD CPC Version 3.0 Explanatory Notes, 30 June 2025, PDF p. 466](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=466) | Express inclusion of shopping-cart repair in the broader fabricated-metal repair subclass. |
| carriage-trade-shopping-cart-service | literature | [Carriage Trade, Shopping Cart Service](https://www.carriage-trade.com/cart-service.html) | Direct provider account of out-of-service repair with safety inspection and return to service. Distinguishes full fleet service and recovery. |
| casterhq-onsite-wheel-caster-repair | literature | [CasterHQ, Shopping Cart Wheel & Caster Repair](https://casterhq.com/pages/shopping-cart-wheel-caster-repair) | Direct provider account of separately priced field work on running gear, itemized parts and separation from parts-only sales. Pricing describes scope and is not an output measure. |
| wanzl-retail-service-turnkey | literature | [Wanzl, Service & Turnkey Solutions, printed pp. 4–5](https://www.wanzl.com/Downloads/Prospekte/Sonstiges/1828_WanzlRetail_Service%26Turnkey_Solutions_US.pdf) | OEM descriptions of inspection, wheel and caster replacement, washing and scrap pickup as distinct operations. These offer no evidence of any particular cart's release. |
| ghg-protocol-product-standard-2011 | standard | [WRI and WBCSD, Product Life Cycle Accounting and Reporting Standard, 2011, chs. 6–9](https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf) | General grounding for scope, boundary, collection, data quality and physical allocation choices. Cart-specific eligibility, accounting and measurement rules require site evidence. |
| epa-mobile-combustion-2023 | method_factor | [US EPA, Direct Emissions from Mobile Combustion Sources, December 2023, §§1–4](https://www.epa.gov/sites/default/files/2020-12/documents/mobileemissions.pdf) | Fuel reconciliation, separate fossil and biogenic CO2 and separate vehicle-matched CH4 and N2O. |
| epa-moves6-road | method_factor | [US EPA, Overview of the Motor Vehicle Emission Simulator (MOVES6), §§1.1 and 3.1–3.4](https://www.epa.gov/system/files/documents/2026-10/420r26005.pdf) | Road emissions matched to vehicle and duty. Distinguishes running, starts, idle, and non-exhaust wear. |
| epa-road-fuel-sulfur | method_factor | [US EPA, Fuel Effects on Exhaust Emissions from Onroad Vehicles in MOVES3, §9, continued in MOVES6](https://www.epa.gov/sites/default/files/2020-11/documents/420r20016.pdf#page=112) | On-road fuel sulfur, sulfur dioxide and particulate sulfate balance for applicable sources. |
