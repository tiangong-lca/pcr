---
pcr_id: pcr.financial-and-related-services-real-estate-services-and-rental-and-leas-e49c6ad0.leasing-or-rental-services-without-operator.leasing-or-rental-services-concerning-containers
language: en-US
status: candidate
content_maturity: authored_methodology
sync_with: pcr.zh-CN.md
---

# Intermodal-container rental availability

## 1. Scope and Applicability

This cross-provider category covers non-financial rental of intermodal containers, including dry, refrigerated/heated/insulated, tank, dry-bulk, open-top, flat-rack and other evidenced intermodal configurations. ISO size is not a restriction: eligible swap bodies and non-ISO intermodal containers require evidenced multi-mode handling function. Each configuration and service obligation is a distinct functional stratum. Financial leasing and accommodation/office containers are excluded by UNSD; independent cargo transport, cargo manufacture and container sales are separate products. Temporary stationary use does not by itself remove an intermodal container; conversion to accommodation/office use changes classification. [unsd-cpc3-2025]

The reference service is actual qualified contractual availability, not a shipment, cargo storage outcome, TEU-distance or staff-hour. Include physical containers and attributable operation even where the customer pays electricity. Full lifecycle modelling needs asset manufacture, maintenance, failed work, repositioning and end-of-life responsibility; identify partial observed-period inventories explicitly. The reefer report supports only its historical technical scope. Dry/tank/special configurations remain in scope with explicit supplier/configuration and residue evidence gaps; no one model represents the whole subclass.

## 2. Product Category Identity


| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.financial-and-related-services-real-estate-services-and-rental-and-leas-e49c6ad0.leasing-or-rental-services-without-operator.leasing-or-rental-services-concerning-containers |
| classification_refs | CPC3.0:73117; proposed exact semantic scope, acceptance is separate |
| covered_products | Non-financial rental of all intermodal-container functional strata described in section1 |
| excluded_products | Financial leasing71152; accommodation/office container rental73129; independent freight/cargo manufacture or box sale |
| representative_product | One declared configuration-specific container availability duty; no nominated brand or model |
| production_route | Asset provision; inspection/cleaning; dispatch; qualified contractual availability; return/repair/repositioning; retirement |
| market_state | Provider-independent rental, new or used assets with documented prior-burden state |

## 3. Reference Flow


| Field | Value |
| --- | --- |
| What | Maintain the declared intermodal-container configuration and capacity available for one contractual duty, including agreed replacement responsibility |
| How much | One qualified container duty available continuously for24h; capacity, payload, usable dimensions/volume and functional restrictions fixed in qualifiers |
| How well | Documented structural/handling condition; cargo compatibility; tank pressure/lining and cleaning grade; thermal setpoint/tolerance and power responsibility as applicable |
| How long or cycle | 24 elapsed hours; observation timestamps UTC with local-zone provenance; half-open intervals[start,end), clipped to declared window; actual elapsed seconds include leap-day dates, no assumed365-day year |
| reference_flow_link | reference_output |


| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Qualified intermodal-container availability package |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | Item(s) |
| Required qualifiers | intermodal eligibility and container type; original dimensions and usable capacity; payload and handling quality; cargo and tank compatibility; thermal configuration and setpoint/tolerance; power and operation responsibility; promised duty and physical asset link; location and delivery/return terms; observation window and lifecycle mode; new/used and prior-burden state; repair and retirement responsibility; allocation and supplier coverage |

One Item(s) represents exactly one24h qualified service package; fractional packages are allowed. The verified item property supports counting only. It neither verifies the unresolved service flow identity nor converts a physical container into time. Dataset metadata must carry every qualifier and the24h definition. Thermal/dry/tank strata cannot be pooled merely because each is one item or oneTEU.

## 4. Measurement and Unit Rules


| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| qualified_time | reference_output | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` | Item(s) | Q=sum unioned qualified duty seconds/86400; one independent promised container duty has at most one output at a time. Link slots to physical asset and prevent overlapping incompatible assignments. Replacement overlap is one duty; genuinely independent multiple assets count separately. Exclude suspended/unavailable/failed intervals, retain their burdens. Contractual maintained availability counts when empty or unused. |
| native_units | All inventory | Actual native property | kg; Item(s); kWh; t km; lift; h; passenger km | Collect native magnitude first; exact stock or unit conversion precedes attribution. Tonnes=kg/1000; supplier freight reference may differ and requires measured conversion; TEU does not establish cargo mass, box count or functional quality. |
| electric_unit | electricity; office_power | Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` | kWh | Verified energy group93a60a57-a3c8-11da-a746-0800200c9a66 has MJ1 and kWh3.6. Convert only for a supplier using MJ, once; no voltage/grid/provider performance follows from identity. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Declared existing/new container fleet and depot, with original configuration, prior postings and remaining capacity |
| starting_condition_role | Observation opening reconciles stock; it does not erase upstream manufacture or future obligations |
| product_classification_scope | Intermodal-container rental73117 only, retaining every functional stratum |
| recursive_input_rule | Purchased substitute rental is one matching service input expanded once; do not also re-expand its contained container/electricity/treatment |
| upstream_dataset_requirement | Positive compatible native supplier reference and scope coverage matrix; exact original complete asset dimensions; elementary vector compartment and characterization coverage disclosed |
| disclosure | Observed-period, completed lifetime or prospective full lifecycle; unmeasured operation, tank residues, alternative technologies and future obligations remain explicit gaps |


| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| lifecycle | All service | Include original asset manufacture, acquisition/delivery, depot infrastructure, inspections/tests, repair/cleaning, failed work, temperature operation, necessary repositioning and retirement/treatment. A prospective lifecycle includes evidenced future maintenance, replacement and retirement obligations; a period inventory cannot claim that completeness. Allocate lifetime obligations among responsible beneficiaries before matching each Q. Actual later treatment replaces scenario or posts a versioned reconciled delta, never adds both. [ghg-product-2011] | ghg-product-2011 |
| operation | Customer and provider | Attributable temperature-control energy/refrigerant is included regardless of payer. Cargo manufacture, cargo independent business activity and loaded cargo-haul service are separate; actual empty repositioning/delivery/returns and incremental handling needed for this rental are included. If customer operational records are unavailable disclose a blocking full-service gap; never assume zero. [ec-reefer-2020] | ec-reefer-2020 |
| configuration | Physical asset and supplier scope | An original whole reefer supplier vector includes its initial cooling unit, charge and manufacture only as documented. Do not add contained components again. Later compressor/whole-unit replacement uses disjoint scopes. Retain original box vs cooling plant provenance and secondary-use transfer with conserved prior burden; a changed legal owner is not new manufacture. Dry/tank/heated or alternative refrigerants require actual configuration evidence and atomic additions where absent; not default exclusion. [ec-reefer-2020] | ec-reefer-2020 |
| gap_completeness | Actual unlisted exchanges | The named cards are concrete conditional candidates, not exhaustive default recipes. Heating-only plant, tank steel grades/linings and previous cargo residues, coatings, timber floors, refrigerant blends/blowing agents, other cleaners, spare parts, fuels/exhaust species, land/surfaces, digital assets and nonlisted waste routes need separate atomic rows and supporting evidence when present. Record occurrence or supported absence for each; unknown positive quantity or missing supplier scope blocks completeness. |  |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| p_asset | Container capital provision | required | Actual occurrence/absence and scope evidence | Disjoint lifecycle owner | Q |
| p_logistics | Delivery, return and repositioning | required | Actual occurrence/absence and scope evidence | Disjoint lifecycle owner | Q |
| p_service | Inspection, cleaning and repair | required | Actual occurrence/absence and scope evidence | Disjoint lifecycle owner | Q |
| p_use | Attributable operation | required | Actual occurrence/absence and scope evidence | Disjoint lifecycle owner | Q |
| p_end | Retirement and waste management | required | Actual occurrence/absence and scope evidence | Disjoint lifecycle owner | Q |
| p_admin | Depot and administration | required | Actual occurrence/absence and scope evidence | Disjoint lifecycle owner | Q |

