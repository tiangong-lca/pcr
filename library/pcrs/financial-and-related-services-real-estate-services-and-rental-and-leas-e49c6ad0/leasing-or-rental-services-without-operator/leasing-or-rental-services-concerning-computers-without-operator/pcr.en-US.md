---
pcr_id: pcr.financial-and-related-services-real-estate-services-and-rental-and-leas-e49c6ad0.leasing-or-rental-services-without-operator.leasing-or-rental-services-concerning-computers-without-operator
language: en-US
status: candidate
content_maturity: authored_methodology
translation_status: canonical
sync_with: pcr.zh-CN.md
---

# Leasing or rental services concerning computers without operator

## 1. Scope and Applicability

This cross-brand category covers non-financial rental/hiring of computing machinery without an operator: electronic data processors, central processing units, peripherals and magnetic or optical readers. Consumer purchase loans and financial leases are outside it. Pure remote processing/cloud service with no equipment rental obligation and primarily telecommunications rental are distinct services. Equipment ownership, tenant electricity payment and bundled repairs do not erase physical lifecycle obligations. Source UN CPC3 PDF398–400 supports category scope; the JRC personal-computer study supports selected repair/reuse/end-of-life questions only, with explicit gaps for enterprise/peripheral variants.

## 2. Product Category Identity


| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.financial-and-related-services-real-estate-services-and-rental-and-leas-e49c6ad0.leasing-or-rental-services-without-operator.leasing-or-rental-services-concerning-computers-without-operator |
| classification_refs | CPC 3.0 73124; exact semantic scope proposed, no acceptance implied |
| covered_products | Personal, enterprise, standalone CPU, input/output/storage and magnetic/optical-reader rental strata |
| excluded_products | Purchase loans; financial leases; operator-led processing service; primarily telecommunications equipment |
| representative_product | One specified qualified computer-equipment rental duty maintained for one hour |
| production_route | Acquire/transfer equipment; deliver; maintain qualified availability; actual operation; repair/sanitize; retrieve and retire |
| market_state | New or reused, provider/brand independent; serial and prior-burden evidence required |


## 3. Reference Flow


| Field | Value |
| --- | --- |
| What | Qualified availability of one specified equipment duty without operator |
| How much | One service item: one qualified duty maintained for one elapsed hour |
| How well | Contractually specified function, capacity, compatibility and security, separately stratified |
| How long or cycle | Exactly 1 elapsed h per service item; Q derived from observed union intervals |
| reference_flow_link | reference_service |


| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Qualified computer-equipment rental duty-hour service |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | Item(s) |
| Required qualifiers | equipment function stratum; exact configuration and included peripherals; performance and compatibility; promised duty identifier and asset links; availability and replacement obligations; duration and time convention; geography and use profile; upstream supplier boundary; battery chemistry and pack boundary; repair and sanitization method; observation versus lifetime inventory; allocation phase and terminal responsibility |

Declare every required qualifier in the data package. The count unit does not turn a machine into an hour: the service-item definition and measured interval conversion above are required. Do not aggregate incompatible strata into a comparable equipment-hour average.

## 4. Measurement and Unit Rules


| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| service_count | reference service | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s) | Item(s) | Use reference_Q; quantity is defined duty-hour service count, not machine count, transaction or CPU-hour throughput. Fractional elapsed service items are permitted with interval evidence. |
| energy_conversion | electricity | Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` / MJ | MJ | 1 kWh=3.6 MJ; electricity identity provides no grid mix/voltage/provider factor. |
| configuration_mass | packs and mass flows | Mass / kg; property and unit-group UUID unresolved | kg | Only measured matching configuration mass converts counts; no universal machine/pack mass or chemistry assumption. |


## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Serial-identified new or reused configured equipment with original/remaining embodied burden and responsibilities declared |
| starting_condition_role | Foreground custody starting point, not an upstream cutoff |
| product_classification_scope | Entire UN 73124 scope with non-interchangeable functional strata |
| recursive_input_rule | Purchased same-category subrental enters once with positive native supplier reference and explicit covered physical scope; prevent cycles and owned-asset duplication |
| upstream_dataset_requirement | Configuration-specific manufacture and activity suppliers with unit, geography, time, prior posting and treatment coverage |
| disclosure | Report included assets/components, use states, future obligations, owner/tenant allocation, scenario and all uncovered physical flows |


| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| physical_lifecycle | all strata | Include attributable physical manufacture, upstream supply, delivery/retrieval, actual use at lessor and lessee, standby/idle, maintenance/refurbishment, sanitization and terminal obligations. Payment responsibility does not determine physical boundary. No automatic zero-burden used equipment, avoided manufacture or recycling credit. | ghg-product-2011; jrc-computers-2018 |
| coverage_strata | computers category | Retain personal desktop/notebook/tablet, enterprise processors/server systems, independent CPUs and input/output/storage/magnetic/optical peripherals as separate function/configuration strata. Rack server, keyboard or reader are not notebook equivalents. The listed cards are concrete candidates; actual unlisted CPU/peripheral architecture, ink/toner, media, refrigerant or chemical requires its own atomic card, protocol and supplier evidence before claiming complete scope. This is a data gap, not a category exclusion. | un-cpc3-2025; jrc-computers-2018 |
| future_obligations | period and lifetime | Declare observed-period, completed-lifetime or prospective full-lifecycle inventory. Period activity alone cannot claim complete lifetime. Evidence future replacement, collection, sanitization and treatment obligations; allocate native lifetime obligations to all responsible beneficiaries before matching Q. Preserve forecast uncertainty and duty responsibility after contract expiry. Actual treatment replaces prior scenario or reconciles a versioned delta; never add both. | ghg-product-2011 |
| physical_responsibility | assets and service procurement | A boundary matrix assigns each physical activity once to owned assets, a purchased service or a separately disclosed customer activity. Dedicated rental operation belongs in this product study even if tenant pays electricity; unrelated customer applications, staff consumption and unrelated network services are not indiscriminately assigned. Necessary incremental activity is evidenced, and missing use data remains a gap. | ghg-product-2011 |


## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| assets | Asset manufacture and capacity | required | Actual occurrence and absence evidence for each conditional card | Disjoint process owner | Native B_j attributable to Q service items |
| operation | Actual operation and facility support | required | Actual occurrence and absence evidence for each conditional card | Disjoint process owner | Native B_j attributable to Q service items |
| turnaround | Repair, refurbishment and data sanitization | required | Actual occurrence and absence evidence for each conditional card | Disjoint process owner | Native B_j attributable to Q service items |
| logistics | Delivery and retrieval | required | Actual occurrence and absence evidence for each conditional card | Disjoint process owner | Native B_j attributable to Q service items |
| retirement | Retirement, waste custody and actual treatment | required | Actual occurrence and absence evidence for each conditional card | Disjoint process owner | Native B_j attributable to Q service items |
| delivery | Qualified rental duty delivery | required | Actual occurrence and absence evidence for each conditional card | Disjoint process owner | Native B_j attributable to Q service items |

All input product cards follow raw-to-native-to-attribution-to-B, then B/Q once and supplier_expansion once. Actual treatment uses T, waste dispatch uses D ledger only, direct elementary releases use E/Q without supplier expansion, reference output is excluded from impact sum. Existing cards do not authorize omission of real unlisted exchanges: add specific cards and process-owned protocols or report incompleteness.

### Process: Asset manufacture and capacity (`assets`)

#### Inputs

##### Product flows

###### Desktop computer system unit (`asset_desktop`)

Mandatory quantity derivation: For an owned asset use native B=N0*f_open*d/C, with its original manufacture dataset and original reference quantity; apply capital_phase. Purchased subrental requires a separate configuration-specific rental-service card and protocol before adoption; never enter service quantities in this equipment-manufacture row, and exclude the same owned asset. Component rows below represent independently supplied assets, never components already in a complete-device dataset.

Original collection and normalization context: b=B/Q native units per 1 reference service item; expand b/R*V once, no further Q


Desktop stratum; disclose integrated display boundary. For an owned asset use native B=N0*f_open*d/C, with its original manufacture dataset and original reference quantity; apply capital_phase. Purchased subrental requires a separate configuration-specific rental-service card and protocol before adoption; never enter service quantities in this equipment-manufacture row, and exclude the same owned asset. Component rows below represent independently supplied assets, never components already in a complete-device dataset.

- Selected flow: Desktop computer system unit
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: For an owned asset use native B=N0*f_open*d/C, with its original manufacture dataset and original reference quantity; apply capital_phase. Purchased subrental requires a separate configuration-specific rental-service card and protocol before adoption; never enter service quantities in this equipment-manufacture row, and exclude the same owned asset. Component rows below represent independently supplied assets, never components already in a complete-device dataset.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: ghg-product-2011; jrc-computers-2018

###### Notebook computer (`asset_notebook`)

Mandatory quantity derivation: For an owned asset use native B=N0*f_open*d/C, with its original manufacture dataset and original reference quantity; apply capital_phase. Purchased subrental requires a separate configuration-specific rental-service card and protocol before adoption; never enter service quantities in this equipment-manufacture row, and exclude the same owned asset. Component rows below represent independently supplied assets, never components already in a complete-device dataset.

Original collection and normalization context: b=B/Q native units per 1 reference service item; expand b/R*V once, no further Q


Portable notebook stratum. For an owned asset use native B=N0*f_open*d/C, with its original manufacture dataset and original reference quantity; apply capital_phase. Purchased subrental requires a separate configuration-specific rental-service card and protocol before adoption; never enter service quantities in this equipment-manufacture row, and exclude the same owned asset. Component rows below represent independently supplied assets, never components already in a complete-device dataset.

- Selected flow: Notebook computer
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: For an owned asset use native B=N0*f_open*d/C, with its original manufacture dataset and original reference quantity; apply capital_phase. Purchased subrental requires a separate configuration-specific rental-service card and protocol before adoption; never enter service quantities in this equipment-manufacture row, and exclude the same owned asset. Component rows below represent independently supplied assets, never components already in a complete-device dataset.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: ghg-product-2011; jrc-computers-2018

###### Tablet computer (`asset_tablet`)

Mandatory quantity derivation: For an owned asset use native B=N0*f_open*d/C, with its original manufacture dataset and original reference quantity; apply capital_phase. Purchased subrental requires a separate configuration-specific rental-service card and protocol before adoption; never enter service quantities in this equipment-manufacture row, and exclude the same owned asset. Component rows below represent independently supplied assets, never components already in a complete-device dataset.

Original collection and normalization context: b=B/Q native units per 1 reference service item; expand b/R*V once, no further Q


Tablet data-processing stratum. For an owned asset use native B=N0*f_open*d/C, with its original manufacture dataset and original reference quantity; apply capital_phase. Purchased subrental requires a separate configuration-specific rental-service card and protocol before adoption; never enter service quantities in this equipment-manufacture row, and exclude the same owned asset. Component rows below represent independently supplied assets, never components already in a complete-device dataset.

- Selected flow: Tablet computer
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: For an owned asset use native B=N0*f_open*d/C, with its original manufacture dataset and original reference quantity; apply capital_phase. Purchased subrental requires a separate configuration-specific rental-service card and protocol before adoption; never enter service quantities in this equipment-manufacture row, and exclude the same owned asset. Component rows below represent independently supplied assets, never components already in a complete-device dataset.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: ghg-product-2011; jrc-computers-2018

###### Rack server (`asset_server`)

Mandatory quantity derivation: For an owned asset use native B=N0*f_open*d/C, with its original manufacture dataset and original reference quantity; apply capital_phase. Purchased subrental requires a separate configuration-specific rental-service card and protocol before adoption; never enter service quantities in this equipment-manufacture row, and exclude the same owned asset. Component rows below represent independently supplied assets, never components already in a complete-device dataset.

Original collection and normalization context: b=B/Q native units per 1 reference service item; expand b/R*V once, no further Q


Enterprise electronic data-processing stratum; rack power and cooling boundary explicit. For an owned asset use native B=N0*f_open*d/C, with its original manufacture dataset and original reference quantity; apply capital_phase. Purchased subrental requires a separate configuration-specific rental-service card and protocol before adoption; never enter service quantities in this equipment-manufacture row, and exclude the same owned asset. Component rows below represent independently supplied assets, never components already in a complete-device dataset.

- Selected flow: Rack server
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: For an owned asset use native B=N0*f_open*d/C, with its original manufacture dataset and original reference quantity; apply capital_phase. Purchased subrental requires a separate configuration-specific rental-service card and protocol before adoption; never enter service quantities in this equipment-manufacture row, and exclude the same owned asset. Component rows below represent independently supplied assets, never components already in a complete-device dataset.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: ghg-product-2011; jrc-computers-2018
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_asset_server)
  - Upper: max(H_asset_server)
  - Unit: Item(s)
  - Basis: Per reference flow, independently screened by qa_matched_records for asset_server
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Central processing unit module (`asset_cpu`)

Mandatory quantity derivation: For an owned asset use native B=N0*f_open*d/C, with its original manufacture dataset and original reference quantity; apply capital_phase. Purchased subrental requires a separate configuration-specific rental-service card and protocol before adoption; never enter service quantities in this equipment-manufacture row, and exclude the same owned asset. Component rows below represent independently supplied assets, never components already in a complete-device dataset.

Original collection and normalization context: b=B/Q native units per 1 reference service item; expand b/R*V once, no further Q


Separately rented CPU module; not CPU already contained in a server. For an owned asset use native B=N0*f_open*d/C, with its original manufacture dataset and original reference quantity; apply capital_phase. Purchased subrental requires a separate configuration-specific rental-service card and protocol before adoption; never enter service quantities in this equipment-manufacture row, and exclude the same owned asset. Component rows below represent independently supplied assets, never components already in a complete-device dataset.

- Selected flow: Central processing unit module
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: For an owned asset use native B=N0*f_open*d/C, with its original manufacture dataset and original reference quantity; apply capital_phase. Purchased subrental requires a separate configuration-specific rental-service card and protocol before adoption; never enter service quantities in this equipment-manufacture row, and exclude the same owned asset. Component rows below represent independently supplied assets, never components already in a complete-device dataset.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: ghg-product-2011; jrc-computers-2018

###### LCD computer monitor (`asset_monitor`)

Mandatory quantity derivation: For an owned asset use native B=N0*f_open*d/C, with its original manufacture dataset and original reference quantity; apply capital_phase. Purchased subrental requires a separate configuration-specific rental-service card and protocol before adoption; never enter service quantities in this equipment-manufacture row, and exclude the same owned asset. Component rows below represent independently supplied assets, never components already in a complete-device dataset.

Original collection and normalization context: b=B/Q native units per 1 reference service item; expand b/R*V once, no further Q


Separately supplied display peripheral; identify LED or mercury backlight. For an owned asset use native B=N0*f_open*d/C, with its original manufacture dataset and original reference quantity; apply capital_phase. Purchased subrental requires a separate configuration-specific rental-service card and protocol before adoption; never enter service quantities in this equipment-manufacture row, and exclude the same owned asset. Component rows below represent independently supplied assets, never components already in a complete-device dataset.

- Selected flow: LCD computer monitor
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: For an owned asset use native B=N0*f_open*d/C, with its original manufacture dataset and original reference quantity; apply capital_phase. Purchased subrental requires a separate configuration-specific rental-service card and protocol before adoption; never enter service quantities in this equipment-manufacture row, and exclude the same owned asset. Component rows below represent independently supplied assets, never components already in a complete-device dataset.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: ghg-product-2011; jrc-computers-2018

###### Computer keyboard (`asset_keyboard`)

Mandatory quantity derivation: For an owned asset use native B=N0*f_open*d/C, with its original manufacture dataset and original reference quantity; apply capital_phase. Purchased subrental requires a separate configuration-specific rental-service card and protocol before adoption; never enter service quantities in this equipment-manufacture row, and exclude the same owned asset. Component rows below represent independently supplied assets, never components already in a complete-device dataset.

Original collection and normalization context: b=B/Q native units per 1 reference service item; expand b/R*V once, no further Q


Separately supplied input peripheral. For an owned asset use native B=N0*f_open*d/C, with its original manufacture dataset and original reference quantity; apply capital_phase. Purchased subrental requires a separate configuration-specific rental-service card and protocol before adoption; never enter service quantities in this equipment-manufacture row, and exclude the same owned asset. Component rows below represent independently supplied assets, never components already in a complete-device dataset.

- Selected flow: Computer keyboard
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: For an owned asset use native B=N0*f_open*d/C, with its original manufacture dataset and original reference quantity; apply capital_phase. Purchased subrental requires a separate configuration-specific rental-service card and protocol before adoption; never enter service quantities in this equipment-manufacture row, and exclude the same owned asset. Component rows below represent independently supplied assets, never components already in a complete-device dataset.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: ghg-product-2011; jrc-computers-2018

###### Optical disc reader (`asset_reader_optical`)

Mandatory quantity derivation: For an owned asset use native B=N0*f_open*d/C, with its original manufacture dataset and original reference quantity; apply capital_phase. Purchased subrental requires a separate configuration-specific rental-service card and protocol before adoption; never enter service quantities in this equipment-manufacture row, and exclude the same owned asset. Component rows below represent independently supplied assets, never components already in a complete-device dataset.

Original collection and normalization context: b=B/Q native units per 1 reference service item; expand b/R*V once, no further Q


Optical-reading peripheral. For an owned asset use native B=N0*f_open*d/C, with its original manufacture dataset and original reference quantity; apply capital_phase. Purchased subrental requires a separate configuration-specific rental-service card and protocol before adoption; never enter service quantities in this equipment-manufacture row, and exclude the same owned asset. Component rows below represent independently supplied assets, never components already in a complete-device dataset.

- Selected flow: Optical disc reader
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: For an owned asset use native B=N0*f_open*d/C, with its original manufacture dataset and original reference quantity; apply capital_phase. Purchased subrental requires a separate configuration-specific rental-service card and protocol before adoption; never enter service quantities in this equipment-manufacture row, and exclude the same owned asset. Component rows below represent independently supplied assets, never components already in a complete-device dataset.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: ghg-product-2011; jrc-computers-2018

###### Magnetic stripe reader (`asset_reader_magnetic`)

Mandatory quantity derivation: For an owned asset use native B=N0*f_open*d/C, with its original manufacture dataset and original reference quantity; apply capital_phase. Purchased subrental requires a separate configuration-specific rental-service card and protocol before adoption; never enter service quantities in this equipment-manufacture row, and exclude the same owned asset. Component rows below represent independently supplied assets, never components already in a complete-device dataset.

Original collection and normalization context: b=B/Q native units per 1 reference service item; expand b/R*V once, no further Q


Magnetic-reading peripheral. For an owned asset use native B=N0*f_open*d/C, with its original manufacture dataset and original reference quantity; apply capital_phase. Purchased subrental requires a separate configuration-specific rental-service card and protocol before adoption; never enter service quantities in this equipment-manufacture row, and exclude the same owned asset. Component rows below represent independently supplied assets, never components already in a complete-device dataset.

- Selected flow: Magnetic stripe reader
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: For an owned asset use native B=N0*f_open*d/C, with its original manufacture dataset and original reference quantity; apply capital_phase. Purchased subrental requires a separate configuration-specific rental-service card and protocol before adoption; never enter service quantities in this equipment-manufacture row, and exclude the same owned asset. Component rows below represent independently supplied assets, never components already in a complete-device dataset.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: ghg-product-2011; jrc-computers-2018

###### Laser computer printer (`asset_printer`)

Mandatory quantity derivation: For an owned asset use native B=N0*f_open*d/C, with its original manufacture dataset and original reference quantity; apply capital_phase. Purchased subrental requires a separate configuration-specific rental-service card and protocol before adoption; never enter service quantities in this equipment-manufacture row, and exclude the same owned asset. Component rows below represent independently supplied assets, never components already in a complete-device dataset.

Original collection and normalization context: b=B/Q native units per 1 reference service item; expand b/R*V once, no further Q


Computer-output peripheral; distinguish stand-alone office copying service. For an owned asset use native B=N0*f_open*d/C, with its original manufacture dataset and original reference quantity; apply capital_phase. Purchased subrental requires a separate configuration-specific rental-service card and protocol before adoption; never enter service quantities in this equipment-manufacture row, and exclude the same owned asset. Component rows below represent independently supplied assets, never components already in a complete-device dataset.

- Selected flow: Laser computer printer
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: For an owned asset use native B=N0*f_open*d/C, with its original manufacture dataset and original reference quantity; apply capital_phase. Purchased subrental requires a separate configuration-specific rental-service card and protocol before adoption; never enter service quantities in this equipment-manufacture row, and exclude the same owned asset. Component rows below represent independently supplied assets, never components already in a complete-device dataset.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: ghg-product-2011; jrc-computers-2018

##### Waste flows

##### Elementary flows

#### Outputs

##### Product flows

##### Waste flows

##### Elementary flows

### Process: Actual operation and facility support (`operation`)

#### Inputs

##### Product flows

###### Alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca` (`op_electricity`)

