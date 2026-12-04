---
pcr_id: pcr.business-and-production-services.manufacturing-services-on-physical-inputs-owned-by-others.pharmaceutical-product-manufacturing-services
language: en-US
status: candidate
sync_with: pcr.zh-CN.md
---

# Fee-based direct compression of customer-owned acetaminophen tablets

## 1. Scope and Applicability

Apply this method to a documented paid order that direct-compresses a customer-owned acetaminophen (paracetamol) granulate into one presentation of established, lawful, nonsterile, single-active-ingredient, uncoated immediate-release oral tablets or caplets. Accept only the first documented factory release of the finished bulk tablets, before retail packaging or dispatch. The customer retains title to the granulate and finished tablets throughout this gate, and the manufacturer earns a separately identifiable manufacturing fee. Match the route, title, fee, site and release evidence on the same order and lot or reconciled same-presentation lots.

API manufacture, preparation of the granulate, coated or modified-release tablets, combination products, retail packaging, product sales and work only on already finished tablets are outside this method. A product name, shipping term, product invoice or bulk hold authorization alone cannot establish the manufacturing route, retained title or acceptance.

FDA's Perrigo inspection documents commercial receipt, approval and issue of a named acetaminophen direct-compression granulate, compression into tablets, bulk collection and lot tracing. The report also describes coating for a specified product. The method uses the direct-compression stage as route evidence and requires independent site proof of an uncoated bulk release because the disclosed lots do not demonstrate a qualifying fee service. EPA's industry analysis identifies production dust and equipment washwater as separate environmental pathways. A Perrigo label supports the identities of specified possible excipients. The actual stock specification and batch issue record govern their inclusion.

The Patheon exhibits and associated public filings document fee manufacturing and the distinction between factory release and later shipment in other circumstances. The Cadista agreement illustrates that customer-supplied materials and a fee can coexist with an output purchase. Apply the ownership and release tests to the actual acetaminophen order. No public case establishes continuous customer title, a distinct fee, uncoated bulk acceptance and environmental inventory together for one qualifying lot.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.manufacturing-services-on-physical-inputs-owned-by-others.pharmaceutical-product-manufacturing-services |
| classification_refs | Narrower subset of CPC 3.0 Pharmaceutical product manufacturing services. The UNSD Division 88 note requires another unit’s physical inputs, output outside the provider’s ownership and remuneration for the service. ISIC Rev. 4 class 2100 separately excludes pharmaceutical packaging services from manufacturing. |
| covered_products | Paid direct compression of customer-owned acetaminophen direct-compression granulate into one uncoated immediate-release bulk tablet presentation with continuing customer title through first accepted factory release. |
| excluded_products | API or granulate manufacture, coated or modified-release tablets, combination products, retail pack-out, provider-owned goods, and services solely on already finished goods. |
| representative_product | One documented bulk lot of an established uncoated immediate-release acetaminophen tablet released under a fee order. |
| production_route | Receipt and issue of release-approved supplied granulate, direct compression, lot quality disposition and bulk packing for first accepted factory release. Account for site utilities, extraction and aqueous cleaning within the same block. |
| market_state | Finished, uncoated customer-owned tablets in bulk containers at first accepted factory release, before retail packaging or dispatch. |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Completed fee manufacturing service for direct compression of customer-owned acetaminophen granulate into uncoated immediate-release tablets. |
| How much | Service corresponding to 1 kg of accepted net finished tablet mass. |
| How well | A traceable first factory release of the declared bulk presentation authorized and accepted under the same order. |
| How long or cycle | One completed order at one site, from receipt of the named granulate through first accepted bulk release for the same lot or reconciled same-presentation lots. |
| reference_flow_link | `accepted_service_out` |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Fee manufacturing service for accepted uncoated immediate-release acetaminophen tablets |
| Reference flow property | Mass `93a60a56-a3c8-11da-a746-0800200b9a66` |
| Reference unit group | Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` |
| Reference unit | kg |
| Required qualifiers | Declared granulate grade, supplier item and lot; finished bulk tablet presentation; direct compression and no coating; pre-release bulk package; single site and period; same-order and lot links; continuing title to granulate and finished tablets; distinct fee; authorized first accepted bulk release and positive net tablet mass; exchange coverage and environmental fate. |

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| `reference_mass` | reference product | Mass `93a60a56-a3c8-11da-a746-0800200b9a66` | kg | Normalize to 1 kg of accepted net finished tablets at first factory release. Use positive reconciled net mass from traceable weighing records for the same released cohort. Deduct recorded tare where relevant. Exclude packaging, retained stock, rejects and pending quantities from accepted mass. |

A count, nominal unit weight, order quantity, gross package mass or invoice value cannot replace recorded accepted net mass. The linked reference row represents the fee service. The corresponding physical tablet transfer is a separate accountability entry and contributes no second quantity of delivered service.

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Receipt into customer-owned custody of a single identified grade of acetaminophen direct-compression granulate tied to the order by supplier item, grade and lot. |
| starting_condition_role | Named acetaminophen granulate as one physical stock, including constituents delivered in that stock. |
| product_classification_scope | One established uncoated immediate-release acetaminophen bulk tablet presentation under the retained-title and fee arrangement. |
| recursive_input_rule | Keep granulate receipts and unused handback as physical custody flows. Use the reconciled order-level granulate consumption in the wider product model, tracking any carryover by material lot until its later consumption or final disposition. |
| upstream_dataset_requirement | In a wider study use compatible supply datasets for customer granulate and separately supplied factory inputs under the allocation rules below. The granulate dataset covers its preblended constituents. The factory foreground includes the attributable gate exchanges and work. |
| disclosure | Declare the granulate grade and lot links, actual route and bulk preparation, title, fee and release evidence, metered coverage, stock and residual fates and evidence gaps. |

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `boundary_qualifying_order` | `factory_service` | Admit a lot only if the customer keeps title to the identified acetaminophen granulate and finished tablets, the same order identifies a fee for completed manufacture, and site batch records establish the declared uncoated immediate-release direct-compression route. Conflicting route or title places the lot outside the method. Unverified evidence leaves eligibility incomplete. | `unsd-cpc3-pharmaceutical-service`, `unsd-cpc3-division-88`, `unsd-isic4-pharmaceutical-manufacture`, `sec-patheon-manufacture-exhibit-2005`, `sec-patheon-service-accounting-2011`, `sec-cadista-title-exhibit-2011`, `fda-perrigo-acetaminophen-inspection-2006` |
| `boundary_first_release` | `factory_service` | Open the site boundary at documented granulate receipt. Close it at the first authorized and accepted factory release of finished bulk tablets under the same order. Preserve the separate release event and date. Bulk storage holds, regulatory disposition without documented order acceptance, retail packaging, invoicing, dispatch and delivery do not substitute for the gate. | `sec-patheon-manufacture-exhibit-2005`, `sec-patheon-service-accounting-2011`, `fda-finished-drug-bulk-containers` |
| `boundary_site_ledger` | `factory_service` | Include attributable stock handling, compression and extraction, in-gate quality sampling, cleaning and bulk packing. Upstream manufacture of granulate and separately procured inputs is outside this foreground block, with their supply links assigned under Section 7 when composing a wider model. Retail pack-out, later storage, transport and use occur after the gate. Follow in-gate residuals to their documented destination with one treatment link. | `fda-perrigo-acetaminophen-inspection-2006`, `epa-pharmaceutical-effluent-development-1998`, `fda-finished-drug-bulk-containers`, `ghg-protocol-product-standard` |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| `factory_service` | Direct compression and bulk release | required | One eligible paid order with same-site lot and release evidence. | Single foreground accounting block | `accepted_service_out` |

### Process: Direct compression and bulk release (`factory_service`)

Collect material receipts, stock movements, compression runs and extraction, in-gate quality sampling, equipment and floor cleaning, and bulk packing under one process. Link activity records to the same lot or evidenced meter period. Use each conditional card only for its stated exchange. If the site uses a different identified material or has another material exchange, record it on its own card using the nearest protocol and actual identity. Document inspected nonoccurrence separately from missing evidence. Internal rework and on-site water purification do not create additional boundary exchanges.

#### Inputs

##### Product flows

###### Received acetaminophen granulate (`principal_solid_in`)

Identify the physical stock by its single documented grade, supplier item, receiving lot and certificate. Match receipt, issue and subsequent disposition under customer title.

- Selected flow: Acetaminophen direct-compression granulate
- Flow property / unit: Mass / kg
- Amount rule: Record the net mass actually received by lot, after container tare, as a custody exchange. Calculate cohort consumption separately from reconciled issue, stock and disposition records.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_custody`
- Sources: `fda-perrigo-acetaminophen-inspection-2006`, `ghg-protocol-product-standard`