Every card follows raw -> native conversion/stock -> direct or shared attribution -> native B -> supplier expansion -> divide matching Q once. Exceptions are typed below. B is never the environmental vector I. Conditions require evidence; an unresolved UUID does not make the exchange optional.

### Process: Container capital provision (`p_asset`)

#### Inputs

##### Product flows

###### Dry freight intermodal container (`dry_box`)

dry enclosed configuration.

- Selected flow: Dry freight intermodal container
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: Use actual original native N0 and original supplier reference R, not an environmental vector inverted into counts. Phase B=N0*f*d/C; capital conservation rule applies. Expand once(B/R)*V then divide Q once. No assumed asset mass/life.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_p_asset`
- Sources: `ghg-product-2011`

###### Integral refrigerated intermodal container (`reefer_box`)

powered refrigeration configuration; complete original unit includes box and initial cooling assembly.

- Selected flow: Integral refrigerated intermodal container
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: Use actual original native N0 and original supplier reference R, not an environmental vector inverted into counts. Phase B=N0*f*d/C; capital conservation rule applies. Expand once(B/R)*V then divide Q once. No assumed asset mass/life.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_p_asset`
- Sources: `ec-reefer-2020`

###### Stainless-steel intermodal tank container (`tank_box`)

matching tank material, capacity, pressure, cargo compatibility and lining; other tank materials need separate specific cards.

- Selected flow: Stainless-steel intermodal tank container
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: Use actual original native N0 and original supplier reference R, not an environmental vector inverted into counts. Phase B=N0*f*d/C; capital conservation rule applies. Expand once(B/R)*V then divide Q once. No assumed asset mass/life.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_p_asset`
- Sources: `ghg-product-2011`

###### Open-top intermodal container (`open_box`)

open-top configuration.

- Selected flow: Open-top intermodal container
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: Use actual original native N0 and original supplier reference R, not an environmental vector inverted into counts. Phase B=N0*f*d/C; capital conservation rule applies. Expand once(B/R)*V then divide Q once. No assumed asset mass/life.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_p_asset`
- Sources: `ghg-product-2011`

###### Flat-rack intermodal container (`flat_box`)

flat-rack configuration.

- Selected flow: Flat-rack intermodal container
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: Use actual original native N0 and original supplier reference R, not an environmental vector inverted into counts. Phase B=N0*f*d/C; capital conservation rule applies. Expand once(B/R)*V then divide Q once. No assumed asset mass/life.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_p_asset`
- Sources: `ghg-product-2011`

###### Dry-bulk intermodal container (`bulk_box`)

dry-bulk configuration.

- Selected flow: Dry-bulk intermodal container
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: Use actual original native N0 and original supplier reference R, not an environmental vector inverted into counts. Phase B=N0*f*d/C; capital conservation rule applies. Expand once(B/R)*V then divide Q once. No assumed asset mass/life.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_p_asset`
- Sources: `ghg-product-2011`

###### Insulated unpowered intermodal container (`thermal_box`)

unpowered insulation; heated-only equipment is a separate explicit configuration gap until added.

- Selected flow: Insulated unpowered intermodal container
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: Use actual original native N0 and original supplier reference R, not an environmental vector inverted into counts. Phase B=N0*f*d/C; capital conservation rule applies. Expand once(B/R)*V then divide Q once. No assumed asset mass/life.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_p_asset`
- Sources: `ghg-product-2011`

###### Intermodal swap body (`swap_box`)

actual multi-mode interchangeable container; eligibility and original configuration evidenced.

- Selected flow: Intermodal swap body
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: Use actual original native N0 and original supplier reference R, not an environmental vector inverted into counts. Phase B=N0*f*d/C; capital conservation rule applies. Expand once(B/R)*V then divide Q once. No assumed asset mass/life.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_p_asset`
- Sources: `ghg-product-2011`

#### Outputs

### Process: Delivery, return and repositioning (`p_logistics`)

#### Inputs

##### Product flows

###### Road freight transport service by container truck (`road_move`)

actual road repositioning, delivery or return leg; match supplier reference mass including actual empty container mass.

- Selected flow: Road freight transport service by container truck
- Flow property / unit: Native quantity / t km
- Amount rule: Collect actual native quantity; convert, then assign directly or allocate one disjoint shared pool to native B. Expand matching supplier vector once as(B/R)*V, then divide Q once.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_p_logistics`
- Sources: `ghg-product-2011`

###### Rail freight transport service (`rail_move`)

actual rail leg.

- Selected flow: Rail freight transport service
- Flow property / unit: Native quantity / t km
- Amount rule: Collect actual native quantity; convert, then assign directly or allocate one disjoint shared pool to native B. Expand matching supplier vector once as(B/R)*V, then divide Q once.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_p_logistics`
- Sources: `ghg-product-2011`

###### Container ship freight transport service (`sea_move`)

actual sea leg; supplier mass/TEU-distance bases must be evidenced separately.

- Selected flow: Container ship freight transport service
- Flow property / unit: Native quantity / t km
- Amount rule: Collect actual native quantity; convert, then assign directly or allocate one disjoint shared pool to native B. Expand matching supplier vector once as(B/R)*V, then divide Q once.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_p_logistics`
- Sources: `ghg-product-2011`

###### Container terminal lifting service (`terminal_lift`)

actual lifting; do not add if contained in freight dataset.

- Selected flow: Container terminal lifting service
- Flow property / unit: Native quantity / lift
- Amount rule: Collect actual native quantity; convert, then assign directly or allocate one disjoint shared pool to native B. Expand matching supplier vector once as(B/R)*V, then divide Q once.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_p_logistics`
- Sources: `ghg-product-2011`

#### Outputs

### Process: Inspection, cleaning and repair (`p_service`)

#### Inputs

##### Product flows

###### Process water (`wash_water`)

actual cleaning or test water, including tank changeover.

- Selected flow: Process water
- Flow property / unit: Native quantity / kg
- Amount rule: Collect actual native quantity; convert, then assign directly or allocate one disjoint shared pool to native B. Expand matching supplier vector once as(B/R)*V, then divide Q once.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_p_service`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_wash_water)
  - Upper: max(H_wash_water)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for wash_water
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Sodium hydroxide (`detergent`)

only actual sodium hydroxide cleaning; strength and solution conversion measured; other cleaners need own cards.

- Selected flow: Sodium hydroxide
- Flow property / unit: Native quantity / kg
- Amount rule: Collect actual native quantity; convert, then assign directly or allocate one disjoint shared pool to native B. Expand matching supplier vector once as(B/R)*V, then divide Q once.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_p_service`
- Sources: `ghg-product-2011`

###### Carbon steel plate (`steel_patch`)

actual dry-box steel patch; exclude supplier-contained replacement components.

