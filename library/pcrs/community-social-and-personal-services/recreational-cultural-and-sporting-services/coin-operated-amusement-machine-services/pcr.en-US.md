---
pcr_id: pcr.community-social-and-personal-services.recreational-cultural-and-sporting-services.coin-operated-amusement-machine-services
language: en-US
status: candidate
sync_with: pcr.zh-CN.md
---

# Coin-paid non-redemption physical pinball game

## 1. Scope and Applicability

This PCR covers one player's actually completed physical pinball game paid by coins at the individual solid-state cabinet in a venue with separately free entry. The operator presents a powered and serviceable machine. A coin-origin paid credit is applied to one player's slot, and that player reaches a normal game finish. Include attributable paid and unsuccessful attempts, readiness, cabinet operation, coin handling, service and any evidenced common premises support. Free or service plays remain distinct in the operating and allocation records. The covered cabinets do not redeem points or play for cash, goods or redeemable tickets. A game can offer a nonredeemable replay or extra ball under the installed settings. Entries bundled into an admission ticket, separately rented machine space, other machine types, gambling, device manufacture, and standalone repair are outside this service boundary. Sources are `unsd-96930`, `pinball-hall`, `pinball-free` and `stern-operation`.

The Las Vegas Pinball Hall of Fame documents free venue entry and physically playable games paid at the machine. It lists the Stern 2003 Lord of the Rings solid-state cabinet and explicitly describes the collection as non-redemption. Pins Mechanical Co. Charlotte separately says its pinball machines require quarters and distinguishes other activities. These are real operator offerings. The listings do not establish the price, settings, installed machine revisions, game durations or completed player count for a given study cabinet. Sources are `pinball-hall`, `pinball-free`, `pinball-games` and `pins-quarters`.

