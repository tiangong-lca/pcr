---
pcr_id: pcr.metal-products-machinery-and-equipment.special-purpose-machinery.parts-and-accessories-for-the-goods-of-subclass-44221-parts-and-accessories-of-machine-ea60c7f9
language: en-US
status: candidate
sync_with: pcr.zh-CN.md
---

# Machining of cast-aluminium blade-guard bodies for stationary stone saws

## 1. Scope and Applicability

Manufacture by dry machining and deburring of one independently supplied cast-aluminium blade-guard body dedicated to a stationary stone-saw host of HS8464. The foreground begins with its rough cast blank, verifies actual alloy and casting state, machines the declared mounting/closure interfaces, deburrs and independently inspects/weighs the accepted bare body. The finished item is a protective cover part of HS8466.91, not a work holder, cutting tool, spindle or complete saw. Any brand is eligible under the same actual drawing, material, completion and route conditions.

Exclude vacuum workholding pods/chucks under8466.20, general-purpose covers, lifting cups, complete guard kits with pumps/nozzles/hoses, cutting blades, shafts/motors, plastic or steel covers, in-house casting, wet machining, coatings, complete-machine assembly, installation, safety certification claims and cutting services. A bare body is not a certified installed guarding system.

Retain the declared HS8464 stationary stone-saw host, dedicated protective-cover part identity/drawing and HS8466.91 determination. Demonstrate that it neither holds the workpiece/tool nor constitutes general-purpose hardware; preserve the separate existing44251 mapping.