- Selected flow: Carbon steel plate
- Flow property / unit: Native quantity / kg
- Amount rule: Collect actual native quantity; convert, then assign directly or allocate one disjoint shared pool to native B. Expand matching supplier vector once as(B/R)*V, then divide Q once.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_p_service`
- Sources: `ghg-product-2011`

###### EPDM door gasket (`gasket`)

actual EPDM gasket chemistry only; other elastomers need own cards.

- Selected flow: EPDM door gasket
- Flow property / unit: Native quantity / kg
- Amount rule: Collect actual native quantity; convert, then assign directly or allocate one disjoint shared pool to native B. Expand matching supplier vector once as(B/R)*V, then divide Q once.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_p_service`
- Sources: `ec-reefer-2020`

###### Refrigeration compressor (`compressor`)

actual configuration-compatible new or remanufactured compressor, state and scope declared.

- Selected flow: Refrigeration compressor
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: Collect actual native quantity; convert, then assign directly or allocate one disjoint shared pool to native B. Expand matching supplier vector once as(B/R)*V, then divide Q once.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_p_service`
- Sources: `ec-reefer-2020`

###### Refrigerated-container cooling assembly (`cooling_unit`)

actual whole replacement assembly; mutually exclusive with its contained compressor and electronics.

- Selected flow: Refrigerated-container cooling assembly
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: Collect actual native quantity; convert, then assign directly or allocate one disjoint shared pool to native B. Expand matching supplier vector once as(B/R)*V, then divide Q once.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_p_service`
- Sources: `ec-reefer-2020`

###### 1,1,1,2-Tetrafluoroethane refrigerant (`ref_supply`)

Mandatory quantity derivation: Apply stock_refrigerant lot/child prior-posting rules: previously unposted actual U->E charge, direct external installed charge and U-air/non-emitted irreversible loss/discard are upstream supply once. Gross issued-minus-unused returned requires staged stock/air/dispatch reconciliation before actual charge; unused return is not a second credit. Exclude prior-posted portions, recovery/reuse and charged-equipment transfers. Obtain native B by direct/shared attribution once; expand(B/R)*V then divide Q once.

Original collection and normalization context: per declared reference flow


actual R134a chemistry only; other pure refrigerants and blends remain within category but need chemistry-specific cards.

- Selected flow: 1,1,1,2-Tetrafluoroethane refrigerant
- Flow property / unit: Native quantity / kg
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_p_service`
- Sources: `ghg-product-2011`

###### Sulfuric-acid neutralization and solid-liquid separation of sodium-hydroxide wash wastewater (`wash_treat`)

Conditional candidate only when the actual documented plant uses sulfuric-acid neutralization followed by solid-liquid separation for the matching sodium-hydroxide wash_waste stream. Declare influent pH/alkalinity, dissolved contaminants, concentration and wet-mass boundary; contaminated tank cargo requiring a different chemistry/route needs a new specific card. Native B and positive supplier R both refer to kg accepted wet influent at the same boundary. Supplier scope must cover actual neutralizing acid, energy, separated sludge and salt-bearing effluent fate/treatment once; identify specific uncovered sludge/effluent routes as gaps/cards. Other actual treatment technologies remain in category through separate specific candidates, never assumed absent.

- Selected flow: Sulfuric-acid neutralization and solid-liquid separation of sodium-hydroxide wash wastewater
- Flow property / unit: Native quantity / kg
- Amount rule: Use documented actually treated native quantity T for this exact stream/route, assigned once to beneficiaries responsible for its generation/lifecycle obligation. Expand once(B/R)*V then divide matching Q once; dispatch alone does not prove treatment. Pending scenario is separate and replaced by actual, not summed.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_p_service`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_wash_treat)
  - Upper: max(H_wash_treat)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for wash_treat
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Hazardous mineral-oil residue incineration service (`oil_treat`)

actual incineration of matching oil_residue with downstream ash coverage; other cargo/routes require specific added cards.

- Selected flow: Hazardous mineral-oil residue incineration service
- Flow property / unit: Native quantity / kg
- Amount rule: Use documented actually treated native quantity T for this exact stream/route, assigned once to beneficiaries responsible for its generation/lifecycle obligation. Expand once(B/R)*V then divide matching Q once; dispatch alone does not prove treatment. Pending scenario is separate and replaced by actual, not summed.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_p_service`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_oil_treat)
  - Upper: max(H_oil_treat)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for oil_treat
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

#### Outputs

##### Waste flows

###### Aqueous sodium-hydroxide container-washing wastewater (`wash_waste`)

Actual measured dispatched aqueous sodium-hydroxide washing wastewater; record water/NaOH concentration, pH/alkalinity and contaminants. Wet influent mass is distinct from dry chemical or sludge mass. Tank previous-cargo contamination requiring another chemistry/identity needs its own atomic stream and actual route.

- Selected flow: Aqueous sodium-hydroxide container-washing wastewater
- Flow property / unit: Native quantity / kg
- Amount rule: Measured dispatch D is the primary waste ledger; reconcile opening+generation+inbound=closing+dispatch+internal transfers, without adjusting measured D a second time. Keep generation/storage/dispatch/treatment distinct. D/Q may be disclosed as waste ledger only, no extra environmental-vector expansion.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_p_service`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_wash_waste)
  - Upper: max(H_wash_waste)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for wash_waste
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Mineral-oil tank-cleaning residue (`oil_residue`)

only evidenced mineral-oil previous cargo; customer cargo product is outside, actual cleaning residue is included.

- Selected flow: Mineral-oil tank-cleaning residue
- Flow property / unit: Native quantity / kg
- Amount rule: Measured dispatch D is the primary waste ledger; reconcile opening+generation+inbound=closing+dispatch+internal transfers, without adjusting measured D a second time. Keep generation/storage/dispatch/treatment distinct. D/Q may be disclosed as waste ledger only, no extra environmental-vector expansion.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_p_service`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_oil_residue)
  - Upper: max(H_oil_residue)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for oil_residue
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

### Process: Attributable operation (`p_use`)

#### Inputs

##### Product flows

###### Alternating current (`electricity`)

actual refrigeration, heating, tests or auxiliary electric consumption; customer-supplied electricity remains included when attributable.

- Selected flow: Electricity, alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` / kWh
- Amount rule: Collect actual native quantity; convert, then assign directly or allocate one disjoint shared pool to native B. Expand matching supplier vector once as(B/R)*V, then divide Q once.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_p_use`
- Sources: `ec-reefer-2020`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_electricity)
  - Upper: max(H_electricity)
  - Unit: kWh
  - Basis: Per reference flow, independently screened by qa_matched_records for electricity
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Diesel fuel (`diesel`)

actual self-powered refrigeration genset use only; purchased operated transport already containing fuel excludes second posting.

- Selected flow: Diesel fuel
- Flow property / unit: Native quantity / kg
- Amount rule: Use lot-aware previously-unposted consumed quantity plus irreversible unposted loss/discard; exclude unused returned/transferred stock and already-posted charge/lot reuse. Net supply is distinct from burned/installed quantity. After direct/share assignment obtain B; expand once(B/R)*V then divide Q once.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_p_use`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_diesel)
  - Upper: max(H_diesel)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for diesel
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

#### Outputs

##### Elementary flows

###### Carbon dioxide, fossil (`co2`)

measured net fossil CO2 exhaust or reconciled oxidized carbon calculation.