Stern's matching model manual separates inserted coins, credits posted and deducted at player start, normal completion after game balls, abnormal termination, and programmed replay or extra-ball features. The published audit table distinguishes raw coin events, paid credits, used free credits, diagnostic counters and score or duration bands. A machine-level counter is a cross-check, and paid completion requires a joined player-slot outcome or a validated sample that observes the originating credit and the finish. The manufacturer describes real playfield, coins, diagnostic and repair operations, including replacing worn balls and rubbers. Determine how the studied cabinet is actually configured, cleaned and repaired. Sources are `stern-operation`, `stern-audit`, `stern-upkeep` and `stern-parts`.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.community-social-and-personal-services.recreational-cultural-and-sporting-services.coin-operated-amusement-machine-services |
| classification_refs | CPC 3.0 96930, narrower. Separately coin-paid completed player-game on a non-redemption physical pinball cabinet. |
| covered_products | Actual cabinet-based paid game and verified associated operation, coin-origin credit handling, availability, setup, maintenance and common support. |
| excluded_products | Free or service game as reference output, bundled park or arcade admission, machine-space rental, redemption, electronic or mechanical gambling, other game types, device sale and independently sold repair. |
| representative_product | One normally completed coin-paid player-game on an operating solid-state non-redemption physical pinball machine in a freely admitted venue. |
| production_route | Present serviceable cabinet and posted charge → accept coin and post eligible paid credit → deduct credit to a player slot → complete the ordinary game with a normal end state → reconcile outcomes and credit ledger. |
| market_state | The cabinet operator actually delivers the game and an eligible paid player completes it. |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | One player's completed, separately coin-paid standard physical pinball game on a non-redemption cabinet. |
| How much | One item per matched paid player slot that finishes normally. Count eligible slots separately when multiple players share cabinet time. Coins, credits issued or unused, additional balls, free or service credits and failed paid starts do not create units. |
| How well | Verify cabinet configuration, coin-origin payment actually applied, mechanical game and scoring available, actual qualified finish, and no prize redemption. An observed normal rules-compliant end can follow loss of a ball or a nonfault penalty under the installed rules. Separately classify power loss, sustained malfunction, abandonment, reset, or abnormal termination. |
| How long or cycle | From application of the player's credit and start through the player's recorded normal end. Trace power and affected operations to actual elapsed cabinet states. Measure shared multiplayer elapsed time once. Record credible start, outcome and completion time for each observed slot. |
| reference_flow_link | `completed_paid_pinball_game` |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Completed coin-paid physical pinball game for one player |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | item |
| Required qualifiers | Venue and individual cabinet; installed software and credit rules; separate coin payment and non-redemption; credited player and finish criteria; paid free and service origin and unused stock; period reset and retry treatment; gameplay modes and actual elapsed time; socket meter and shared-load scope; cabinet history and component disposition. |

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| `normal_paid_player_game` | `completed_paid_pinball_game` | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` | item | Count one identifiable paid player slot only upon its evidenced normal end. Track tender, equivalent paid credits, their application and outcome as different series. Do not substitute the audit total, actual coins, paid credit purchases, free-credit awards, starts or balls. |
| `measured_machine_and_premises_energy` | `pinball_cabinet_electricity`; `pinball_shared_premises_electricity` | Energy | kWh | Keep plug load and allocated site load disjoint. Use calibrated meter intervals or measured real W multiplied by actual state hours. Do not multiply cabinet duration for individual multiplayer slots. Rated power or mean game time alone is insufficient to determine energy. |
| `physical_care_and_actual_movement` | `coin_collection_van_trip`; `pinball_cabinet_life_share`; `replacement_steel_pinball`; `replacement_pinball_rubber_ring`; `pinball_playfield_plastic_polish`; `replacement_pinball_coil_stop`; `replacement_pinball_control_board`; `replacement_pinball_playfield_lamp`; `discarded_pinball_steel`; `discarded_pinball_rubber`; `discarded_pinball_control_board` | Distance, item shares and mass | vehicle-km; item; kg | Use actual vehicle kilometres for eligible transport, compatible fractional item shares for equipment, and mass on verified parts or product basis. Distinguish repair, put into use, retained stock and material sent to treatment. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | The operator has installed and prepared an individually coin-operated non-redemption pinball cabinet in a venue admitting visitors independently of game purchase. |
| starting_condition_role | Cabinet readiness and prices permit an offer. The physical delivery starts with paid credit applied to the player slot and ends with its verified completed game or a separately recorded noncompletion. Include attributable preparations and maintenance. |
| product_classification_scope | Individually coin-paid separately offered physical pinball with no redeemable reward. Exclude the venue visit and sale or rental of the machine itself. |
| recursive_input_rule | Trace kWh, genuine premises share, repair and actual collection, reusable installed equipment, verified consumables, treatment and retained or reconditioned parts. Match each physical exchange and provider boundary once. |
| upstream_dataset_requirement | Use compatible electricity conditions, equipment coverage and timing, actual part and polish identities, supplied or operated transport boundaries and accepted treatment. |
| disclosure | Identify cabinet and actual settings, purchase and credit records, state and completion ledger, physical measurement and full observation coverage, eligibility and shared sources, asset life and actual waste fate. |

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `individual_game_gate` | `completed_paid_pinball_game` | Require normal paid operation of a non-redemption physical pinball cabinet with independent coin payment. Separate admission packages, independently rented space, monetary gambling and exchangeable prize provision. Retain unused credit, rejected or returned payment, unqualified outcome and linked retry records. Keep single-game extra balls and a free replay distinct. | `unsd-96930`; `pinball-hall`; `pinball-free`; `stern-operation`; `stern-audit` |
| `disjoint_actual_support` | `pinball_cabinet_electricity`; `pinball_shared_premises_electricity`; `coin_collection_van_trip` | Include actual socket loads and evidenced purchased or operated support. Identify attributable staff handling, maintenance and testing, meter parent relationships and only directly recorded physical coin collection or movement. Cash values and the retrieved metal coins are financial reconciliation entries. Count any actually attributable procurement or service impacts by physical records. | `pinball-games`; `pinball-history`; `stern-audit`; `stern-upkeep` |
| `equipment_and_material_gates` | `pinball_cabinet_life_share`; `replacement_steel_pinball`; `replacement_pinball_rubber_ring`; `pinball_playfield_plastic_polish`; `replacement_pinball_coil_stop`; `replacement_pinball_control_board`; `replacement_pinball_playfield_lamp`; `discarded_pinball_steel`; `discarded_pinball_rubber`; `discarded_pinball_control_board` | Recognize refurbished and retained components. Keep installed components, a later replacement, documented reuse and waste treatment distinct. Enter an evidenced outsourced repair dataset for precisely its scope or use the disjoint actual exchanges. Additional material observed removals and releases need individual identity, quantities and real receiver or environmental compartment. | `pinball-games`; `stern-parts`; `stern-upkeep` |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| `play` | Paid player-game and cabinet electricity | required | Verify coin-origin paid application, actual outcome and the machine's physical use by all operating states. | reference service | per reference flow |
| `support` | Coin handling and eligible shared premises support | conditional | Track coin and credit reconciliation in all cases. Physical travel and common facility exchanges require actual attribution and source bounds. | shared and dedicated support | per reference flow |
| `care` | Installed pinball cabinet, maintenance and waste | required | Track installed and retained parts, actual routine or outsourced work, component use and physical destinations. | equipment and physical care | per reference flow |

### Process: Paid player-game and cabinet electricity (`play`)

#### Inputs

##### Product flows

###### Electricity for the physical pinball cabinet (`pinball_cabinet_electricity`)

Measure actual cabinet inlet or socket kWh. Identify active play, powered attract standby, failed start, restart, diagnostic or service use, and shutdown. Keep display, sound, lamps, control and playfield loads inside a single meter boundary unless intentionally subdivided across disjoint measurements.

- Selected flow: Electricity for the physical pinball cabinet
- Flow property / unit: Energy / kWh
- Amount rule: Actual attributable quantity per reference flow.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_power`
- Sources: `stern-operation`; `stern-upkeep`

