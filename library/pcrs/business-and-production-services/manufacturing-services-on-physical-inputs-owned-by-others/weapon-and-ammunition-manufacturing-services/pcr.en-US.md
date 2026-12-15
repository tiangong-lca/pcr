---
pcr_id: pcr.business-and-production-services.manufacturing-services-on-physical-inputs-owned-by-others.weapon-and-ammunition-manufacturing-services
language: en-US
status: candidate
content_maturity: authored_methodology
sync_with: pcr.zh-CN.md
---

# Weapon and ammunition manufacturing services under customer ownership, closed-period inventory

## 1. Scope and Applicability

Use this rule to account retrospectively for the environmental exchanges of a fee-based service at one site over one closed reporting period. The result describes the whole eligible service portfolio for that period. It cannot establish a footprint per physical article.

CPC 3.0 subclass 88720 refers to Division 88. The provider works on physical inputs owned by others, does not own the output and earns a service fee. This PCR further limits each engagement to complete new manufacture with continuous ownership of the principal physical inputs and resulting output by the same customer, separately settled fees and first accepted handback. The period and ownership restrictions are choices of this PCR. [unsd-cpc3]

For an applied inventory, an authorized reviewer must check each engagement against all of these conditions on the record holder's premises. A non-identifying assurance statement may convey the findings. It must state coverage, exceptions and reconciliation results. Keep underlying evidence under the holder's control. These rules make no claim about any actual transaction. [ilcd-2010]

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.manufacturing-services-on-physical-inputs-owned-by-others.weapon-and-ammunition-manufacturing-services |
| classification_refs | CPC 3.0 88720, narrower [unsd-cpc3] |
| covered_products | The entire qualifying fee-based service population within a predefined site and period. |
| excluded_products | Own-account production, sales of goods, partial work, subsequent services and inseparable mixed contracts. |
| representative_product | One closed portfolio of first-accepted services under continuous customer ownership. |
| production_route | Complete outsourced service under customer title, verified through custody, accounting and acceptance records. |
| market_state | First handback accepted and fee settled by the accounting close. |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Provide the contracted manufacturing service while the customer retains ownership. |
| How much | One complete, nonempty service portfolio at one site for one declared period. |
| How well | Every inclusion has verified scope, title, separate payment and first acceptance. The entire population reconciles to the service ledger. |
| How long or cycle | One fixed reporting period. Every covered engagement begins and ends within it, including closeout. |
| reference_flow_link | accepted_portfolio |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Accepted customer-owned manufacturing service portfolio for one closed period |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | item |
| Required qualifiers | Confidential site and period boundary, full population definition, ownership and payment evidence, first acceptance, work in progress, exchange coverage, attribution basis, assurance scope and disclosure restrictions |

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| portfolio_count | accepted_portfolio | Number of items | item | Count the reconciled portfolio once. Invoices, physical quantities, multiple engagements and repeat inspections never multiply the reference. |
| metered_power | grid_power | Energy | kWh | Use imported electrical energy at the delivery meter. Exclude exported energy from the import reading. Peak power and monetary expense cannot substitute for energy. |
| water_volume | tap_water, sanitary_out | Volume | m3 | Keep delivered and transferred volumes separate. Use the volume property of a compatible flow and retain the meter basis. |
| air_mass | fossil_air | Mass | kg | Use released fossil carbon dioxide mass. Carbon mass and characterized climate impacts are incompatible units here. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Customer title and provider custody are documented at entry for all eligible work. No qualifying unfinished work crosses either period boundary. |
| starting_condition_role | Opens the service account. The principal's goods remain in a separate custody account. |
| product_classification_scope | All qualifying CPC 3.0 88720 engagements in one predefined site and period. Exclude own-account production, goods sales, partial work, subsequent services and inseparable mixed contracts. Require complete new manufacture, continuous ownership of principal inputs and output by the same customer through first accepted handback and separate fee settlement. Require the service output. The four environmental rows are conditional on matching exchanges. Document absence, distinguish measured zero from missing data and add other exchanges individually. |
| recursive_input_rule | Consolidate internal transfers once. Stop if an overlapping service cannot be separated. Never feed the portfolio into itself. |
| upstream_dataset_requirement | Link matching external supplies and treatment once in the wider model. The customer's model carries upstream burdens of entrusted goods separately. |
| disclosure | Keep a reviewable restricted inventory. Disclose only authorized aggregates with their coverage, resolution and limitations. |

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| service_gate | service_account | Include attributable site burdens from custody through first accepted handback, including common support, losses and repeat work before acceptance. Exclude external transport before receipt and after return, subsequent activity and unrelated functions. Require complete new manufacture for a separately settled service fee. The same customer must continuously own the principal physical inputs and resulting output through first accepted handback. | unsd-cpc3, ilcd-2010 |
| custody_gate | service_account | Reconcile custody transfers outside the service exchanges. Neither book the entrusted goods as purchases nor count handback as a second sale. Retain the environmental burdens of losses and waste handling. | unsd-cpc3, ilcd-2010 |
| complete_register | service_account | Reconcile all external purchases, stock changes, resource withdrawals, waste transfers and direct releases against the full restricted site register. Add each applicable exchange beyond the cards as a separate dataset row under cp_register with direction, type, identity, property, unit and evidence. Withheld or unknown amounts cannot be entered as zero. Require the service output. Apply each of the four environmental cards only to an actual matching exchange. Distinguish documented absence, measured zero and missing data. Record different identities separately under cp_register. | ilcd-2010 |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| service_account | Closed-period service account | required | All eligible portfolios | Aggregate foreground service | 1 item |