- Selected flow: Carbon dioxide, fossil
- Flow property / unit: Native quantity / kg
- Amount rule: Collect independently evidenced direct elementary quantity and compartment; convert and attribute once to native B, then B/Q. Do not supplier-expand. Supplier-contained direct release is excluded here.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_p_use`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_co2)
  - Upper: max(H_co2)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for co2
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Methane, fossil (`methane`)

actual combustion methane.

- Selected flow: Methane, fossil
- Flow property / unit: Native quantity / kg
- Amount rule: Collect independently evidenced direct elementary quantity and compartment; convert and attribute once to native B, then B/Q. Do not supplier-expand. Supplier-contained direct release is excluded here.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_p_use`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_methane)
  - Upper: max(H_methane)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for methane
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Carbon monoxide, fossil (`co`)

actual combustion carbon monoxide.

- Selected flow: Carbon monoxide, fossil
- Flow property / unit: Native quantity / kg
- Amount rule: Collect independently evidenced direct elementary quantity and compartment; convert and attribute once to native B, then B/Q. Do not supplier-expand. Supplier-contained direct release is excluded here.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_p_use`
- Sources: `ghg-product-2011`

###### Nitrogen oxides (`nox`)

actual combustion nitrogen oxides with species convention.

- Selected flow: Nitrogen oxides
- Flow property / unit: Native quantity / kg
- Amount rule: Collect independently evidenced direct elementary quantity and compartment; convert and attribute once to native B, then B/Q. Do not supplier-expand. Supplier-contained direct release is excluded here.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_p_use`
- Sources: `ghg-product-2011`

###### Particulate matter, PM2.5 (`pm`)

actual PM2.5; do not substitute total particulate matter.

- Selected flow: Particulate matter, PM2.5
- Flow property / unit: Native quantity / kg
- Amount rule: Collect independently evidenced direct elementary quantity and compartment; convert and attribute once to native B, then B/Q. Do not supplier-expand. Supplier-contained direct release is excluded here.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_p_use`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_pm)
  - Upper: max(H_pm)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for pm
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### 1,1,1,2-Tetrafluoroethane, air (`ref_air`)

Independently evidenced R134a air releases from all unused-cylinder/issued-uninstalled U, installed E and recovered G ledgers, including servicing and retirement; cp_p_use is the sole process-owned direct-air posting owner. Source-event IDs from cp_p_service/cp_p_end are reconciled, not posted again. Unexplained residuals remain unresolved.

- Selected flow: 1,1,1,2-Tetrafluoroethane, air
- Flow property / unit: Native quantity / kg
- Amount rule: Native B equals the disjoint responsible U_air+E_air+G_air after one direct/shared attribution, including issued-uninstalled staging air within U_air. Convert and normalize B/Q once, never supplier-expand. Exclude supplier-contained releases and every duplicate source-event ID.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_p_use`
- Sources: `ghg-product-2011`

### Process: Retirement and waste management (`p_end`)

#### Inputs

##### Product flows

###### Electric-arc-furnace remelting service for carbon steel scrap (`scrap_treat`)

Conditional candidate only for documented electric-arc-furnace remelting of the matching accepted carbon-steel scrap grade; record coatings, residual cargo, moisture and contamination limits. Native B and positive supplier R are kg accepted dry carbon-steel scrap entering this treatment, not kg produced steel. A supplier with a liquid-steel output reference requires an independently evidenced actual scrap-charge/yield conversion before use, never a default yield. Supplier scope must include its remelting electricity, additives/refractories, slag and captured dust treatment, wastewater and other residues to their actual endpoints; do not add contained burdens again. Missing residue coverage remains an exact route gap/card. Other actual steel-recovery routes remain in category as separate specific candidates; no automatic avoided virgin-steel credit.

- Selected flow: Electric-arc-furnace remelting service for carbon steel scrap
- Flow property / unit: Native quantity / kg
- Amount rule: Use documented actually treated native quantity T for this exact stream/route, assigned once to beneficiaries responsible for its generation/lifecycle obligation. Expand once(B/R)*V then divide matching Q once; dispatch alone does not prove treatment. Pending scenario is separate and replaced by actual, not summed.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_p_end`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_scrap_treat)
  - Upper: max(H_scrap_treat)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for scrap_treat
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Polyurethane foam hazardous-waste incineration service (`foam_treat`)

only actual appropriate incineration with blowing-agent destruction/residual coverage demonstrated.

- Selected flow: Polyurethane foam hazardous-waste incineration service
- Flow property / unit: Native quantity / kg
- Amount rule: Use documented actually treated native quantity T for this exact stream/route, assigned once to beneficiaries responsible for its generation/lifecycle obligation. Expand once(B/R)*V then divide matching Q once; dispatch alone does not prove treatment. Pending scenario is separate and replaced by actual, not summed.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_p_end`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_foam_treat)
  - Upper: max(H_foam_treat)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for foam_treat
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Waste electronic controller dismantling service (`controller_treat`)

actual matching electronic waste dismantling with downstream recovery/residue coverage.

- Selected flow: Waste electronic controller dismantling service
- Flow property / unit: Native quantity / kg
- Amount rule: Use documented actually treated native quantity T for this exact stream/route, assigned once to beneficiaries responsible for its generation/lifecycle obligation. Expand once(B/R)*V then divide matching Q once; dispatch alone does not prove treatment. Pending scenario is separate and replaced by actual, not summed.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_p_end`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_controller_treat)
  - Upper: max(H_controller_treat)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for controller_treat
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### R134a refrigerant reclamation service (`ref_treat`)

actual reclamation only; actual destruction requires another specific card and replacement of the scenario.

- Selected flow: R134a refrigerant reclamation service
- Flow property / unit: Native quantity / kg
- Amount rule: Use documented actually treated native quantity T for this exact stream/route, assigned once to beneficiaries responsible for its generation/lifecycle obligation. Expand once(B/R)*V then divide matching Q once; dispatch alone does not prove treatment. Pending scenario is separate and replaced by actual, not summed.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_p_end`
- Sources: `ghg-product-2011`

#### Outputs

##### Waste flows

###### Carbon steel container scrap (`scrap`)

actual measured dispatch; stainless tank scrap needs a separate steel-grade card.

- Selected flow: Carbon steel container scrap
- Flow property / unit: Native quantity / kg
- Amount rule: Measured dispatch D is the primary waste ledger; reconcile opening+generation+inbound=closing+dispatch+internal transfers, without adjusting measured D a second time. Keep generation/storage/dispatch/treatment distinct. D/Q may be disclosed as waste ledger only, no extra environmental-vector expansion.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_p_end`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_scrap)
  - Upper: max(H_scrap)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for scrap
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Polyurethane insulation foam waste (`foam`)

actual separated polyurethane insulation; blowing agent fate separately identified.

- Selected flow: Polyurethane insulation foam waste
- Flow property / unit: Native quantity / kg
- Amount rule: Measured dispatch D is the primary waste ledger; reconcile opening+generation+inbound=closing+dispatch+internal transfers, without adjusting measured D a second time. Keep generation/storage/dispatch/treatment distinct. D/Q may be disclosed as waste ledger only, no extra environmental-vector expansion.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_p_end`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_foam)
  - Upper: max(H_foam)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for foam
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Discarded refrigeration electronic controller (`controller_waste`)

actual electronic controller dispatch.