#### Outputs

##### Product flows

###### Completed coin-paid physical pinball game for one player (`completed_paid_pinball_game`)

One for each identified coin-paid player-game normally completed, joined to applied eligible credit and the normal finish. Multiplayer sessions may contribute a separate unit for each individual qualified slot. Extra balls and the paid start are parts or evidence of a game, and do not add a unit.

- Selected flow: Completed coin-paid physical pinball game for one player
- Flow property / unit: Number of items / item
- Amount rule: 1 item
- Value mode: `fixed_value`
- Specificity: `generic`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `method_formula`
- Collection protocol: `cp_game`
- Sources: `unsd-96930`; `pinball-hall`; `stern-operation`; `stern-audit`

### Process: Coin handling and eligible shared premises support (`support`)

#### Inputs

##### Product flows

###### Electricity for shared pinball premises services (`pinball_shared_premises_electricity`)

Use only documented attributable shared lighting, ventilation or electric climate control. Assign disjoint metering after separating cabinet plug loads and allocate across physical users. Ancillary bar, food, merchandise, other games and unpowered exhibits retain their own eligible shares.

- Selected flow: Electricity for shared pinball premises services
- Flow property / unit: Energy / kWh
- Amount rule: Actual attributable quantity per reference flow.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_shared`
- Sources: `pinball-free`; `pinball-games`; `pins-quarters`

###### Operator van service for actual coin collection (`coin_collection_van_trip`)

Include only documented van legs attributable to this machine's actual coin handling, including assigned positioning or return, where this vehicle service is appropriate. Capture real occupied uses, route length and vehicle basis. If a purchased collection dataset already covers its transport, use the matched coverage once. Manual coin removal alone implies no trip.

- Selected flow: Operator van service for actual coin collection
- Flow property / unit: Distance / vehicle-km
- Amount rule: Actual attributable quantity per reference flow.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_coins_support`
- Sources: `pinball-history`; `stern-audit`

#### Outputs

### Process: Installed pinball cabinet, maintenance and waste (`care`)

#### Inputs

##### Product flows

###### Installed commercial physical pinball cabinet (`pinball_cabinet_life_share`)

Use the identified, installed or refurbished cabinet composition and verified useful duty. Reconcile original electromechanical and electronic parts, actual prior operation and new additions. Distinguish component maintenance and real retirement from the initial unit inventory.

- Selected flow: Installed commercial physical pinball cabinet
- Flow property / unit: Number of items / item
- Amount rule: Actual attributable quantity per reference flow.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_assets`
- Sources: `pinball-games`; `stern-operation`; `stern-upkeep`

###### Replacement steel pinball (`replacement_steel_pinball`)

Verify actual installed replacement, material and counted quantity. Weigh matching balls or use verified unit mass times received and used quantity. Use actual replacement history and attributable useful interval, keeping stocked, reused and discarded balls separate.

- Selected flow: Replacement steel pinball
- Flow property / unit: Mass / kg
- Amount rule: Actual attributable quantity per reference flow.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_assets`
- Sources: `stern-upkeep`