Mandatory quantity derivation: Meter kWh*3.6 becomes native MJ. Submeter directly; shared facility supply uses complete causal drivers once. Separate machine, turnaround and cooling meters without overlap; if supplier service already includes electricity do not repost.

Original collection and normalization context: b=B/Q native units per 1 reference service item; expand b/R*V once, no further Q


All strata when electricity is used, including customer-side operation, standby, test and attributable storage power. Meter kWh*3.6 becomes native MJ. Submeter directly; shared facility supply uses complete causal drivers once. Separate machine, turnaround and cooling meters without overlap; if supplier service already includes electricity do not repost.

- Selected flow: Electricity, alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` / MJ
- Amount rule: Meter kWh*3.6 becomes native MJ. Submeter directly; shared facility supply uses complete causal drivers once. Separate machine, turnaround and cooling meters without overlap; if supplier service already includes electricity do not repost.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_operation`
- Sources: ghg-product-2011; jrc-computers-2018
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_op_electricity)
  - Upper: max(H_op_electricity)
  - Unit: MJ
  - Basis: Per reference flow, independently screened by qa_matched_records for op_electricity
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Purchased chilled water cooling service (`op_cooling`)

Mandatory quantity derivation: Use delivered cooling energy and supplier boundary; exclude electricity, water and plant already contained in its vector. Owned cooling equipment, refrigerants and water require specific new cards and protocols before use; these are unresolved where present.

Original collection and normalization context: b=B/Q native units per 1 reference service item; expand b/R*V once, no further Q


Enterprise or other water-cooled installation actually served by external cooling. Use delivered cooling energy and supplier boundary; exclude electricity, water and plant already contained in its vector. Owned cooling equipment, refrigerants and water require specific new cards and protocols before use; these are unresolved where present.

- Selected flow: Purchased chilled water cooling service
- Flow property / unit: Cooling energy / MJ; support UUID unresolved
- Amount rule: Use delivered cooling energy and supplier boundary; exclude electricity, water and plant already contained in its vector. Owned cooling equipment, refrigerants and water require specific new cards and protocols before use; these are unresolved where present.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_operation`
- Sources: ghg-product-2011; jrc-computers-2018
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_op_cooling)
  - Upper: max(H_op_cooling)
  - Unit: MJ
  - Basis: Per reference flow, independently screened by qa_matched_records for op_cooling
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

##### Waste flows

##### Elementary flows

#### Outputs

##### Product flows

##### Waste flows

##### Elementary flows

### Process: Repair, refurbishment and data sanitization (`turnaround`)

#### Inputs

##### Product flows

###### Solid-state data storage drive (`part_ssd`)

Mandatory quantity derivation: Use installed/consumed child quantities plus previously unposted irreversible stock losses; retain opening-lot prior-posting state. Exclude original complete-device components and supplier-contained repair parts.

Original collection and normalization context: b=B/Q native units per 1 reference service item; expand b/R*V once, no further Q


Actual independently supplied replacement with matched configuration; no default replacement frequency. Use installed/consumed child quantities plus previously unposted irreversible stock losses; retain opening-lot prior-posting state. Exclude original complete-device components and supplier-contained repair parts.

- Selected flow: Solid-state data storage drive
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: Use installed/consumed child quantities plus previously unposted irreversible stock losses; retain opening-lot prior-posting state. Exclude original complete-device components and supplier-contained repair parts.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_turnaround`
- Sources: ghg-product-2011; jrc-computers-2018

###### Computer RAM module (`part_ram`)

Mandatory quantity derivation: Use installed/consumed child quantities plus previously unposted irreversible stock losses; retain opening-lot prior-posting state. Exclude original complete-device components and supplier-contained repair parts.

Original collection and normalization context: b=B/Q native units per 1 reference service item; expand b/R*V once, no further Q


Actual independently supplied replacement with matched configuration; no default replacement frequency. Use installed/consumed child quantities plus previously unposted irreversible stock losses; retain opening-lot prior-posting state. Exclude original complete-device components and supplier-contained repair parts.