- Selected flow: Discarded refrigeration electronic controller
- Flow property / unit: Native quantity / kg
- Amount rule: Measured dispatch D is the primary waste ledger; reconcile opening+generation+inbound=closing+dispatch+internal transfers, without adjusting measured D a second time. Keep generation/storage/dispatch/treatment distinct. D/Q may be disclosed as waste ledger only, no extra environmental-vector expansion.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_p_end`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_controller_waste)
  - Upper: max(H_controller_waste)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for controller_waste
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Recovered R134a for external treatment (`ref_waste`)

actual non-emitted R134a sent to licensed matching route; internal recovered reuse is a transfer.

- Selected flow: Recovered R134a for external treatment
- Flow property / unit: Native quantity / kg
- Amount rule: Measured dispatch D is the primary waste ledger; reconcile opening+generation+inbound=closing+dispatch+internal transfers, without adjusting measured D a second time. Keep generation/storage/dispatch/treatment distinct. D/Q may be disclosed as waste ledger only, no extra environmental-vector expansion.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_p_end`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_ref_waste)
  - Upper: max(H_ref_waste)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for ref_waste
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

### Process: Depot and administration (`p_admin`)

#### Inputs

##### Product flows

###### Container depot building (`depot`)

actual owned depot building original complete size and matching supplier scope; land occupation and surfaces separately gap-assessed.

- Selected flow: Container depot building
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: Use actual original native N0 and original supplier reference R, not an environmental vector inverted into counts. Phase B=N0*f*d/C; capital conservation rule applies. Expand once(B/R)*V then divide Q once. No assumed asset mass/life.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_p_admin`
- Sources: `ghg-product-2011`

###### Alternating current (`office_power`)

actual depot/administration electricity excluding p_use meters.

- Selected flow: Electricity, alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` / kWh
- Amount rule: Collect actual native quantity; convert, then assign directly or allocate one disjoint shared pool to native B. Expand matching supplier vector once as(B/R)*V, then divide Q once.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_p_admin`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_office_power)
  - Upper: max(H_office_power)
  - Unit: kWh
  - Basis: Per reference flow, independently screened by qa_matched_records for office_power
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Cloud computing service, virtual machine hour (`cloud`)

actual rental-administration cloud service with positive compatible supplier reference; supplier includes its electricity/assets.

- Selected flow: Cloud computing service, virtual machine hour
- Flow property / unit: Native quantity / h
- Amount rule: Collect actual native quantity; convert, then assign directly or allocate one disjoint shared pool to native B. Expand matching supplier vector once as(B/R)*V, then divide Q once.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_p_admin`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_cloud)
  - Upper: max(H_cloud)
  - Unit: h
  - Basis: Per reference flow, independently screened by qa_matched_records for cloud
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Road passenger transport service by bus (`travel`)

actual necessary incremental service inspection trip only; other actual modes need own cards.

- Selected flow: Road passenger transport service by bus
- Flow property / unit: Native quantity / passenger km
- Amount rule: Collect actual native quantity; convert, then assign directly or allocate one disjoint shared pool to native B. Expand matching supplier vector once as(B/R)*V, then divide Q once.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_p_admin`
- Sources: `ghg-product-2011`

#### Outputs

##### Product flows

###### Qualified intermodal-container availability package (`reference_output`)

reference output of one qualified container duty for24h, not a physical box sale.

- Selected flow: Qualified intermodal-container availability package
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: 1 Item(s)
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_p_admin`
- Sources: `ghg-product-2011`
- Range: Reference output normalization check
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: 1
  - Upper: 1
  - Unit: Item(s)
  - Basis: Qualified reference output per reference flow
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

## 7. Allocation and Co-product Handling


| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| subdivision | All pools | First subdivide metered/contract-specific activities; directly attributed quantities bypass another share. For shared H>0 use B=H*d/sum(d_all), requiring finite nonnegative complete drivers including other services, failures and idle capacity, positive denominator and target bounded by evidenced capacity. H=0 bypasses division. Unknown positive H/denominator is unresolved. Rent and asset value are not universal physical drivers. | ghg-product-2011 |
| capital_phase | Container and depot assets | For each original asset native N0>0 and supplier R>0 freeze phase-opening unposted fraction f in[0,1] and remaining service-capacity denominator C>0 together. Use raw capacity/time d for all disjoint beneficiaries including idle/failure, with sum(d)<=C and d>=0 finite. B=N0*f*d/C. Phase closing residual is N0*f minus all current-phase native postings, including this period, never minus historic postings again. At revision either restate all historic versions consistently or open a new phase with this conserved residual and newly evidenced remaining C; do not retroactively change only C. Retirement reconciles this phase postings and unallocated residual explicitly without double charging. Original manufacture follows all responsible service beneficiaries; future retirement is not dumped into its event period. | ghg-product-2011 |
| circularity | Repair, resale and treatment | Track actual new/remanufactured/reused components and transfer prior-posted burden state with asset/lot lineage. Sale revenue is no automatic negative emission. Recycling/reuse credits require a declared compatible method and evidence, never assume virgin-material substitution. Actual treatment routes close residues or retain explicit gaps. | ghg-product-2011 |

## 8. Foreground Data Collection, Calculation, and Quality Rules