###### Replacement pinball playfield rubber ring (`replacement_pinball_rubber_ring`)

Identify installed ring model and material. Weigh replacements or use verified part mass and the install count. Track measured reuse, or treat routine changes in the comparable operation pool.

- Selected flow: Replacement pinball playfield rubber ring
- Flow property / unit: Mass / kg
- Amount rule: Actual attributable quantity per reference flow.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_assets`
- Sources: `stern-upkeep`

###### Plastic polish used for pinball playfield care (`pinball_playfield_plastic_polish`)

Record actual polish and modeled formulation and quantity used by job, by measured dispensing or reconciled container mass. Limit to applicable materials and actual care. The maker's example product does not establish the facility purchase or its dosage.

- Selected flow: Plastic polish used for pinball playfield care
- Flow property / unit: Mass / kg
- Amount rule: Actual attributable quantity per reference flow.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_care`
- Sources: `stern-upkeep`

###### Replacement pinball flipper coil stop (`replacement_pinball_coil_stop`)

Use a physically identified installed coil stop and relevant part specification for actual repair. Match replaced parts, observed duty and included parts boundaries so they enter once.

- Selected flow: Replacement pinball flipper coil stop
- Flow property / unit: Number of items / item
- Amount rule: Actual attributable quantity per reference flow.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_assets`
- Sources: `stern-upkeep`

###### Replacement electronic pinball CPU and sound board (`replacement_pinball_control_board`)

Record only a verified independent purchase and installed board on the solid-state cabinet, with actual board type, previous use and refurbishment effects. Avoid repeating boards embedded in the selected machine or a procured repair including parts.

- Selected flow: Replacement electronic pinball CPU and sound board
- Flow property / unit: Number of items / item
- Amount rule: Actual attributable quantity per reference flow.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_assets`
- Sources: `pinball-games`; `stern-parts`

###### Replacement pinball playfield lamp (`replacement_pinball_playfield_lamp`)

Record true replacement lamp technology and installed quantity. Audit status or displayed brightness is not an estimate of lamp exchanges. Separate the actual handling of removed units and track continuity of use if retained.

- Selected flow: Replacement pinball playfield lamp
- Flow property / unit: Number of items / item
- Amount rule: Actual attributable quantity per reference flow.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_assets`
- Sources: `stern-upkeep`

#### Outputs

##### Waste flows

###### Discarded steel pinballs (`discarded_pinball_steel`)

Measure withdrawn balls actually discarded and use the traced scale, recycler or treatment receipt. Removed balls kept for reuse or supplier return remain separate inventory movement.

- Selected flow: Discarded steel pinballs
- Flow property / unit: Mass / kg
- Amount rule: Actual attributable quantity per reference flow.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_assets`
- Sources: `stern-upkeep`

###### Discarded pinball playfield rubber rings (`discarded_pinball_rubber`)

Use actual removed and discarded rubber ring mass and observed treatment. Rubber rings and general mixed waste intake are different quantities. Reconcile repair-job and receiver evidence.

- Selected flow: Discarded pinball playfield rubber rings
- Flow property / unit: Mass / kg
- Amount rule: Actual attributable quantity per reference flow.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_assets`
- Sources: `stern-upkeep`

###### Discarded pinball CPU and sound board (`discarded_pinball_control_board`)

Weigh actual discarded board or use its verified mass and retirement record. Confirm electronics treatment, and distinguish reuse, shipment for repair and transfer for disposal.

- Selected flow: Discarded pinball CPU and sound board
- Flow property / unit: Mass / kg
- Amount rule: Actual attributable quantity per reference flow.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_assets`
- Sources: `pinball-games`; `stern-parts`

