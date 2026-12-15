---
pcr_id: pcr.metal-products-machinery-and-equipment.special-purpose-machinery.military-weapons-other-than-revolvers-pistols-and-swords-and-the-like
language: en-US
status: candidate
sync_with: pcr.zh-CN.md
---

# Environmental inventory for lot acceptance of new military weapons

## 1. Scope and Applicability

This gate-to-gate inventory covers the producer's own new, complete, non-energetic military goods released as physical goods under a single procurement acceptance record. Apply it only where an independent, pre-existing determination explicitly covers the same lot under CPC 3.0 44720. The buyer, contract name and environmental records cannot establish that determination. Conflicting or missing documentation blocks use.

The producer retains title through final acceptance. Follow one homogeneous lot from finished stock awaiting acceptance to release at the same site. Count every final write-off and every repeated administrative check against the lot, even when only part is released. A fee for inspection or packing of customer-owned goods is outside scope. This method measures no performance or service life.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.metal-products-machinery-and-equipment.special-purpose-machinery.military-weapons-other-than-revolvers-pistols-and-swords-and-the-like |
| classification_refs | CPC 3.0 44720, narrower, limited to preclassified complete goods under the documented release conditions below |
| covered_products | New non-energetic military weapons in a single documented product grade, producer-owned until release and supplied under a closed lot account |
| excluded_products | CPC 44730, mixed or disputed classifications, incomplete articles, used goods, separate accessories, service contracts and resale stock |
| representative_product | Net contents of one accepted lot of complete new goods with a single product declaration and a signed release |
| production_route | Existing finished stock, administrative acceptance and mass reconciliation, dispatch accounting at the producer gate |
| market_state | Accepted physical goods ready for transfer, excluding external packaging from declared mass |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Supply accepted complete goods at the producer gate under the declared contract |
| How much | 1 kg net from the released lot, an accounting share of intact goods |
| How well | Contract acceptance, stock release and independent net weight records agree for the declared grade |
| How long or cycle | One closed acceptance cycle including repeated reviews, ending before outward transport |
| reference_flow_link | released_goods |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Accepted new military weapon at producer release |
| Reference flow property | Mass `93a60a56-a3c8-11da-a746-0800200b9a66` |
| Reference unit group | Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` |
| Reference unit | kg |
| Required qualifiers | External classification decision and version, producer title, anonymised lot and grade, site and dates, upstream cut, final disposition, accepted net mass, tare exclusions, meter scope and allocation, packaging records and waste destinations |

A missing qualifier blocks dataset acceptance. Retain originals under controlled access and provide only redacted references and aggregate environmental quantities.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| net_release | reference product | Mass `93a60a56-a3c8-11da-a746-0800200b9a66` | kg | A is the sum of distinct final accepted net weights from calibrated weighing records. Deduct matched external tare exactly once from gross readings. Verify against separate net release records. Require A > 0. |
| matched_period | lot_power | Energy | kWh | Use the difference of valid cumulative meter readings for each interval with its recorded multiplier. Resolve resets and overlaps before summing. |
| pool_mass | pallet_share | Mass | kg | Track physical movements separately from the attributed kg of pallet production. Exclude pallets and cartons from A. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | All producer-owned finished goods enter the lot account once at the same site before contractual release. They undergo no physical transformation in this foreground. |
| starting_condition_role | foreground_start |
| product_classification_scope | Require a prior independent CPC 3.0 44720 determination for this same closed procurement lot. Cover a single grade of new, complete, non-energetic goods owned by the producer until physical release. Exclude 44730, mixed or disputed lots, separate accessories, services and resale. Missing or conflicting records block use. |
| recursive_input_rule | Close the input at the prior finished-stock gate. Never feed released output back into the starting stock dataset. A repeated review is an event inside the lot. |
| upstream_dataset_requirement | For an extended study link the exact earlier production inventory for all incoming mass, with matching period, state and cut. Check electricity, packaging supply, transport and waste treatment links for gaps and overlap. |
| disclosure | Report this partial inventory separately. Earlier production, capital goods, external logistics, off-site treatment and subsequent life stages lie outside this gate. |

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| lot_boundary | lot_account | Require complete paired title, acceptance and disposition records. Hold open lots across reporting periods until no pending stock remains. Include all attributable site burdens throughout that interval. | |
| gate_boundary | release | Cover the electricity-only site route with optional corrugated cartons and internal wooden pallets. Inventory any additional exchange individually before extending scope. Unaccounted discharges, other materials or processing invalidate this route. | |
| pool_boundary | pallet_share | Include only dedicated on-site rotations with a closed life record. Link acquisition burden once through the material share. Record any cleaning or return burden separately. Exclude the route if those burdens are missing from the ledger. | eu-pef |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| lot_account | Finished stock and lot disposition | required | Every lot | Account for net stock and losses | 1 kg reference flow |
| release | Site resources and final release | required | Every lot | Attribute site resources and declare the sole reference output | 1 kg reference flow |

### Process: Finished stock and lot disposition (`lot_account`)

#### Inputs

##### Product flows

###### Stock entering acceptance (`incoming_goods`)

Reconcile first entries against the preceding finished stock ledger. Exclude duplicate scans.

- Selected flow: New military weapon awaiting lot acceptance
- Flow property / unit: Mass / kg
- Amount rule: I / A
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_stock`