###### Separately issued povidone (`povidone_in`)

Use only where the intake and batch issue records verify independent supply of this material to the eligible lot. A label entry or presence in incoming granulate cannot substantiate a separate flow.

- Selected flow: Povidone
- Flow property / unit: Mass / kg
- Amount rule: Use the reconciled attributable net issued mass and distinct pre-issue loss. The net issue already covers evidenced post-issue losses.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_issue`
- Sources: `nlm-perrigo-acetaminophen-tablet-label`, `ghg-protocol-product-standard`

###### Separately issued pregelatinized maize starch (`pregelatinized_maize_starch_in`)

Use only where the intake and batch issue records verify independent supply of this material to the eligible lot. A label entry or presence in incoming granulate cannot substantiate a separate flow.

- Selected flow: Pregelatinized maize starch
- Flow property / unit: Mass / kg
- Amount rule: Use the reconciled attributable net issued mass and distinct pre-issue loss. The net issue already covers evidenced post-issue losses.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_issue`
- Sources: `nlm-perrigo-acetaminophen-tablet-label`, `nlm-acetaminophen-maize-starch-label`, `ghg-protocol-product-standard`

###### Separately issued stearic acid (`stearic_acid_in`)

Use only where the intake and batch issue records verify independent supply of this material to the eligible lot. A label entry or presence in incoming granulate cannot substantiate a separate flow.

- Selected flow: Stearic acid
- Flow property / unit: Mass / kg
- Amount rule: Use the reconciled attributable net issued mass and distinct pre-issue loss. The net issue already covers evidenced post-issue losses.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_issue`
- Sources: `nlm-perrigo-acetaminophen-tablet-label`, `ghg-protocol-product-standard`

###### Separately issued croscarmellose sodium (`croscarmellose_sodium_in`)

Use only where the intake and batch issue records verify independent supply of this material to the eligible lot. A label entry or presence in incoming granulate cannot substantiate a separate flow.

- Selected flow: Croscarmellose sodium
- Flow property / unit: Mass / kg
- Amount rule: Use the reconciled attributable net issued mass and distinct pre-issue loss. The net issue already covers evidenced post-issue losses.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_issue`
- Sources: `nlm-perrigo-acetaminophen-tablet-label`, `ghg-protocol-product-standard`

