---
pcr_id: pcr.metal-products-machinery-and-equipment.special-purpose-machinery.revolvers-pistols-other-firearms-and-similar-devices-other-arms
language: en-US
status: candidate
sync_with: pcr.zh-CN.md
---

# Factory-gate environmental inventory for finished firearms and other arms

## 1. Scope and Applicability

Use this rule to report the environmental inventory of new finished goods first released to saleable stock by their own producer. Report one plant, one reporting period and one independently documented statistical family within CPC 3.0 subclass 44730 per dataset. Include all eligible lots, even those still in stock. A sale from opening stock contributes nothing to current production.

Start with an existing classification record and a producer release statement covering the same lots. Keep the families separate even at a shared site. If records combine classes, lack the finished state or cannot distinguish production on own account from a service, withhold the affected result. This method does not determine a product's classification. It reports a production mix and makes no claim about performance.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.metal-products-machinery-and-equipment.special-purpose-machinery.revolvers-pistols-other-firearms-and-similar-devices-other-arms |
| classification_refs | CPC 3.0 44730, narrower. Require a preassigned HS 2022 heading within the scope documented in `unsd-cpc`. Keep 9302, 9303 and 9304 in distinct accounts. |
| covered_products | New complete goods produced on own account and released as finished inventory under one documented family, with no ammunition or energetic contents in the delivered scope |
| excluded_products | Other classes including 44720, separately supplied parts, ammunition, mixed bundles, unfinished or used goods, reconditioned goods, resale, repacking and contract processing sold as a service |
| representative_product | The mass-weighted mix of eligible lots at first release to the producer's finished stock |
| production_route | Own-account manufacturing at the declared plant, with separately recorded outside services, plant utilities and any pre-release packaging |
| market_state | Complete new goods ready for sale at the producer gate, whether dispatched or retained in stock |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Supply of the declared finished production mix at the factory gate |
| How much | 1 kg of net accepted output |
| How well | Released to saleable stock with matching classification, ownership, weighing and acceptance records |
| How long or cycle | One first release within the declared production period, without a service-life assumption |
| reference_flow_link | finished_mix |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Revolvers, pistols, other firearms and similar devices, other arms `04306d03-5db2-4bcb-8c2d-1ec0fa152737` |
| Reference flow property | Mass `93a60a56-a3c8-11da-a746-0800200b9a66` |
| Reference unit group | Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` |
| Reference unit | kg |
| Required qualifiers | preassigned classification and edition, single family and evidence reference, plant and period, producer ownership, complete new delivery state, anonymized lot and first-release records, gross and tare readings or direct net weighing with documented exclusions, net eligible kg, stock reconciliation, outsourced scope, packaging at release, utility and waste boundaries, allocation drivers, omitted or restricted records |

Record every qualifier in dataset metadata or linked documentation. The flow denotes a manufactured production mix at the plant. The UUID alone cannot establish the eligibility of a lot. Net kg is a declared unit for environmental reporting and cannot establish functional equivalence.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| `release_mass` | reference product | Mass `93a60a56-a3c8-11da-a746-0800200b9a66` | kg | Sum positive net weights of eligible lots from calibrated readings. Subtract measured packaging, carriers and other tare exactly once from gross weight. Keep direct net readings unchanged. Reject catalogue weights, counts, revenue and gross shipment weight as denominators. |
| `electricity_basis` | site_power | Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` | MJ | Convert metered kWh to MJ once using `nist-si`. Record supply and voltage separately. This energy property does not imply a fuel input. |
| `water_basis` | water accounts | Mass `93a60a56-a3c8-11da-a746-0800200b9a66` | kg | Reconcile water on a mass basis. Keep the wastewater transfer in its native m3. For a volume V use measured stream density and, for contained water, the measured water mass fraction. Retain sampling conditions and uncertainty. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Plant receipts and opening stocks of inputs and work in progress with their associated inventories |
| starting_condition_role | Gate-to-gate foreground from receipt through first transfer to saleable stock |
| product_classification_scope | Require independent CPC 3.0 44730 documentation for one family of new, complete own-account goods, first released at one plant in one period with measured net mass. Exclude other classes including 44720, separate parts, ammunition or energetic contents, mixed bundles, unfinished, used or reconditioned goods, resale, repacking and processing services. |
| recursive_input_rule | Segregate finished purchases, returns and transfers from new output. Do not link this mix to itself. Trace outside work once at the supplier boundary and cancel matched internal transfers. |
| upstream_dataset_requirement | For an extended system match each actual purchase, utility, transport leg, contracted service and waste destination to a reviewed provider inventory with compatible scope, place, period and units. Reconcile overlaps before linking. |
| disclosure | Report gate, period cut-offs, inventory coverage, excluded stages, confidential evidence available for review, gaps and sensitivity to uncertain shares. |

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `eligible_lots` | production account | Match each coded lot to proof of ownership, declared delivery state and signed first release. Resolve incompatible headings or mixed sales records before inclusion. Separate current output, sales, returns and subcontract fees. | `unsd-cpc`, `prodcom` |
| `plant_scope` | site inventory | Include actual input consumption, production losses, rejects, rework, direct releases, on-site treatment, attributable shared services and packaging applied before first release. Carry opening work into the matched lots and defer closing work with its burdens. | `ilcd` |
| `external_scope` | outside the gate | Disclose capital goods, upstream supply, external treatment, post-release storage, subsequent packing, distribution, use and end of life outside this foreground. Preserve the exchanges crossing the gate. No cradle-to-gate claim follows from the foreground alone. | `ilcd` |
| `complete_register` | inventory coverage | Populate a separate exchange for every actual material, fuel, utility, service, waste and emitted substance by medium, including exchanges absent from the cards below. Keep independently reviewable source inventories where public data must be aggregated. Withheld and unverified flows remain gaps. | `ilcd` |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| `plant` | Plant production and environmental accounts | required | All eligible lots | Attributed production inventory | per 1 kg reference flow |
| `packing` | Packaging before release | conditional | Packaging applied before first release | Packaging inputs and on-site losses | per 1 kg reference flow |
| `release` | Finished stock acceptance | required | Every first release | Sole reference output | per 1 kg reference flow |