- Selected flow: Computer RAM module
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: Use installed/consumed child quantities plus previously unposted irreversible stock losses; retain opening-lot prior-posting state. Exclude original complete-device components and supplier-contained repair parts.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_turnaround`
- Sources: ghg-product-2011; jrc-computers-2018

###### Computer cooling fan (`part_fan`)

Mandatory quantity derivation: Use installed/consumed child quantities plus previously unposted irreversible stock losses; retain opening-lot prior-posting state. Exclude original complete-device components and supplier-contained repair parts.

Original collection and normalization context: b=B/Q native units per 1 reference service item; expand b/R*V once, no further Q


Actual independently supplied replacement with matched configuration; no default replacement frequency. Use installed/consumed child quantities plus previously unposted irreversible stock losses; retain opening-lot prior-posting state. Exclude original complete-device components and supplier-contained repair parts.

- Selected flow: Computer cooling fan
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: Use installed/consumed child quantities plus previously unposted irreversible stock losses; retain opening-lot prior-posting state. Exclude original complete-device components and supplier-contained repair parts.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_turnaround`
- Sources: ghg-product-2011; jrc-computers-2018

###### Computer power supply unit (`part_psu`)

Mandatory quantity derivation: Use installed/consumed child quantities plus previously unposted irreversible stock losses; retain opening-lot prior-posting state. Exclude original complete-device components and supplier-contained repair parts.

Original collection and normalization context: b=B/Q native units per 1 reference service item; expand b/R*V once, no further Q


Actual independently supplied replacement with matched configuration; no default replacement frequency. Use installed/consumed child quantities plus previously unposted irreversible stock losses; retain opening-lot prior-posting state. Exclude original complete-device components and supplier-contained repair parts.

- Selected flow: Computer power supply unit
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: Use installed/consumed child quantities plus previously unposted irreversible stock losses; retain opening-lot prior-posting state. Exclude original complete-device components and supplier-contained repair parts.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_turnaround`
- Sources: ghg-product-2011; jrc-computers-2018
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_part_psu)
  - Upper: max(H_part_psu)
  - Unit: Item(s)
  - Basis: Per reference flow, independently screened by qa_matched_records for part_psu
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### LED-backlit LCD replacement panel (`part_display`)

Mandatory quantity derivation: Use installed/consumed child quantities plus previously unposted irreversible stock losses; retain opening-lot prior-posting state. Exclude original complete-device components and supplier-contained repair parts.

Original collection and normalization context: b=B/Q native units per 1 reference service item; expand b/R*V once, no further Q


Actual independently supplied replacement with matched configuration; no default replacement frequency. Use installed/consumed child quantities plus previously unposted irreversible stock losses; retain opening-lot prior-posting state. Exclude original complete-device components and supplier-contained repair parts.

- Selected flow: LED-backlit LCD replacement panel
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: Use installed/consumed child quantities plus previously unposted irreversible stock losses; retain opening-lot prior-posting state. Exclude original complete-device components and supplier-contained repair parts.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_turnaround`
- Sources: ghg-product-2011; jrc-computers-2018

###### Lithium cobalt oxide rechargeable computer battery pack (`battery_lco`)

Mandatory quantity derivation: Weigh whole pack; match cells, casing, protection electronics, connectors and supplied management system to supplier reference. Count-to-mass requires actual same-pack mass; generic lithium-ion identity is insufficient. Reused posted pack is a transfer, not new manufacture.

Original collection and normalization context: b=B/Q native units per 1 reference service item; expand b/R*V once, no further Q


Only verified LCO chemistry and actual whole-pack replacement; UPS only when inside declared rental function. Weigh whole pack; match cells, casing, protection electronics, connectors and supplied management system to supplier reference. Count-to-mass requires actual same-pack mass; generic lithium-ion identity is insufficient. Reused posted pack is a transfer, not new manufacture.

- Selected flow: Lithium cobalt oxide rechargeable computer battery pack
- Flow property / unit: Mass / kg; property and unit-group UUID unresolved
- Amount rule: Weigh whole pack; match cells, casing, protection electronics, connectors and supplied management system to supplier reference. Count-to-mass requires actual same-pack mass; generic lithium-ion identity is insufficient. Reused posted pack is a transfer, not new manufacture.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_turnaround`
- Sources: ghg-product-2011; jrc-computers-2018

###### Lithium nickel manganese cobalt oxide rechargeable computer battery pack (`battery_nmc`)

Mandatory quantity derivation: Weigh whole pack; match cells, casing, protection electronics, connectors and supplied management system to supplier reference. Count-to-mass requires actual same-pack mass; generic lithium-ion identity is insufficient. Reused posted pack is a transfer, not new manufacture.

Original collection and normalization context: b=B/Q native units per 1 reference service item; expand b/R*V once, no further Q


Only verified NMC chemistry and actual whole-pack replacement; UPS only when inside declared rental function. Weigh whole pack; match cells, casing, protection electronics, connectors and supplied management system to supplier reference. Count-to-mass requires actual same-pack mass; generic lithium-ion identity is insufficient. Reused posted pack is a transfer, not new manufacture.

- Selected flow: Lithium nickel manganese cobalt oxide rechargeable computer battery pack
- Flow property / unit: Mass / kg; property and unit-group UUID unresolved
- Amount rule: Weigh whole pack; match cells, casing, protection electronics, connectors and supplied management system to supplier reference. Count-to-mass requires actual same-pack mass; generic lithium-ion identity is insufficient. Reused posted pack is a transfer, not new manufacture.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_turnaround`
- Sources: ghg-product-2011; jrc-computers-2018

###### Valve-regulated lead-acid UPS battery pack (`battery_vrla`)

Mandatory quantity derivation: Weigh whole pack; match cells, casing, protection electronics, connectors and supplied management system to supplier reference. Count-to-mass requires actual same-pack mass; generic lithium-ion identity is insufficient. Reused posted pack is a transfer, not new manufacture.

Original collection and normalization context: b=B/Q native units per 1 reference service item; expand b/R*V once, no further Q


Only verified VRLA chemistry and actual whole-pack replacement; UPS only when inside declared rental function. Weigh whole pack; match cells, casing, protection electronics, connectors and supplied management system to supplier reference. Count-to-mass requires actual same-pack mass; generic lithium-ion identity is insufficient. Reused posted pack is a transfer, not new manufacture.

- Selected flow: Valve-regulated lead-acid UPS battery pack
- Flow property / unit: Mass / kg; property and unit-group UUID unresolved
- Amount rule: Weigh whole pack; match cells, casing, protection electronics, connectors and supplied management system to supplier reference. Count-to-mass requires actual same-pack mass; generic lithium-ion identity is insufficient. Reused posted pack is a transfer, not new manufacture.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_turnaround`
- Sources: ghg-product-2011; jrc-computers-2018

###### Isopropyl alcohol (`clean_ipa`)

Mandatory quantity derivation: Net consumed and previously unposted irreversibly discarded lot mass, with unused returns and opening/closing stock reconciled; direct evaporation belongs only to ipa_air.

Original collection and normalization context: b=B/Q native units per 1 reference service item; expand b/R*V once, no further Q


Actual isopropanol cleaning; other chemicals require distinct added cards. Net consumed and previously unposted irreversibly discarded lot mass, with unused returns and opening/closing stock reconciled; direct evaporation belongs only to ipa_air.

- Selected flow: Isopropyl alcohol
- Flow property / unit: Mass / kg; property and unit-group UUID unresolved
- Amount rule: Net consumed and previously unposted irreversibly discarded lot mass, with unused returns and opening/closing stock reconciled; direct evaporation belongs only to ipa_air.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_turnaround`
- Sources: ghg-product-2011; jrc-computers-2018

###### Computer storage media sanitization service (`sanitize_service`)

Mandatory quantity derivation: Native completed media-event count includes failed attempts in the supplier or own process burden. Record overwrite, cryptographic erasure or physical destruction evidence; factory reset alone is not proof. Supplier-contained electricity/tools exclude own reposting; owned work uses measured electricity and assets instead.

Original collection and normalization context: b=B/Q native units per 1 reference service item; expand b/R*V once, no further Q


Outsourced verified sanitization event; media and method compatible. Native completed media-event count includes failed attempts in the supplier or own process burden. Record overwrite, cryptographic erasure or physical destruction evidence; factory reset alone is not proof. Supplier-contained electricity/tools exclude own reposting; owned work uses measured electricity and assets instead.

- Selected flow: Computer storage media sanitization service
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: Native completed media-event count includes failed attempts in the supplier or own process burden. Record overwrite, cryptographic erasure or physical destruction evidence; factory reset alone is not proof. Supplier-contained electricity/tools exclude own reposting; owned work uses measured electricity and assets instead.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_turnaround`
- Sources: ghg-product-2011; jrc-computers-2018
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_sanitize_service)
  - Upper: max(H_sanitize_service)
  - Unit: Item(s)
  - Basis: Per reference flow, independently screened by qa_matched_records for sanitize_service
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

##### Waste flows

##### Elementary flows

#### Outputs

##### Product flows

##### Waste flows

##### Elementary flows

###### Isopropyl alcohol to air (`ipa_air`)

Mandatory quantity derivation: Use measured or defensible substance balance net of retained liquid and collected waste; unresolved balance is not presumed air. One emission owner; source purchase is not a second release.

Original collection and normalization context: E_attributed/Q kg per service item; no supplier expansion


Actual independently evidenced foreground evaporation. Use measured or defensible substance balance net of retained liquid and collected waste; unresolved balance is not presumed air. One emission owner; source purchase is not a second release.

- Selected flow: Isopropyl alcohol to air
- Flow property / unit: Mass / kg; property and unit-group UUID unresolved
- Amount rule: Use measured or defensible substance balance net of retained liquid and collected waste; unresolved balance is not presumed air. One emission owner; source purchase is not a second release.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_turnaround`
- Sources: ghg-product-2011; jrc-computers-2018
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_ipa_air)
  - Upper: max(H_ipa_air)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for ipa_air
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

### Process: Delivery and retrieval (`logistics`)

#### Inputs

##### Product flows

###### Road freight transport service (`freight`)

Mandatory quantity derivation: Native loaded B_loaded=sum(cargo_t*loaded_route_km) in t km. Declare whether its supplier vector covers empty return. If matching actual empty travel is already covered, post no separate empty trip. If excluded, use freight_empty_diesel_van only for matching actual empty diesel-van travel, with km reference and disjoint trip IDs; other vehicles require their own specific card. Never add empty km to loaded t km. An average empty-return allowance that cannot be reconciled to actual travel is an explicit boundary mismatch, not permission to add the same travel again. Already-attributed loaded trips bypass another share.

Original collection and normalization context: b=B/Q native units per 1 reference service item; expand b/R*V once, no further Q


Actual delivery, retrieval, repair and waste transport outside other supplier boundaries. Native loaded B_loaded=sum(cargo_t*loaded_route_km) in t km. Declare whether its supplier vector covers empty return. If matching actual empty travel is already covered, post no separate empty trip. If excluded, use freight_empty_diesel_van only for matching actual empty diesel-van travel, with km reference and disjoint trip IDs; other vehicles require their own specific card. Never add empty km to loaded t km. An average empty-return allowance that cannot be reconciled to actual travel is an explicit boundary mismatch, not permission to add the same travel again. Already-attributed loaded trips bypass another share.

- Selected flow: Road freight transport service
- Flow property / unit: Goods transport / t km; support UUID unresolved
- Amount rule: Native loaded B_loaded=sum(cargo_t*loaded_route_km) in t km. Declare whether its supplier vector covers empty return. If matching actual empty travel is already covered, post no separate empty trip. If excluded, use freight_empty_diesel_van only for matching actual empty diesel-van travel, with km reference and disjoint trip IDs; other vehicles require their own specific card. Never add empty km to loaded t km. An average empty-return allowance that cannot be reconciled to actual travel is an explicit boundary mismatch, not permission to add the same travel again. Already-attributed loaded trips bypass another share.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_logistics`
- Sources: ghg-product-2011; jrc-computers-2018
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_freight)
  - Upper: max(H_freight)
  - Unit: t km
  - Basis: Per reference flow, independently screened by qa_matched_records for freight
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)


###### Empty return transport service by diesel light commercial van (`freight_empty_diesel_van`)

Mandatory quantity derivation: Conditional actual empty return by a diesel light commercial van excluded from the loaded-freight supplier boundary. Native B_empty=sum(actual_empty_km*s_target), in vehicle km; a direct/already-attributed trip uses s_target=1. For a shared trip derive s_target from complete finite nonnegative causal beneficiaries including failed/idle allocations, require positive denominator and sum shares<=1; apply it once only. Supplier R_empty>0 is in the same vehicle km and matches vehicle configuration/load state; its vector owns vehicle manufacture, diesel supply, combustion and maintenance for this empty trip, so no separate owned vehicle/fuel/emission posting. If loaded supplier already covers this empty trip this card is absent with boundary evidence. Other vehicle types need separate concrete cards.

Original collection and normalization context: b_empty=B_empty/Q vehicle km per service item; expand b_empty/R_empty*V_empty once; no second share or Q


Conditional actual empty return by a diesel light commercial van excluded from the loaded-freight supplier boundary. Native B_empty=sum(actual_empty_km*s_target), in vehicle km; a direct/already-attributed trip uses s_target=1. For a shared trip derive s_target from complete finite nonnegative causal beneficiaries including failed/idle allocations, require positive denominator and sum shares<=1; apply it once only. Supplier R_empty>0 is in the same vehicle km and matches vehicle configuration/load state; its vector owns vehicle manufacture, diesel supply, combustion and maintenance for this empty trip, so no separate owned vehicle/fuel/emission posting. If loaded supplier already covers this empty trip this card is absent with boundary evidence. Other vehicle types need separate concrete cards.

- Selected flow: Empty return transport service by diesel light commercial van
- Flow property / unit: Vehicle distance / vehicle km; support UUID unresolved
- Amount rule: Conditional actual empty return by a diesel light commercial van excluded from the loaded-freight supplier boundary. Native B_empty=sum(actual_empty_km*s_target), in vehicle km; a direct/already-attributed trip uses s_target=1. For a shared trip derive s_target from complete finite nonnegative causal beneficiaries including failed/idle allocations, require positive denominator and sum shares<=1; apply it once only. Supplier R_empty>0 is in the same vehicle km and matches vehicle configuration/load state; its vector owns vehicle manufacture, diesel supply, combustion and maintenance for this empty trip, so no separate owned vehicle/fuel/emission posting. If loaded supplier already covers this empty trip this card is absent with boundary evidence. Other vehicle types need separate concrete cards.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_logistics`
- Sources: ghg-product-2011
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_freight_empty_diesel_van)
  - Upper: max(H_freight_empty_diesel_van)
  - Unit: vehicle km
  - Basis: Per reference flow, independently screened by qa_matched_records for freight_empty_diesel_van
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Corrugated cardboard transport box (`box`)

