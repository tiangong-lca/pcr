---
pcr_id: pcr.business-and-production-services.support-and-operation-services-to-agriculture-hunting-forestry-fishing-45efb9f7.hunting-services-on-resources-owned-by-others
language: en-US
status: candidate
content_maturity: authored_methodology
sync_with: pcr.zh-CN.md
---

# Contract operation of a wild game unit for commercial food supply

## 1. Scope and Applicability

Use this PCR for a retrospective environmental inventory of a completed contract to operate one declared wild game unit for commercial human-food supply on behalf of the holder of the wildlife resource authority. The assigned operator is responsible for the whole contracted unit operation through first receiver acceptance, including work it delegates. An executed agreement or equivalent contemporaneous records must identify the resource holder, the operator's full assigned responsibility, the distinct authorized food receiver, the way title and custody are transferred, and separate consideration paid for the operating service. The resource holder retains its authority over the originating wildlife resource throughout the covered period. The operator acts on its behalf and has temporary custody only. The receiver may also commission and pay for the work. Require a service settlement record and positive first accepted net mass from the same completed service cohort. [unsd-cpc3-2025; namibia-game-payment-2010; namibia-game-value-chain; victoria-game-receipt]

CPC subclass 86131 covers fee or contract operation of a hunting unit on resources owned by others. This PCR covers the narrower commercial food supply route. Namibia's published description of actual commercial practice identifies separate compensation for the game resource holder and the contracted team responsible for delivery to a distinct receiver. Its industry value-chain study describes actual teams contracted by food handlers. Victorian government guidance independently distinguishes the role commissioned by the resource authority and the licensed food receiving facility. Count the verified fee-paid operating service only where the submitted records also establish full unit responsibility. These sources establish a service type and roles, with lot-level applicability established by the foreground records. [unsd-cpc3-2025; namibia-game-payment-2010; namibia-game-value-chain; victoria-game-receipt]

Exclude population-control or culling support services classified under CPC 86132 even where material reaches a food receiver, recreational guiding, separately commissioned support tasks, own-account harvesting, farming of game, acquisition of wildlife rights or land access, and post-acceptance transport or processing. A rights purchase, land payment, permit or carcass purchase is insufficient evidence of a separate operating service. For a mixed-purpose contract, apply this PCR only to a fully identifiable, separately compensated food-supply operating scope whose resources and lots can be separated. [unsd-cpc3-2025; namibia-game-payment-2010; victoria-game-receipt]

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.support-and-operation-services-to-agriculture-hunting-forestry-fishing-45efb9f7.hunting-services-on-resources-owned-by-others |
| classification_refs | CPC 3.0 Hunting services on resources owned by others, narrower scope. See the manifest and unsd-cpc3-2025. |
| covered_products | Paid full operation of one declared wild game unit for commercial food supply, with a distinct authorized first receiver. |
| excluded_products | Population control or culling support, recreational guiding, individual support tasks, own-account activity, farmed game, land or wildlife right transactions, post-acceptance transport and processing. |
| representative_product | Accepted contracted operating service measured by unique positive net mass of one declared class and state of wild game carcass at first food receiver acceptance. |
| production_route | Completed assigned operation with documented authorization and service settlement, reconciled to qualified closeout and receiver acceptance records. |
| market_state | Paid service closed for the declared contract scope. The receiver's material receipt is recorded as a custody event separately from the service. |

## 3. Reference Flow

### Functional Unit

| Field | Value |
| --- | --- |
| What | Complete contracted operation of one declared wild game unit on the wildlife resource authority holder's behalf for commercial human-food supply. |
| How much | Service corresponding to 1 kg of uniquely counted net accepted wild game carcass mass. |
| How well | A distinct authorized food receiver records identity, documentary acceptance and net mass for the declared carcass class and state. The contract and settlement establish the agreed operating service for the same cohort. |
| How long or cycle | One closed accounting cohort within the effective contract period, including documented failed or repeated work attributable to the assigned operation. |
| reference_flow_link | contracted_wild_game_unit_operation |