The cited manufacturer examples establish product architecture, not a universal recipe, a required brand/model or actual factory quantities. The selected route and material require current producer records. This is a candidate method awaiting scientific review; a classification decision neither completes a dataset nor approves safety or performance. Sources: `unsd-cpc3-white-2026`; `gmm-stone-guard`。

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.metal-products-machinery-and-equipment.special-purpose-machinery.parts-and-accessories-for-the-goods-of-subclass-44221-parts-and-accessories-of-machine-ea60c7f9 |
| classification_refs | CPC 3.0:44252; narrower; accepted scoped classification; docs/adr/pcr91-nine-classification-review-20261209.md |
| covered_products | Accepted bare machined cast-aluminium blade-guard body dedicated to a stationary stone saw |
| excluded_products | Exclude vacuum workholding pods/chucks under8466.20, general-purpose covers, lifting cups, complete guard kits with pumps/nozzles/hoses, cutting blades, shafts/motors, plastic or steel covers, in-house casting, wet machining, coatings, complete-machine assembly, installation, safety certification claims and cutting services. A bare body is not a certified installed guarding system. |
| representative_product | Accepted bare machined cast-aluminium blade-guard body dedicated to a stationary stone saw |
| production_route | Rough-casting receipt and dry interface machining; Dry edge deburring; Bare guard-body acceptance, weighing and protection |
| market_state | New independently accepted complete declared product at this manufacturing gate; removable packaging is separate. |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Manufacture the declared complete accepted product |
| How much | 1 kg accepted net product; per-unit inventory divided by actual M |
| How well | Retain the declared HS8464 stationary stone-saw host, dedicated protective-cover part identity/drawing and HS8466.91 determination. Demonstrate that it neither holds the workpiece/tool nor constitutes general-purpose hardware; preserve the separate existing44251 mapping. Reconcile the actual rough-blank mass to accepted guard-body mass, dry aluminium chips, collected abrasive-bearing dust and actual rejects/stock. Verify the drawing-controlled mounting/closure interfaces and retained body configuration without adopting catalogue blade diameters, casting composition, wall thickness or safety performance. |
| How long or cycle | One manufacturing/acceptance cycle at the declared gate; no service-life or equal-performance assumption. |
| reference_flow_link | finished_product |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Accepted bare machined cast-aluminium blade-guard body dedicated to a stationary stone saw |
| Reference flow property | Mass `93a60a56-a3c8-11da-a746-0800200b9a66` |
| Reference unit group | Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` |
| Reference unit | kg |
| Required qualifiers | part/model and released drawing/BOM revision; actual material/constituent state and supplier gate; complete accepted configuration/serial/lot; mandatory classification and ownership evidence; actual site/period and accepted count; same-configuration calibrated net M, raw readings/tare/uncertainty; actual consumed supplies and separately measured waste/emissions; meter and stock records; actual causal allocation and exclusions; stationary stone-saw host and HS8464 purpose; dedicated guard-body drawing and HS8466.91 determination; actual cast alloy/certificate and rough-versus-finished supply state; dry-machining plan; mounting/closure interfaces and bare-body completion, no pump/nozzle or safety-certification equivalence |

The exact reference-product UUID is unresolved. Keep this physical definition and measured mass basis; do not force a broad category, an old product UUID or an unmatched candidate. All required qualifiers belong in the later dataset metadata and original records.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| `reference_mass` | reference product | Mass | kg | M = accepted net mass of one complete unit of the same configuration in kg; collect using cp_mass. |
| `electricity_unit` | machining_electricity; deburring_electricity; release_electricity | Energy | MJ | Collect actual kWh and convert using1 kWh =3.6 MJ before applying normalize_mass; retain raw meter records and supply boundary. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | A separately purchased rough cast-aluminium guard-body blank, before the declared interface machining |
| starting_condition_role | upstream_abstraction |
| product_classification_scope | CPC 3.0:44252; narrower |
| recursive_input_rule | Purchased input parts/rough blanks/modules retain their actual less-complete supply gate. Do not consume a finished same-output product to manufacture itself. Internal transfer is not a second external purchase; bought-module contents are not duplicated as separate raw inputs. |
| upstream_dataset_requirement | Match each actual input material/module, energy supplier, transport and waste receiver by composition, completion, technology, geography and period. Missing upstream links remain disclosed gaps, not zero burdens. |
| disclosure | Declared foreground only; input production/casting or subsystem manufacture is upstream. Extend missing actual operations atomically before quantitative completion; no automatic complete cradle-to-gate or comparative-performance claim. |

### Boundary Rules

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `classification_boundary` | dataset | Retain the declared HS8464 stationary stone-saw host, dedicated protective-cover part identity/drawing and HS8466.91 determination. Demonstrate that it neither holds the workpiece/tool nor constitutes general-purpose hardware; preserve the separate existing44251 mapping. | `unsd-cpc3-white-2026`; `gmm-stone-guard` |
| `completion_boundary` | reference product | Reconcile the actual rough-blank mass to accepted guard-body mass, dry aluminium chips, collected abrasive-bearing dust and actual rejects/stock. Verify the drawing-controlled mounting/closure interfaces and retained body configuration without adopting catalogue blade diameters, casting composition, wall thickness or safety performance. | `unsd-cpc3-white-2026`; `gmm-stone-guard` |
| `actual_operations` | all_processes | Include actual setup, extraction/support, attributable rejects/rework, inspection and protection. Do not charge future customer operation or permanent equipment mass to the accepted product. Outsourced processing/services need explicit unit and scope without double counting. | `foreground-records` |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| `machining` | Rough-casting receipt and dry interface machining | required | Supplier certificate establishes actual cast alloy and rough state; account for machining/extraction and measured chip removal. | foreground | one accepted complete finished unit normalized using M |
| `deburring` | Dry edge deburring | required | Actual declared bonded aluminium-oxide abrasive and collection; no wet coolant process implied. | foreground | one accepted complete finished unit normalized using M |
| `release` | Bare guard-body acceptance, weighing and protection | required | Actual mounting/closure geometry and complete bare body, with no nozzle/pump/host mass. | foreground | one accepted complete finished unit normalized using M |

### Process: Rough-casting receipt and dry interface machining (`machining`)

Supplier certificate establishes actual cast alloy and rough state; account for machining/extraction and measured chip removal.

#### Inputs

##### Product flows

###### Rough cast-aluminium blade-guard body blank (`rough_guard_casting`)

Actual net measured exchange; record lot, state and transfer gate.

- Selected flow: Rough cast-aluminium blade-guard body blank
- Flow property / unit: Mass / kg
- Amount rule: Apply normalize_mass to q_item; reference_mass; cp_machining.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per 1 kg reference flow; collected per one accepted finished unit
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_machining`
- Sources: `foreground-records`