###### Separately issued sodium starch glycolate (`sodium_starch_glycolate_in`)

Use only where the intake and batch issue records verify independent supply of this material to the eligible lot. A label entry or presence in incoming granulate cannot substantiate a separate flow.

- Selected flow: Sodium starch glycolate
- Flow property / unit: Mass / kg
- Amount rule: Use the reconciled attributable net issued mass and distinct pre-issue loss. The net issue already covers evidenced post-issue losses.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_issue`
- Sources: `nlm-perrigo-acetaminophen-tablet-label`, `ghg-protocol-product-standard`

###### Metered grid electricity (`grid_electricity_in`)

Use readings for the cohort's receiving, compression, extraction, in-gate cleaning and bulk packing within the actual meter perimeter.

- Selected flow: Grid electricity
- Flow property / unit: Energy / kWh
- Amount rule: Use directly metered attributable kWh or a verified share of the same meter and period.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_site_utility`
- Sources: `ghg-protocol-product-standard`

###### Metered mains water (`mains_water_in`)

Record site mains water attributable to equipment and floor washing and any in-boundary preparation of purified rinse water.

- Selected flow: Mains water
- Flow property / unit: Volume / m3
- Amount rule: Use attributable readings for the declared supply and meter perimeter. Water purified on site remains an internal transfer.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_site_utility`
- Sources: `epa-pharmaceutical-effluent-development-1998`, `ghg-protocol-product-standard`

###### Externally supplied purified rinse water (`purchased_purified_water_in`)

Record only where purified water is bought or supplied from outside the declared site boundary for the recorded rinse. On-site purification does not create a second external water input.

- Selected flow: Purified water
- Flow property / unit: Volume / m3
- Amount rule: Use the external delivery record and attributed measured use as product water for rinsing.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_site_utility`
- Sources: `epa-pharmaceutical-effluent-development-1998`, `fda-equipment-cleaning-records`, `ghg-protocol-product-standard`

###### Aqueous cleaner issued for equipment washing (`proklenz_one_in`)

Use this card only where the cleaning log and safety data sheet identify this commercial stock. Treat the concentrate as received, with dilution water recorded under its own supply.

- Selected flow: ProKlenz ONE alkaline cleaner concentrate
- Flow property / unit: Mass / kg
- Amount rule: Use reconciled attributable concentrate consumption and distinct stock loss. Retain evidence in concentrate mass units.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_issue`
- Sources: `epa-proklenz-one-label-2011`, `fda-equipment-cleaning-records`, `ghg-protocol-product-standard`

###### Fibreboard bulk drum (`fibre_drum_in`)

Account for this drum type only when the receipt or pre-release bulk pack record confirms the exact component and material.

- Selected flow: Fibreboard drum
- Flow property / unit: Mass / kg
- Amount rule: Use the reconciled dry component mass. For documented reuse, use the recorded allocated share and keep the physical use and stock ledger.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_packaging`
- Sources: `fda-finished-drug-bulk-containers`, `fda-perrigo-acetaminophen-inspection-2006`, `ghg-protocol-product-standard`

###### Separate bulk drum liner (`ldpe_liner_in`)

Use when the supplier or bulk packing record documents this liner polymer and an attributable unit issued or received in the gate.

- Selected flow: Low-density polyethylene drum liner
- Flow property / unit: Mass / kg
- Amount rule: Use reconciled liner mass, from weighing or verified count times measured unit mass. Account for liner tare separately from drum tare.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_packaging`
- Sources: `fda-container-closure-systems-1999`, `fda-perrigo-acetaminophen-inspection-2006`, `ghg-protocol-product-standard`

###### Bulk lot label issued (`paper_label_in`)

Use where the bulk packaging specification and issue ledger show an attributable paper label.

- Selected flow: Paper lot-identification label
- Flow property / unit: Mass / kg
- Amount rule: Use reconciled net label issue and separate attributable pre-issue loss. Use weighing or checked counts with measured unit mass. Track label mass separately from drum and liner mass.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_packaging`
- Sources: `fda-finished-drug-bulk-containers`, `ghg-protocol-product-standard`

#### Outputs

##### Product flows

###### Completed fee manufacture (`accepted_service_out`)

Use the first factory release for the same order and declared bulk presentation as the service reference.