These accounts cover the same lots. The cards identify individual exchanges to check against the full plant register. For an absent exchange retain evidence of non-applicability. For a different material or destination add a separate matching record. Do not infer consumption, waste rates or emissions from a database name.

### Process: Plant production and environmental accounts (`plant`)

#### Inputs

##### Product flows

###### Electricity supplied at the point of use (`site_power`)

Metered AC supplied to the covered plant activities, including pre-release packing. Subtract overlapping submeters before allocating the residual.

- Selected flow: Electricity, alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` / MJ
- Amount rule: Attributed electrical energy divided by accepted net mass
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per 1 kg reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_power`
- Sources: `ilcd`, `nist-si`

###### Purchased tap water (`tap_supply`)

Record metered purchased tap water only. Reconcile supply with on-site stocks and separately recorded water sources. Exclude recirculation from purchases.

- Selected flow: Tap water `d1e0e36c-07f0-4a75-bdcb-efb5d9e2ac36`
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- Amount rule: Attributed mass of fresh tap water divided by accepted net mass
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per 1 kg reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_water`
- Sources: `ilcd`

#### Outputs

##### Waste flows

###### Wastewater sent off site (`liquid_transfer`)

Use for one metered transfer with generic wastewater identity at the plant. Document composition, receiver and treatment separately. Split distinct streams and direct environmental discharges.

- Selected flow: Wastewater `d2d44ce1-c0f4-461d-9413-f4b33e0d200f`
- Flow property / unit: Volume `93a60a56-a3c8-22da-a746-0800200c9a66` / m3
- Amount rule: Attributed volume sent to the documented receiver divided by accepted net mass
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per 1 kg reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_water`
- Sources: `ilcd`

##### Elementary flows

###### Water vapour emitted to air (`air_water`)

Use only for substantiated vapour emissions to unspecified air. Record a measured release or a validated evaporation balance. Unexplained water loss cannot be assigned to evaporation.