###### Alternating-current electricity (`machining_electricity`)

Meter actual attributable kWh including declared extraction/support, then multiply by3.6 MJ/kWh. On-site generation and purchased supply must not duplicate each other; no catalogue machine power times assumed hours.

- Selected flow: Alternating-current electricity
- Flow property / unit: Energy / MJ
- Amount rule: Apply normalize_mass to q_item; reference_mass; cp_machining.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per 1 kg reference flow; collected per one accepted finished unit
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_machining`
- Sources: `foreground-records`

##### Waste flows

##### Elementary flows

#### Outputs

##### Product flows

##### Waste flows

###### Segregated dry cast-aluminium machining chips for an external receiver (`aluminium_chips`)

Actual net measured exchange; record lot, state and transfer gate.

- Selected flow: Segregated dry cast-aluminium machining chips for an external receiver
- Flow property / unit: Mass / kg
- Amount rule: Apply normalize_mass to q_item; reference_mass; cp_machining.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per 1 kg reference flow; collected per one accepted finished unit
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_machining`
- Sources: `foreground-records`

##### Elementary flows

### Process: Dry edge deburring (`deburring`)

Actual declared bonded aluminium-oxide abrasive and collection; no wet coolant process implied.

#### Inputs

##### Product flows

###### Bonded aluminium-oxide dry-deburring disc (`abrasive_disc`)

Actual net measured exchange; record lot, state and transfer gate.

- Selected flow: Bonded aluminium-oxide dry-deburring disc
- Flow property / unit: Mass / kg
- Amount rule: Apply normalize_mass to q_item; reference_mass; cp_deburring.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per 1 kg reference flow; collected per one accepted finished unit
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_deburring`
- Sources: `foreground-records`

###### Alternating-current electricity (`deburring_electricity`)

Meter actual attributable kWh including declared extraction/support, then multiply by3.6 MJ/kWh. On-site generation and purchased supply must not duplicate each other; no catalogue machine power times assumed hours.

- Selected flow: Alternating-current electricity
- Flow property / unit: Energy / MJ
- Amount rule: Apply normalize_mass to q_item; reference_mass; cp_deburring.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per 1 kg reference flow; collected per one accepted finished unit
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_deburring`
- Sources: `foreground-records`

##### Waste flows

##### Elementary flows

#### Outputs

##### Product flows

##### Waste flows

###### Spent bonded aluminium-oxide deburring disc with retained aluminium (`spent_disc`)

Actual net measured exchange; record lot, state and transfer gate.

- Selected flow: Spent bonded aluminium-oxide deburring disc with retained aluminium
- Flow property / unit: Mass / kg
- Amount rule: Apply normalize_mass to q_item; reference_mass; cp_deburring.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per 1 kg reference flow; collected per one accepted finished unit
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_deburring`
- Sources: `foreground-records`

###### Collected aluminium-bearing dry abrasive dust for external treatment (`collected_abrasive_dust`)

Actual net measured exchange; record lot, state and transfer gate.

- Selected flow: Collected aluminium-bearing dry abrasive dust for external treatment
- Flow property / unit: Mass / kg
- Amount rule: Apply normalize_mass to q_item; reference_mass; cp_deburring.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per 1 kg reference flow; collected per one accepted finished unit
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_deburring`
- Sources: `foreground-records`

##### Elementary flows

###### Aluminium particulate released to the actual receiving air subcompartment (`aluminium_dust_air`)