### Process: Closed-period service account (`service_account`)

The four environmental cards apply only where the exchange is present and matches the specified identity. Verify absence or record a separate matching exchange under cp_register. The service output is mandatory. [ilcd-2010]

#### Inputs

##### Product flows

###### Imported electricity (`grid_power`)

Reconcile separately metered grid imports to the supplier statement. Confirm the supply region, delivery level and native energy support before linkage.

- Selected flow: Grid electricity
- Flow property / unit: Energy / kWh
- Amount rule: Attributable period total A_i
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_grid_power`
- Sources: ilcd-2010

###### Purchased tap water (`tap_water`)

Use this identity only for a matching Hong Kong water-treatment plant production mix. Record other supplies separately under cp_register. Preserve the volume basis and verify the applicable density before any mass-based linkage. Account for any distribution gap separately. Never equate the delivered volume with a direct withdrawal.

- Selected flow: Tap water `3a8411b6-e476-4f98-9d77-0d492661a07f`
- Flow property / unit: Volume / m3
- Amount rule: Attributable period total A_i
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_tap_water`
- Sources: ilcd-2010

#### Outputs

##### Product flows

###### First-accepted service portfolio (`accepted_portfolio`)

The single item denotes the entire portfolio. Close the ledger once after checking all engagements. The physical return is recorded separately in custody accounts.