Collection-output contract: Amount rule states the final native exchange at the declared reference flow. Mandatory quantity derivations on flow cards and protocol collection methods remain normative, including every calculation-rule link, conversion, attribution, inventory balance, native-versus-expanded distinction and matching Q. Aggregation rule identifies the delivered result basis, not a claim that raw observations were already normalized. Supplier expansion yields a separate environmental inventory vector, not a physical numerator to repost as the same native exchange. Measurement-basis checking verifies the declared final basis only; it does not prove the arithmetic, empirical inputs, applicability or scientific approval of the retained derivations.

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_p_asset | p_asset | Container capital provision | Serial-linked actual activity and responsibility ledger | Original serial/configuration register, supplier reference/coverage, new/used provenance, N0, phase f/C, all phase driver dates and capacity, prior postings and life revisions | Read original contracts, serial-linked work orders, meters, scales, supplier invoices and treatment certificates; cross-check completeness and responsibility with operator/customer; retain unmeasured fields as gaps, no zero imputation. Mandatory derivation and reconciliation before delivery: Native conversion first; disjoint direct/shared assignment to B; apply stock/capital rules where relevant; expand products/actual treatment once, elementary B/Q only, dispatch ledger only. All protocols inherit calc rules. Deliver the final row-specific native exchange quantity per declared reference flow only after this derivation and the mandatory row derivation, including all scope, original/historical Q and supplier-boundary conditions. Raw batch totals, attributed native exchanges and expanded supplier/carried vectors are distinct. Normalize each result once by its matching compatible Q; do not divide an already-normalized result again. Unknown quantities or Q<=0 retain burden and unresolved coverage; this output basis neither makes an unknown value zero nor creates another supplier expansion. | Item(s); s; kg; kWh; t km; lift; h; passenger km | Every event plus opening/closing reconciliation | Declared exact observation window and lifecycle phases; future estimates version-tagged | All assigned sites, customer operations and suppliers crossing this process boundary | per reference flow | Original timestamped records, calibration, supplier scope/reference and complete beneficiary/absence evidence; dispatch requires tickets, actual-treatment claims separately require completion proof |
| cp_p_logistics | p_logistics | Delivery, return and repositioning | Serial-linked actual activity and responsibility ledger | Trip/event IDs, empty/loaded actual mass, measured distance, mode, lifts, operator scope, all beneficiaries and failed legs | Read original contracts, serial-linked work orders, meters, scales, supplier invoices and treatment certificates; cross-check completeness and responsibility with operator/customer; retain unmeasured fields as gaps, no zero imputation. Mandatory derivation and reconciliation before delivery: Native conversion first; disjoint direct/shared assignment to B; apply stock/capital rules where relevant; expand products/actual treatment once, elementary B/Q only, dispatch ledger only. All protocols inherit calc rules. Deliver the final row-specific native exchange quantity per declared reference flow only after this derivation and the mandatory row derivation, including all scope, original/historical Q and supplier-boundary conditions. Raw batch totals, attributed native exchanges and expanded supplier/carried vectors are distinct. Normalize each result once by its matching compatible Q; do not divide an already-normalized result again. Unknown quantities or Q<=0 retain burden and unresolved coverage; this output basis neither makes an unknown value zero nor creates another supplier expansion. | Item(s); s; kg; kWh; t km; lift; h; passenger km | Every event plus opening/closing reconciliation | Declared exact observation window and lifecycle phases; future estimates version-tagged | All assigned sites, customer operations and suppliers crossing this process boundary | per reference flow | Original timestamped records, calibration, supplier scope/reference and complete beneficiary/absence evidence; dispatch requires tickets, actual-treatment claims separately require completion proof |
| cp_p_service | p_service | Inspection, cleaning and repair | Serial-linked actual activity and responsibility ledger | Work order/lot IDs, previous cargo chemistry, wash water/chemical concentration, components/new-remanufactured state, unused/install/recovered R134a stocks and transfers, dispatch tickets, actual treated quantities R134a ledger-origin U/E/G, air-event/transfer IDs, paired mass/chemistry, gross issue/unused return/staged opening/closing, actual charge, U/E/G air and non-emitted dispatch/loss destination, prior-posted child mass, actual-treated vs pending mass; process-origin records retained even where cp_p_use owns air posting. For wash_treat record sulfuric-acid neutralization/separation route ID, wet influent kg, alkalinity/NaOH/contaminant assay, actual treated kg and sludge/effluent scope. | Read original contracts, serial-linked work orders, meters, scales, supplier invoices and treatment certificates; cross-check completeness and responsibility with operator/customer; retain unmeasured fields as gaps, no zero imputation. Mandatory derivation and reconciliation before delivery: Native conversion first; disjoint direct/shared assignment to B; apply stock/capital rules where relevant; expand products/actual treatment once, elementary B/Q only, dispatch ledger only. All protocols inherit calc rules. Apply stock_refrigerant paired balances; cp_p_use alone aggregates all responsible U/E/G air into ref_air, other protocols provide origin records without duplicate emission posting. Deliver the final row-specific native exchange quantity per declared reference flow only after this derivation and the mandatory row derivation, including all scope, original/historical Q and supplier-boundary conditions. Raw batch totals, attributed native exchanges and expanded supplier/carried vectors are distinct. Normalize each result once by its matching compatible Q; do not divide an already-normalized result again. Unknown quantities or Q<=0 retain burden and unresolved coverage; this output basis neither makes an unknown value zero nor creates another supplier expansion. | Item(s); s; kg; kWh; t km; lift; h; passenger km | Every event plus opening/closing reconciliation | Declared exact observation window and lifecycle phases; future estimates version-tagged | All assigned sites, customer operations and suppliers crossing this process boundary | per reference flow | Original timestamped records, calibration, supplier scope/reference and complete beneficiary/absence evidence; dispatch requires tickets, actual-treatment claims separately require completion proof R134a paired origin/air evidence; wastewater actual route/assays and sludge/effluent completion coverage; pending routes explicitly unresolved. |
| cp_p_use | p_use | Attributable operation | Serial-linked actual activity and responsibility ledger | Meter/asset IDs and timestamps, temperatures/tolerances/ambient/loading/door openings, kWh, fuel lot opening/receipts/returns/closing and prior posting, burned mass, actual exhaust carbon species, installed R134a charges/recovery/air R134a ledger-origin U/E/G, air-event/transfer IDs, paired mass/chemistry, gross issue/unused return/staged opening/closing, actual charge, U/E/G air and non-emitted dispatch/loss destination, prior-posted child mass, actual-treated vs pending mass; process-origin records retained even where cp_p_use owns air posting. Fuel carbon content and origin by lot, oxidation and capture by source, net measurement boundary, fossil share of net emissions and supporting evidence. | Read original contracts, serial-linked work orders, meters, scales, supplier invoices and treatment certificates; cross-check completeness and responsibility with operator/customer; retain unmeasured fields as gaps, no zero imputation. Mandatory derivation and reconciliation before delivery: Native conversion first; disjoint direct/shared assignment to B; apply stock/capital rules where relevant; expand products/actual treatment once, elementary B/Q only, dispatch ledger only. All protocols inherit calc rules. Apply stock_refrigerant paired balances; cp_p_use alone aggregates all responsible U/E/G air into ref_air, other protocols provide origin records without duplicate emission posting. Deliver the final row-specific native exchange quantity per declared reference flow only after this derivation and the mandatory row derivation, including all scope, original/historical Q and supplier-boundary conditions. Raw batch totals, attributed native exchanges and expanded supplier/carried vectors are distinct. Normalize each result once by its matching compatible Q; do not divide an already-normalized result again. Unknown quantities or Q<=0 retain burden and unresolved coverage; this output basis neither makes an unknown value zero nor creates another supplier expansion. Reconcile source-specific releases with the net total on the same boundary. | Item(s); s; kg; kWh; t km; lift; h; passenger km | Every event plus opening/closing reconciliation | Declared exact observation window and lifecycle phases; future estimates version-tagged | All assigned sites, customer operations and suppliers crossing this process boundary | per reference flow | Original timestamped records, calibration, supplier scope/reference and complete beneficiary/absence evidence; dispatch requires tickets, actual-treatment claims separately require completion proof |
| cp_p_end | p_end | Retirement and waste management | Serial-linked actual activity and responsibility ledger | Retirement/dispatch/treatment IDs, stream grade/chemistry/mass, generation/storage/opening/closing, responsible service cohorts, future scenario/version and actual replacement records, supplier residue coverage R134a ledger-origin U/E/G, air-event/transfer IDs, paired mass/chemistry, gross issue/unused return/staged opening/closing, actual charge, U/E/G air and non-emitted dispatch/loss destination, prior-posted child mass, actual-treated vs pending mass; process-origin records retained even where cp_p_use owns air posting. For scrap_treat record EAF route ID, accepted dry scrap grade/kg, moisture/contamination, supplier R basis, any actual yield conversion and slag/dust/effluent endpoints. | Read original contracts, serial-linked work orders, meters, scales, supplier invoices and treatment certificates; cross-check completeness and responsibility with operator/customer; retain unmeasured fields as gaps, no zero imputation. Mandatory derivation and reconciliation before delivery: Native conversion first; disjoint direct/shared assignment to B; apply stock/capital rules where relevant; expand products/actual treatment once, elementary B/Q only, dispatch ledger only. All protocols inherit calc rules. Apply stock_refrigerant paired balances; cp_p_use alone aggregates all responsible U/E/G air into ref_air, other protocols provide origin records without duplicate emission posting. Deliver the final row-specific native exchange quantity per declared reference flow only after this derivation and the mandatory row derivation, including all scope, original/historical Q and supplier-boundary conditions. Raw batch totals, attributed native exchanges and expanded supplier/carried vectors are distinct. Normalize each result once by its matching compatible Q; do not divide an already-normalized result again. Unknown quantities or Q<=0 retain burden and unresolved coverage; this output basis neither makes an unknown value zero nor creates another supplier expansion. | Item(s); s; kg; kWh; t km; lift; h; passenger km | Every event plus opening/closing reconciliation | Declared exact observation window and lifecycle phases; future estimates version-tagged | All assigned sites, customer operations and suppliers crossing this process boundary | per reference flow | Original timestamped records, calibration, supplier scope/reference and complete beneficiary/absence evidence; dispatch requires tickets, actual-treatment claims separately require completion proof R134a origin/air and dispatch-vs-treated proof; EAF accepted-scrap reference and slag/dust/effluent downstream coverage, or exact gaps. |
| cp_p_admin | p_admin | Depot and administration | Serial-linked actual activity and responsibility ledger | Promised duty IDs, asset assignments/substitutions, actual qualification/failure timestamps, UTC window, meters, original depot N0/f/C, all shared beneficiaries/idle, cloud native h and trip passenger km | Read original contracts, serial-linked work orders, meters, scales, supplier invoices and treatment certificates; cross-check completeness and responsibility with operator/customer; retain unmeasured fields as gaps, no zero imputation. Mandatory derivation and reconciliation before delivery: Native conversion first; disjoint direct/shared assignment to B; apply stock/capital rules where relevant; expand products/actual treatment once, elementary B/Q only, dispatch ledger only. All protocols inherit calc rules. Deliver the final row-specific native exchange quantity per declared reference flow only after this derivation and the mandatory row derivation, including all scope, original/historical Q and supplier-boundary conditions. Raw batch totals, attributed native exchanges and expanded supplier/carried vectors are distinct. Normalize each result once by its matching compatible Q; do not divide an already-normalized result again. Unknown quantities or Q<=0 retain burden and unresolved coverage; this output basis neither makes an unknown value zero nor creates another supplier expansion. | Item(s); s; kg; kWh; t km; lift; h; passenger km | Every event plus opening/closing reconciliation | Declared exact observation window and lifecycle phases; future estimates version-tagged | All assigned sites, customer operations and suppliers crossing this process boundary | per reference flow | Original timestamped records, calibration, supplier scope/reference and complete beneficiary/absence evidence; dispatch requires tickets, actual-treatment claims separately require completion proof |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| service_q | reference_output; cp_p_admin | Within each promised duty union the qualified linked-asset intervals, clip to observation window and sum elapsed seconds/86400=Q. Check physical-asset assignment conflicts across duties. A replacement A available0–14h and B available12–30h for one duty yields30/24=1.25 packages, not32/24; two independent duties require independent actual capacity. Q<=0 or missing blocks normalization; failed/idle burdens persist. | Duty, asset, qualifier and timestamps | Q in qualified24h packages | ghg-product-2011 |
| stock_refrigerant | ref_supply; ref_air; cp_p_service; cp_p_use; cp_p_end | Per chemistry, U includes unused cylinder and issued-but-uninstalled substock; E is installed equipment charge; G is recovered gas. Keep physical mass and prior-posting state separately. Gross_issue and unused_return are internal U substock events, not E charge. Actual C_U_E=gross_issue-unused_return-(staged_close-staged_open)-staged_air-staged_nonemitted_dispatch; staged air/dispatch are included once in U_air/U_dispatch below. Other unused external transfers use separate paired IDs and are not C_U_E. U_close=U_open+new_receipts+unused_external_in-C_U_E-unused_external_out-U_air-U_dispatch. E_close=E_open+C_U_E+direct_external_charge+G_reuse+charged_equipment_in-E_to_G-E_air-charged_equipment_out-E_dispatch. G_close=G_open+E_to_G+recovered_external_in-G_reuse-recovered_external_out-G_air-G_dispatch. Every U->E, E->G and G->E transfer has one shared event ID, identical mass/chemistry and paired postings; charged-equipment transfers preserve actual charge and prior-burden state. U_air/E_air/G_air are independently evidenced actual air releases; U_dispatch/E_dispatch/G_dispatch are disjoint measured non-emitted irreversible dispatch/discard to the exact external waste route. Other non-emitted stock loss needs its actual identified destination ledger/card; unknown fate remains unresolved, never air. Subtract evidenced air and non-emitted dispatch separately before reporting unexplained residuals. ref_air in p_use, owned by cp_p_use, posts all responsible U_air+E_air+G_air exactly once after any direct/shared attribution; source U/E/G records collected by cp_p_service/cp_p_end are cross-references, not second emission postings. Supplier-contained releases remain excluded from this direct-air owner. ref_supply in p_service posts only previously unposted actual C_U_E child mass, previously unposted direct_external_charge and previously unposted U_air/U_dispatch or other identified irreversible U loss/discard, once. Any prior-posted portion bypasses new upstream supply; remaining unposted unused mass follows transfers. Previously posted installed/recovered gas, recovery/reuse and charged-equipment transfers are not new manufacture. | Three stock ledgers, charge/transfer events and posting state | Native supply B, independent air B and unresolved residual separately |  |
| fuel_carbon | diesel; co2; methane; co; cp_p_use | Lot balance opening+receipts=closing+burned+unused returned/transferred+irreversible loss/discard. Track posted/unposted state separately from mass; manufacture only newly posted supply, not repeated on burn. Net unused returns deducted once, no additional output credit. CO2=carbon actually oxidized to CO2*44/12 minus captured kgCO2 where not already net measured; kgC capture converts44/12 first. Reconcile fuel carbon with CO2, CH4, CO, other carbon exhaust/residuals and capture. Complete oxidation requires evidence and cannot coexist silently with additional carbon exhaust. Measured net exhaust receives no second capture subtraction. For the fossil CO2 row, use only net fossil emissions. In a carbon balance convert fossil carbon actually oxidized to CO2 and deduct corresponding capture once. Use a net fossil measurement or factor directly. For mixed exhaust multiply total net CO2 mass by the evidenced fossil fraction of net emitted CO2 (0 to 1) and report biogenic CO2 separately. Do not substitute the fuel blend ratio, deduct capture again or repeat allocation. | Fuel lots, oxidized carbon, measured exhaust and capture | Separate supply, burn and atomic direct emissions |  |
| phase_example | p_asset; p_admin | Synthetic only: original N0=2items, historic posting0.8item leaves fraction f=0.6. Revised phase capacity from2assets*300remaining days=600asset-days; beneficiary d=2assets*45days=90asset-days gives B=2*0.6*90/600=0.18item. Other beneficiaries360 and idle/failure150asset-days sum600; total phase postings1.2item, residual0. No subtraction of historical0.8 from this1.2 again. With supplier original R=2items use0.18/2*V; then for this beneficiary Q=90 qualified packages divide90 once. For original depot-area supplier use full original area reference, never target attributed area. | N0, historic postings, measured remaining asset count and days | Conserved native B; separately expanded I |  |
| stock_example | Refrigerant child lots | Synthetic R134a only, not empirical defaults: U_open=0, unposted receipt12kg; gross_issue5kg, unused_return1kg, staged_open=staged_close=0 and no staged loss give paired U->E charge4kg, not5kg. Independently evidenced U_air0.2kg and irreversible non-emitted U_dispatch0.3kg give U_close=12-4-0.2-0.3=7.5kg unposted. E_open2kg prior-posted, direct_external_charge1kg unposted, paired G->E reuse1.5kg prior-posted and charged_equipment_in0.8kg prior-posted give E inputs9.3kg; paired E->G recovery2kg, E_air0.4kg, charged_equipment_out0.6kg and E_dispatch0.3kg leave E_close6kg. G_open1kg prior-posted+paired recovery2kg+recovered_external_in0.5kg prior-posted, minus paired reuse1.5kg, G_air0.1kg, recovered_external_out0.3kg and G_dispatch0.4kg leave G_close1.2kg. Combined physical opening+external inputs17.3kg=closing14.7kg+external non-emitted transfers/dispatch1.9kg+air0.7kg; all internal paired transfers cancel. Newly posted upstream supply=4+0.2+0.3+1=5.5kg once; ref_air=0.2+0.4+0.1=0.7kg once. For Q=7 packages direct air=0.1kg/package; supplier supply vector=(5.5/R)*V, then divide7 once. Waste dispatch U0.3+E0.3+G0.4=1kg is a ledger, not all actual treatment: completion evidence for U0.3+E0.3 gives actual R134a reclamation0.6kg; remaining G0.4 is pending, scenario-tagged only and replaced by actual when known. Recovered_external_out0.3 and charged_equipment_out0.6 are reusable transfers, not treatment dispatch or new supply. No unexplained residual is converted to air. | Mass and prior posting events | Supply/installed/recovered conservation |  |
| typed_sum | All process cards | Use pre-Q supplier expansion: I_total=sum_purchased(Bj/Rj)*Vj + sum_actual_treatment(Bt/Rt)*Vt + sum_direct(Bk*ek) + inherited_total. Purchased and treatment scopes disjoint; finite R>0 and unit-compatible native B required. Direct elementary flows ek retain compartment and are not supplier-expanded; waste dispatch ledger and reference output excluded. I_per_package=I_total/Q. Inherited_total is an unnormalized attributable expanded vector divided by Q here; inherited already-normalized compatible vectors are added after this division on their same package basis, without a second division. Unknown basis is unresolved. Pending treatment scenario is separately tagged and replaces/gets replaced by actual; no duplicate dispatch expansion. No I is fed back as native B. | Disjoint native products/treatment, direct elementary quantities, inherited vector basis, Q | Typed environmental inventory per qualified package | ghg-product-2011 |
| qa_matched_records | Inventory rows with QA intervals | Divide verified qualifying output by that same positive output to check that the normalized reference equals 1. For each other screened row r, form H_r from at least two verified observations independent of the value under test. Match service profile, process, technology, location, time window, load, material state and allocation boundary. Convert each observation once to the row unit per reference flow using its own positive denominator. Keep record IDs, denominators and versions. Investigate values outside the observed minimum and maximum without clipping or replacing measurements. Insufficient or incompatible observations leave the interval undetermined. Never impute a zero or a default quantity from this screen. | Independent comparable records and qualified output | Row-specific bounds or undetermined status |  |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_identity | All selected rows | Resolve actual flow UUID/type and property/unit chain before claiming verified identity; blank candidates remain explicitly unresolved, including reference output. Official item support does not verify time or service identity. | Actual official response and receipt; supplier reference mapping |
| dq_coverage | Functional strata and all processes | Document occurrence/absence and all unlisted exchanges, supplier contained scope, customer-supplied operation, tank previous cargo/contaminants, residual waste and future obligations. Missing evidence blocks full-lifecycle claims; no numerical report defaults. | Contracts, cargo/cleanliness certificates, work orders and supplier coverage matrix |
| dq_measurement | Q and native quantities | Finite quantities and complete driver population; timestamps/meters/scales reconciled; missing positive Q cannot become zero-burden result. Each supplier has configuration-compatible positive R and stated geographic/temporal/technology coverage. | Calibration, assignment conflicts audit, phase/stock reconciliation and uncertainty register |