Only measured final environmental species release after actual collection, not all chip or workplace dust mass.

- Selected flow: Aluminium particulate released to the actual receiving air subcompartment
- Flow property / unit: Mass / kg
- Amount rule: Apply normalize_mass to q_item; reference_mass; cp_deburring.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per 1 kg reference flow; collected per one accepted finished unit
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_deburring`
- Sources: `foreground-records`

### Process: Bare guard-body acceptance, weighing and protection (`release`)

Actual mounting/closure geometry and complete bare body, with no nozzle/pump/host mass.

#### Inputs

##### Product flows

###### Alternating-current electricity (`release_electricity`)

Meter actual attributable kWh including declared extraction/support, then multiply by3.6 MJ/kWh. On-site generation and purchased supply must not duplicate each other; no catalogue machine power times assumed hours.

- Selected flow: Alternating-current electricity
- Flow property / unit: Energy / MJ
- Amount rule: Apply normalize_mass to q_item; reference_mass; cp_release.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per 1 kg reference flow; collected per one accepted finished unit
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_release`
- Sources: `foreground-records`

###### Uncombined non-adhesive low-density-polyethylene shipping film (`ldpe_wrap`)

Actual removable film only; exclude from product M.

- Selected flow: Low-density polyethylene foil (PE-LD) `2cecd3a7-d90e-44b4-aec5-1d9dfb907477`
- Flow property / unit: Mass / kg
- Amount rule: Apply normalize_mass to q_item; reference_mass; cp_release.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per 1 kg reference flow; collected per one accepted finished unit
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_release`
- Sources: `foreground-records`

##### Waste flows

##### Elementary flows

#### Outputs

##### Product flows

###### Accepted bare machined cast-aluminium blade-guard body dedicated to a stationary stone saw (`finished_product`)

Reconcile the actual rough-blank mass to accepted guard-body mass, dry aluminium chips, collected abrasive-bearing dust and actual rejects/stock. Verify the drawing-controlled mounting/closure interfaces and retained body configuration without adopting catalogue blade diameters, casting composition, wall thickness or safety performance.

- Selected flow: Accepted bare machined cast-aluminium blade-guard body dedicated to a stationary stone saw
- Flow property / unit: Mass / kg
- Amount rule: 1 kg
- Value mode: `fixed_value`
- Specificity: `site_specific`
- Normalization basis: per 1 kg reference flow; collected per one accepted finished unit
- Basis kind: `reference_flow`
- Evidence kind: `method_formula`
- Collection protocol: `cp_mass`
- Sources: `foreground-records`

##### Waste flows

##### Elementary flows

## 7. Allocation and Co-product Handling

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `allocation_campaign` | shared resources | First subdivide by actual order/configuration and submeter. Allocate unavoidable shared station/test/extraction burdens by evidenced causal time/load or another measured driver, with complete same-period denominator and sensitivity. Reject/rework burdens remain divided by actual accepted same-configuration output; never increase accepted count with rejects. | `foreground-records` |
| `scrap_disposition` | waste outputs | Keep unused stock return, internal reuse, external waste and a separately justified co-product distinct. Record actual recipient and treatment; no automatic avoided-material recycling credit, zero waste or co-product status merely from sale value. | `foreground-records` |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `cp_mass` | release | reference product | weighing_record | model; configuration; serial/lot; accepted net mass M; measured tare; calibrated scale readings; uncertainty; complete BOM and release identity | Weigh the accepted complete unit on a calibrated scale, excluding transport packaging; reconcile the same configuration and acceptance record. | kg | each accepted configuration/lot | actual stated period | declared product release gate | accepted net mass per unit | Original readings, calibration/tare/uncertainty and independent complete-configuration closure |
| `cp_machining` | machining | individual exchanges | production_record | row_id; order/configuration/lot; accepted units; original quantity/unit; issues/returns/opening/closing stock; meter allocation; actual waste recipient/species; rejects/rework; classification evidence | Collect each actual row separately with calibrated weighing or raw electricity meters. Net issues by returns and actual stock movement; keep retained product constituents, waste transfers and final emissions distinct. Convert electricity kWh to MJ before aggregation. Missing records, true zero and documented non-applicability are distinct. | kg for mass; MJ for electricity | each order/lot and actual observation | complete stated period and stock dates | Rough-casting receipt and dry interface machining | attributable exchange amount / accepted units | Raw quantity and stock records, actual same-configuration counts, supplier/receiver records and calibration |
| `cp_deburring` | deburring | individual exchanges | production_record | row_id; order/configuration/lot; accepted units; original quantity/unit; issues/returns/opening/closing stock; meter allocation; actual waste recipient/species; rejects/rework; classification evidence | Collect each actual row separately with calibrated weighing or raw electricity meters. Net issues by returns and actual stock movement; keep retained product constituents, waste transfers and final emissions distinct. Convert electricity kWh to MJ before aggregation. Missing records, true zero and documented non-applicability are distinct. | kg for mass; MJ for electricity | each order/lot and actual observation | complete stated period and stock dates | Dry edge deburring | attributable exchange amount / accepted units | Raw quantity and stock records, actual same-configuration counts, supplier/receiver records and calibration |
| `cp_release` | release | individual exchanges | production_record | row_id; order/configuration/lot; accepted units; original quantity/unit; issues/returns/opening/closing stock; meter allocation; actual waste recipient/species; rejects/rework; classification evidence | Collect each actual row separately with calibrated weighing or raw electricity meters. Net issues by returns and actual stock movement; keep retained product constituents, waste transfers and final emissions distinct. Convert electricity kWh to MJ before aggregation. Missing records, true zero and documented non-applicability are distinct. | kg for mass; MJ for electricity | each order/lot and actual observation | complete stated period and stock dates | Bare guard-body acceptance, weighing and protection | attributable exchange amount / accepted units | Raw quantity and stock records, actual same-configuration counts, supplier/receiver records and calibration |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `normalize_mass` | all inventory rows | q_ref = q_item / M; q_item = exchange amount per one accepted finished unit; q_ref = exchange amount per 1 kg reference flow. | q_item; M; cp_mass | q_ref |  |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| `product_completion` | reference product | Reconcile the actual rough-blank mass to accepted guard-body mass, dry aluminium chips, collected abrasive-bearing dust and actual rejects/stock. Verify the drawing-controlled mounting/closure interfaces and retained body configuration without adopting catalogue blade diameters, casting composition, wall thickness or safety performance. | Same-configuration BOM/drawing, independent original whole-product scale record and actual acceptance |
| `classification_evidence` | dataset | Retain the declared HS8464 stationary stone-saw host, dedicated protective-cover part identity/drawing and HS8466.91 determination. Demonstrate that it neither holds the workpiece/tool nor constitutes general-purpose hardware; preserve the separate existing44251 mapping. | Non-operational supplier/product classification, ownership and production-account records |
| `quantity_evidence` | all inventory rows | No actual producer quantities, M or defensible empirical ranges were supplied. Require original acquisition, uncertainties and actual conditional observations; never invent a weight, recipe or factor to fill a warning. The exact reference-product UUID and inventory identities without an explicitly selected UUID remain unverified; the UUID-bearing selected flows retain their declared physical and supply-state scope. | Actual acquisition and separate identity review before quantitative completion/publication |

## 9. Validation Rules

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `validate_classification` | dataset | Retain the declared HS8464 stationary stone-saw host, dedicated protective-cover part identity/drawing and HS8466.91 determination. Demonstrate that it neither holds the workpiece/tool nor constitutes general-purpose hardware; preserve the separate existing44251 mapping. | `unsd-cpc3-white-2026`; `gmm-stone-guard` |
| `validate_mass` | all inventory rows | Require independently measured positive same-configuration M and cp_mass. Every non-reference row applies normalize_mass using its actual protocol; the finished_product row is exactly1kg. Original counts, actual meter conversions and units must reconcile in both languages. |  |
| `validate_boundary` | dataset | Exclude vacuum workholding pods/chucks under8466.20, general-purpose covers, lifting cups, complete guard kits with pumps/nozzles/hoses, cutting blades, shafts/motors, plastic or steel covers, in-house casting, wet machining, coatings, complete-machine assembly, installation, safety certification claims and cutting services. A bare body is not a certified installed guarding system. Reconcile the actual rough-blank mass to accepted guard-body mass, dry aluminium chips, collected abrasive-bearing dust and actual rejects/stock. Verify the drawing-controlled mounting/closure interfaces and retained body configuration without adopting catalogue blade diameters, casting composition, wall thickness or safety performance. | `unsd-cpc3-white-2026`; `gmm-stone-guard` |
| `validate_atomic` | inventory | Every row names one physical or chemical exchange. Add any missing actual material, packaging, utility, waste or species separately; no pooled placeholder, unverified UUID, assumed emission or hidden upstream burden may be called verified or complete. | `foreground-records` |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | foreground manufacturing dataset |
| downstream_use | Declared compatible product input after quantitative completion and separate study/scientific review |
| allowed_use | Accepted bare machined cast-aluminium blade-guard body dedicated to a stationary stone saw |
| excluded_use | Exclude vacuum workholding pods/chucks under8466.20, general-purpose covers, lifting cups, complete guard kits with pumps/nozzles/hoses, cutting blades, shafts/motors, plastic or steel covers, in-house casting, wet machining, coatings, complete-machine assembly, installation, safety certification claims and cutting services. A bare body is not a certified installed guarding system. |
| required_metadata | part/model and released drawing/BOM revision; actual material/constituent state and supplier gate; complete accepted configuration/serial/lot; mandatory classification and ownership evidence; actual site/period and accepted count; same-configuration calibrated net M, raw readings/tare/uncertainty; actual consumed supplies and separately measured waste/emissions; meter and stock records; actual causal allocation and exclusions; stationary stone-saw host and HS8464 purpose; dedicated guard-body drawing and HS8466.91 determination; actual cast alloy/certificate and rough-versus-finished supply state; dry-machining plan; mounting/closure interfaces and bare-body completion, no pump/nozzle or safety-certification equivalence |
| required_quality_disclosure | Scoped candidate method; actual M/count/stock/uncertainty and allocation; classified product/ownership evidence; unresolved identities and range evidence; actual upstream/transport/receiver links and scientific review status. No classification acceptance establishes product safety or a completed footprint. |
| update_trigger | Changed physical output, completion, material, route, classification/ownership, configuration, supplier or receiver requires renewed applicability and data review. |

## 11. Data Sources

| Source id | Type | Reference | Used for |
| --- | --- | --- | --- |
| unsd-cpc3-white-2026 | official_guidance | UNSD CPC Version3.0, October2026 white-cover pre-edited publication, code44252; https://unsdsna.azure-api.net/files/pages/cpc/CPC3_Ver3_Draft_Publication_2026-10-23_for_Website.pdf | Classification and linked HS branch only; not all-leaf coverage or methodology approval. |
| gmm-stone-guard | handbook | GMM Extra400 CN2, undated brochure, physical PDFpages6-7/printed6-7; https://www.gmm.it/Sites/315/WebExplorer/Products/download/Extra400.pdf | Stone-saw blade-cover accessory and cast-aluminium construction, distinct from vacuum workholding; actual alloy, rough-to-machined supply gate and interface records remain required. No catalogue dimensions, chemistry, pressure or performance adopted. |
| foreground-records | dataset | Required future actual producer records; no measured factory dataset supplied. | Raw calibrated measurements, stock/lot records, supplier and receiver identity and actual release evidence; no quantitative default. |