Mandatory quantity derivation: Use measured new consumed material and irreversible unposted losses; reusable box follows native capital allocation if evidenced, without charging every trip for the whole box.

Original collection and normalization context: b=B/Q native units per 1 reference service item; expand b/R*V once, no further Q


Actual separately consumed protective packaging. Use measured new consumed material and irreversible unposted losses; reusable box follows native capital allocation if evidenced, without charging every trip for the whole box.

- Selected flow: Corrugated cardboard transport box
- Flow property / unit: Mass / kg; property and unit-group UUID unresolved
- Amount rule: Use measured new consumed material and irreversible unposted losses; reusable box follows native capital allocation if evidenced, without charging every trip for the whole box.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_logistics`
- Sources: ghg-product-2011; jrc-computers-2018
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_box)
  - Upper: max(H_box)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for box
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Low-density polyethylene protective film (`film`)

Mandatory quantity derivation: Use measured new consumed material and irreversible unposted losses; reusable box follows native capital allocation if evidenced, without charging every trip for the whole box.

Original collection and normalization context: b=B/Q native units per 1 reference service item; expand b/R*V once, no further Q


Actual separately consumed protective packaging. Use measured new consumed material and irreversible unposted losses; reusable box follows native capital allocation if evidenced, without charging every trip for the whole box.

- Selected flow: Low-density polyethylene protective film
- Flow property / unit: Mass / kg; property and unit-group UUID unresolved
- Amount rule: Use measured new consumed material and irreversible unposted losses; reusable box follows native capital allocation if evidenced, without charging every trip for the whole box.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_logistics`
- Sources: ghg-product-2011; jrc-computers-2018
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_film)
  - Upper: max(H_film)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for film
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

##### Waste flows

##### Elementary flows

#### Outputs

##### Product flows

##### Waste flows

##### Elementary flows

### Process: Retirement, waste custody and actual treatment (`retirement`)

#### Inputs

##### Product flows

###### Depollution and mechanical recycling of discarded desktop computer (`treat_desktop`)

Mandatory quantity derivation: Use actual accepted treated feed T, route/configuration/chemistry matched, not dispatch D. A full supplier vector must close downstream fractions, rejects, air and residues; uncovered actual residue requires a specific new flow and route or an explicit gap. On-site treatment instead collects its own specific inputs/emissions; never both. Pending fate is a separately tagged scenario replaced or reconciled by versioned delta when actual data arrive.

Original collection and normalization context: b=T_attributed/Q kg per reference service item; actual treatment expansion b/R*V once


Conditional actual desktop stream; custody cut, composition and removed components explicit. No default fate.. Use actual accepted treated feed T, route/configuration/chemistry matched, not dispatch D. A full supplier vector must close downstream fractions, rejects, air and residues; uncovered actual residue requires a specific new flow and route or an explicit gap. On-site treatment instead collects its own specific inputs/emissions; never both. Pending fate is a separately tagged scenario replaced or reconciled by versioned delta when actual data arrive.

- Selected flow: Depollution and mechanical recycling of discarded desktop computer
- Flow property / unit: Mass / kg; property and unit-group UUID unresolved
- Amount rule: Use actual accepted treated feed T, route/configuration/chemistry matched, not dispatch D. A full supplier vector must close downstream fractions, rejects, air and residues; uncovered actual residue requires a specific new flow and route or an explicit gap. On-site treatment instead collects its own specific inputs/emissions; never both. Pending fate is a separately tagged scenario replaced or reconciled by versioned delta when actual data arrive.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_retirement`
- Sources: ghg-product-2011; jrc-computers-2018
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_treat_desktop)
  - Upper: max(H_treat_desktop)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for treat_desktop
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Depollution and mechanical recycling of discarded notebook computer (`treat_notebook`)

Mandatory quantity derivation: Use actual accepted treated feed T, route/configuration/chemistry matched, not dispatch D. A full supplier vector must close downstream fractions, rejects, air and residues; uncovered actual residue requires a specific new flow and route or an explicit gap. On-site treatment instead collects its own specific inputs/emissions; never both. Pending fate is a separately tagged scenario replaced or reconciled by versioned delta when actual data arrive.

Original collection and normalization context: b=T_attributed/Q kg per reference service item; actual treatment expansion b/R*V once


Conditional actual notebook stream; custody cut, composition and removed components explicit. No default fate.. Use actual accepted treated feed T, route/configuration/chemistry matched, not dispatch D. A full supplier vector must close downstream fractions, rejects, air and residues; uncovered actual residue requires a specific new flow and route or an explicit gap. On-site treatment instead collects its own specific inputs/emissions; never both. Pending fate is a separately tagged scenario replaced or reconciled by versioned delta when actual data arrive.

- Selected flow: Depollution and mechanical recycling of discarded notebook computer
- Flow property / unit: Mass / kg; property and unit-group UUID unresolved
- Amount rule: Use actual accepted treated feed T, route/configuration/chemistry matched, not dispatch D. A full supplier vector must close downstream fractions, rejects, air and residues; uncovered actual residue requires a specific new flow and route or an explicit gap. On-site treatment instead collects its own specific inputs/emissions; never both. Pending fate is a separately tagged scenario replaced or reconciled by versioned delta when actual data arrive.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_retirement`
- Sources: ghg-product-2011; jrc-computers-2018
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_treat_notebook)
  - Upper: max(H_treat_notebook)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for treat_notebook
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Depollution and mechanical recycling of discarded rack server (`treat_server`)

Mandatory quantity derivation: Use actual accepted treated feed T, route/configuration/chemistry matched, not dispatch D. A full supplier vector must close downstream fractions, rejects, air and residues; uncovered actual residue requires a specific new flow and route or an explicit gap. On-site treatment instead collects its own specific inputs/emissions; never both. Pending fate is a separately tagged scenario replaced or reconciled by versioned delta when actual data arrive.

Original collection and normalization context: b=T_attributed/Q kg per reference service item; actual treatment expansion b/R*V once


Conditional actual server stream; custody cut, composition and removed components explicit. No default fate.. Use actual accepted treated feed T, route/configuration/chemistry matched, not dispatch D. A full supplier vector must close downstream fractions, rejects, air and residues; uncovered actual residue requires a specific new flow and route or an explicit gap. On-site treatment instead collects its own specific inputs/emissions; never both. Pending fate is a separately tagged scenario replaced or reconciled by versioned delta when actual data arrive.

- Selected flow: Depollution and mechanical recycling of discarded rack server
- Flow property / unit: Mass / kg; property and unit-group UUID unresolved
- Amount rule: Use actual accepted treated feed T, route/configuration/chemistry matched, not dispatch D. A full supplier vector must close downstream fractions, rejects, air and residues; uncovered actual residue requires a specific new flow and route or an explicit gap. On-site treatment instead collects its own specific inputs/emissions; never both. Pending fate is a separately tagged scenario replaced or reconciled by versioned delta when actual data arrive.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_retirement`
- Sources: ghg-product-2011; jrc-computers-2018
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_treat_server)
  - Upper: max(H_treat_server)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for treat_server
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Manual dismantling and mechanical separation of LED-backlit LCD computer monitor (`treat_monitor`)

Mandatory quantity derivation: Use actual accepted treated feed T, route/configuration/chemistry matched, not dispatch D. A full supplier vector must close downstream fractions, rejects, air and residues; uncovered actual residue requires a specific new flow and route or an explicit gap. On-site treatment instead collects its own specific inputs/emissions; never both. Pending fate is a separately tagged scenario replaced or reconciled by versioned delta when actual data arrive.

Original collection and normalization context: b=T_attributed/Q kg per reference service item; actual treatment expansion b/R*V once


Conditional actual monitor stream; custody cut, composition and removed components explicit. No default fate.. Use actual accepted treated feed T, route/configuration/chemistry matched, not dispatch D. A full supplier vector must close downstream fractions, rejects, air and residues; uncovered actual residue requires a specific new flow and route or an explicit gap. On-site treatment instead collects its own specific inputs/emissions; never both. Pending fate is a separately tagged scenario replaced or reconciled by versioned delta when actual data arrive.

Conditional only when the actual provider manually removes the LED-backlit LCD panel and PCBs, then mechanically separates the remaining non-battery monitor. Native T and supplier R are kg of the same complete monitor feed at the same removal cut; exclude mercury-backlit units and any separately posted removed component mass. The treatment-service supplier owns its dismantling electricity and downstream metal refining, PCB treatment, plastic fate and LCD-panel treatment. Require actual panel/glass and liquid-crystal fate, dust, fines, rejects, wastewater and treatment-residue coverage; if not included, preserve specific missing-residue route gaps before claiming closure. Other actual technologies require separately evidenced candidates, not this route by default.

- Selected flow: Manual dismantling and mechanical separation of LED-backlit LCD computer monitor
- Flow property / unit: Mass / kg; property and unit-group UUID unresolved
- Amount rule: Use actual accepted treated feed T, route/configuration/chemistry matched, not dispatch D. A full supplier vector must close downstream fractions, rejects, air and residues; uncovered actual residue requires a specific new flow and route or an explicit gap. On-site treatment instead collects its own specific inputs/emissions; never both. Pending fate is a separately tagged scenario replaced or reconciled by versioned delta when actual data arrive.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_retirement`
- Sources: ghg-product-2011; jrc-computers-2018
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_treat_monitor)
  - Upper: max(H_treat_monitor)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for treat_monitor
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Pyrometallurgical copper smelting and electrolytic refining of computer printed circuit board (`treat_pcb`)

Mandatory quantity derivation: Use actual accepted treated feed T, route/configuration/chemistry matched, not dispatch D. A full supplier vector must close downstream fractions, rejects, air and residues; uncovered actual residue requires a specific new flow and route or an explicit gap. On-site treatment instead collects its own specific inputs/emissions; never both. Pending fate is a separately tagged scenario replaced or reconciled by versioned delta when actual data arrive.

Original collection and normalization context: b=T_attributed/Q kg per reference service item; actual treatment expansion b/R*V once


Conditional actual pcb stream; custody cut, composition and removed components explicit. No default fate.. Use actual accepted treated feed T, route/configuration/chemistry matched, not dispatch D. A full supplier vector must close downstream fractions, rejects, air and residues; uncovered actual residue requires a specific new flow and route or an explicit gap. On-site treatment instead collects its own specific inputs/emissions; never both. Pending fate is a separately tagged scenario replaced or reconciled by versioned delta when actual data arrive.

Conditional only for actual accepted separated computer PCB feed entering a copper-smelter route with electrolytic refining. Native T and supplier R are kg of the same PCB grade, moisture and component-removal boundary; exclude separately removed batteries and already-posted whole-device treatment. The supplier owns downstream copper/precious-metal refining and management of smelter slag, flue dust, offgas and refining effluent/sludge. Verify final fate and emissions of these residues; uncovered hazardous dust, slag or sludge remains a specific downstream gap or separately evidenced service, not presumed harmless recovered metal. Mechanical-only or hydrometallurgical alternatives require separate evidence and candidates.