## 9. Validation Rules


| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| v_reference | Service definition | Require all qualifiers, coherent functional stratum, Q>0 finite and duty/asset assignment audit with no double availability. Reference output normalizes to1 package; TEU/mass/distance/time conversions need actual dimensional bases. |  |
| v_conservation | Inventory | Check native stock, phase remaining fraction/capacity, all beneficiaries and idle, supplier R>0, carbon and refrigerant three-ledger conservation, direct/share ownership once, expansion once, Q once. Distinguish performed/skipped/manual-review checks and errors; unsupported algebra is not a pass. |  |
| v_complete | Claims and sources | Reject full-service/full-lifecycle completeness while customer operation, UUID identities, alternative configurations, cargo contaminants, actual treatment or future obligation evidence remains unavailable. All-impact LCA characterization requires independent method/coverage, not the GHG source alone. Verify EN/ZH parsed fields and actual meaning; publication and methodology approval remain separate. | ghg-product-2011 |
| verify_fossil_origin | co2 | Keep fossil CO2 unresolved if provenance is missing. Reject posting an undifferentiated total as wholly fossil. | ghg-product-2011 |

## 10. Published Dataset Profile


| Field | Value |
| --- | --- |
| dataset_role | Configuration-specific intermodal-container rental service inventory |
| downstream_use | secondary_dataset; background_dataset |
| allowed_use | Matching qualified rental availability stratum with explicit scope and inventory completeness |
| excluded_use | Unqualified cross-TEU/dry-reefer-tank equivalence; cargo transport footprint; accommodation rental; legal compliance or all-impact approval inferred from GHG method |
| required_metadata | All required qualifiers, Q lineage, unit conversions, physical asset/duty assignment, lifecycle mode, original supplier R/V scope, phase/lot prior postings, operator responsibilities and treatment/scenario versions |
| required_quality_disclosure | Identity gaps; uncovered configurations and unlisted flows; operation/cargo residue uncertainty; performed/skipped checks; source age/scope; partial lifecycle or prospective obligations; characterization limits |
| update_trigger | Changed configuration, contract quality, duty/assets, energy/refrigerant, supplier coverage, phase life, prior postings, cargo/cleaning or actual retirement evidence |