### Reference Flow Definition

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Contract operation of a wild game unit for commercial food supply |
| Reference flow property | Mass `93a60a56-a3c8-11da-a746-0800200b9a66` |
| Reference unit group | Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` |
| Reference unit | kg |
| Required qualifiers | Contract ID and closed cohort window; resource holder and continuing documented authority; separate operator and full assigned responsibility; commercial human-food purpose; distinct authorized first receiver; declared carcass class and state; accepted net mass and weighing basis; separate paid operating service settlement and resource attribution; title and custody plus residual dispositions; missing observations and verification limits |

Disclose these qualifiers in the dataset metadata, process notes, reference flow comments or an equivalent field. Mass measures the service output by reference to the matched receiver records. The physical carcass is a separate transfer. Verify the service product flow's native identity and compatibility with the Mass property and kg before linking a native reference exchange. [namibia-game-payment-2010; victoria-game-receipt]

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| receiver_net_mass | contracted_wild_game_unit_operation | Mass `93a60a56-a3c8-11da-a746-0800200b9a66` | kg | Use the authorized receiver's verified weighing record for the accepted portion of each unique lot. Use recorded net mass or subtract recorded tare from gross mass on the same weighing basis. Match lot ID, declared carcass class and state, acceptance, weighing revision and custody. Exclude packaging, rejected portions, non-food diversion and receiving-stage processing yields. [namibia-game-payment-2010; victoria-game-receipt] |
| closed_cohort_mass | contracted_wild_game_unit_operation | Mass | kg | Sum uniquely accepted net masses after final reconciliation to obtain positive Q for one completed service cohort. A duplicate receipt, correction, return or re-submission changes an existing lot record and adds no independent qualifying mass. Separate incompatible carcass states or service assignments only when their obligations, resources and receipts can be attributed independently. Otherwise withhold the normalized result. |
| record_unit_conversion | foreground observation records | Recorded exchange property | native observation unit | Keep original records and units. Convert t to kg by multiplying by 1000, or kWh to MJ by multiplying by 3.6 when the linked exchange requires it. Use density only when evidenced for the actual recorded fuel and measurement basis. Keep exchange numerator units distinct from the service kg denominator. [eu-ef-2021] |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Existing wild game resource, with continuing authority retained by the holder and a documented authorized appointment of the separate commercial food-supply unit operator. |
| starting_condition_role | Declared condition and custody context for the paid service. Separate the wildlife resource and its authority from service remuneration. |
| product_classification_scope | Full commissioned operation on resources controlled by another party, narrowed to a single closed commercial food-supply scope through first accepted receipt. |
| recursive_input_rule | Subcontract inputs for the same completed work must be subdivided into attributable records or linked once as a documented supply component. Prevent double entry of subcontract inventory and a dataset already carrying those exchanges. Never recurse into an identical complete downstream service. |
| upstream_dataset_requirement | Link material resources to compatible datasets by actual type, grade, geography and unit. Document coverage and gaps, including the boundary of subcontract datasets. Existing wildlife authority and bare ownership have no default upstream production proxy. |
| disclosure | Report the role and authority chain, declared cohort window, inclusion decisions, inventory coverage, separate settlement, first receiver acceptance and residual custody. Use coded evidence references and aggregate observations in the dataset. |

### Boundary Rules

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| bd_service_gate | contracted operation and first receiver | Begin with the contract's evidenced opening authority and attributable completed work. Include operator and subcontract resources and contracted pre-acceptance logistics through first verified food receiver acceptance. Place the receiver's subsequent operations and post-acceptance movements outside the product boundary. Reconcile rejected streams or transfer to a documented treatment provider separately. | unsd-cpc3-2025; namibia-game-payment-2010; victoria-game-receipt |
| bd_cohort | attributable service inventory | Match all actual attributable exchanges to the same closed service cohort, including failed or repeated work, rejected lot portions and completed work with no qualifying output within that cohort. Correct earlier administrative entries without duplicating their resource totals. If no positive accepted mass remains, report the activity separately with no normalized result. | eu-ef-2021 |
| bd_observed_environment | environmental flows and context | Include observed resource and emission exchanges only with a documented basis and materiality assessment. Disclose separately any evidenced service-attributable land or ecological change and unresolved impacts. Permission, accepted mass or broad resource setting alone cannot establish a numerical land occupation, biodiversity effect, wildlife biomass extraction or carbon-stock change. | eu-ef-2021 |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| closed_operation | Completed contracted operation through first receiver acceptance | required | Completed qualifying commercial food-supply contract scope, including resources and handoff within the operator's responsibility | Service foreground with separate material custody and waste outputs | 1 kg of the contracted operation service on the positive eligible net receiver-mass basis |

### Process: Completed contracted operation through first receiver acceptance (`closed_operation`)

The following conditional exchange rows represent observations after completion. For an additional material exchange, document its specific identity, quantity, direction and compartment or destination as applicable. Separate different materials and emissions into individual rows. Use unresolved quantities and identities explicitly when evidence is unavailable.

#### Inputs

##### Product flows

###### Attributable petroleum diesel input (`petroleum_diesel`)

For the declared cohort and actual fuel grade, record diesel burned plus documented unburned handling or stock loss attributable to that cohort. Reconcile opening and closing stock, issues, transfers and unused returns, excluding fuel available to another cohort. Record the evidenced destination of any loss and disclose unexplained differences. Use the burned portion alone for combustion.

- Selected flow: Petroleum diesel
- Flow property / unit: Mass / kg
- Amount rule: Attributable diesel burned plus documented attributable unburned diesel losses, divided by Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `eu-ef-2021`

###### Purchased grid electricity (`grid_electricity`)

Record electricity only when the documented contracted boundary contains the corresponding attributable consumption. Identify the supply and metering boundary.

- Selected flow: Purchased grid electricity
- Flow property / unit: Energy / kWh
- Amount rule: Attributable observed electricity / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `eu-ef-2021`

###### Supplied mains water (`mains_water`)

Record purchased mains water only when a service-attributable record identifies its supply and consumption within the boundary.

- Selected flow: Supplied mains water
- Flow property / unit: Volume / m3
- Amount rule: Attributable observed mains water / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `eu-ef-2021`

#### Outputs

##### Product flows

###### Accepted contracted operation service (`contracted_wild_game_unit_operation`)

Count the service upon contract closeout and verified first receiver acceptance for the matched cohort.

- Selected flow: Contract operation of a wild game unit for commercial food supply
- Flow property / unit: Mass / kg
- Amount rule: 1 kg
- Value mode: Fixed value (`fixed_value`)
- Specificity: Product-specific (`product_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `unsd-cpc3-2025`; `namibia-game-payment-2010`; `victoria-game-receipt`