- Selected flow: Pyrometallurgical copper smelting and electrolytic refining of computer printed circuit board
- Flow property / unit: Mass / kg; property and unit-group UUID unresolved
- Amount rule: Use actual accepted treated feed T, route/configuration/chemistry matched, not dispatch D. A full supplier vector must close downstream fractions, rejects, air and residues; uncovered actual residue requires a specific new flow and route or an explicit gap. On-site treatment instead collects its own specific inputs/emissions; never both. Pending fate is a separately tagged scenario replaced or reconciled by versioned delta when actual data arrive.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_retirement`
- Sources: ghg-product-2011; jrc-computers-2018
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_treat_pcb)
  - Upper: max(H_treat_pcb)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for treat_pcb
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Physical destruction and metal recovery of magnetic hard disk drive (`treat_drive`)

Mandatory quantity derivation: Use actual accepted treated feed T, route/configuration/chemistry matched, not dispatch D. A full supplier vector must close downstream fractions, rejects, air and residues; uncovered actual residue requires a specific new flow and route or an explicit gap. On-site treatment instead collects its own specific inputs/emissions; never both. Pending fate is a separately tagged scenario replaced or reconciled by versioned delta when actual data arrive.

Original collection and normalization context: b=T_attributed/Q kg per reference service item; actual treatment expansion b/R*V once


Conditional actual drive stream; custody cut, composition and removed components explicit. No default fate.. Use actual accepted treated feed T, route/configuration/chemistry matched, not dispatch D. A full supplier vector must close downstream fractions, rejects, air and residues; uncovered actual residue requires a specific new flow and route or an explicit gap. On-site treatment instead collects its own specific inputs/emissions; never both. Pending fate is a separately tagged scenario replaced or reconciled by versioned delta when actual data arrive.

- Selected flow: Physical destruction and metal recovery of magnetic hard disk drive
- Flow property / unit: Mass / kg; property and unit-group UUID unresolved
- Amount rule: Use actual accepted treated feed T, route/configuration/chemistry matched, not dispatch D. A full supplier vector must close downstream fractions, rejects, air and residues; uncovered actual residue requires a specific new flow and route or an explicit gap. On-site treatment instead collects its own specific inputs/emissions; never both. Pending fate is a separately tagged scenario replaced or reconciled by versioned delta when actual data arrive.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_retirement`
- Sources: ghg-product-2011; jrc-computers-2018
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_treat_drive)
  - Upper: max(H_treat_drive)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for treat_drive
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Dismantling and recycling of discarded optical disc reader (`treat_reader`)

Mandatory quantity derivation: Use actual accepted treated feed T, route/configuration/chemistry matched, not dispatch D. A full supplier vector must close downstream fractions, rejects, air and residues; uncovered actual residue requires a specific new flow and route or an explicit gap. On-site treatment instead collects its own specific inputs/emissions; never both. Pending fate is a separately tagged scenario replaced or reconciled by versioned delta when actual data arrive.

Original collection and normalization context: b=T_attributed/Q kg per reference service item; actual treatment expansion b/R*V once


Conditional actual reader stream; custody cut, composition and removed components explicit. No default fate.. Use actual accepted treated feed T, route/configuration/chemistry matched, not dispatch D. A full supplier vector must close downstream fractions, rejects, air and residues; uncovered actual residue requires a specific new flow and route or an explicit gap. On-site treatment instead collects its own specific inputs/emissions; never both. Pending fate is a separately tagged scenario replaced or reconciled by versioned delta when actual data arrive.

- Selected flow: Dismantling and recycling of discarded optical disc reader
- Flow property / unit: Mass / kg; property and unit-group UUID unresolved
- Amount rule: Use actual accepted treated feed T, route/configuration/chemistry matched, not dispatch D. A full supplier vector must close downstream fractions, rejects, air and residues; uncovered actual residue requires a specific new flow and route or an explicit gap. On-site treatment instead collects its own specific inputs/emissions; never both. Pending fate is a separately tagged scenario replaced or reconciled by versioned delta when actual data arrive.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_retirement`
- Sources: ghg-product-2011; jrc-computers-2018
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_treat_reader)
  - Upper: max(H_treat_reader)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for treat_reader
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Hydrometallurgical recycling of lithium cobalt oxide battery pack (`treat_lco`)

Mandatory quantity derivation: Use actual accepted treated feed T, route/configuration/chemistry matched, not dispatch D. A full supplier vector must close downstream fractions, rejects, air and residues; uncovered actual residue requires a specific new flow and route or an explicit gap. On-site treatment instead collects its own specific inputs/emissions; never both. Pending fate is a separately tagged scenario replaced or reconciled by versioned delta when actual data arrive.

Original collection and normalization context: b=T_attributed/Q kg per reference service item; actual treatment expansion b/R*V once


Conditional actual lco stream; custody cut, composition and removed components explicit. No default fate.. Use actual accepted treated feed T, route/configuration/chemistry matched, not dispatch D. A full supplier vector must close downstream fractions, rejects, air and residues; uncovered actual residue requires a specific new flow and route or an explicit gap. On-site treatment instead collects its own specific inputs/emissions; never both. Pending fate is a separately tagged scenario replaced or reconciled by versioned delta when actual data arrive.

- Selected flow: Hydrometallurgical recycling of lithium cobalt oxide battery pack
- Flow property / unit: Mass / kg; property and unit-group UUID unresolved
- Amount rule: Use actual accepted treated feed T, route/configuration/chemistry matched, not dispatch D. A full supplier vector must close downstream fractions, rejects, air and residues; uncovered actual residue requires a specific new flow and route or an explicit gap. On-site treatment instead collects its own specific inputs/emissions; never both. Pending fate is a separately tagged scenario replaced or reconciled by versioned delta when actual data arrive.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_retirement`
- Sources: ghg-product-2011; jrc-computers-2018
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_treat_lco)
  - Upper: max(H_treat_lco)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for treat_lco
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Hydrometallurgical recycling of lithium nickel manganese cobalt oxide battery pack (`treat_nmc`)

Mandatory quantity derivation: Use actual accepted treated feed T, route/configuration/chemistry matched, not dispatch D. A full supplier vector must close downstream fractions, rejects, air and residues; uncovered actual residue requires a specific new flow and route or an explicit gap. On-site treatment instead collects its own specific inputs/emissions; never both. Pending fate is a separately tagged scenario replaced or reconciled by versioned delta when actual data arrive.

Original collection and normalization context: b=T_attributed/Q kg per reference service item; actual treatment expansion b/R*V once


Conditional actual nmc stream; custody cut, composition and removed components explicit. No default fate.. Use actual accepted treated feed T, route/configuration/chemistry matched, not dispatch D. A full supplier vector must close downstream fractions, rejects, air and residues; uncovered actual residue requires a specific new flow and route or an explicit gap. On-site treatment instead collects its own specific inputs/emissions; never both. Pending fate is a separately tagged scenario replaced or reconciled by versioned delta when actual data arrive.

- Selected flow: Hydrometallurgical recycling of lithium nickel manganese cobalt oxide battery pack
- Flow property / unit: Mass / kg; property and unit-group UUID unresolved
- Amount rule: Use actual accepted treated feed T, route/configuration/chemistry matched, not dispatch D. A full supplier vector must close downstream fractions, rejects, air and residues; uncovered actual residue requires a specific new flow and route or an explicit gap. On-site treatment instead collects its own specific inputs/emissions; never both. Pending fate is a separately tagged scenario replaced or reconciled by versioned delta when actual data arrive.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_retirement`
- Sources: ghg-product-2011; jrc-computers-2018
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_treat_nmc)
  - Upper: max(H_treat_nmc)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for treat_nmc
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Mechanical breaking, acid neutralization and secondary lead smelting of valve-regulated lead-acid battery pack (`treat_vrla`)

Mandatory quantity derivation: Use actual accepted treated feed T, route/configuration/chemistry matched, not dispatch D. A full supplier vector must close downstream fractions, rejects, air and residues; uncovered actual residue requires a specific new flow and route or an explicit gap. On-site treatment instead collects its own specific inputs/emissions; never both. Pending fate is a separately tagged scenario replaced or reconciled by versioned delta when actual data arrive.

Original collection and normalization context: b=T_attributed/Q kg per reference service item; actual treatment expansion b/R*V once


Conditional actual vrla stream; custody cut, composition and removed components explicit. No default fate.. Use actual accepted treated feed T, route/configuration/chemistry matched, not dispatch D. A full supplier vector must close downstream fractions, rejects, air and residues; uncovered actual residue requires a specific new flow and route or an explicit gap. On-site treatment instead collects its own specific inputs/emissions; never both. Pending fate is a separately tagged scenario replaced or reconciled by versioned delta when actual data arrive.

Conditional actual VRLA whole-pack feed to integrated breaking, captured-electrolyte neutralization and lead-bearing-fraction smelting. Native T and supplier R are kg of matching whole pack including lead plates, electrolyte, casing and any supplied electronics; if electronics are removed upstream their mass and separate treatment are excluded from this reference. The supplier owns casing recovery/disposal, neutralization salts/sludge, wastewater, lead-bearing slag and filter dust and controlled air releases through final destinations. Missing downstream lead-containing residue treatment remains a specific gap; the upstream battery supply is not a treatment credit. Different chemistry or acid-recovery/hydrometallurgical routes require separate matched candidates and evidence.

- Selected flow: Mechanical breaking, acid neutralization and secondary lead smelting of valve-regulated lead-acid battery pack
- Flow property / unit: Mass / kg; property and unit-group UUID unresolved
- Amount rule: Use actual accepted treated feed T, route/configuration/chemistry matched, not dispatch D. A full supplier vector must close downstream fractions, rejects, air and residues; uncovered actual residue requires a specific new flow and route or an explicit gap. On-site treatment instead collects its own specific inputs/emissions; never both. Pending fate is a separately tagged scenario replaced or reconciled by versioned delta when actual data arrive.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_retirement`
- Sources: ghg-product-2011; jrc-computers-2018
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_treat_vrla)
  - Upper: max(H_treat_vrla)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for treat_vrla
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Hazardous-waste incineration of spent isopropanol liquid (`treat_ipa`)

Mandatory quantity derivation: Use actual accepted treated feed T, route/configuration/chemistry matched, not dispatch D. A full supplier vector must close downstream fractions, rejects, air and residues; uncovered actual residue requires a specific new flow and route or an explicit gap. On-site treatment instead collects its own specific inputs/emissions; never both. Pending fate is a separately tagged scenario replaced or reconciled by versioned delta when actual data arrive.

Original collection and normalization context: b=T_attributed/Q kg per reference service item; actual treatment expansion b/R*V once


Conditional actual ipa stream; custody cut, composition and removed components explicit. No default fate.. Use actual accepted treated feed T, route/configuration/chemistry matched, not dispatch D. A full supplier vector must close downstream fractions, rejects, air and residues; uncovered actual residue requires a specific new flow and route or an explicit gap. On-site treatment instead collects its own specific inputs/emissions; never both. Pending fate is a separately tagged scenario replaced or reconciled by versioned delta when actual data arrive.

- Selected flow: Hazardous-waste incineration of spent isopropanol liquid
- Flow property / unit: Mass / kg; property and unit-group UUID unresolved
- Amount rule: Use actual accepted treated feed T, route/configuration/chemistry matched, not dispatch D. A full supplier vector must close downstream fractions, rejects, air and residues; uncovered actual residue requires a specific new flow and route or an explicit gap. On-site treatment instead collects its own specific inputs/emissions; never both. Pending fate is a separately tagged scenario replaced or reconciled by versioned delta when actual data arrive.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_retirement`
- Sources: ghg-product-2011; jrc-computers-2018
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_treat_ipa)
  - Upper: max(H_treat_ipa)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for treat_ipa
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Hydropulping and screening of discarded corrugated cardboard (`treat_cardboard`)

Mandatory quantity derivation: Use actual accepted treated feed T, route/configuration/chemistry matched, not dispatch D. A full supplier vector must close downstream fractions, rejects, air and residues; uncovered actual residue requires a specific new flow and route or an explicit gap. On-site treatment instead collects its own specific inputs/emissions; never both. Pending fate is a separately tagged scenario replaced or reconciled by versioned delta when actual data arrive.

Original collection and normalization context: b=T_attributed/Q kg per reference service item; actual treatment expansion b/R*V once


Conditional actual cardboard stream; custody cut, composition and removed components explicit. No default fate.. Use actual accepted treated feed T, route/configuration/chemistry matched, not dispatch D. A full supplier vector must close downstream fractions, rejects, air and residues; uncovered actual residue requires a specific new flow and route or an explicit gap. On-site treatment instead collects its own specific inputs/emissions; never both. Pending fate is a separately tagged scenario replaced or reconciled by versioned delta when actual data arrive.

Conditional actual corrugated-cardboard feed to water-based hydropulping and coarse/fine screening for recovered fibre. Native T and supplier R are kg of the same as-received cardboard with measured moisture and contamination; a dry-mass reference needs measured conversion, not implicit equivalence. The supplier owns pulping electricity/water and subsequent management of plastic/tape rejects, screen rejects, dewatering sludge and process wastewater including actual final treatment. Uncovered sludge or reject disposal remains a specific route gap or separately evidenced service. Incineration, landfill or other actual recycling processes remain separate conditional candidates requiring evidence; no fibre substitution credit is automatic.

- Selected flow: Hydropulping and screening of discarded corrugated cardboard
- Flow property / unit: Mass / kg; property and unit-group UUID unresolved
- Amount rule: Use actual accepted treated feed T, route/configuration/chemistry matched, not dispatch D. A full supplier vector must close downstream fractions, rejects, air and residues; uncovered actual residue requires a specific new flow and route or an explicit gap. On-site treatment instead collects its own specific inputs/emissions; never both. Pending fate is a separately tagged scenario replaced or reconciled by versioned delta when actual data arrive.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_retirement`
- Sources: ghg-product-2011; jrc-computers-2018
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_treat_cardboard)
  - Upper: max(H_treat_cardboard)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for treat_cardboard
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Controlled incineration of brominated flame-retardant ABS computer casing (`treat_plastic`)