- Selected flow: water vapour `fe0acd60-3ddc-11dd-ac04-0050c2490048`
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- Amount rule: Attributed mass released to air divided by accepted net mass
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per 1 kg reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_water`
- Sources: `ilcd`

### Process: Packaging before release (`packing`)

#### Inputs

##### Product flows

###### Corrugated board supplied for packaging (`board_in`)

Apply only to purchased multilayer board with recycled content, type C, E or F and at least 80% fibre as qualified by this flow. A purchased finished box needs its own record.

- Selected flow: Corrugated cardboard `8bde297e-98df-463f-bcb4-0db52bf6e0b5`
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- Amount rule: Net board consumption including on-site losses divided by accepted net mass
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per 1 kg reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_pack`
- Sources: `ilcd`

###### Low-density polyethylene packaging film (`film_in`)

Record actual issues of conventional PE-LD film less unused returns. Keep other polymers separate.

- Selected flow: Low-density polyethylene foil (PE-LD) `2cecd3a7-d90e-44b4-aec5-1d9dfb907477`
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- Amount rule: Net film consumption including on-site losses divided by accepted net mass
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per 1 kg reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_pack`
- Sources: `ilcd`

#### Outputs

##### Waste flows

###### Discarded cardboard at the plant (`board_waste`)

Weigh segregated pre-release packaging scrap. Trace custody through the waste store to the receiver. No default waste fraction applies.

- Selected flow: Packaging waste, cardboard `72270223-04b1-4986-a546-94e5a0821317`
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- Amount rule: Attributed cardboard waste generated divided by accepted net mass
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per 1 kg reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_pack`
- Sources: `ilcd`

###### Discarded film at the plant (`film_waste`)

Limit this plant waste record to the separately weighed PE-LD packaging stream. Record its polymer and actual destination. Exclude packaging leaving with saleable goods.