###### Wild game carcass transferred in custody (`accepted_carcass_custody`)

Record the actual accepted physical lot in the custody ledger. Identify the same carcass class and state used by the receiver and identify the documented title transfer independently of the service payment.

- Selected flow: Food-accepted wild game carcass
- Flow property / unit: Mass / kg
- Amount rule: Verified accepted custody mass / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `namibia-game-payment-2010`; `victoria-game-receipt`

##### Waste flows

###### Rejected wild game carcass sent to treatment (`rejected_carcass_waste`)

Record rejected carcass mass as waste only when the documented classification and final custody support treatment as waste. Track authorized non-food material transfer separately if evidenced.

- Selected flow: Rejected wild game carcass waste
- Flow property / unit: Mass / kg
- Amount rule: Attributable observed rejected waste net mass / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `victoria-game-receipt`; `eu-ef-2021`

##### Elementary flows

###### Fossil carbon dioxide emitted to air (`co2_fossil_air`)

Report direct fossil CO2 from attributable combustion through the first receiver's acceptance. Use an origin-resolved measurement or the verified fossil-carbon share of actual burned fuel with a compatible factor. Maintain a separate biogenic CO2 amount for a verified blend. For unresolved fuel origin retain the known total and disclose the missing split.

- Selected flow: Fossil carbon dioxide emission to air
- Flow property / unit: Mass / kg
- Amount rule: Attributable observed or traceably calculated direct fossil carbon dioxide / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `ipcc-mobile-combustion`; `eu-ef-2021`

###### Methane from diesel combustion to air (`diesel_methane_air`)

Record the applicable direct exhaust methane mass by source and interval. Use an individually measured or factor-derived CH4 value.

- Selected flow: Methane from diesel combustion to air
- Flow property / unit: Mass / kg
- Amount rule: Attributable supported species mass / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: ipcc-mobile-combustion

###### Nitrous oxide from diesel combustion to air (`diesel_n2o_air`)

Record the applicable direct exhaust N2O mass on the matched engine and emissions-control basis. Keep N2O separate from NOx.

- Selected flow: Nitrous oxide from diesel combustion to air
- Flow property / unit: Mass / kg
- Amount rule: Attributable supported species mass / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: ipcc-mobile-combustion