Mandatory quantity derivation: Use actual accepted treated feed T, route/configuration/chemistry matched, not dispatch D. A full supplier vector must close downstream fractions, rejects, air and residues; uncovered actual residue requires a specific new flow and route or an explicit gap. On-site treatment instead collects its own specific inputs/emissions; never both. Pending fate is a separately tagged scenario replaced or reconciled by versioned delta when actual data arrive.

Original collection and normalization context: b=T_attributed/Q kg per reference service item; actual treatment expansion b/R*V once


Conditional actual plastic stream; custody cut, composition and removed components explicit. No default fate.. Use actual accepted treated feed T, route/configuration/chemistry matched, not dispatch D. A full supplier vector must close downstream fractions, rejects, air and residues; uncovered actual residue requires a specific new flow and route or an explicit gap. On-site treatment instead collects its own specific inputs/emissions; never both. Pending fate is a separately tagged scenario replaced or reconciled by versioned delta when actual data arrive.

- Selected flow: Controlled incineration of brominated flame-retardant ABS computer casing
- Flow property / unit: Mass / kg; property and unit-group UUID unresolved
- Amount rule: Use actual accepted treated feed T, route/configuration/chemistry matched, not dispatch D. A full supplier vector must close downstream fractions, rejects, air and residues; uncovered actual residue requires a specific new flow and route or an explicit gap. On-site treatment instead collects its own specific inputs/emissions; never both. Pending fate is a separately tagged scenario replaced or reconciled by versioned delta when actual data arrive.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_retirement`
- Sources: ghg-product-2011; jrc-computers-2018
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_treat_plastic)
  - Upper: max(H_treat_plastic)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for treat_plastic
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

##### Waste flows

##### Elementary flows

#### Outputs

##### Product flows

##### Waste flows

###### Discarded desktop computer without removed battery (`waste_desktop`)

Mandatory quantity derivation: Measure dispatched mass D by custody ticket; maintain generation G, opening stock S0, closing stock S1 and separate treated T. D is a ledger, not a supplier expansion. Whole-device and removed-component masses are disjoint at the selected custody cut.

Original collection and normalization context: D_attributed/Q kg per service item; custody ledger only, no supplier expansion


Conditional actual desktop stream; custody cut, composition and removed components explicit. No default fate.. Measure dispatched mass D by custody ticket; maintain generation G, opening stock S0, closing stock S1 and separate treated T. D is a ledger, not a supplier expansion. Whole-device and removed-component masses are disjoint at the selected custody cut.

- Selected flow: Discarded desktop computer without removed battery
- Flow property / unit: Mass / kg; property and unit-group UUID unresolved
- Amount rule: Measure dispatched mass D by custody ticket; maintain generation G, opening stock S0, closing stock S1 and separate treated T. D is a ledger, not a supplier expansion. Whole-device and removed-component masses are disjoint at the selected custody cut.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_retirement`
- Sources: ghg-product-2011; jrc-computers-2018
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_waste_desktop)
  - Upper: max(H_waste_desktop)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for waste_desktop
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Discarded notebook computer without removed battery (`waste_notebook`)

Mandatory quantity derivation: Measure dispatched mass D by custody ticket; maintain generation G, opening stock S0, closing stock S1 and separate treated T. D is a ledger, not a supplier expansion. Whole-device and removed-component masses are disjoint at the selected custody cut.

Original collection and normalization context: D_attributed/Q kg per service item; custody ledger only, no supplier expansion


Conditional actual notebook stream; custody cut, composition and removed components explicit. No default fate.. Measure dispatched mass D by custody ticket; maintain generation G, opening stock S0, closing stock S1 and separate treated T. D is a ledger, not a supplier expansion. Whole-device and removed-component masses are disjoint at the selected custody cut.

- Selected flow: Discarded notebook computer without removed battery
- Flow property / unit: Mass / kg; property and unit-group UUID unresolved
- Amount rule: Measure dispatched mass D by custody ticket; maintain generation G, opening stock S0, closing stock S1 and separate treated T. D is a ledger, not a supplier expansion. Whole-device and removed-component masses are disjoint at the selected custody cut.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_retirement`
- Sources: ghg-product-2011; jrc-computers-2018
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_waste_notebook)
  - Upper: max(H_waste_notebook)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for waste_notebook
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Discarded rack server without removed battery (`waste_server`)

Mandatory quantity derivation: Measure dispatched mass D by custody ticket; maintain generation G, opening stock S0, closing stock S1 and separate treated T. D is a ledger, not a supplier expansion. Whole-device and removed-component masses are disjoint at the selected custody cut.

Original collection and normalization context: D_attributed/Q kg per service item; custody ledger only, no supplier expansion


Conditional actual server stream; custody cut, composition and removed components explicit. No default fate.. Measure dispatched mass D by custody ticket; maintain generation G, opening stock S0, closing stock S1 and separate treated T. D is a ledger, not a supplier expansion. Whole-device and removed-component masses are disjoint at the selected custody cut.

- Selected flow: Discarded rack server without removed battery
- Flow property / unit: Mass / kg; property and unit-group UUID unresolved
- Amount rule: Measure dispatched mass D by custody ticket; maintain generation G, opening stock S0, closing stock S1 and separate treated T. D is a ledger, not a supplier expansion. Whole-device and removed-component masses are disjoint at the selected custody cut.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_retirement`
- Sources: ghg-product-2011; jrc-computers-2018
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_waste_server)
  - Upper: max(H_waste_server)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for waste_server
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Discarded LED-backlit LCD computer monitor (`waste_monitor`)

Mandatory quantity derivation: Measure dispatched mass D by custody ticket; maintain generation G, opening stock S0, closing stock S1 and separate treated T. D is a ledger, not a supplier expansion. Whole-device and removed-component masses are disjoint at the selected custody cut.

Original collection and normalization context: D_attributed/Q kg per service item; custody ledger only, no supplier expansion


Conditional actual monitor stream; custody cut, composition and removed components explicit. No default fate.. Measure dispatched mass D by custody ticket; maintain generation G, opening stock S0, closing stock S1 and separate treated T. D is a ledger, not a supplier expansion. Whole-device and removed-component masses are disjoint at the selected custody cut.

- Selected flow: Discarded LED-backlit LCD computer monitor
- Flow property / unit: Mass / kg; property and unit-group UUID unresolved
- Amount rule: Measure dispatched mass D by custody ticket; maintain generation G, opening stock S0, closing stock S1 and separate treated T. D is a ledger, not a supplier expansion. Whole-device and removed-component masses are disjoint at the selected custody cut.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_retirement`
- Sources: ghg-product-2011; jrc-computers-2018
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_waste_monitor)
  - Upper: max(H_waste_monitor)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for waste_monitor
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Discarded computer printed circuit board (`waste_pcb`)

Mandatory quantity derivation: Measure dispatched mass D by custody ticket; maintain generation G, opening stock S0, closing stock S1 and separate treated T. D is a ledger, not a supplier expansion. Whole-device and removed-component masses are disjoint at the selected custody cut.

Original collection and normalization context: D_attributed/Q kg per service item; custody ledger only, no supplier expansion


Conditional actual pcb stream; custody cut, composition and removed components explicit. No default fate.. Measure dispatched mass D by custody ticket; maintain generation G, opening stock S0, closing stock S1 and separate treated T. D is a ledger, not a supplier expansion. Whole-device and removed-component masses are disjoint at the selected custody cut.

- Selected flow: Discarded computer printed circuit board
- Flow property / unit: Mass / kg; property and unit-group UUID unresolved
- Amount rule: Measure dispatched mass D by custody ticket; maintain generation G, opening stock S0, closing stock S1 and separate treated T. D is a ledger, not a supplier expansion. Whole-device and removed-component masses are disjoint at the selected custody cut.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_retirement`
- Sources: ghg-product-2011; jrc-computers-2018
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_waste_pcb)
  - Upper: max(H_waste_pcb)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for waste_pcb
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Discarded magnetic hard disk drive (`waste_drive`)

Mandatory quantity derivation: Measure dispatched mass D by custody ticket; maintain generation G, opening stock S0, closing stock S1 and separate treated T. D is a ledger, not a supplier expansion. Whole-device and removed-component masses are disjoint at the selected custody cut.

Original collection and normalization context: D_attributed/Q kg per service item; custody ledger only, no supplier expansion


Conditional actual drive stream; custody cut, composition and removed components explicit. No default fate.. Measure dispatched mass D by custody ticket; maintain generation G, opening stock S0, closing stock S1 and separate treated T. D is a ledger, not a supplier expansion. Whole-device and removed-component masses are disjoint at the selected custody cut.

- Selected flow: Discarded magnetic hard disk drive
- Flow property / unit: Mass / kg; property and unit-group UUID unresolved
- Amount rule: Measure dispatched mass D by custody ticket; maintain generation G, opening stock S0, closing stock S1 and separate treated T. D is a ledger, not a supplier expansion. Whole-device and removed-component masses are disjoint at the selected custody cut.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_retirement`
- Sources: ghg-product-2011; jrc-computers-2018
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_waste_drive)
  - Upper: max(H_waste_drive)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for waste_drive
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Discarded optical disc reader (`waste_reader`)

Mandatory quantity derivation: Measure dispatched mass D by custody ticket; maintain generation G, opening stock S0, closing stock S1 and separate treated T. D is a ledger, not a supplier expansion. Whole-device and removed-component masses are disjoint at the selected custody cut.

Original collection and normalization context: D_attributed/Q kg per service item; custody ledger only, no supplier expansion


Conditional actual reader stream; custody cut, composition and removed components explicit. No default fate.. Measure dispatched mass D by custody ticket; maintain generation G, opening stock S0, closing stock S1 and separate treated T. D is a ledger, not a supplier expansion. Whole-device and removed-component masses are disjoint at the selected custody cut.

- Selected flow: Discarded optical disc reader
- Flow property / unit: Mass / kg; property and unit-group UUID unresolved
- Amount rule: Measure dispatched mass D by custody ticket; maintain generation G, opening stock S0, closing stock S1 and separate treated T. D is a ledger, not a supplier expansion. Whole-device and removed-component masses are disjoint at the selected custody cut.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_retirement`
- Sources: ghg-product-2011; jrc-computers-2018
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_waste_reader)
  - Upper: max(H_waste_reader)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for waste_reader
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Discarded lithium cobalt oxide computer battery pack (`waste_lco`)

Mandatory quantity derivation: Measure dispatched mass D by custody ticket; maintain generation G, opening stock S0, closing stock S1 and separate treated T. D is a ledger, not a supplier expansion. Whole-device and removed-component masses are disjoint at the selected custody cut.

Original collection and normalization context: D_attributed/Q kg per service item; custody ledger only, no supplier expansion


Conditional actual lco stream; custody cut, composition and removed components explicit. No default fate.. Measure dispatched mass D by custody ticket; maintain generation G, opening stock S0, closing stock S1 and separate treated T. D is a ledger, not a supplier expansion. Whole-device and removed-component masses are disjoint at the selected custody cut.