- Selected flow: Packaging waste, plastic `1cc18dac-e06b-424b-98af-b4d25043db56`
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- Amount rule: Attributed film waste generated divided by accepted net mass
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per 1 kg reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_pack`
- Sources: `ilcd`

### Process: Finished stock acceptance (`release`)

#### Outputs

##### Product flows

###### Accepted net output (`finished_mix`)

Credit each eligible lot at first release only. Reconcile it to stock entries, including goods still unsold.

- Selected flow: Revolvers, pistols, other firearms and similar devices, other arms `04306d03-5db2-4bcb-8c2d-1ec0fa152737`
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- Amount rule: 1 kg
- Value mode: `fixed_value`
- Specificity: `product_specific`
- Normalization basis: per 1 kg reference flow
- Basis kind: `reference_flow`
- Evidence kind: `method_formula`
- Collection protocol: `cp_release`
- Sources: `ilcd`, `prodcom`, `unsd-cpc`

## 7. Allocation and Co-product Handling

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `split_first` | shared accounts | Subtract each disjoint dedicated reading once from the same total. Reject a negative residual R. At R = 0 keep dedicated amounts only, without division. For R > 0 allocate R × dᵢ / Σd using documented nonnegative physical drivers for every user, including excluded lines. Require a positive sum, shares summing to one, reconciliation to R and a sensitivity check. Keep unsupported splits unresolved. | `ilcd` |
| `rejects` | rejects and recirculation | Retain attributable loss and rework burdens with the eligible production. Cancel internal loops in the external balance while retaining their resource use. A returned or re-entered lot generates no new output. | `ilcd` |
| `joint_outputs` | residual materials | Keep waste handling separate from co-product allocation. Require receiver evidence and a documented product function for co-product status. Subdivide first, justify remaining physical causality by exchange and test sensitivity. No automatic credit for recovery or resale. Allocation shares never replace physical quantities. | `ilcd` |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `cp_release` | `release` | reference_product | finished stock ledger | lot key, classification edition and heading, ownership, delivery state, first release date, gross and tare or direct net readings, exclusions, returns, transfers, dispatches, write-offs, opening and closing stock | Match signed release and calibrated lot weights to stock entries. Deduplicate reversals and repeat entries. | kg | each release and movement | full reporting period with opening and closing cut-offs | producer's finished stock | per 1 kg reference flow | dated classification, producer declaration, scale checks and signed reconciliation |
| `cp_register` | `plant` | inventory | environmental register | lot link, flow, direction, period, supplier or receiver, quantities, stock changes, losses, work in progress, emissions medium, meter scope, shared drivers | Reconcile physical ledgers and supplier inventories to monitoring and transfer records. Track each exchange separately. | native unit of each exchange | each receipt, issue or release and period close | all current-period activity for the same family, including closing work in progress, with separate opening and closing carry records | producer and contracted interfaces | per 1 kg reference flow | audited register, provider boundaries, waste tickets and monitoring coverage |
| `cp_power` | `plant` | inventory | electricity account | meter ID, supply, voltage, start and end readings, multiplier, on-site generation, export, submeter coverage and drivers | Reconcile interval data and invoices. Distinguish self-supply and its inputs from purchased electricity. | kWh converted to MJ | each meter interval | production period including attributable downtime | plant and pre-release packing | per 1 kg reference flow | calibration, meter hierarchy and supply balance |
| `cp_water` | `plant` | inventory | water ledger | intake by source, outfall volume, density, water fraction, receiver, stocks, reuse, vapour, sampling dates and medium | Match meters to sampled streams and receiver records. Check independent evaporation evidence and account for retained water. | kg for water, m3 for wastewater, kg/m3 for density | each interval and transfer | matched production and monitoring periods | site water boundary | per 1 kg reference flow | meter checks, analyses, measurement uncertainty and destination records |
| `cp_pack` | `packing` | inventory | packaging ledger | material, specification, purchases, issues, unused returns, opening and closing balances, tare, scrap, receiver and lot key | Weigh by material and reconcile issues to packaging applied at first release (including unsold stock) and waste records. | kg | each issue, return and waste movement | through first release with waste stock cut-off | on-site packing | per 1 kg reference flow | material declarations, scale logs and transfer tickets |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `net_output` | finished_mix | D = sum of eligible first-release net kg. Check opening finished stock + D + returns + other receipts = closing finished stock + dispatches + write-offs + other withdrawals. Keep movement classes mutually exclusive. | cp_release | positive D in kg | `prodcom`, `ilcd` |
| `period_match` | plant register | Choose one basis per exchange. On the period ledger take opening carry + all current family activity including work still open − closing carry. With a fully matched lot ledger use released-lot totals already including the relevant opening carry and excluding closing work directly. Never apply the bridge twice. Trace rejects to affected production and reconcile successive periods. | cp_register, cp_release | matched exchange totals | `ilcd` |
| `power_mj` | site_power | Multiply attributed kWh by 3.6. Count internally generated electricity as an internal transfer when generation inputs and emissions are included. | cp_power | electrical energy in MJ | `nist-si` |
| `water_closure` | water accounts | For each transferred stream, contained water kg = V in m3 × density in kg/m3 × water mass fraction. Reconcile opening water and external inflows with closing water, transfers, direct releases, vapour and retained water without overlapping terms. | cp_water | water balance in kg | `ilcd` |
| `pack_closure` | packing | Net issues = gross issues − unused returns. Consumption = opening stock at the packing station + net issues − closing stock there. Reconcile consumed mass to applied packaging and losses. Waste generated = transfers + closing waste − opening waste for an isolated waste store with no other movements. Account separately for every other movement. | cp_pack | kg by material and destination | `ilcd` |
| `mix_intensity` | all inventory rows | Use cp_pack only when packing applies. Divide each matched exchange total by D once. For the reference output D / D = 1. Sum period totals before division. Never average unweighted lot intensities. | cp_release, cp_register, cp_power, cp_water, cp_pack | amounts per 1 kg reference flow | `ilcd` |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| `population` | production mix | Reconcile the full eligible release population by period and heading. Record missing lots and unmatched stock movements. A sale or an invoice cannot establish current production. | release, ownership and movement ledgers |
| `balance` | plant | For each material reconcile opening stocks and receipts to closing stocks, quantity in output, other destinations, waste and releases using consistent constituents and states. Include work in progress once. Record measurement uncertainty and investigate unexplained residuals before reporting. | independent physical balances and calibration records |
| `traceability` | all exchanges | Distinguish measured, calculated, missing and evidenced absent values. Preserve the original unit, route, time coverage and conversion. Verify confidential inputs through an independent review of underlying records. | dated source register, sampling records and review scope |

## 9. Validation Rules

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `check_scope` | eligibility | Reject an unclassified, mixed-heading, service-only or unverified delivery population. Check that eligible unsold lots are included and dispatches from prior production, external purchases and returns do not increase D. | `unsd-cpc`, `prodcom` |
| `check_mass` | finished_mix | Require a unique output link, positive measured D, documented tare or verified direct net weight, stock reconciliation and exactly 1 kg after normalization. Reject duplicate releases, nonfinite amounts and division by counts. | `ilcd` |
| `check_register` | plant and packing | Verify complete atomic inputs, outputs, losses, waste receivers and direct emissions against site records. Check packaging outside net weight, water and material closure, meter overlap, allocation totals and carryover. An unsupported zero, unresolved discrepancy or inaccessible required inventory blocks a complete result. Reject negative residuals even if allocations sum to the meter total. Verify dedicated amounts alone at zero residual and driver coverage for positive residuals. | `ilcd` |
| `check_links` | exchange records | Verify each flow's actual state, property, unit, destination and protocol. Check kWh conversion once and ensure a waste transfer is never repeated as a direct emission. Report excluded external stages and prevent double counting linked services. | `nist-si`, `ilcd` |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | secondary_dataset or background_dataset after inventory completion and review |
| downstream_use | Plant production contribution to a separately scoped product system |
| allowed_use | Environmental accounting for a matching statistical family, plant mix, period and release boundary |
| excluded_use | Product classification, individual performance comparisons, sector-wide factors, standalone cradle-to-gate claims or later lifecycle stages |
| required_metadata | Reference qualifiers, gate, coverage period, net mass, eligible lots, stock movements, provider boundaries, packaging and allocation basis |
| required_quality_disclosure | Source coverage, measurements, uncertainty, residuals, sensitivity, independent review of restricted data, omissions and unresolved links |
| update_trigger | Change in classification, producer ownership, family mix, site, gate, suppliers, metering, packaging, waste destination or allocation method |

## 11. Data Sources

| Source id | Type | Reference | Used for |
| --- | --- | --- | --- |
| `unsd-cpc` | official_guidance | [UNSD, Central Product Classification 3.0, October 2026 pre-edited white cover](https://unsdsna.azure-api.net/files/pages/cpc/CPC3_Ver3_Draft_Publication_2026-10-23_for_Website.pdf), PDF p. 508, subclass 44730 | Statistical scope only. Actual lot classification and release require separate records. |
| `prodcom` | official_guidance | [Eurostat, Prodcom information on data](https://ec.europa.eu/eurostat/en/web/prodcom/information-data), Available variables, retrieved 2026-12-12 | Distinction between actual, sold and subcontracted production. The eligible denominator and stock check are specific to this PCR. |
| `ilcd` | official_guidance | [European Commission JRC, ILCD Handbook, General guide for LCA, Detailed guidance, first edition, 2010](https://eplca.jrc.ec.europa.eu/uploads/ILCD-Handbook-General-guide-for-LCA-DETAILED-GUIDANCE-12March2010-ISBN-fin-v1.0-EN.pdf), sections 7.4.2.6, 7.4.2.9–11, 7.9.2–3 | Reference quantity, scaling, confidential review, consistency, subdivision and physical causality. The foreground gates, balances and evidence requirements implement these principles for this account. No site factors adopted. |
| `nist-si` | official_guidance | [NIST SP 811, Guide to the SI, Appendix B.9](https://www.nist.gov/pml/special-publication-811/nist-guide-si-appendix-b-conversion-factors/nist-guide-si-appendix-b9), Energy, kilowatt hour to megajoule, snapshot 2026-12-03 | Exact energy conversion only. |