###### Carbon monoxide from diesel combustion to air (`diesel_co_air`)

Record direct exhaust CO by applicable source duty and interval. Use an actual measurement or a factor compatible with the equipment and the documented activity basis.

- Selected flow: Carbon monoxide from diesel combustion to air
- Flow property / unit: Mass / kg
- Amount rule: Attributable supported species mass / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: epa-moves-nonroad; epa-moves6-overview

###### Nitrogen oxides from diesel combustion to air (`diesel_nox_air`)

Record direct exhaust NOx using the mass convention supported by the observation or factor, such as NO2-equivalent mass. Confirm the convention of the selected flow. Keep the covered NOx aggregate and its components mutually exclusive.

- Selected flow: Nitrogen oxides from diesel combustion to air
- Flow property / unit: Mass / kg
- Amount rule: Attributable supported species mass / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: epa-moves-nonroad; epa-moves6-overview

###### Primary diesel exhaust particulate matter ≤ 2.5 µm to air (`diesel_exhaust_pm25_air`)

Use the PM2.5 exhaust mass on a size-cut basis compatible with the measurement or factor. Keep non-exhaust dust separate and avoid adding the same particulate mass via another size fraction or total.

- Selected flow: Primary diesel exhaust particulate matter ≤ 2.5 µm to air
- Flow property / unit: Mass / kg
- Amount rule: Attributable supported species mass / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: epa-moves-nonroad; epa-moves6-overview

###### Sulfur dioxide from diesel combustion to air (`diesel_so2_air`)

Use a matched exhaust measurement, a compatible SO2 factor, or a fuel-sulfur balance with an evidenced gaseous sulfur fraction and conversion from S to SO2. For factor or balance estimates verify the actual fuel sulfur basis and separate any sulfur retained or already represented in particulate matter.

- Selected flow: Sulfur dioxide from diesel combustion to air
- Flow property / unit: Mass / kg
- Amount rule: Attributable supported species mass / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: epa-moves-nonroad

###### Biogenic carbon dioxide from blended diesel combustion to air (`diesel_biogenic_co2_air`)

If the burned fuel contains evidenced biogenic carbon, report the matching biogenic share of direct carbon dioxide. Use documented carbon content and origin or a compatible origin-resolved exhaust result. Preserve total CO2 and the origin gap where the split lacks evidence.

- Selected flow: Biogenic carbon dioxide from blended diesel combustion to air
- Flow property / unit: Mass / kg
- Amount rule: Attributable supported species mass / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: ipcc-mobile-combustion