## 11. Data Sources


| Source id | Type | Reference | Used for |
| --- | --- | --- | --- |
| unsd-cpc3-2025 | official_guidance | UNSD CPC Ver.3.0 Explanatory Notes,30June2025, PDF397–399. https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf | Original73117 parent/leaf and73129 exclusions; classification only, not LCA accounting |
| ec-reefer-2020 | literature | VITO, Wuppertal Institute, Armines, Viegand Maagoe. Preparatory study on Refrigerated Containers, Task1and2 report, June2020. https://circabc.europa.eu/d/a/workspace/SpacesStore/8d75ce4c-4ff9-4a36-b059-17826a763d61/Refrigerated%20Containers%20Prep%20Study_Task%201%20-%20%20and%20alternative%20policy%20options_report%20_2020-06_v1.1%20FINAL.pdf | PDF15–16,80–82,93–95,101–102: thermal scope, separate box/cooling lifecycle, repairs and actual-use energy determinants. Preliminary historical scope/market report; no full environmental assessment/current law, no numeric defaults or universal dry/tank evidence. |
| ghg-product-2011 | standard | WRI/WBCSD. Product Life Cycle Accounting and Reporting Standard(2011), PDF30,32–33,42,46,68,71. https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf | Service magnitude/duration/quality, process mapping, use/repair/end-of-life and allocation principles. GHG method only; authored container availability/stock/phase equations and synthetic examples are accounting choices, not source-mandated formulas or empirical defaults. |