#### Outputs

##### Waste flows

###### Final write-offs (`rejected_goods`)

Include only final documented waste transfers with no sale or recovery credit. A temporary hold is internal stock.

- Selected flow: Rejected complete military article transferred as waste
- Flow property / unit: Mass / kg
- Amount rule: R / A
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_stock`

### Process: Site resources and final release (`release`)

#### Inputs

##### Product flows

###### Electricity for the acceptance interval (`lot_power`)

Include attributable site electricity across both accounting stages, including repeated reviews. Charge it here once.

- Selected flow: Purchased low-voltage grid electricity
- Flow property / unit: Energy / kWh
- Amount rule: E / A
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_power`
- Sources: `ilcd-allocation`

###### Cartons issued (`carton_input`)

Where used, reconcile actual carton consumption to dispatched tare and weighed spoilage.

- Selected flow: Corrugated cardboard shipping carton
- Flow property / unit: Mass / kg
- Amount rule: C / A
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_carton`

###### Internal pallet consumption (`pallet_share`)

Where used, allocate the production mass of each pallet to its actual uses. Preserve a separate physical stock ledger.

- Selected flow: Reusable solid wood pallet
- Flow property / unit: Mass / kg
- Amount rule: P / A
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_pool`
- Sources: `eu-pef`

#### Outputs

##### Product flows

###### Reference output (`released_goods`)

Only net released goods carry the reference output. Retain accompanying carton mass as a separate packaging disclosure.