## 7. Allocation and Co-product Handling

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| alloc_direct_first | resources and shared exchange records | Attribute recorded dedicated activity directly. Subdivide periods or meters where possible. For remaining shared resources use a demonstrable observed causal basis, such as metered consumption or recorded aggregate equipment use for comparable measured loads. Reconcile allocated shares to the total with no overlap. Withhold the normalized result when a material shared exchange cannot be attributed credibly. | eu-ef-2021 |
| alloc_payment_custody | service, wildlife resource and physical material receipt | Require distinct lines or records for operating service settlement and payments for material or resource authority. Custody transfer with title held by the resource owner or its designated buyer carries no co-product allocation by the operator. If contracts add a separate marketable operator output, require evidenced subdivision or exclude the mixed scope pending review. Avoid double counting the contracted service when linking its inventory to a separate carcass product system. | namibia-game-payment-2010; eu-ef-2021 |
| alloc_residual_fate | rejected or diverted lot portions | Record mass, authorized final recipient, fate and any attributable waste-treatment burden separately. Assign no substitution, avoided disposal, population-control, biodiversity or carbon credit. If fate is uncertain, disclose the unexplained balance and withhold any result dependent on that fate. | victoria-game-receipt; eu-ef-2021 |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_contract_closeout | closed_operation | Eligibility, authority and fee | Executed agreement or equivalent records, signed closeout, fee settlement | Coded contract, resource-holder, operator and receiver IDs, full responsibility and food purpose, authority and title status, period and cohort IDs, separate service line, accepted closeout or correction ID | Reconcile contemporaneous records from the responsible parties and identify the documentary link to completed lots. Distinguish the operating service fee from title, quota, land and product consideration. | coded records | Once per contract, cohort close and revision | Effective contract term and closure of accounts | One declared unit and its distinct authorized receiver | Retain one resolved settlement chain per qualifying cohort. Separate nonservice payments and excluded work. | Executed instrument, authority evidence, closeout, separate paid service entry and verified link to receipts |
| cp_receiver_mass | closed_operation | Qualifying net accepted mass | Authorized receiver acceptance and archived weighing records | Coded lot and receiver IDs, class and state, original unit, gross and tare or verified net, accepted and rejected portions, weighing evidence, acceptance disposition and revision | Reconcile archived receipt and weighing records by lot and service cohort. Confirm the scale's contemporaneous calibration record and compatible tare or certified net evidence. | kg | Each receipt and correction | Closed cohort including reconciliation of exceptions | First distinct food receiving gate | Select one final eligible accepted net mass per lot as defined in receiver_net_mass and close the matched positive mass basis. | Matched acceptance ticket, scale record and reconciliation trail |
| cp_aggregate_resources | closed_operation | Resource, subcontract and direct exchange observations | Meter, issue, supplier and service records | Coded cohort, asset or service ID, aggregate observation, overall attributable effort total if recorded, resource grade, unit, source, direct or shared attribution, included supplier exchange evidence | Read only completed records and reconcile attribution to cohort obligations. Use any recorded aggregate effort total for coverage and attribution checks only. Identify direct exchange measurements or supported factors and any linked datasets already carrying the exchange. | original exchange units | By recorded observation or settlement, reconciled at close | Full closed cohort including attributable repeats and failures | Contracted foreground and evidenced pre-acceptance subcontract components | Sum per exchange and compatible unit, after removing duplicates and separating activity for other contracts. Use matched mass to normalize. | Retained readings, aggregate effort reconciliation when available, documented allocation and dataset scope |
| cp_engine_and_handoff | closed_operation | Combustion, included goods movement and receiving gate | Closed service, asset, fuel, transport and supplier records | Coded cohort and asset, acceptance checkpoint, covered duty interval, source class, fuel grade, combustion and stock quantities, volume-to-mass or energy basis, sulfur and carbon origin where relevant, controls, actual receiving gate, provider dataset coverage | Match source intervals to the completed cohort and actual receipt. Distinguish documented road carriage, non-road equipment and any stationary auxiliary in the service. Align direct measurements or applicable factors with that source. Link any water residual from documented within-gate activities to its actual collection or discharge destination. | kg fuel, source-appropriate activity units and kg emitted | Per record, leg or supported interval and closeout | Completed cohort and verified pre-acceptance intervals | Actual contracted foreground and evidenced supplier operation up to first independent authorized receiver acceptance | per 1 kg reference flow | Issue, operation and acceptance records, actual provider boundary, fuel specifications, any point of discharge or recipient record, and emissions calculation trace |
| cp_custody_and_fate | closed_operation | Physical lot and residual disposition | Custody register, receiving record and authorized fate evidence | Coded lot and revision IDs, stated mass and unit, material classification, custody or title event, recipient and disposition | Reconcile accepted, rejected, diverted and pending portions against recorded material movement. Distinguish holder title transfer from operator custody. | kg | Each evidenced disposition and final reconciliation | Closed cohort and any linked recorded treatment evidence | Contracted boundary, receiving gate and authorized treatment handoff | Keep one record per physical transfer and fate. Flag unclosed balances and unresolved fates separately. | Receiver or treatment receipt, authority record and signed mass reconciliation |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| calc_qualified_mass | contracted_wild_game_unit_operation | For each eligible unique lot use the final documented accepted net kg. When only gross and tare are recorded for the accepted portion, subtract like-basis tare from gross after unit alignment. Q is the sum of these positive accepted net masses. Withhold the normalized result if Q is unavailable or nonpositive. | cp_contract_closeout; cp_receiver_mass | Q in kg of eligible first receiver mass | namibia-game-payment-2010; victoria-game-receipt |
| normalize_observation | petroleum_diesel, grid_electricity, mains_water, rejected_carcass_waste, co2_fossil_air, diesel_methane_air, diesel_n2o_air, diesel_co_air, diesel_nox_air, diesel_exhaust_pm25_air, diesel_so2_air, diesel_biogenic_co2_air | For each exchange, divide its cohort total in compatible observation units by Q. Include resources of unsuccessful or corrective work attributable to that cohort. Keep unknown amounts and supported zeros distinct. | Q; cp_aggregate_resources; cp_engine_and_handoff; cp_custody_and_fate | Attributable exchange amount per 1 kg reference flow | eu-ef-2021 |
| calculate_engine_air | co2_fossil_air, diesel_methane_air, diesel_n2o_air, diesel_co_air, diesel_nox_air, diesel_exhaust_pm25_air, diesel_so2_air, diesel_biogenic_co2_air | For each actual source and species, use a compatible measured released mass or sum documented burned fuel or another applicable activity × matched factor over disjoint source intervals. Retain original activity and factor units, conversions and coverage. Distinguish road duty, non-road duty and any stationary auxiliary by the documented source class and control conditions. Verify fuel origin and support any sulfur correction with the actual basis. For any source segment accounted for by a complete fuel-and-use activity dataset, do not add the covered fuel supply or direct exhaust again. If fuel and exhaust are modelled separately, use supply-only upstream fuel. Carry unquantified possible emissions as missing and report zero only with evidence of absence. | cp_engine_and_handoff; cp_aggregate_resources | Supported kg by species and actual air compartment before division by Q | ipcc-mobile-combustion; epa-moves-nonroad; epa-moves6-overview; eu-ef-2021 |
| reconcile_custody | accepted_carcass_custody, rejected_carcass_waste | For any common mass boundary, reconcile recorded physical mass to accepted, rejected, separately diverted and still pending portions and report the discrepancy at the documented reconciliation tolerance and retain the original quantities and units. Count only final accepted mass in Q. Do not combine weights measured at different physical states without documented conversion. | cp_receiver_mass; cp_custody_and_fate | Reconciled physical transfer and residual ledger, with open discrepancies | victoria-game-receipt; eu-ef-2021 |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_service_role | Full operation, authority and payment | Fully identify the actual operating scope, unchanged holder authority over the originating resource, documented custody and title, and payment for completed operation. Establish a distinct authorized receiver. | Matched authority, executed agreement or equivalent, service invoice and verified settlement, closeout and receiver record |
| dq_mass_gate | Reference denominator | Check compatible carcass class and state, archived calibrated mass, positive net acceptance, one current record per lot and reconciliation of corrections. | Receiver's matched weighing and acceptance records, revision trail and cohort mass total |
| dq_resource_coverage | Foreground inventory and uncertainty | Compare resource and custody record coverage against the complete closed cohort. Report direct, shared and subcontracted quantities, uncertainty, confirmed absent activity and gaps separately. There are no transferable default ranges for resource use, rejects, direct releases or ecological impacts. | Source readings, uncertainty disclosure, documented subdivision and exchange reconciliation |
| dq_custody | Material handoff and residuals | Record traceable authorization and custody for each actual route. Disclose disputed or unknown fates and any unresolved flow identity. | Coded manifests, verified final disposition receipts and reconciliation record |