- Selected flow: Fee manufacturing service for accepted uncoated immediate-release acetaminophen tablets
- Flow property / unit: Mass / kg
- Amount rule: 1 kg
- Value mode: Fixed value (`fixed_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `ghg-protocol-product-standard`

###### Accepted bulk tablet accountability (`accepted_tablet_transfer_out`)

Enter the physically accepted tablet mass for the lots already counted in the service reference. Keep this entry for stock reconciliation without a second service credit.

- Selected flow: Uncoated immediate-release acetaminophen tablet
- Flow property / unit: Mass / kg
- Amount rule: Use linked first-release weights after subtracting verified full package tare.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_order_release`
- Sources: `fda-perrigo-acetaminophen-inspection-2006`, `ghg-protocol-product-standard`

###### Unused acetaminophen granulate handed back (`principal_solid_return_out`)

Require the same stock identity as the received granulate and an evidenced return outside the factory boundary. Internal stock returns remain in the movement ledger.

- Selected flow: Acetaminophen direct-compression granulate
- Flow property / unit: Mass / kg
- Amount rule: Use actual net mass on the distinct return/disposition record with recipient acknowledgment.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_custody`
- Sources: `fda-perrigo-acetaminophen-inspection-2006`, `ghg-protocol-product-standard`

##### Waste flows

###### Discarded intact tablets (`intact_tablet_waste_out`)

Separate verified discard of whole tablets and discarded solid quality samples from retained samples, assessable stock and internally reused material.

- Selected flow: Discarded uncoated acetaminophen tablet
- Flow property / unit: Mass / kg
- Amount rule: Use net segregated waste mass with the lot or sample ID and destination.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_residual`
- Sources: `fda-perrigo-acetaminophen-inspection-2006`, `epa-pharmaceutical-effluent-development-1998`, `ghg-protocol-product-standard`

###### Discarded tablet fragments (`broken_tablet_waste_out`)

Record segregated tablet fragments on documented discard. Fragments retained or reworked on site remain in the custody ledger until an external disposition occurs.

- Selected flow: Discarded acetaminophen tablet fragments
- Flow property / unit: Mass / kg
- Amount rule: Use documented weight and disposal receipt.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_residual`
- Sources: `epa-pharmaceutical-effluent-development-1998`, `ghg-protocol-product-standard`

###### Discarded uncompacted stock (`discarded_granulate_out`)

Separate rejected stock or spilled granulate from intact tablets, extractor dust and unused material returned to the customer.

- Selected flow: Discarded acetaminophen direct-compression granulate
- Flow property / unit: Mass / kg
- Amount rule: Use measured discarded mass with the originating lot and the documented receiving destination.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_residual`
- Sources: `fda-perrigo-acetaminophen-inspection-2006`, `epa-pharmaceutical-effluent-development-1998`, `ghg-protocol-product-standard`

###### Collected dust sent off site (`captured_tableting_dust_out`)

Count dust collected at compression or handling only when discarded across the boundary. Captured dust retained or reintroduced into the same batch remains an internal movement.

- Selected flow: Captured acetaminophen tableting dust
- Flow property / unit: Mass / kg
- Amount rule: Use weighed net collector waste with the attributable lot/time and verified destination. Keep it separate from air emissions.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_residual`
- Sources: `epa-pharmaceutical-effluent-development-1998`, `epa-pharmaceutical-sector-notebook-1997`, `ghg-protocol-product-standard`

###### Equipment washwater transferred to treatment (`wastewater_to_treatment_out`)

Record the spent equipment and floor wash stream when sent to a treatment destination. Separately retain acetaminophen assay results where measured as a property of this wastewater, not as factory-to-water emissions.

- Selected flow: Acetaminophen tablet equipment wash wastewater
- Flow property / unit: Volume / m3
- Amount rule: Use metered or verified transfer volume and receiving evidence. Identify the pathway and any supported pre-treatment.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_residual`
- Sources: `epa-pharmaceutical-effluent-development-1998`, `ghg-protocol-product-standard`

###### Discarded fibreboard drum (`fibre_drum_waste_out`)

Use for the confirmed used drum leaving the facility as waste. Returned reuse units stay separate from waste.

- Selected flow: Waste fibreboard drum
- Flow property / unit: Mass / kg
- Amount rule: Reconcile net dry mass with pack records, contamination class and actual disposal or recovery destination.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_residual`
- Sources: `fda-finished-drug-bulk-containers`, `ghg-protocol-product-standard`

###### Discarded bulk liner (`ldpe_liner_waste_out`)

Use only for the verified liner stream sent to treatment or recovery. Keep drug residues on the liner visible through contamination and destination evidence.

- Selected flow: Waste low-density polyethylene drum liner
- Flow property / unit: Mass / kg
- Amount rule: Use documented net liner waste mass, with residual material mass separately identified where measurable.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_residual`
- Sources: `fda-container-closure-systems-1999`, `ghg-protocol-product-standard`

###### Discarded unused labels (`paper_label_waste_out`)

Record only when separately discarded. An adhered label already recorded with its drum should remain in the drum disposition record.

- Selected flow: Waste paper lot-identification label
- Flow property / unit: Mass / kg
- Amount rule: Use net mass of the separately collected paper label waste with receiving records.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_residual`
- Sources: `fda-finished-drug-bulk-containers`, `ghg-protocol-product-standard`

##### Elementary flows

###### Measured acetaminophen from factory exhaust (`acetaminophen_air_out`)

Use the air compartment only for documented external exhaust or fugitive release. Room measurements and collector waste do not establish an environmental release.

- Selected flow: Acetaminophen
- Flow property / unit: Mass / kg
- Amount rule: Use the attributable measured released mass or compute it from compatible analyte concentration and external airflow over the matched period.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_environment`
- Sources: `epa-pharmaceutical-sector-notebook-1997`, `ghg-protocol-product-standard`

###### Measured acetaminophen at a direct freshwater outfall (`acetaminophen_water_out`)

Use this freshwater card only if a release is measured at a documented freshwater outfall in the declared factory inventory. A handoff to a sewer, or an outfall assigned to a separately linked treatment process, belongs outside this card.

- Selected flow: Acetaminophen
- Flow property / unit: Mass / kg
- Amount rule: Use measured attributable analyte mass or convert matched effluent concentration and discharged volume to kg. Record sampling and censoring limits.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_environment`
- Sources: `epa-pharmaceutical-effluent-development-1998`, `ghg-protocol-product-standard`

## 7. Allocation and Co-product Handling

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `allocation_direct_attribution` | `factory_service` | Assign dedicated records directly. For a shared meter use the evidenced physical share for the same meter boundary and period only when the numerator and full denominator are comparable, traceable and reconcile with the total. Record the share, its coverage and the unassigned remainder. Hold material shared burdens that lack a supported link to the cohort. A fee, production target or nominal output is insufficient as an allocation proxy. | `ghg-protocol-product-standard` |
| `allocation_retained_title` | `factory_service` | Record fee service, customer granulate receipts, accepted physical tablet transfer, unused handback, lot carryover and waste separately. Use each stock or disposition ID once. Physical handback and waste transfer carry no second service output or assumed substitution credit. | `unsd-cpc3-division-88`, `ghg-protocol-product-standard` |
| `allocation_customer_supply` | `factory_service` | In a wider product model the customer product inventory links one grade-compatible upstream granulate dataset to reconciled attributable consumption under `derive_granulate_consumption`. Keep intrinsic excipients there. Where custody receipt edges are already linked, reconcile them to that basis and count upstream granulate only once. For distinct supplies provided by the customer, record procurement evidence and assign their reconciled upstream quantities to the customer product inventory on the same single-link basis. | `ghg-protocol-product-standard` |
| `allocation_converter_supply` | `factory_service` | In a wider product model link converter-procured excipients, cleaner, bulk packaging and purchased utilities to the applicable service inputs using their attributable reconciled quantities. Inspect the service dataset's supplier links. Reuse supported links already present and resolve missing links at the service inputs. Record the owner or supplying party, flow or item identity, attributable quantity, dataset and single insertion point for every link. Leave unknown ownership or missing supplier data explicit. | `ghg-protocol-product-standard` |
| `allocation_unaccepted_lots` | `factory_service` | Count eligible finished mass once at its first accepted release. Retain measured burdens of documented rework and rejects that are attributable to the completed cohort. Exclude rejected, pending and returned quantities from accepted mass. Carry separately held work in process and its attributable burdens to its own cohort. Disclose unmatched work separately. | `ghg-protocol-product-standard` |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `cp_order_release` | `factory_service` | Eligibility and reference denominator | Order, batch, release and weighing records | Order and lot links, site, received granulate grade and lot, uncoated direct-compression route, bulk container specification, title, fee, receipt date, release authority, acceptance event, tare and net mass | Match the approved lot genealogy and stock issue through compression, quality disposition, bulk pack and first accepted release. Preserve signed title, fee and acceptance extracts. Sum unique positive accepted net masses. Exclude pending or rejected quantities. | kg | Each lot and release event | Receipt to first accepted bulk release | Declared site | Unique accepted net tablet mass / 1 kg reference flow | Traceable batch, pack, weighing and authorized signed acceptance records |
| `cp_custody` | `factory_service` | Granulate receipts, returns and tablet mass balance | Lot-level inventory and weigh records | Order, item grade, supplier and internal lots, opening and closing stock, receipt, gross issue and unused internal return, unused owner handback, pre-issue loss, inter-order transfers, rework, retained samples, work-in-process carryover, accepted output, tare, dispositions and uncertainty | Match distinct custody movements and terminal dispositions. Record actual receipts and handback as separate exchanges. Reconcile net issue and pre-issue stock loss by lot, and identify unused and in-process carryover by its lot and next recorded disposition. | kg | Each movement, disposition and closing balance | Receipt to first accepted bulk release with later evidence of linked dispositions | Declared site stock and custody boundary | Attributable net stock receipts or handback / 1 kg reference flow | Supplier grade and lot record or certificate, reconciled opening and closing inventory, movement and disposition IDs, signed returns and weighing verification |
| `cp_issue` | `factory_service` | Independently supplied excipients and cleaning concentrate | Stock, receipt, issue, return and cleaning logs | Material item, grade, owner or supplier, supplier lot, opening and closing mass, receipt, issue and return IDs, stock transfers, pre-issue loss ID and quantity, post-issue disposition ID, cohort, cleaning event and material specification | Independently match weighed stock and movements to stock labels or specifications and reconcile under `reconcile_supply_stock`. Verify separate batch use or actual cleaning. Record concentrate as supplied and keep diluted solution out of its quantity. Reconcile stock loss and its waste disposition with the same event ID. | kg | Each stock movement and cleaning event, plus opening and closing reconciliation | Cohort manufacturing and attributable cleaning before release | Declared site | Reconciled attributable mass by material / 1 kg reference flow | Verified weighed issue records and material specifications, including cleaning safety data sheet |
| `cp_site_utility` | `factory_service` | Site water and electricity | Meter, water-delivery and verification records | Supply, utility and meter ID, equipment and time coverage, units, readings and issued external rinse water volume, batch attribution and shared denominator | Match recorded meter periods or internally reconciled delivery and use records to the cohort. For shared readings, identify the comparable measured physical driver and whole-meter total. Sum and reconcile each attributable utility and supply separately. Count external water supply once. | kWh for electricity and m3 for water | Each matched interval or delivery and use | Matched pre-release activity | Declared site and meter perimeter | Attributable quantity by utility / 1 kg reference flow | Calibrated readings, delivery records and shared-meter reconciliation |
| `cp_packaging` | `factory_service` | Bulk packaging components | Stock and pack records, component tare and reuse ledger | Component item, material and owner or supplier, opening and closing stock, receipts, issues, returns, transfers, pre-issue damage or loss ID, issued waste destination, verified reuse cycles, dry unit tare and released lot | Reconcile the packaging stock and issue by component under `reconcile_supply_stock`. Use supplier or calibrated component-specific tare. Reconcile reusable packages using the actual use and carryover ledger and the declared reuse allocation. Match packaging leaving with tablets and any waste or returns to their own disposition IDs. | kg | Each movement, release and disposition, plus opening and closing reconciliation | Receipt and use before first accepted release, with linked disposition | Declared site | Reconciled attributable mass by component / 1 kg reference flow | Supplier component specification and calibrated tare and pack records |
| `cp_residual` | `factory_service` | Discarded solids and washwater transfer | Batch waste weights, transfer logs and treatment receipts | Stream identity, lot or period, net amount and unit, waste classification, contamination, receiving site, transfer ID and treatment evidence | Separate physical streams by verified state and pathway. Match waste weights or wastewater transfer volume to a recipient acknowledgment, classifying retained or reused material in the custody ledger. Aggregate each stream with one receiving and treatment link. Reconcile unresolved treatment and unweighed losses as gaps. | kg for solids, m3 for washwater | Each transfer and treatment confirmation | In-gate origin through documented receiving disposition | Declared site and verified receiving destination | Attributable quantity by stream / 1 kg reference flow | Tare, meter or weigh ticket, transfer and treatment evidence |
| `cp_environment` | `factory_service` | Direct release of acetaminophen | Air exhaust or outfall monitoring reports | Outlet, analyte, environmental compartment, sampling method and time coverage, detection/quantification limits, mass or paired measured concentration and air/discharge volume, cohort share and treatment boundary | Verify that the pathway crosses to the stated environment and samples and volumes refer to the same interval and measurement basis. Preserve censored results as such. Sum separately by compartment and outlet. Keep captured dust and sewer transfer in their respective waste ledgers. | kg of acetaminophen by compartment | Each verified monitoring interval | Matched attributable release interval | Declared factory emission point only | Attributable acetaminophen release by compartment / 1 kg reference flow | Monitoring report, method limits, volume records and verified outlet attribution |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `normalize_cohort` | all inventory rows | Divide each nonnegative attributable exchange quantity in its recorded unit by the same cohort's positive accepted net tablet mass in kg. For the service numerator use that same accepted net mass. | `cp_order_release`, `cp_custody`, `cp_issue`, `cp_site_utility`, `cp_packaging`, `cp_residual`, `cp_environment` | Exchange per 1 kg reference flow | `ghg-protocol-product-standard` |
| `reconcile_custody` | `factory_service` | For each granulate lot, reconcile opening stock plus receipts with closing stock, net issue to production, unused owner handback and other documented dispositions. Reconcile production dry input including separately issued excipients with accepted tablets, retained stock and samples, weighed rejects, captured dust and any other measured solids or quantified release across the same boundary. Keep rework and internal stock movements out of external exchanges. Preserve raw as-weighed quantities and use measured or verified moisture corrections where needed for a common dry basis. Record unknown moisture and unexplained mass with documented measurement uncertainty. Washwater volume is not a solids sink. Use evidenced total dissolved or suspended product mass where available. An acetaminophen-only assay supports a constituent balance and cannot stand in for total product solids. Use one destination for each measured loss. | `cp_order_release`, `cp_custody`, `cp_issue`, `cp_residual`, `cp_environment` | Per-lot stock and production-solids reconciliation | `fda-perrigo-acetaminophen-inspection-2006`, `epa-pharmaceutical-effluent-development-1998`, `ghg-protocol-product-standard` |
| `derive_granulate_consumption` | `factory_service` | Derive customer granulate consumption from the net granulate mass charged to the cohort plus any evidenced, attributable pre-issue stock loss. Subtract unused internal returns, unconsumed quantities held or transferred to other orders and granulate assigned to work in process for a separate future cohort from the gross charge for the completed cohort. Keep unused handback and unused closing stock in their own lot records. Include measured production losses and rejected work attributable to the completed order within its net charge. Use recorded granulate-equivalent mass for a separately held work-in-process lot and carry its original supply record forward. Bring verified earlier carryover into the cohort that uses it once. Match the result to the custody balance and keep unexplained differences open. | `cp_custody`, `cp_order_release`, `cp_residual` | Attributable customer granulate consumption for the wider product model | `ghg-protocol-product-standard` |
| `reconcile_supply_stock` | `factory_service` | For each separate material or packaging item and accountable stock pool, opening plus receipts and inward transfers equals closing plus net issues, external returns, outward transfers and documented pre-issue loss. Define net issues as gross issues less unused internal returns. Use verified cohort attribution. Keep carried, unassigned and externally returned stock in their own dispositions. Deduct previously issued quantities still held unused at the gate from the cohort share and carry those quantities to later use. Add attributable pre-issue loss to the resulting cohort issue once. Loss after issue is already in net issue and receives its single waste or other fate record. For reusable packaging reconcile physical quantities first, then apply the declared allocation to its attributable use. Report unexplained differences separately. | `cp_issue`, `cp_packaging`, `cp_residual` | Cohort quantities and stock carryover or discrepancies by exact identity | `ghg-protocol-product-standard` |
| `reconcile_shared_meter` | `grid_electricity_in`, `mains_water_in` | Multiply the matched meter total by the evidenced physical share only where direct attribution is unavailable. Reconcile assigned shares and the unassigned remainder to the same total. When purified water is supplied from outside, match delivery, stock and use without treating site-produced water as a second supply. | `cp_site_utility` | Attributable quantity and remainder by utility | `ghg-protocol-product-standard` |
| `calculate_analyte_release` | `factory_service` | When attributable measured mass is unavailable but paired data support calculation, sum concentration in kg per m3 multiplied by monitored external air or effluent volume in m3 for the same interval, separately by analyte and compartment. Apply only verified attribution. Keep detected, censored and unmeasured periods explicit. | `cp_environment` | Documented kg released by environmental compartment | `epa-pharmaceutical-effluent-development-1998`, `ghg-protocol-product-standard` |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| `quality_order_match` | `factory_service` | Require same-order records for route, verified grade and physical stock, continuous title, distinct fee, first accepted bulk release and positive net mass. | `cp_order_release`, `cp_custody` |
| `quality_utility_match` | `factory_service` | Document meters and time coverage, material and package identity, separate issue, physical attribution, and any missing material or interval. Unknown quantities remain gaps. | `cp_site_utility`, `cp_issue`, `cp_packaging` |
| `quality_disposition_match` | `factory_service` | Require distinct transfers, waste recipients, confirmed treatment or unresolved fate, measurement uncertainty and direct-outlet monitoring evidence. Use a single linkage for each wastewater transfer or residual fate. | `cp_custody`, `cp_residual`, `cp_environment` |

## 9. Validation Rules

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `validation_exact_order` | `factory_service` | Fail applicability for a mismatched product, direct-compression route, coating or ownership arrangement. Hold as incomplete when grade-to-batch genealogy, retained title, fee, first accepted bulk release, site or lot evidence is unverified. A product label establishes neither the route nor a qualifying order. | `fda-perrigo-acetaminophen-inspection-2006`, `fda-finished-drug-bulk-containers`, `unsd-cpc3-pharmaceutical-service`, `unsd-cpc3-division-88`, `sec-patheon-service-accounting-2011` |
| `validation_positive_mass` | `accepted_service_out` | Fail normalization unless 1 kg of service is scaled to the cohort's positive first-release net tablet mass. Check full pack tare, distinct physical output and service rows, rejected, returned and held lots, and duplicate events. | `ghg-protocol-product-standard` |
| `validation_reconciled_inventory` | `factory_service` | Require the same order and period where applicable, traceable atomic exchanges, nonnegative quantities, documented uncertainty for stock and solids balances, and each residual's actual pathway. Report incompleteness for unexplained stock or losses, missing material records, undisclosed meter coverage, unverified fate, duplicated excipients, or unsupported nonoccurrence. Do not count worker-area concentrations, capturable dust or sewer transfers as direct environmental releases. | `fda-perrigo-acetaminophen-inspection-2006`, `epa-pharmaceutical-effluent-development-1998`, `epa-pharmaceutical-sector-notebook-1997`, `ghg-protocol-product-standard` |
| `validation_stock_and_supply_links` | `factory_service` | Check the granulate custody and consumption records independently. Verify opening and closing balances for separate supplies, unique stock loss/disposition keys, adjusted reusable packaging and documented carryover. For a wider product model flag missing or duplicate customer and converter supply links or burdens assigned to unconsumed stock as incomplete. | `ghg-protocol-product-standard` |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Site-specific gate-to-gate inventory for one qualifying paid direct-compression service order for uncoated immediate-release acetaminophen bulk tablets. |
| downstream_use | In a wider product model link the customer granulate burden using reconciled consumption and link the converter-procured supply burdens through the service inputs. Reconcile both against the actual supply links present in any imported dataset. |
| allowed_use | Environmental accounting for the matched order, site, period, material grade and finished bulk presentation. |
| excluded_use | Product manufacturing instructions, product-use guidance, a standalone finished-product footprint, or transfer to other product kinds, sites, periods or transaction models without independent representativeness evidence. |
| required_metadata | Opaque order and lot keys, material grade and presentation identifier, route and packaging evidence, site and period, title and fee records, first accepted bulk release and net mass, stock and metered exchanges, environmental destinations and compartments. |
| required_quality_disclosure | Report inventory coverage by material, utility and pathway, measurement uncertainty, and outstanding native-flow, evidence and attribution gaps. The cited sources support identities and accounting boundaries without providing transferable quantity ranges. |
| update_trigger | Change in granulate grade, route, bulk release and packaging, ownership, fee, site, metered coverage or environmental destination. Reassess before reuse. |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| `unsd-cpc3-pharmaceutical-service` | official_guidance | [UNSD CPC 3.0 pharmaceutical product manufacturing services](https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/88430) | Official leaf scope and link to the controlling division note. |
| `unsd-cpc3-division-88` | official_guidance | [UNSD CPC 3.0 Division 88](https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/88) | Owner inputs, output outside provider title and service fee as the classification basis. |
| `unsd-isic4-pharmaceutical-manufacture` | official_guidance | [UNSD ISIC Rev. 4 class 2100](https://unstats.un.org/unsd/classifications/Econ/Detail/EN/27/2100) | Industry context distinguishing manufacture from standalone packaging. |
| `sec-patheon-manufacture-exhibit-2005` | dataset | [Critical Therapeutics–Patheon signed manufacturing services exhibit (2005), §§3.1–3.2, 4.1 and 5.4–5.6, and Schedule G article 3 and Schedule A](https://www.sec.gov/Archives/edgar/data/1145404/000095013505004696/b55537ctexv10w3.txt) | Historical principal-input title, service fees, release documentation and separate shipping risk. |
| `sec-cornerstone-quarterly-2009` | dataset | [Cornerstone Therapeutics Form 10-Q (2009), p. 16](https://www.sec.gov/Archives/edgar/data/1145404/000095013509003667/b75218cte10vq.htm) | Prior example of commercial immediate-release tablet manufacture distinct from a separate finishing arrangement. It concerns a different active ingredient. |
| `sec-patheon-service-accounting-2011` | dataset | [Patheon response to SEC staff (2011), pp. 9–10](https://www.sec.gov/Archives/edgar/data/1400431/000119312511096601/filename7.htm) | Provider-wide fee accounting, customer title to output and factory completion model. |
| `sec-cadista-title-exhibit-2011` | dataset | [Cadista–Jubilant signed toll manufacturing exhibit (2011), §§2.1, 3.2, 5.1 and 6.1(g)](https://www.sec.gov/Archives/edgar/data/1521762/000114420411040250/v228012_ex10-29.htm) | Separate transaction showing that customer materials and fee terms alone do not establish continuing finished-goods title. |
| `ghg-protocol-product-standard` | standard | [GHG Protocol Product Life Cycle Accounting and Reporting Standard, chapters 7–9](https://ghgprotocol.org/sites/default/files/ghgp/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf) | Primary-data traceability, boundary documentation and direct attribution before physical allocation. |
| `fda-perrigo-acetaminophen-inspection-2006` | official_guidance | [FDA Perrigo Establishment Inspection Report (2006), pp. 9–10, 22 and 77](https://www.fda.gov/media/79075/download) | Commercial acetaminophen direct-compression granulate, receipt and approval, compression, bulk containers, separate coating stage, rejected material and lot links. This is route evidence for the upstream-of-coating operations. |
| `epa-pharmaceutical-effluent-development-1998` | official_guidance | [U.S. EPA Pharmaceutical Manufacturing Effluent Development Document (1998), §3.4.2.4, pp. 3-37–3-38](https://www.epa.gov/sites/default/files/2015-11/documents/pharmaceutical-manufacturing_dd_1998.pdf#page=78) | Tableting dust and broken tablets as distinct material pathways, and equipment and floor washing as wastewater sources. |
| `epa-pharmaceutical-sector-notebook-1997` | official_guidance | [U.S. EPA Profile of the Pharmaceutical Industry (1997), §III.B.2, Formulation](https://nepis.epa.gov/Exe/ZyPURL.cgi?Dockey=50000GVZ.TXT) | Formulation and packaging particulates and distinct collection for reuse or destruction. This source does not quantify any acetaminophen emission. |
| `fda-finished-drug-bulk-containers` | official_guidance | [FDA CPG §410.100, Finished Dosage Form Drug Products in Bulk Containers](https://www.fda.gov/regulatory-information/search-fda-guidance-documents/cpg-sec-410100-finished-dosage-form-drug-products-bulk-containers-applications-current-good) | Finished bulk tablets in fibre drums are distinguishable from bulk material inputs and later retail packaging. |
| `fda-container-closure-systems-1999` | official_guidance | [FDA Container Closure Systems for Packaging Human Drugs and Biologics (1999), §§VI.A–B](https://www.fda.gov/downloads/drugs/guidances/ucm070551.pdf#page=42) | Bulk container components including LDPE liners for solid stock, and specification requirements for finished bulk drug containers. |
| `nlm-perrigo-acetaminophen-tablet-label` | dataset | [NLM DailyMed, Perrigo Pain Relief Tablets Drug Facts, Inactive Ingredients and Principal Display Panel](https://dailymed.nlm.nih.gov/dailymed/fda/fdaDrugXsl.cfm?setid=c226205d-7c3c-49af-b3e2-fc7b09ad7857&type=display) | Candidate identity evidence for specific tablet excipients appearing in label text or label art. It gives neither the received granulate formulation nor independent use at the press. |
| `nlm-acetaminophen-maize-starch-label` | dataset | [NLM DailyMed, Acetaminophen Regular Strength tablet, Inactive Ingredients](https://www.dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=cc0ab7a1-e535-4dc8-962f-c58949fc1737) | Independent commercial label naming pregelatinized maize starch. Require the study lot's stock evidence before using that identity. |
| `fda-equipment-cleaning-records` | official_guidance | [FDA Questions and Answers on Current Good Manufacturing Practice Requirements, Equipment, questions 6–8](https://www.fda.gov/drugs/guidances-drugs/questions-and-answers-current-good-manufacturing-practice-requirements-equipment) | Documented equipment cleaning and appropriate residue evidence distinguish cleaning activity from product inventory. |
| `epa-proklenz-one-label-2011` | dataset | [U.S. EPA archived ProKlenz ONE product label (2011), p. 2](https://www3.epa.gov/pesticides/chem_search/ppls/001043-00122-20110122.pdf#page=2) | One identified commercial cleaning concentrate for pharmaceutical equipment. The order's actual stock and cleaning records determine applicability. |