- Selected flow: Discarded lithium cobalt oxide computer battery pack
- Flow property / unit: Mass / kg; property and unit-group UUID unresolved
- Amount rule: Measure dispatched mass D by custody ticket; maintain generation G, opening stock S0, closing stock S1 and separate treated T. D is a ledger, not a supplier expansion. Whole-device and removed-component masses are disjoint at the selected custody cut.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_retirement`
- Sources: ghg-product-2011; jrc-computers-2018
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_waste_lco)
  - Upper: max(H_waste_lco)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for waste_lco
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Discarded lithium nickel manganese cobalt oxide computer battery pack (`waste_nmc`)

Mandatory quantity derivation: Measure dispatched mass D by custody ticket; maintain generation G, opening stock S0, closing stock S1 and separate treated T. D is a ledger, not a supplier expansion. Whole-device and removed-component masses are disjoint at the selected custody cut.

Original collection and normalization context: D_attributed/Q kg per service item; custody ledger only, no supplier expansion


Conditional actual nmc stream; custody cut, composition and removed components explicit. No default fate.. Measure dispatched mass D by custody ticket; maintain generation G, opening stock S0, closing stock S1 and separate treated T. D is a ledger, not a supplier expansion. Whole-device and removed-component masses are disjoint at the selected custody cut.

- Selected flow: Discarded lithium nickel manganese cobalt oxide computer battery pack
- Flow property / unit: Mass / kg; property and unit-group UUID unresolved
- Amount rule: Measure dispatched mass D by custody ticket; maintain generation G, opening stock S0, closing stock S1 and separate treated T. D is a ledger, not a supplier expansion. Whole-device and removed-component masses are disjoint at the selected custody cut.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_retirement`
- Sources: ghg-product-2011; jrc-computers-2018
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_waste_nmc)
  - Upper: max(H_waste_nmc)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for waste_nmc
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Discarded valve-regulated lead-acid UPS battery pack (`waste_vrla`)

Mandatory quantity derivation: Measure dispatched mass D by custody ticket; maintain generation G, opening stock S0, closing stock S1 and separate treated T. D is a ledger, not a supplier expansion. Whole-device and removed-component masses are disjoint at the selected custody cut.

Original collection and normalization context: D_attributed/Q kg per service item; custody ledger only, no supplier expansion


Conditional actual vrla stream; custody cut, composition and removed components explicit. No default fate.. Measure dispatched mass D by custody ticket; maintain generation G, opening stock S0, closing stock S1 and separate treated T. D is a ledger, not a supplier expansion. Whole-device and removed-component masses are disjoint at the selected custody cut.

- Selected flow: Discarded valve-regulated lead-acid UPS battery pack
- Flow property / unit: Mass / kg; property and unit-group UUID unresolved
- Amount rule: Measure dispatched mass D by custody ticket; maintain generation G, opening stock S0, closing stock S1 and separate treated T. D is a ledger, not a supplier expansion. Whole-device and removed-component masses are disjoint at the selected custody cut.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_retirement`
- Sources: ghg-product-2011; jrc-computers-2018
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_waste_vrla)
  - Upper: max(H_waste_vrla)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for waste_vrla
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Collected spent isopropanol cleaning liquid (`waste_ipa`)

Mandatory quantity derivation: Measure dispatched mass D by custody ticket; maintain generation G, opening stock S0, closing stock S1 and separate treated T. D is a ledger, not a supplier expansion. Whole-device and removed-component masses are disjoint at the selected custody cut.

Original collection and normalization context: D_attributed/Q kg per service item; custody ledger only, no supplier expansion


Conditional actual ipa stream; custody cut, composition and removed components explicit. No default fate.. Measure dispatched mass D by custody ticket; maintain generation G, opening stock S0, closing stock S1 and separate treated T. D is a ledger, not a supplier expansion. Whole-device and removed-component masses are disjoint at the selected custody cut.

- Selected flow: Collected spent isopropanol cleaning liquid
- Flow property / unit: Mass / kg; property and unit-group UUID unresolved
- Amount rule: Measure dispatched mass D by custody ticket; maintain generation G, opening stock S0, closing stock S1 and separate treated T. D is a ledger, not a supplier expansion. Whole-device and removed-component masses are disjoint at the selected custody cut.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_retirement`
- Sources: ghg-product-2011; jrc-computers-2018
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_waste_ipa)
  - Upper: max(H_waste_ipa)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for waste_ipa
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Discarded corrugated cardboard box (`waste_cardboard`)

Mandatory quantity derivation: Measure dispatched mass D by custody ticket; maintain generation G, opening stock S0, closing stock S1 and separate treated T. D is a ledger, not a supplier expansion. Whole-device and removed-component masses are disjoint at the selected custody cut.

Original collection and normalization context: D_attributed/Q kg per service item; custody ledger only, no supplier expansion


Conditional actual cardboard stream; custody cut, composition and removed components explicit. No default fate.. Measure dispatched mass D by custody ticket; maintain generation G, opening stock S0, closing stock S1 and separate treated T. D is a ledger, not a supplier expansion. Whole-device and removed-component masses are disjoint at the selected custody cut.

- Selected flow: Discarded corrugated cardboard box
- Flow property / unit: Mass / kg; property and unit-group UUID unresolved
- Amount rule: Measure dispatched mass D by custody ticket; maintain generation G, opening stock S0, closing stock S1 and separate treated T. D is a ledger, not a supplier expansion. Whole-device and removed-component masses are disjoint at the selected custody cut.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_retirement`
- Sources: ghg-product-2011; jrc-computers-2018
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_waste_cardboard)
  - Upper: max(H_waste_cardboard)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for waste_cardboard
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Separated brominated flame-retardant ABS computer casing waste (`waste_plastic`)

Mandatory quantity derivation: Measure dispatched mass D by custody ticket; maintain generation G, opening stock S0, closing stock S1 and separate treated T. D is a ledger, not a supplier expansion. Whole-device and removed-component masses are disjoint at the selected custody cut.

Original collection and normalization context: D_attributed/Q kg per service item; custody ledger only, no supplier expansion


Conditional actual plastic stream; custody cut, composition and removed components explicit. No default fate.. Measure dispatched mass D by custody ticket; maintain generation G, opening stock S0, closing stock S1 and separate treated T. D is a ledger, not a supplier expansion. Whole-device and removed-component masses are disjoint at the selected custody cut.

- Selected flow: Separated brominated flame-retardant ABS computer casing waste
- Flow property / unit: Mass / kg; property and unit-group UUID unresolved
- Amount rule: Measure dispatched mass D by custody ticket; maintain generation G, opening stock S0, closing stock S1 and separate treated T. D is a ledger, not a supplier expansion. Whole-device and removed-component masses are disjoint at the selected custody cut.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_retirement`
- Sources: ghg-product-2011; jrc-computers-2018
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_waste_plastic)
  - Upper: max(H_waste_plastic)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for waste_plastic
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

##### Elementary flows

### Process: Qualified rental duty delivery (`delivery`)

#### Inputs

##### Product flows

##### Waste flows

##### Elementary flows

#### Outputs

##### Product flows

###### Qualified computer-equipment rental duty-hour service (`reference_service`)

Mandatory quantity derivation: 1 Item(s)

Original collection and normalization context: Q/Q=1 service Item(s); excluded from impact sum


Reference output only; a service item means one qualified promised equipment duty maintained for exactly one elapsed hour. B=Q service items; normalize reference output to 1 Item(s). An item is not a physical machine or transaction. Count support establishes count only; reference product UUID remains unresolved.