- Selected flow: Accepted new military weapon at producer release
- Flow property / unit: Mass / kg
- Amount rule: 1 kg
- Value mode: Calculated value (`calculated_value`)
- Specificity: Product-specific (`product_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_release`

##### Waste flows

###### Discarded cartons (`carton_waste`)

For packaging waste generated on site use weighed transfers. Import no default scrap rate or assumed treatment.

- Selected flow: Packaging waste, cardboard `72270223-04b1-4986-a546-94e5a0821317`
- Flow property / unit: Mass / kg
- Amount rule: W / A
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_carton`

## 7. Allocation and Co-product Handling

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| sole_output | all inventory rows | The two ledgers describe one foreground system. Carry the accepted balance internally to release without another purchase or sale. Charge the lot's full effort, including failed reviews and losses, to the sole accepted output. A saleable secondary output or a return to another lot requires separate review. | |
| energy_split | lot_power | First subdivide by meter and interval. For a shared residual require evidence of comparable loads and a causal time basis across all users. Document why subdivision cannot go further. Stop if a material residual has no defensible driver. | ilcd-allocation |
| packaging_share | pallet_share | A use counts once, including the first use. Never charge the full pallet anew on each rotation. Keep waste transfers gross and grant no avoided-product credits. | eu-pef |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_stock | lot_account | Entries and write-offs | Stock ledger and transfer slips | Lot key, title, grade, entry weight, final disposition, date, receiver | Match calibrated net weights to unique entries and final waste receipts | kg | Each movement | First entry through closure | Producer and receiving boundary | per 1 kg reference flow | Signed reconciliation and receiver slips |
| cp_release | release | Accepted mass | Acceptance register | Decision reference, lot key, release key, date, net weight, gross reading, tare | Cross-check signed acceptance against calibrated net weighing and independent tare reconciliation | kg | Each final release | Full lot | Same gate | per 1 kg reference flow | Scale certificates and title transfer record |
| cp_power | release | Purchased power | Meter log | Meter ID, voltage, timestamps, readings, multiplier, dedicated loads, shared load hours by user | Reconcile interval readings and disjoint submeters to the parent meter and invoice | kWh | Each interval | Entire acceptance cycle and coincident users | Both ledgers at the same site | per 1 kg reference flow | Meter map, bill and load study |
| cp_carton | release | Packaging and losses | Issue ledger and scales | Opening, receipts, closing including internal returns still on hand, unused returns outside this stock account, shipped tare, waste weight and destination | Reconcile dedicated stock and weighed outbound streams on the same moisture basis | kg | Each movement | Full lot | Packing area | per 1 kg reference flow | Stocktake, tare tickets and waste receipts |
| cp_pool | release | Reusable pallets | Asset register | Asset key, original mass, dates, lot uses, lifetime uses, retirement | Trace dedicated rotations from first use to retirement, reconcile count and destination | kg, count | Each use | Entire life of each linked asset | Internal pool | per 1 kg reference flow | Weighing, issue, return and retirement records |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| lot_balance | incoming_goods, rejected_goods, released_goods | Start and end with zero pending mass. Reconcile I = A + R within documented weighing uncertainty. I is unique stock entering, R is final waste. Report I / A and R / A separately with A / A = 1. | cp_stock, cp_release | kg per reference flow | |
| site_energy | lot_power | For each interval subtract all disjoint dedicated readings from the parent to obtain S. Add the lot's direct reading to S × h / H where h and H are lot and total comparable load hours. If S = 0 the shared term is zero. For S > 0 require H > 0 and 0 ≤ h ≤ H. Sum over intervals to E and report E / A. | cp_power, cp_release | kWh per reference flow | ilcd-allocation |
| carton_balance | carton_input, carton_waste | C = opening + receipts − unused returns leaving this account − closing. Count internal returns still on hand only in closing stock. Reconcile C = shipped carton tare + W. Report C / A and W / A. Record outbound tare separately without a second input. | cp_carton, cp_release | kg per reference flow | |
| pallet_use | pallet_share | P = sum of m × n / N over pallets. Use each pallet's measured initial mass m, completed lot uses n and verified lifetime uses N including first use. Require 0 < n ≤ N. Report P / A. | cp_pool, cp_release | kg per reference flow | eu-pef |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| closure | all inventory rows | Preserve raw totals and uncertainty. Investigate differences against documented instrument precision. Never force closure by changing A. | Reconciliation signed by ledger owners |
| coverage | release | Document each absent optional flow. Missing data are unknown. A pallet still in service lacks a final lifetime count and blocks a final pallet result. | Absence evidence or complete ledgers |
| representativeness | lot_account | Disclose grade, geography, period, repeated checks and rejected share. Do not pool unlike grades or estimate yield from the buyer's order quantity. | Redacted lot and contract crosswalk |

## 9. Validation Rules

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| eligibility | lot_account | Reject missing, inconsistent or proxy classification, third-party services and mismatched title, grade or release records. | |
| physical_closure | released_goods | Reject duplicate releases, nonpositive A, unresolved stock, missing terminal receipts or unexplained mass differences. Keep all packaging outside A. | |
| meter_closure | lot_power | Require nonnegative residuals and complete interval coverage. Recombine all users to the parent reading. A time share cannot change physical product yield. | ilcd-allocation |
| packaging_closure | release | Verify carton closure, and reconcile opening pallet count plus additions to retirements plus closing count. Across all lots, allocations for a retired pallet must sum to its initial mass. | eu-pef |
| completeness | all inventory rows | Reject an omitted applicable exchange, unsupported zero, repeated normalization or duplicated upstream burden. Withhold a final dataset until unresolved identities and supplier links are checked. | |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Attributional gate-to-gate lot release inventory |
| downstream_use | secondary_dataset |
| allowed_use | Add the measured release stage to a matching earlier production inventory once |
| excluded_use | Full life-cycle claims, comparisons of function, category-wide averages, classification decisions or substitution for production data |
| required_metadata | Required qualifiers, linked boundaries, period, lot net mass, dispositions and coverage |
| required_quality_disclosure | Data gaps, allocation sensitivity, scale uncertainty, unresolved links and asset histories |
| update_trigger | Change in scope decision, ownership, site, grade, disposition route, metering or packaging system |

## 11. Data Sources

| Source id | Type | Reference | Used for |
| --- | --- | --- | --- |
| ilcd-allocation | handbook | https://eplca.jrc.ec.europa.eu/uploads/ILCD-Handbook-General-guide-for-LCA-DETAILED-GUIDANCE-12March2010-ISBN-fin-v1.0-EN.pdf | European Commission JRC, ILCD Handbook, Detailed guidance, first edition 2010, printed pp. 256 and 263. Subdivision and justification of physical drivers. Comparable load hours require site evidence. |
| eu-pef | official_guidance | https://eur-lex.europa.eu/legal-content/EN/TXT/PDF/?uri=CELEX:02021H2279-20211230 | European Commission Recommendation (EU) 2021/2279, corrected Annex I, p. 79, sections 4.4.9.1–2. First use and production mass per use only. This partial account cannot establish PEF conformity. |