## 7. Allocation and Co-product Handling

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `individual_outcome_and_retry_allocation` | `completed_paid_pinball_game`; `pinball_cabinet_electricity` | Assign measured session loads where possible. If paid and free players share a cabinet session, use observed individual active turn time or another justified usage basis within that session without duplicating elapsed cabinet energy. An interrupted or unfulfilled paid attempt contributes actual burden and no output. Transfer a directly linked burden to a completed replacement once and deduct it from any originating pool, including across periods. When a replacement preserves the original paid claim and entitlement without a full refund, count its normal completion once against that claim. A separately awarded replay, free promotion or service credit has its own provenance and does not raise the paid denominator. | `stern-operation`; `stern-audit`; `pinball-hall` |
| `machine_and_shared_support_allocation` | `pinball_cabinet_electricity`; `pinball_shared_premises_electricity`; `coin_collection_van_trip` | Assign physically dedicated burdens to the supported use. Allocate remaining standby, common diagnostics and routine support across all actual uses served by the machine, including genuine free play, with a comparable observed driver such as active use time. Use the relevant driver for shared premises, including users of every served cabinet or other function, and eligible actual trip use for shared service vehicles. Trace private or demonstration uses separately. Keep paid-related failed attempts and routine paid-service readiness with the compatible paid cohort where supported. Do not allocate from coin face value, gross sales or redemption value. | `stern-audit`; `stern-upkeep`; `pinball-games`; `pinball-history` |
| `asset_life_and_care_allocation` | `pinball_cabinet_life_share`; `replacement_steel_pinball`; `replacement_pinball_rubber_ring`; `pinball_playfield_plastic_polish`; `replacement_pinball_coil_stop`; `replacement_pinball_control_board`; `replacement_pinball_playfield_lamp`; `discarded_pinball_steel`; `discarded_pinball_rubber`; `discarded_pinball_control_board` | Use the installed cabinet’s and major replacement’s recorded past and expected remaining duty across uses on a common basis. Apply its attributable share for the reporting interval. Assign routine polish and repair to the actual supporting work period or job. Do not count inventory still stored or repeat previously used retained pieces as new purchases. Separate waste only if its treatment is outside already selected asset or repair coverage. | `pinball-games`; `stern-parts`; `stern-upkeep` |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `cp_game` | play | attributable ordinary paid completed player-game | operator-observed game events, cabinet audit, configuration and incident log | cabinet ID, installed software, session and anonymous player slot, credit-linked start, actual played and bonus balls, finish or fault condition, rhythm and time, abnormal stop, duplicate restart, make-good claim, refund and eligibility indicator | Observe or securely link from payment and credit use to the normally completed player slot. Document legitimate programmed penalty, interrupted ball or game, free or service use and linked replacement. Validate sample design where individual joined data are only sampled. | item; min; h | per cabinet and session or representative validated sampling by settings and state | same operation period, including carried credit and completion disposition | assessed physical cabinet and normalized game cohort | per reference flow | matched payment status, actual operations, individual finish and separate diagnostics |
| `cp_power` | play | socket electricity by cabinet state | plug or submeter interval and clocked observation, repair job records | kWh or measured real W, elapsed time, simultaneous slots, start, active loaded, attract standby, credited wait, failure, service/testing and shutdown, meter boundaries | Use calibrated socket/inlet measurement. Observe states and clock reconcile against cabinet history. Use actual real W and state duration where suitable. Reconcile interval subloads to the parent supply and report unsupported measured differences. | kWh; W; h | each dedicated interval or representative sample by actual power state | same or materially compatible operation period including powered availability and support | physical cabinet socket, dedicated test scopes and documented contained devices | per reference flow | meters, time match and state/repair evidence |
| `cp_coins_play` | play | Cabinet credits and cash changes by session, reconciled to the game counter without inferring completion from payment | Cabinet cash and credit reconciliation | Cabinet and session IDs, opening/closing credit, coins inserted, resets, discounts or refunds, game counter cross-check | Join cash and credit changes to the observed session, recording settlement without presuming payment equals completed play. Only cp_game establishes the eligible completion count. | item; record | At each observed session or cash settlement interval, and whenever pricing, credit settings or counter configuration changes or resets | From opening credit and cash balances through posting, starts, resets, reversals or replacement credits to the closing balances, carrying unused credits into their linked observation periods | The assessed physical cabinet's coin acceptor, installed credit settings and audit counters, linked to session observations and the responsible operator's settlement point | per reference flow | Dated opening and closing audit snapshots with counter definitions and effective configurations, coin tallies and settlement receipts, and separate reconciliation of coins by denomination and of issued, used, reversed, reset and carried credits by class. Match to observed player-slot outcomes in cp_game, and document the basis of any sampled observations. |
| `cp_coins_support` | support | coin_collection_van_trip | Physical cash-collection transport ledger | Cabinet/cash-batch and trip IDs, completed collection points, actual van route, distance, use by other cabinets and induced empty legs | Record cash-collection trips actually driven and reconcile them to settlement IDs. Allocate each physical leg once across cabinets and other uses; ledgered cash or electronic settlement alone does not create mileage. | vehicle-km | At each actual cash pickup and driven vehicle leg, including shared stops, attributable empty legs and return | From dispatch for an eligible collection run through pickup and cash handoff to the end of the actual route, matched to the cabinet settlement batches even if collection follows the observation period | Actual cabinet cash pickup and other stops on the route, cash handler or provider handoff point and verified vehicle route | per reference flow | Dated pickup and custody receipts linked to cabinet settlement IDs, verified vehicle type and trip, odometer or provider distance evidence, and a shared-route reconciliation to all cabinets and other uses including attributable empty mileage. Count each leg once and substantiate physical movement independently of the cash ledger. |
| `cp_shared` | support | common electricity allocated to the physical cabinet | building submeter or provider evidence and activity observation | utility, related circuits and cabinet electricity, common purpose, actual occupancy-time or serviced area-time or comparable use, other games and building uses, uncertainties | Extract only the documented attributable premises electricity. Remove cabinet plug-metered shares and other dedicated loads before allocation. Keep all beneficiaries in the denominator. Separate lighting and electric climate service if they require different driver coverage. | kWh; person-h; m²·h | each meter interval or representative service period | aligned or documented representative conditions of the study cabinet | actual common service zone and all users | per reference flow | site or provider records, verified meter scope and physical driver, remainder balance |
| `cp_assets` | care | equipment, wear-part replacement and treatment | asset inventory, parts purchase, repair and receiving log | maker, ID, observed model and installed parts, refurbishments and prior use, compatible duty, new and reused stock, installation, treatment or repair destination, actual quantity, part mass and date | Match parts and actual work orders and distinguish stocked, installed, reused and discarded parts. Verify duty for same assets and compatible whole-life scenario. Use measured mass or verified part multiplication for removed material. | item; kg; h; cycles | each repair, parts change or retirement and reporting interval | actual asset life including past use and current work | cabinet and verified repair shop or waste recipient | per reference flow | as-built and repair records, actual disposition and checked remaining duty |
| `cp_care` | care | actual playfield polish and attributable materials or residues | maintenance job, supplier and stock ledger, measurement | date, named product and formulation, opening and closing consumption stock, receipts, amounts used per task, unused returns, retained quantity and actually collected waste or releases | Match product used with weigh-out, verified before-and-after stock, or compatible measured volume and density. Reconcile actual job and unused stock. Report separate material identity and route for observed major residues or emissions. | kg; h | each applicable maintenance intervention | task start, performance and clean-up with current-period and transferred stock | assessed machine and verified care site | per reference flow | dated job, measured quantities, supplier product and any actual receiving record |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `reconcile_and_normalize_paid_outcomes` | `completed_paid_pinball_game` and all attributed exchange rows | Set N to the total matched paid player slots normally completed in the compatible cohort. If observation is sampled, expand by documented stratum and disclose coverage and uncertainty. Retain distinct confirmed normal paid, free, service, incomplete and unknown results, with credit provenance and valid make-good links. Keep fully reversed sales outside the paid completion count, even if the game physically finished. Unknown provenance or an ambiguous ending cannot be counted as paid completion without corroboration. Divide each attributed exchange by N when N is positive. Retain a zero-output burden pool when none completes. | cp_game; cp_coins_play; cp_coins_support; matched paid observations and work transfer | one paid player-game and actual eligible exchange quantities per completed paid player-game | `pinball-hall`; `stern-operation`; `stern-audit` |
| `balance_coins_and_credit_classes` | `completed_paid_pinball_game`; `coin_collection_van_trip` | Reconcile actual accepted coins by denomination times face value separately from paid credit posting under the effective pricing settings. For each supported credit class and consistent balance basis reconcile opening balance plus issued or restored credits against started-credit withdrawals, unused cancellations or refunds, actual expiry or reset losses, and closing balance. Match charged starts to outcomes. A cash refund after a credit was used changes the payment outcome of that player-game and does not withdraw the same credit a second time. For the cited manual, Earnings 01 reports paid credits, Standard 13 logs free credits when used, and Standard 14 is their derived sum. These counters test consistency of distinct ledgers and cannot determine paid completions. Derive actual van vehicle-km only from the documented eligible travel legs. | cp_game; cp_coins_play; cp_coins_support; cabinet audit definitions, coin register and authorized transport | cash reconciliation, used credit by class, played outcomes, and any separately evidenced vehicle-km per completed paid player-game | `stern-operation`; `stern-audit`; `pinball-history` |
| `sum_state_load_and_apportion` | `pinball_cabinet_electricity`; `pinball_shared_premises_electricity` | Sum disjoint measured kWh by actual state or sum measured real W times corresponding hours divided by 1,000. When allocating common use, multiply eligible residual kWh by the measured driver for this use divided by that driver's total across all supported uses. Attribute cabinet-shared and premises-shared stages separately. The measured parent amount must reconcile with direct quantities, allocated portions and any explicit unassigned remainder. Divide disjoint attributable kWh by N. | cp_power; cp_shared; cp_game; state timing and site-beneficiary observations | attributed kWh per completed paid player-game and supported parent meter balance | `stern-operation`; `stern-audit`; `stern-upkeep`; `pinball-games` |
| `allocate_equipment_and_verify_repair` | `pinball_cabinet_life_share`; `replacement_steel_pinball`; `replacement_pinball_rubber_ring`; `pinball_playfield_plastic_polish`; `replacement_pinball_coil_stop`; `replacement_pinball_control_board`; `replacement_pinball_playfield_lamp`; `discarded_pinball_steel`; `discarded_pinball_rubber`; `discarded_pinball_control_board` | Multiply physically identified capital item or replaceable assembly quantities by the assigned period duty divided by total comparable evidenced lifetime duty across uses. Match separately modeled end-of-life treatment to the appropriate same physical scope and duty basis. Reconcile repair stock and unused returns, actual applied polish, reused parts and observed discards into separate measures. Do not estimate discard from new parts bought. Assign period-specific care and quantities, preserving stock carryover without duplicate impact, before dividing by N. | cp_assets; cp_care; cp_game; cabinet and replacement duty and receivers | asset item shares, care inputs and actual isolated waste by compatible unit per completed paid player-game | `pinball-games`; `stern-parts`; `stern-upkeep` |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| `paid_status_and_completion_trace` | `completed_paid_pinball_game` | Show installed settings, coin-origin credit actually spent, normal individual completion, documented treatment of reversals, and separation of party, free and technician activity. Account for periods with unknown credit source, faulty acceptance or interrupted gameplay. | Cabinet software and operator settings, inventory and credit reconciliation, joined observations or validated samples, repair and remedies ledger |
| `complete_physical_scope` | cabinet, premises and maintenance exchanges | Document calibrated electricity and compatible time coverage, complete shared-service driver pool, real replacements and recording of prior life and all receivers. Disclose model changes, uncertain hours and missing behavioral or material coverage. | Meter and activity mapping, installation and equipment log, actual maintenance and disposition receipts |