- Selected flow: Qualified computer-equipment rental duty-hour service
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: 1 Item(s)
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_delivery`
- Sources: un-cpc3-2025; ghg-product-2011
- Range: Reference output normalization check
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: 1
  - Upper: 1
  - Unit: Item(s)
  - Basis: Qualified reference output per reference flow
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

##### Waste flows

##### Elementary flows

## 7. Allocation and Co-product Handling


| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| duty_union | reference service | Union qualified intervals for each promised duty, clip to [start,end), then sum disjoint duties. Maintained reserved idle availability counts; unavailable, failed, cancelled-before-delivery and suspended intervals do not. A replacement may maintain the same duty but overlapping original and spare supply produces one output only. One physical asset cannot satisfy simultaneous incompatible duties; independent evidenced multiple-asset duties remain countable. | ghg-product-2011 |
| capital_phase | owned assets | N0 is original native asset quantity, not an environmental vector. Freeze residual fraction f_open and remaining capacity C together for each phase; finite N0>0, C>0, 0<=f_open<=1. Derive nonnegative beneficiary and idle drivers from actual capacity*time, with sum<=C; B_target=N0*f_open*d_target/C. Freeze or jointly revise both phase opening and capacity. Direct allocations bypass another share. At retirement residual=N0*f_open-sum(all current-phase B), including current target; reconcile previous phases separately. Life revision uses versioned restatement or conserved residual, never resetting embodied burden. | ghg-product-2011 |
| shared_and_reuse | shared pools and reuse | Subdivide first; otherwise justify physical driver and include every beneficiary, unsuccessful work and idle capacity in denominator. Zero pool bypasses division; positive pool needs complete finite nonnegative drivers and positive denominator. Money or discount is not capacity. Reused assets retain documented remaining burden/prior postings across owners; recovered output is separately described, with no presumed substitution credit. | ghg-product-2011 |


## 8. Foreground Data Collection, Calculation, and Quality Rules

Collection-output contract: Amount rule states the final native exchange at the declared reference flow. Mandatory quantity derivations on flow cards and protocol collection methods remain normative, including every calculation-rule link, conversion, attribution, inventory balance, native-versus-expanded distinction and matching Q. Aggregation rule identifies the delivered result basis, not a claim that raw observations were already normalized. Supplier expansion yields a separate environmental inventory vector, not a physical numerator to repost as the same native exchange. Measurement-basis checking verifies the declared final basis only; it does not prove the arithmetic, empirical inputs, applicability or scientific approval of the retained derivations.

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_assets | assets | native asset quantity and capacity | asset passport and phase capacity ledger | asset_id, duty_ids, N0, configuration, supplier_R, supplier_boundary, prior_postings, f_open, C, raw_capacity, intervals, idle_driver, beneficiary_drivers | Match purchase and serial records, supplier manufacture reference and capacity-time evidence; freeze each phase. Inspect second-hand transfer and prior burden records. Mandatory derivation and reconciliation before delivery: native B=N0*f_open*d/C; prior and current phases separate; supplied whole-device and separate parts mutually exclusive Deliver the final row-specific native exchange quantity per declared reference flow only after this derivation and the mandatory row derivation, including all scope, original/historical Q and supplier-boundary conditions. Raw batch totals, attributed native exchanges and expanded supplier/carried vectors are distinct. Normalize each result once by its matching compatible Q; do not divide an already-normalized result again. Unknown quantities or Q<=0 retain burden and unresolved coverage; this output basis neither makes an unknown value zero nor creates another supplier expansion. | Item(s); h; dimensionless fractions | At acquisition, revision and retirement | Full asset phases including all beneficiaries and idle | All owned and subleased equipment sites | per reference flow | Serial register, supplier original reference, complete driver denominator and conserved phase ledger |
| cp_operation | operation | operation energy and cooling | meter and duty-linked operation log | meter_id, kWh_open, kWh_close, state_intervals, duty_id, cooling_MJ, supplier_coverage, facility_driver_all | Read calibrated submeter and customer use records; reconcile active, standby, off and idle states and outsourced boundaries. Mandatory derivation and reconciliation before delivery: Convert kWh*3.6; disjoint direct quantities bypass share; shared MJ use complete causal denominator once Deliver the final row-specific native exchange quantity per declared reference flow only after this derivation and the mandatory row derivation, including all scope, original/historical Q and supplier-boundary conditions. Raw batch totals, attributed native exchanges and expanded supplier/carried vectors are distinct. Normalize each result once by its matching compatible Q; do not divide an already-normalized result again. Unknown quantities or Q<=0 retain burden and unresolved coverage; this output basis neither makes an unknown value zero nor creates another supplier expansion. | kWh; MJ; s | Each meter interval and boundary change | Clipped observation and declared lifetime scenario | Lessor and lessee installations | per reference flow | Calibration, meter reconciliation, actual use coverage and nonoverlap matrix |
| cp_turnaround | turnaround | parts, sanitization, chemicals and releases | repair job and batch material ledger | job_id, asset_id, part_id, chemistry, pack_scope, child_lot_id, opening_posted_state, used_mass, unused_return, loss, closing_stock, sanitization_media, method, result, evaporation, collected_liquid | Inspect actual repair and sanitization job records and pack labels; weigh matching lots. Separate supplier work from own inputs and independently measure release or substance balance. Mandatory derivation and reconciliation before delivery: Supply B includes unposted consumed and irreversible lost child mass; posted transfers are not new supply. Physical destruction creates matched waste, with no assumed reusable output. Deliver the final row-specific native exchange quantity per declared reference flow only after this derivation and the mandatory row derivation, including all scope, original/historical Q and supplier-boundary conditions. Raw batch totals, attributed native exchanges and expanded supplier/carried vectors are distinct. Normalize each result once by its matching compatible Q; do not divide an already-normalized result again. Unknown quantities or Q<=0 retain burden and unresolved coverage; this output basis neither makes an unknown value zero nor creates another supplier expansion. | Item(s); kg; media-event | Each job and stock movement | Observed jobs plus separately tagged future obligations | Repair depot and contracted provider | per reference flow | Job receipt, actual media result, chemistry/pack identity and lot prior-posting record |
| cp_logistics | logistics | transport and packaging | consignment and packaging consumption record | trip_id, asset_id, cargo_t, loaded_route_km, empty_km, empty_vehicle_configuration, supplier_empty_coverage, empty_R_vehicle_km, beneficiary_driver_all, s_target, box_kg, film_kg, reuse_cycles, prior_postings | Read actual waybills and routes; weigh packaging and check reuse/remaining stock; identify supplier-contained logistics. Mandatory derivation and reconciliation before delivery: Loaded B=sum(cargo_t*loaded_route_km) t km. Empty B=sum(empty_km*s_target) vehicle km only when excluded from loaded supplier; expand each with its own unit-compatible R once. No km+t km addition or second share; supplier-contained empty travel is excluded from empty card. Deliver the final row-specific native exchange quantity per declared reference flow only after this derivation and the mandatory row derivation, including all scope, original/historical Q and supplier-boundary conditions. Raw batch totals, attributed native exchanges and expanded supplier/carried vectors are distinct. Normalize each result once by its matching compatible Q; do not divide an already-normalized result again. Unknown quantities or Q<=0 retain burden and unresolved coverage; this output basis neither makes an unknown value zero nor creates another supplier expansion. | t km; kg; vehicle km | Each shipment and material movement | Delivery, repair, retrieval and end of life | All actual shipment routes | per reference flow | Waybill, route evidence, unit-compatible supplier R and packaging balance |
| cp_retirement | retirement | specific waste dispatch and treatment | waste custody and actual-treatment certificate ledger | waste_id, asset_id, chemistry, pack_scope, removed_components, G, S0, S1, D, T, custody_dates, route_technology, feed_grade, feed_moisture, removal_cut, supplier_R, downstream_coverage, residue_identity, residue_fate, rejects, pending_scenario_id | Weigh dispatch and separately inspect actual acceptance/treatment evidence; check component separation, hazardous properties and downstream fate. Mandatory derivation and reconciliation before delivery: S0+G=D+S1+other separately evidenced transfers; T is independent and may relate to earlier dispatch; reconcile unexplained residual without altering measured D Deliver the final row-specific native exchange quantity per declared reference flow only after this derivation and the mandatory row derivation, including all scope, original/historical Q and supplier-boundary conditions. Raw batch totals, attributed native exchanges and expanded supplier/carried vectors are distinct. Normalize each result once by its matching compatible Q; do not divide an already-normalized result again. Unknown quantities or Q<=0 retain burden and unresolved coverage; this output basis neither makes an unknown value zero nor creates another supplier expansion. | kg; dates | Each generation, custody and treatment event | Observation and versioned future obligation scenarios | Depot and actual downstream provider chain | per reference flow | Dispatch evidence does not require treatment completion; actual treatment needs technology-specific feed/reference certificate, moisture/removal-cut reconciliation and documented final residue destinations |
| cp_delivery | delivery | qualified reference service | contract duty and asset substitution interval ledger | duty_id, function_stratum, configuration, performance, start, end, UTC_offset, asset_serial, substitute_serial, qualified_intervals, outages, cancellations, observation_window | Verify contractual specification and actual eligible asset coverage; union substitution intervals and test physical asset conflicts. | s; h; Item(s) of defined service | Each duty state change | Half-open observation window [start,end) | All fulfilled rental duties in declared stratum | H=sum over disjoint duties of elapsed_seconds/(3600 s/h), in h; Q=H/(1 h/service item), in service items. One service item equals one evidenced qualified duty-hour by definition, not by unit-group inference. | Contract, performance test, handover, outage and substitution serial records |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| reference_Q | reference output | For each promised duty compute qualified union intersection with observation window; H=sum(elapsed_seconds/(3600 s/h)) has unit h; Q=H/(1 h/service item) has unit service items. Require finite Q>0. UTC elapsed time, explicit offsets and half-open endpoints; actual dates handle leap days, no default month/year hours. | duty interval records; eligibility; physical serial links; observation window | Q service-item count | ghg-product-2011 |
| native_B | all inventory cards | raw records -> native stock/unit conversion -> disjoint attribution -> B_j native total -> b_j=B_j/Q. Direct/already-attributed amounts skip another share. Apply native capital_phase to assets; no default mass or useful life. B is not expanded environmental inventory. | raw quantities; unit conversions; complete drivers; prior posting state; Q | native B_j and normalized b_j | ghg-product-2011 |
| supplier_expansion | purchased products and actual treatment | Post-Q expansion only: I_j=(B_j/Q)/R_j * V_j for a unit-compatible supplier reference R_j>0. Native whole-asset B uses original N0 and supplier V referenced to ORIGINAL complete configuration, not leased fraction size. Never feed I back into B, apply another allocation, or divide Q again. | native B_j; Q; supplier R_j; supplier vector V_j; boundary coverage | expanded vector I_j per reference service item | ghg-product-2011 |
| typed_final_sum | study inventory | I_total=sum disjoint purchased-product I_p + sum disjoint actual-treatment I_t + E_direct/Q + H_total/Q + H_normalized. E_direct is attributable elementary total without supplier expansion. H_total is inherited already-expanded attributable total matched to Q; H_normalized is already per compatible reference item and is not divided again. Unknown inherited basis remains unresolved. Waste dispatch ledger and reference output are excluded. Pending-treatment scenario is separately tagged and replaces actual treatment term, never adds to it. | I_p; I_t; E_direct; H_total; H_normalized; Q; custody and pending tags | typed inventory vector per service item with explicit gaps | ghg-product-2011 |
| qa_matched_records | Inventory rows with QA intervals | Divide verified qualifying output by that same positive output to check that the normalized reference equals 1. For each other screened row r, form H_r from at least two verified observations independent of the value under test. Match service profile, process, technology, location, time window, load, material state and allocation boundary. Convert each observation once to the row unit per reference flow using its own positive denominator. Keep record IDs, denominators and versions. Investigate values outside the observed minimum and maximum without clipping or replacing measurements. Insufficient or incompatible observations leave the interval undetermined. Never impute a zero or a default quantity from this screen. | Independent comparable records and qualified output | Row-specific bounds or undetermined status |  |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_scope | all strata | Separate technology/function strata and current physical inventory; source JRC is historical personal-computer material-efficiency evidence, not full rental/all-impact proof | Manufacturer configuration, supplier original references and explicit gaps |
| dq_measure | all quantities | Trace raw records to unit conversion, disjoint attribution, B, Q and supplier R; no estimated missing values labelled measured | Calibration, phase ledger, duty coverage and stock/custody evidence |
| dq_lifetime | future and inherited data | Version future obligations and inherited vector bases; unknowns block completeness | Responsibility contracts, scenario dates, prior postings and replacement reconciliation |

### Nonunit synthetic accounting examples

These examples test authored dimensions and conservation only; they are not empirical values or complete semantic validation. Duty A is qualified 0–8 h; an eligible substitute supplies 6–12 h: union=12 h, not 14 h. Independent duty B in the same function/configuration stratum supplies 3 h with a different physical asset, so Q=15 service items. If the same serial were promised concurrently to B and A and could not satisfy both, those conflicting intervals require correction, not two outputs. Downtime without eligible substitute is removed from Q, while its real burden remains.

A revised asset phase opens at N0=2 original Item(s), f_open=0.60 and C=2400 h, frozen together. Target raw remaining duty capacity is 2 slots*150 h=300 h; other beneficiaries use 900 h and idle reserves 1200 h. B_target=2*0.60*300/2400=0.15 Item(s); others=0.45, idle=0.60, total=1.20. If retirement occurs after target and others but before idle is consumed, current-phase residual=1.20−0.15−0.45=0.60, not a reset of N0. Earlier 0.80 Item(s) was already posted in prior phases. For this separate lifetime-phase example, target Q=300 duty-hour service items, matching the raw target capacity. Then b_target=0.0005 Item(s); a supplier vector V per R=2 original Item(s) contributes 0.00025V. No vector is inverted into machine counts.

In a separate observed-period example at Q=15, measured electricity 25 kWh gives B=90 MJ and b=6 MJ per service item at Q=15; V per R=3 MJ gives 2V once. Waste S0=5 kg and G=12 kg, measured D=10 kg, S1=7 kg reconciles; actual T=6 kg is separate, so treatment b=0.4 kg while dispatch ledger b=2/3 kg. The pending 4 kg fate is a tagged scenario/gap, not extra actual treatment. An inherited already-expanded attributable total 30 vector-units yields 2 per item; an already-normalized compatible 3 per item remains 3.

For a separate Q=20 service-item logistics example, loaded cargo is 0.4 t over 75 km, so B_loaded=30 t km. Its supplier explicitly excludes empty return. An actual diesel-van empty return is 24 vehicle km, directly attributable, so B_empty=24 vehicle km. With R_loaded=5 t km and R_empty=4 vehicle km, post-Q contributions are (30/20)/5*V_loaded=0.3V_loaded and (24/20)/4*V_empty=0.3V_empty. Never add 30 t km and 24 km. If the selected loaded vector instead explicitly includes this same 24 km return, omit the empty card and use only the covered loaded vector; the two supplier-boundary cases are alternatives, not an extra credit or a second charge.

## 9. Validation Rules


| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| identity_check | all selected flows | Confirm configuration, official object and support chain before adopting UUIDs; unresolved reference product and any support field block final identity completeness. Count-property support proves neither rental identity nor time equivalence. | un-cpc3-2025 |
| quantity_check | Q and native quantities | Require finite Q>0, interval/physical-asset consistency, native units, one attribution stage, phase conservation and exactly one normalization and supplier expansion. Missing Q or positive shared denominator is unresolved, never zero burden. | ghg-product-2011 |
| waste_check | end of life | Reconcile waste stock/custody and actual treatment independently. Require chemistry and full-pack agreement, selective treatment of actual hazardous components, supplier residue closure, and explicit pending fates. No double counting whole devices and removed parts or automatic recycling credit. | jrc-computers-2018 |
| completeness | study result | Report accepted data, performed/skipped checks, findings and uncertainty by function stratum and time boundary. These rules are author-designed accounting controls; source methods do not establish default masses, lives, recovery rates or current law. Incomplete enterprise/peripheral supplier evidence remains review-required. | un-cpc3-2025; ghg-product-2011; jrc-computers-2018 |


## 10. Published Dataset Profile


| Field | Value |
| --- | --- |
| dataset_role | Configured equipment-rental service lifecycle inventory |
| downstream_use | secondary_dataset; background_dataset |
| allowed_use | Study-specific sourcing and scenario modelling within same verified function/quality/duration and boundary |
| excluded_use | Undifferentiated comparison of notebook/server/peripheral hours; financial footprint; automatic avoided-new-production credit; current-law claim |
| required_metadata | equipment function stratum; exact configuration and included peripherals; performance and compatibility; promised duty identifier and asset links; availability and replacement obligations; duration and time convention; geography and use profile; upstream supplier boundary; battery chemistry and pack boundary; repair and sanitization method; observation versus lifetime inventory; allocation phase and terminal responsibility |
| required_quality_disclosure | Identity gaps, actual/forecast period, strata coverage, future responsibility, supplier reference and downstream residue gaps |
| update_trigger | Configuration/chemistry, duty quality, supplier boundary, lifetime phase, sanitization method or actual treatment changes |


## 11. Data Sources

| Source id | Type | Reference | Used for |
| --- | --- | --- | --- |
| un-cpc3-2025 | official_guidance | UNSD CPC Ver.3.0 Explanatory Notes,30June2025; https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf | Original PDF397–400: parent7312, leaf73124 and adjacent boundaries only. No physical quantities or allocation factors. |
| ghg-product-2011 | standard | GHG Protocol Product Life Cycle Accounting and Reporting Standard,2011; https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf | Original PDF29–32,64–65: function magnitude/duration/quality and subdivision/physical allocation principles only. GHG method, not complete all-impact LCA proof. PCR equations are author-designed collection controls, not source-mandated numerical formulas. |
| jrc-computers-2018 | literature | Analysis of material efficiency aspects of personal computers product group,JRC105156 January2018 DOI10.2788/89220; https://publications.jrc.ec.europa.eu/repository/bitstream/JRC105156/20180115_-_jrc_technical_report_online_v02.pdf | Original PDF1–7,11–14,18,47–48,52,55–56,65–67,111–112. Historical personal-computer repair/reuse, sanitization and component-sensitive end of life. Not current law, complete rental LCA or enterprise/peripheral inventory. No BOM, lifespan, battery composition, recovery or avoided-manufacture benefit adopted. Cited subordinate standards not independently verified. |