## 9. Validation Rules

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| val_contract_and_receipt | applicability and service output | Require credible evidence of full paid operation, distinct resource-holder and operator roles, a distinct authorized receiver, and linkage among closeout, service settlement and accepted lots. Fail cases that document only a land, rights or carcass purchase, separately supplied support, or population control. | unsd-cpc3-2025; namibia-game-payment-2010; namibia-game-value-chain; victoria-game-receipt |
| val_mass_and_effort | denominators and foreground exchanges | Confirm unique accepted net kg, positive Q, common period and declared carcass state, compatible units, no duplicate correction entries, and complete coverage of both productive and zero-output attributable work. Withhold a normalized result for a missing or unreliable denominator or a material unclosed inventory balance. | victoria-game-receipt; eu-ef-2021 |
| val_engine_handoff | Combustion source and custody match | Reconcile support activity by source and covered interval against the documented receiver checkpoint, accepted cohort and actual waste or water destination where relevant. Require compatible amount and identity evidence for emission rows and retain gaps. Exclude downstream processing and supplier exchanges already covered by the selected representation. | ipcc-mobile-combustion; epa-moves-nonroad; epa-moves6-overview; victoria-game-receipt; eu-ef-2021 |
| val_exchange_coverage | native dataset use | Verify exchange identity, flow type, direction, units, compartments and source links before binding any native exchange. Disclose each omitted or unverified flow, unresolved custody and unavailable observation. | eu-ef-2021 |
| val_claim_limits | interpretation and reuse | Restrict conclusions to retrospective environmental inventory for the qualified completed contract scope. Exclude operational planning, food safety certification, legality determinations and claims about wildlife or habitat outcomes. | victoria-game-receipt; eu-ef-2021 |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | secondary_dataset |
| downstream_use | Inventory for an equivalent documented contracted food-supply service through first accepted receipt. |
| allowed_use | Retrospective assessment and linking once as contracted operating service in a compatible downstream product model, with independent physical carcass custody accounting. |
| excluded_use | Operational planning, population-control service, food-safety certification, legal authorization, environmental crediting, a generic carcass product dataset or comparison across incompatible custody and mass bases. |
| required_metadata | Contract and authority references, responsibilities, cohort window, carcass class and state, first receiver and weighing basis, positive Q, separate billing and material custody decisions. |
| required_quality_disclosure | Record and exchange coverage, methods for included resources and direct releases, unresolved identities, uncertainty, fate coverage and material exclusions. |
| update_trigger | Change to responsibility, resource authority, title or custody, accepted state, receiving gate, material allocation basis or verified foreground source coverage. |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-2025 | official_guidance | [UN Statistics Division, CPC Version 3.0 Explanatory Notes, physical PDF p. 464](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=464) | Fee or contract unit operation and the distinct population-control support subclass. |
| namibia-game-payment-2010 | official_guidance | [Van Schalkwyk and Hoffman, Guidelines for the Harvesting of Game for Meat Export, 2010, §§2.3–2.4, printed pp. 15–17, supported by Namibia's MET and GTZ](https://the-eis.com/elibrary/sites/default/files/downloads/literature/Guidelines%20for%20the%20harvesting%20of%20game%20for%20meat%20export.pdf) | Documented commercial contracting practice, retained resource authority, distinct resource and team payments, and separate food receiver. |
| namibia-game-value-chain | official_guidance | [Namibian Ministry of Industrialisation, Trade and SME Development, Growth Strategy for Namibia's Game Meat Industry and Associated Value Chains, pp. 18–19](https://mit.gov.na/documents/41692/64347/Game%2BMeat_Strategies_Web.pdf/6d135994-e74f-2e01-2a27-6d236e94cff0?download=true&t=1600687407555) | Observed distinct contracted operator and food-receiver roles in the commercial value chain. |
| victoria-game-receipt | official_guidance | [Victoria DJSIR, Processing of wild deer, commercial purposes](https://djsir.vic.gov.au/game-hunting/processing-of-wild-deer) | Separate contracting authority, authorized operator, licensed food receiving gate and distinction of non-food destinations. |
| eu-ef-2021 | official_guidance | [Commission Recommendation (EU) 2021/2279, Annex I §§3.2.2, 4.3, 4.5, 4.6](https://eur-lex.europa.eu/legal-content/EN/TXT/PDF/?uri=CELEX%3A02021H2279-20211230) | Foreground boundary, subdivision, physical attribution, inventory and data-quality accounting principles. |
| ipcc-mobile-combustion | method_factor | [IPCC 2006 Guidelines, Vol. 2, Ch. 3, §§3.2–3.3 including §3.2.1.1](https://efdb.ipcc-nggip.iges.or.jp/public/2006gl/pdf/2_Volume2/V2_3_Ch3_Mobile_Combustion.pdf) | Activity by documented source class, fossil and biogenic carbon accounting, and gas-specific CH4 and N2O calculation. |
| epa-moves-nonroad | method_factor | [US EPA, Exhaust and Crankcase Emission Factors for Nonroad Compression-Ignition Engines in MOVES3.0.2, EPA-420-R-21-021, §§2–9 and 11](https://nepis.epa.gov/Exe/ZyPURL.cgi?Dockey=P1013KWQ.TXT) | Scope, duty and pollutant bases for actual non-road compression-ignition engines, including exhaust PM2.5 and sulfur partition. |
| epa-moves6-overview | official_guidance | [US EPA, Overview of EPA’s Motor Vehicle Emission Simulator (MOVES6), EPA-420-R-26-005, §§3.1 and 4.1](https://www.epa.gov/system/files/documents/2026-10/420r26005.pdf) | Distinguish the mobile source classes and road/non-road modelling boundaries. Select a matched local emissions method before use. |