- Selected flow: Accepted customer-owned manufacturing service portfolio for one closed period
- Flow property / unit: Number of items / item
- Amount rule: 1 item
- Value mode: Fixed value (`fixed_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol: `cp_accepted_portfolio`
- Sources: unsd-cpc3, ilcd-2010

##### Waste flows

###### Sanitary wastewater transferred for treatment (`sanitary_out`)

Use the verified sewer transfer. Exclude treated effluent and direct releases. Require a compatible local treatment interface.

- Selected flow: Untreated sanitary wastewater
- Flow property / unit: Volume / m3
- Amount rule: Attributable period total A_i
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_sanitary_out`
- Sources: ilcd-2010

##### Elementary flows

###### Direct fossil carbon dioxide to air (`fossil_air`)

Use only current direct releases to unspecified air where no finer outdoor compartment is available. Exclude purchased electricity emissions, biogenic releases and long-term emissions.

- Selected flow: carbon dioxide (fossil) `08a91e70-3ddc-11dd-923d-0050c2490048`
- Flow property / unit: Mass / kg
- Amount rule: Attributable period total A_i
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_fossil_air`
- Sources: ilcd-2010

## 7. Allocation and Co-product Handling

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| divide_first | service_account | Subdivide the accounts and use dedicated records first. For each remaining shared exchange document why further separation is infeasible. Use a measured driver only if it physically determines that exchange across all recipients. Reject an unsupported split, including any based solely on fees. | ilcd-2010 |
| single_function | service_account | Retain the environmental burdens of failed attempts attributable to completed service. Keep unrelated losses separate. Exclude cases with unresolved joint products or independently marketed co-products. Assign no credit for return to the owner, exports or presumed recycling. | unsd-cpc3, ilcd-2010 |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_accepted_portfolio | service_account | service output | restricted ledger | eligibility, title, fee settlement, first acceptance, return, exceptions, opening and closing work | Authorized reviewer cross-checks each engagement and all exclusions against the complete ledger at source | item | each closeout and period end | entire closed period | one site | per reference flow | signed coverage and exception statement |
| cp_grid_power | service_account | grid_power | import meter | start, end, multiplier, resets, invoice, shares | Reconcile corrected differences to billed imports and separate on-site supply | kWh | each billing interval | full period | delivery boundary | per reference flow | meter and invoice reconciliation |
| cp_tap_water | service_account | tap_water | water meter | opening, closing, adjustments, shares | Check corrected volume differences against supplier totals | m3 | each billing interval | full period | supply boundary | per reference flow | verified meter history |
| cp_sanitary_out | service_account | sanitary_out | transfer ledger | transferred volume, receiving service, shares | Check metered outflow against acceptance by the treatment provider | m3 | each transfer interval | full period | sewer handoff | per reference flow | transfer reconciliation |
| cp_fossil_air | service_account | fossil_air | verified emissions register | fossil mass, time basis, air compartment, shares, uncertainty | Check source attribution and sum disjoint direct release records | kg | each reporting interval | full period | direct site releases | per reference flow | verified mass statement |
| cp_register | service_account | all exchanges | reconciled environmental accounts | exchange key, unit, opening, receipts, closing, transfers, releases, dedicated amounts, shared pools, recipient drivers, uncertainty | Trace each exchange to disjoint records. Reconcile custody and site balances separately. Verify shares for every card and extra row | native unit per exchange | each movement and period end | complete period | full site and attributable subset | per reference flow | signed balance, units and residual checks |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| qualify | accepted_portfolio | Require a nonempty reconciled population with no open work at either boundary and no outstanding fees, duplicate acceptances or unresolved eligibility. An open engagement within scope blocks the whole period. Do not drop it to close the portfolio. Withhold the result if any requirement fails. | cp_accepted_portfolio | 1 item | unsd-cpc3, ilcd-2010 |
| attribute | all environmental exchanges | Use cp_register and the applicable row protocols. For each environmental exchange i including extra rows use A_i = D_i + sum_j(P_ij × d_ij / T_ij). D is the dedicated total. Each disjoint pool P uses the portfolio driver d and the positive total T for all recipients in that pool. With no pools use D alone. A_i already covers one portfolio. | cp_register, cp_grid_power, cp_tap_water, cp_sanitary_out, cp_fossil_air | A_i in the original unit per reference flow | ilcd-2010 |
| balance | site and custody accounts | For each conserved quantity on the same basis calculate residual = opening stock + entries − closing stock − returns − other exits − losses. Count each exit once. Reconcile water sources, storage, transfers and consumption independently of fees. | cp_register | signed residual by balance | ilcd-2010 |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| coverage | full ledger | Fix the perimeter before selection. Match all records to it and reconcile excluded activities. Deduplicate overlapping intervals and resolve gaps before use. | restricted population reconciliation |
| metrology | all amounts | Verify calibration, units, representativeness and measurement uncertainty. Set tolerances from instrument uncertainty before balancing. Investigate residuals outside tolerance and report the remainder. | calibration and uncertainty assessment |
| confidentiality | entire inventory | Keep source records, identifying details and technical information out of the public dataset. Allow independent review under confidentiality. Withhold even aggregates when disclosure is unauthorized. | authorization and independent review statement |

## 9. Validation Rules

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| admissibility | accepted_portfolio | For each engagement verify complete new manufacture, continuous title to principal physical inputs and resulting output by the same customer, first accepted handback and separate fee settlement. Reject partial services and goods sales even when settled. Verify a complete period and exactly one portfolio output. A general clause or fee alone is insufficient. | unsd-cpc3 |
| conservation | service_account | Specify direction separately and require nonnegative disjoint exchange magnitudes, compatible units, driver shares between zero and one summing to one across recipients, and reconciliation to site totals within justified tolerance. Resolve missing flows, unexplained double counting and balance failures before use. | ilcd-2010 |
| evidence | service_account | Require independent access to the underlying evidence and a conclusion covering every included exchange. Suppressed results remain restricted. Unverifiable evidence blocks use, even if the totals look plausible. Verify native flow identity, property and unit before database linkage. | ilcd-2010 |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Restricted gate-to-gate secondary_dataset for a single reconciled portfolio. |
| downstream_use | Link once to an individual customer's service account only where that customer covers the entire portfolio, or once to the matching combined account. |
| allowed_use | Authorized retrospective accounting for the identical scope and period after validation. |
| excluded_use | Product footprints, per-order estimates, portfolio comparisons, sector averages, background proxies and extrapolation to other periods or sites. |
| required_metadata | Required qualifiers in section 3, exchange units, boundaries, compatible links, review and access conditions. |
| required_quality_disclosure | Coverage, excluded activities, attribution drivers, residuals, uncertainty, restrictions and any remaining limitations. |
| update_trigger | Reassess after any change in eligibility, period, boundary, data, attribution, disclosure permissions or assurance. |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3 | official_guidance | [UNSD, CPC Version 3.0 Explanatory Notes, 30 June 2025, PDF pp. 473 and 480](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf), retrieved 2026-11-29 | Service classification and ownership. The narrower eligibility rules are defined here. |
| ilcd-2010 | handbook | [European Commission JRC, ILCD Handbook, General guide for Life Cycle Assessment, Detailed guidance, March 2010, §§7.4.2.4, 7.4.2.6, 7.4.2.9–11, 7.9.2–3](https://eplca.jrc.ec.europa.eu/uploads/ILCD-Handbook-General-guide-for-LCA-DETAILED-GUIDANCE-12March2010-ISBN-fin-v1.0-EN.pdf), retrieved 2026-11-20 | Inventory completeness, scaling, confidential review, subdivision and physical attribution. The portfolio unit, conditional rows and formulas are PCR decisions. |