## 9. Validation Rules

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `validate_paid_outcome_gates` | `completed_paid_pinball_game` | Reject bundled admission, nonphysical electronic game, any redeemable prize, service or free play as eligible output, and mechanical audit totals as a completed-paid denominator. Require credit application and normal outcome at player-slot level, and compensate a qualifying replacement once only. | `unsd-96930`; `pinball-hall`; `pinball-free`; `stern-operation`; `stern-audit` |
| `validate_load_scope_and_physical_coins` | `pinball_cabinet_electricity`; `pinball_shared_premises_electricity`; `coin_collection_van_trip` | Reject repeated cabinet meter scope, extrapolation from rating or one hour used for each concurrent player, unassigned material effects without disclosure, gross money as an activity driver, or assumed collection mileage. Require verified vehicle mode and actual boundary where modeled. | `stern-operation`; `stern-audit`; `stern-upkeep`; `pinball-history` |
| `validate_asset_and_materials` | all care exchanges | Require actual compatible equipment basis, replacement or disposal and supplier scope, valid allocation denominator, and documented treatment for separately inventoried wastes. Reject unobserved parts and maintenance schedules adopted solely from generic guidance or unsupported treatment assumptions. | `pinball-games`; `stern-parts`; `stern-upkeep` |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | secondary_dataset |
| downstream_use | Attributional assessment for one completed separately coin-paid player-game on a non-redemption physical pinball cabinet. |
| allowed_use | Compare compatible solid-state cabinets, payment and gameplay modes, completion quality, physical facility boundaries and effective equipment and repair life. |
| excluded_use | Gambling, prize redemption, arcade admission packages, independently rented machine space, nonphysical games, and pinball machine or parts manufacture as the reference product. |
| required_metadata | Site, actual cabinet and installed software, coin and credit settings, period, actual paid completion and machine modes, sampling and meters, premises share, maintenance and disposal. |
| required_quality_disclosure | Remaining or lost credits, abort and restart handling, free and test activities, zero-output intervals, site load split, asset and repair allocation uncertainties and material recovery. |
| update_trigger | Change of payment or entitlement, software and audit semantics, completion or reward scope, cabinet or power settings, actual premises support or repair/treatment. |

## 11. Data Sources

| Source id | Type | Reference | Used for |
| --- | --- | --- | --- |
| unsd-96930 | official_guidance | UNSD, CPC 3.0 Explanatory Notes, p. 530, 96930. https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf | Includes coin-operated pinball games. Excludes space rental, bundled arcade or park access, and gambling by electronic or mechanical machines.  |
| pinball-hall | extension_guidance | Las Vegas Pinball Hall of Fame, facility overview and admission to physically playable games. https://www.pinballmuseum.org/ | Actual pay-by-game public offer and absence of redemption. Historic quoted prices are not used as the assessed settings.  |
| pinball-free | extension_guidance | Pinball Hall of Fame, Directions and Entrance Cost, Entrance Cost and Pinball Games Available for Play. https://pinballmuseum.org/direct.php | No separate venue admission charge. The cabinet-specific payment and actual outcome require direct evidence.  |
| pinball-games | dataset | Pinball Hall of Fame, Las Vegas Pinball Hall of Fame Game List, exact Lord of the Rings 2003 Stern entry. https://www.pinballmuseum.org/games/games.php | Actual playable solid-state example, model and maker. No cabinet serial, firmware or utilization.  |
| pins-quarters | extension_guidance | Pins Mechanical Co. Charlotte, FAQ, How do I pay for the games? https://www.pinsbar.com/locations/charlotte/charlotte-faqs | Separate pay-at-machine pinball corroboration, distinct from other activities. No case-specific quantities.  |
| stern-operation | handbook | Stern Pinball, Lord of the Rings game manual, physical p. 19, printed p. 5, Section 2 Chapter 1, Game Operation & Features. https://www.sternpinball.com/wp-content/uploads/2018/11/Lord-of-the-Rings-Manual.pdf | Coins, credit debit, players, normal and abnormal endings, replay versus extra ball, and Attract Mode. Validate actual firmware. No fixed defaults are adopted.  |
| stern-audit | handbook | Stern Pinball, same manual, physical pp. 46–49, printed pp. 32–35, Earnings and Standard Audits. https://www.sternpinball.com/wp-content/uploads/2018/11/Lord-of-the-Rings-Manual.pdf | Earnings 01, raw coin and money audits, Standard 13 and 14, service, score and timing. Use matching software and explicit actual credit-to-completion linkage.  |
| stern-parts | handbook | Stern Pinball, same manual, physical p. 74, printed p. 60, Backbox Assembly items 3–5. https://www.sternpinball.com/wp-content/uploads/2018/11/Lord-of-the-Rings-Manual.pdf | Defines separate board types including CPU/sound board. Requires actual configuration and change/disposition evidence.  |
| stern-upkeep | handbook | Stern Pinball, Service Bulletin 119, 8 November 2000, physical p. 1, Preventative and Predictive Maintenance. https://www.sternpinball.com/wp-content/uploads/2018/10/sb119.pdf | Actual care, polish, coin and diagnostic tests, rubber rings, balls, lamp and flipper wear parts. Instructions do not establish current actual replacements, quantities or compatible intervals.  |
| pinball-history | extension_guidance | Pinball Hall of Fame, History, Michigan arcades paragraph and 1982 account. https://pinballmuseum.org/history.php | Earlier operator physical coin handling and deposit. No implication of Las Vegas transport, vehicle or quantity.  |
