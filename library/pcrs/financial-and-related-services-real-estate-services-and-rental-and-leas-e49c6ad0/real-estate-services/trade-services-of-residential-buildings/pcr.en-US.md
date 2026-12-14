---
pcr_id: pcr.financial-and-related-services-real-estate-services-and-rental-and-leas-e49c6ad0.real-estate-services.trade-services-of-residential-buildings
language: en-US
status: candidate
content_maturity: authored_methodology
translation_status: canonical
sync_with: pcr.zh-CN.md
---

# Own-account trade of residential buildings

## 1. Scope and Applicability

This PCR covers the own-account sale of residential buildings and their associated land when the seller treats them as trading stock: houses, whole multiple-dwelling buildings, and separately transferred apartments or condominiums, whether freehold or leasehold. It covers new stock and existing stock, with or without pre-sale refurbishment, across sellers and brands. A transfer must actually deliver the declared property interest and possession/usable access, not merely an advertisement, reservation, deposit or signed agreement. The classification includes the building and associated land; the inventory therefore cannot be reduced to office administration. [unsd-cpc3-2025]

Exclude disposal of the seller's fixed assets, vacant land, time-share property, own-account rental, financial leasing, and standalone fee/contract brokerage, appraisal or property management. A broker's invoice can be a purchased input, but its commission is not this reference product. Construction is an upstream input when it creates trading stock; this does not reclassify all construction as property trading. [unsd-cpc3-2025]

Separate results by new versus existing building, house versus whole block versus individual dwelling, freehold versus leasehold, geographic/legal regime, declared area convention and size/quality class. Record all functions and shared amenities. A whole block transferred as one object is one block, not simultaneously one block plus each flat. Materially different strata must not be presented as interchangeable transactions. This is a transfer-cycle partial inventory with a declared upstream start and continuing seller obligations. It is not a lifetime housing-service functional unit or a claim of conformity with RICS whole-life assessment. GHG Protocol and RICS support only their stated carbon-method roles; all-impact characterization requires independently suitable datasets and methods.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.financial-and-related-services-real-estate-services-and-rental-and-leas-e49c6ad0.real-estate-services.trade-services-of-residential-buildings |
| classification_refs | CPC 3.0 72121; exact scope correspondence. Mapping acceptance is governed separately by the canonical classification mapping and its recorded decision; it is not methodology approval. |
| covered_products | Own-account completed sale of residential trading-stock property objects with associated land or land interest; houses, multiple-dwelling buildings, apartments and condominiums; freehold and leasehold; new and existing |
| excluded_products | Fixed-asset disposals; vacant land; time-share property; rental; standalone intermediary, appraisal or management service; finance |
| representative_product | One successfully conveyed residential property object with its specified land interest and handover quality |
| production_route | Trading-stock acquisition or development; holding and any preparation; marketing and sale; conveyance and handover; discharge of included obligations |
| market_state | Identified residential property and transferable rights delivered to the purchaser; state, size, rights, occupancy and restrictions declared |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Deliver one declared residential property object and associated land interest from the seller's trading stock to its purchaser, including attributable preparation, conveyance and included seller obligations |
| How much | One completed property-object transfer of the declared stratum; physical area and number of dwellings accompany the count but do not replace it |
| How well | The declared legal interest, building condition, usable access/possession, habitability/completion acceptance and defects/responsibility schedule have been delivered and evidenced; no universal jurisdictional legal standard is asserted |
| How long or cycle | One complete seller transfer cycle from stock entry through effective conveyance AND physical handover, whichever is later, followed by the declared continuing-obligation horizon; report actual timestamps and durations, not an assumed dwelling lifetime |
| reference_flow_link | residential_transfer |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Completed own-account residential property transfer |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | Item(s) |
| Required qualifiers | new/existing and inherited-boundary treatment; house/whole block/individual dwelling; physical property identifier; seller trading-stock evidence; purchaser interest and freehold/leasehold terms including remaining term; location/legal regime; gross/net/private/common area convention and measured areas; dwellings and shared amenities; condition/acceptance/occupancy; conveyance and handover endpoints; stock-entry date and holding duration; cohort and observation window; Q and reversals; supplier references and module coverage; continuing responsibility scope; horizon and actual/modelled split |

Declare every required qualifier in the data package. The count-property chain establishes counting only; it does not verify the unresolved service-flow identity or establish equivalence with m2, m2-year, currency, or housing-service years. Q is the positive number of unique completed property-object transfers in a homogeneous declared cohort, reconciled to the transfer register under cp_transfer. One multi-property contract can contain several separately identified objects; do not count both contract and objects.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| reference_count | reference product | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` | Item(s) | Q counts unique completed objects after both transfer and handover. Failed, reserved, pending and fully rescinded transfers are not completed outputs. Partial rights/objects require a separate declared stratum and exact interest fraction, never a fractional success inferred from price. |
| physical_area | property_stock; land_occupation; office_building | Area and area-time, identity unresolved | m2; m2-year | Retain measured building area and associated plot/common-interest geometry separately. Area conversions require actual area definitions and measured denominators; sale price, rent and asset value cannot be converted into physical area or building mass. |
| time_basis | all inventory rows | Elapsed time | h; year | Record timezone and intervals [start,end); seconds/3600 gives h. Use actual calendar boundaries and leap days. For land occupation, split by calendar year and sum occupied m2 times occupied days divided by 365 or 366 of that year. Do not confuse a period inventory with the complete transfer cycle. |
| stage_owner | all inventory rows | Native supplier reference and row property | row native unit | Raw quantity -> native conversion -> disjoint attribution -> B -> B/Q once. Already attributed direct quantities bypass the share. Supplier-vector expansion is after Q: I=(B/Q)/R times V, with R positive and compatible with native B. Never put expanded I back into B. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Each property enters identified trading stock as newly created building or as an existing building with its retained state and history explicitly recorded; attached land/rights and prior commitments identified |
| starting_condition_role | Separates the physical property-input boundary from the seller's incremental trading activity and permits conserved upstream linking without recreating manufacture at every resale |
| product_classification_scope | Own-account residential trading-stock sales including associated land, new/existing, whole building/individual dwelling and freehold/leasehold |
| recursive_input_rule | A prior property-trade dataset is linked once at its declared native object reference; do not recursively rebuild all earlier trades. Match object, historical modules and input/output cancellation in an integrated property chain. Transfer of a title alone is not a new manufacture event. |
| upstream_dataset_requirement | New building: verified construction/material/site-work supplier inventory through stock-entry gate. Existing building: documented retained-start physical condition, prior manufacture exclusion or separately conserved inherited ledger, plus all current works/holding impacts. All purchased services/assets require native reference R, scope and overlap map. |
| disclosure | Publish transfer-cycle result, historical manufacture treatment and unmeasured history separately; identify land/site works, inventory cutoffs, supplier modules, cohort allocation, WIP, reversals and continuing obligations. A retained-start result cannot be advertised as a complete cradle-to-grave building footprint. |

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| physical_property | property_stock | Include the actual building and associated land. New stock carries its attributable upstream production and site-preparation inventory once, including enabling works and relevant demolition. A supplier whole-building vector must be matched to its ORIGINAL area/object reference before allocating a dwelling/common share; never divide a whole-building vector by only the sold dwelling's area. | rics-wlca-2024; ghg-product-2011 |
| retained_start | property_stock | Existing retained elements do not undergo new manufacture merely because title is resold. For a declared retained-start transfer-cycle inventory, exclude prior manufacture from the incremental result, record the physical stock and explicit historical exclusion, and include all current refurbishment, strip-out, holding, maintenance and waste. RICS retained-element treatment is a refurbishment carbon-method analogy, not a resale-specific legal rule. If study scope requires inherited manufacture, attach a separately identified conserved historical vector once with provenance and prior allocation; unknown history is a gap, not a measured zero. Do not sum repeated transferred historical vectors as new production. | rics-wlca-2024 |
| holding_and_works | preparation | Include stock holding before handover, vacancy/security/climate protection, cleaning, actual repairs/refurbishment, physical land occupation and any actual land transformation/site works. Verify absence for conditional rows; extend the inventory with one specific row per actual unlisted exchange. Purchased works include their component manufacture, installation, transport and waste only once. | rics-wlca-2024; ghg-product-2011 |
| delivery_and_obligations | conveyance; obligations | Include selling/inspection/conveyance inputs, attributable incremental viewing/handover travel, IT and office assets, and seller-retained defect correction/maintenance/disposal obligations over the declared horizon. Buyers' independent occupancy energy, later discretionary refurbishment and eventual building demolition are outside this transfer-cycle result unless contractually retained by the seller; disclose these downstream stages, rather than calling the result complete housing life cycle. Warranty modelled future work must be separate from observed work and replaced by actuals without double posting. | ghg-product-2011 |
| losses_and_overlap | all inventory rows | Include failed, cancelled and rescinded work and idle capacity in reconciled activity pools. Carry unsold property and its attributable work as WIP with opening/closing ledgers; do not erase it or charge a full acquisition to each period. No price-flow environmental exchange. No invented avoided-construction/recycling credit; preserve supplier module D separately from included burdens. | ghg-product-2011; rics-wlca-2024 |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| property_provision | Identify and provision residential trading stock | required | Every property object | Actual property and land upstream boundary | Q completed property-object transfers |
| preparation | Hold and prepare property before handover | required | Holding always assessed; works conditional on actual occurrence | Current physical operations and refurbishment | Q completed property-object transfers |
| conveyance | Sell, convey and hand over property | required | Every completed or attempted sale | Transaction activities and reference output | Q completed property-object transfers |
| obligations | Discharge continuing seller responsibility | conditional | Contractual or otherwise evidenced retained responsibility exists | Complete-cycle responsibility, observed and modelled separately | Q originating completed property-object transfers |
| capital_support | Provide shared office and equipment capacity | required | Every provider; supplier-contained support separated | Capital manufacture/maintenance/end of life attributable to trading | Q completed property-object transfers |

Rows below are minimum atomic candidates, not a license to omit unlisted real flows. Separate each actual fuel, material, refrigerant, waste and elementary emission into its own card when present. A supplier service card represents one specified contracted function and can contain its internally supplied components; its boundary map prevents duplicating those components as direct rows. Conditional absence requires a signed work/meter/service inventory, not a blank cell. All rows use final B/Q per reference flow unless the reference output is fixed. B is the attributable native quantity for the reconciled complete cohort; calculations are authored accounting identities, not source-mandated numerical factors.

### Process: Identify and provision residential trading stock (`property_provision`)

#### Inputs

##### Product flows

###### Residential property object at stock entry (`property_stock`)

Mandatory quantity derivation: Measured native building-equivalent area B in m2 divided by Q; new-stock supplier production or declared existing retained-start vector; apply supplier_expand. If supplier V is per original object, convert its original R to m2 using that original object's measured compatible area before expansion, not the attributed sold area.

Original collection and normalization context: per reference flow


This residential property object at stock entry exchange crosses the declared process boundary. Retain the specific object, activity or measured dispatch and its linked collection evidence.

- Selected flow: Residential property object at stock entry
- Flow property / unit: Area / m2
- Amount rule: Derived exchange quantity per reference flow
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_property`
- Sources: `rics-wlca-2024`

##### Waste flows

##### Elementary flows

###### Occupation, urban land (`land_occupation`)

Mandatory quantity derivation: Measured disjoint plot share times actual holding interval under time_basis; B/Q. Only current foreground occupation absent from supplier scope.

Original collection and normalization context: per reference flow


This occupation, urban land exchange crosses the declared process boundary. Retain the specific object, activity or measured dispatch and its linked collection evidence.

- Selected flow: Occupation, urban land
- Flow property / unit: Area-time / m2-year
- Amount rule: Derived exchange quantity per reference flow
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_property`
- Sources: `rics-wlca-2024`

###### Transformation, from cropland (`land_transformation_from`)

Mandatory quantity derivation: Conditional actual conversion FROM cropland for the identified development; measured B/Q, paired with land_transformation_to; add distinct origin rows for other actual land classes.

Original collection and normalization context: per reference flow


This transformation, from cropland exchange crosses the declared process boundary. Retain the specific object, activity or measured dispatch and its linked collection evidence.

- Selected flow: Transformation, from cropland
- Flow property / unit: Area / m2
- Amount rule: Derived exchange quantity per reference flow
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_property`
- Sources: `rics-wlca-2024`

#### Outputs

##### Product flows

##### Waste flows

##### Elementary flows

###### Transformation, to urban land (`land_transformation_to`)

Mandatory quantity derivation: Conditional actual conversion TO urban land; same measured area as its disjoint origin rows, B/Q; do not repeat supplier site works.

Original collection and normalization context: per reference flow


This transformation, to urban land exchange crosses the declared process boundary. Retain the specific object, activity or measured dispatch and its linked collection evidence.

- Selected flow: Transformation, to urban land
- Flow property / unit: Area / m2
- Amount rule: Derived exchange quantity per reference flow
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_property`
- Sources: `rics-wlca-2024`

### Process: Hold and prepare property (`preparation`)

#### Inputs

##### Product flows

###### Alternating current (`holding_electricity`)

Mandatory quantity derivation: Stock holding/works electricity net of supplier-contained demand; convert metered kWh times 3.6 to native MJ, attribute once then B/Q.

Original collection and normalization context: per reference flow


This alternating current exchange crosses the declared process boundary. Retain the specific object, activity or measured dispatch and its linked collection evidence.

- Selected flow: Electricity, alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` / MJ
- Amount rule: Derived exchange quantity per reference flow
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_holding_utilities`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_holding_electricity)
  - Upper: max(H_holding_electricity)
  - Unit: MJ
  - Basis: Per reference flow, independently screened by qa_matched_records for holding_electricity
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Tap water (`holding_water`)

Mandatory quantity derivation: Metered water for holding, cleaning and works outside supplier scope; native B/Q.

Original collection and normalization context: per reference flow


This tap water exchange crosses the declared process boundary. Retain the specific object, activity or measured dispatch and its linked collection evidence.

- Selected flow: Tap water
- Flow property / unit: Volume / m3
- Amount rule: Derived exchange quantity per reference flow
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_holding_utilities`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_holding_water)
  - Upper: max(H_holding_water)
  - Unit: m3
  - Basis: Per reference flow, independently screened by qa_matched_records for holding_water
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Residential building refurbishment service (`refurbishment_service`)

Mandatory quantity derivation: Conditional one specified works package with measured bill of quantities and native supplier reference; B/Q; expand once and exclude contained materials, equipment, energy and waste from direct rows.

Original collection and normalization context: per reference flow


This residential building refurbishment service exchange crosses the declared process boundary. Retain the specific object, activity or measured dispatch and its linked collection evidence.

- Selected flow: Residential building refurbishment service
- Flow property / unit: Number of items / Item(s)
- Amount rule: Derived exchange quantity per reference flow
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_works`
- Sources: `rics-wlca-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_refurbishment_service)
  - Upper: max(H_refurbishment_service)
  - Unit: Item(s)
  - Basis: Per reference flow, independently screened by qa_matched_records for refurbishment_service
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Residential property security patrol service (`security_service`)

Mandatory quantity derivation: Conditional documented patrol hours attributable to stock holding; B/Q with native supplier reference.

Original collection and normalization context: per reference flow


This residential property security patrol service exchange crosses the declared process boundary. Retain the specific object, activity or measured dispatch and its linked collection evidence.

- Selected flow: Residential property security patrol service
- Flow property / unit: Time / h
- Amount rule: Derived exchange quantity per reference flow
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_works`
- Sources: `ghg-product-2011`

###### Residential building preventive maintenance service (`maintenance_service`)

Mandatory quantity derivation: Conditional measured work hours and specified task/equipment coverage; B/Q, excluding included refurbishment and obligations.

Original collection and normalization context: per reference flow


This residential building preventive maintenance service exchange crosses the declared process boundary. Retain the specific object, activity or measured dispatch and its linked collection evidence.

- Selected flow: Residential building preventive maintenance service
- Flow property / unit: Time / h
- Amount rule: Derived exchange quantity per reference flow
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_works`
- Sources: `rics-wlca-2024`

##### Waste flows

##### Elementary flows

#### Outputs

##### Product flows

##### Waste flows

###### Wastewater from building cleaning (`wastewater`)

Mandatory quantity derivation: Measured dispatched wastewater B/Q; cp_preparation_waste stock reconciliation does not apply a second correction. Treatment expanded by its assigned downstream owner once.

Original collection and normalization context: per reference flow


This wastewater from building cleaning exchange crosses the declared process boundary. Retain the specific object, activity or measured dispatch and its linked collection evidence.

- Selected flow: Wastewater from building cleaning
- Flow property / unit: Volume / m3
- Amount rule: Derived exchange quantity per reference flow
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_preparation_waste`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_wastewater)
  - Upper: max(H_wastewater)
  - Unit: m3
  - Basis: Per reference flow, independently screened by qa_matched_records for wastewater
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Concrete demolition waste (`concrete_waste`)

Mandatory quantity derivation: Conditional weighed concrete dispatched from strip-out or repair B/Q; not full building demolition without occurrence; no repeated supplier-contained waste.

Original collection and normalization context: per reference flow


This concrete demolition waste exchange crosses the declared process boundary. Retain the specific object, activity or measured dispatch and its linked collection evidence.

- Selected flow: Concrete demolition waste
- Flow property / unit: Mass / kg
- Amount rule: Derived exchange quantity per reference flow
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_preparation_waste`
- Sources: `rics-wlca-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_concrete_waste)
  - Upper: max(H_concrete_waste)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for concrete_waste
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

##### Elementary flows

### Process: Sell, convey and hand over property (`conveyance`)

#### Inputs

##### Product flows

###### Residential property conveyancing service (`conveyancing_service`)

Mandatory quantity derivation: Actual specified conveyancing cases including attributable failed/reversed work; native B/Q, not sale price or legal fee converted to count.

Original collection and normalization context: per reference flow


This residential property conveyancing service exchange crosses the declared process boundary. Retain the specific object, activity or measured dispatch and its linked collection evidence.

- Selected flow: Residential property conveyancing service
- Flow property / unit: Number of items / Item(s)
- Amount rule: Derived exchange quantity per reference flow
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_transaction`
- Sources: `ghg-product-2011`

###### Residential property sale brokerage service (`broker_service`)

Mandatory quantity derivation: Conditional purchased brokerage case quantity with actual supplier reference and boundary; B/Q. Own-account output is not this purchased brokerage input.

Original collection and normalization context: per reference flow


This residential property sale brokerage service exchange crosses the declared process boundary. Retain the specific object, activity or measured dispatch and its linked collection evidence.

- Selected flow: Residential property sale brokerage service
- Flow property / unit: Number of items / Item(s)
- Amount rule: Derived exchange quantity per reference flow
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_transaction`
- Sources: `unsd-cpc3-2025`; `ghg-product-2011`

###### Residential building condition inspection service (`inspection_service`)

Mandatory quantity derivation: Conditional actual inspection count and object coverage; B/Q, including failed attempt work allocated to its originating cohort.

Original collection and normalization context: per reference flow


This residential building condition inspection service exchange crosses the declared process boundary. Retain the specific object, activity or measured dispatch and its linked collection evidence.

- Selected flow: Residential building condition inspection service
- Flow property / unit: Number of items / Item(s)
- Amount rule: Derived exchange quantity per reference flow
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_transaction`
- Sources: `ghg-product-2011`

###### Alternating current (`transaction_electricity`)

Mandatory quantity derivation: Measured office/showing electricity not in purchased service vectors; kWh times 3.6, share once then B/Q.

Original collection and normalization context: per reference flow


This alternating current exchange crosses the declared process boundary. Retain the specific object, activity or measured dispatch and its linked collection evidence.

- Selected flow: Electricity, alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` / MJ
- Amount rule: Derived exchange quantity per reference flow
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_transaction_utilities`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_transaction_electricity)
  - Upper: max(H_transaction_electricity)
  - Unit: MJ
  - Basis: Per reference flow, independently screened by qa_matched_records for transaction_electricity
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Property transaction server hosting service (`cloud_service`)

Mandatory quantity derivation: Conditional metered reserved server-instance hours at declared configuration, including idle provisioned hours; use actual native service reference, B/Q; do not count supplier electricity or hardware again.

Original collection and normalization context: per reference flow


This property transaction server hosting service exchange crosses the declared process boundary. Retain the specific object, activity or measured dispatch and its linked collection evidence.

- Selected flow: Property transaction server hosting service
- Flow property / unit: Time / h
- Amount rule: Derived exchange quantity per reference flow
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_transaction`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_cloud_service)
  - Upper: max(H_cloud_service)
  - Unit: h
  - Basis: Per reference flow, independently screened by qa_matched_records for cloud_service
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Passenger car travel service (`passenger_travel`)

Mandatory quantity derivation: Conditional necessary incremental seller/buyer viewing or handover travel; trip distance times attributable passengers and purpose share once; B/Q. Vehicle-km supplier requires documented occupancy conversion; unrelated commuting/independent travel excluded with reason.

Original collection and normalization context: per reference flow


This passenger car travel service exchange crosses the declared process boundary. Retain the specific object, activity or measured dispatch and its linked collection evidence.

- Selected flow: Passenger car travel service
- Flow property / unit: Passenger-distance / person-km
- Amount rule: Derived exchange quantity per reference flow
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_travel`
- Sources: `ghg-product-2011`

###### Uncoated office printing paper (`office_paper`)

Mandatory quantity derivation: Use paper_consumption to separate document use U and irreversible unused damage L. Fresh B contains attributable unposted U+L; posted children carry H. Normalize and expand fresh B once, add H/Q once, and keep waste dispatch/treatment independent.

Original collection and normalization context: per reference flow


This uncoated office printing paper exchange crosses the declared process boundary. Retain the specific object, activity or measured dispatch and its linked collection evidence.

- Selected flow: Uncoated office printing paper
- Flow property / unit: Mass / kg
- Amount rule: Derived exchange quantity per reference flow
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_transaction`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_office_paper)
  - Upper: max(H_office_paper)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for office_paper
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

##### Waste flows

##### Elementary flows

#### Outputs

##### Product flows

###### Completed own-account residential property transfer (`residential_transfer`)

Mandatory quantity derivation: 1 Item(s)

Original collection and normalization context: per reference flow


This completed own-account residential property transfer exchange crosses the declared output boundary. Retain the specific object, activity or measured dispatch and its linked collection evidence.

- Selected flow: Completed own-account residential property transfer
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: 1 Item(s)
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_transfer`
- Sources: `unsd-cpc3-2025`; `ghg-product-2011`

##### Waste flows

###### Waste office printing paper (`paper_waste`)

Mandatory quantity derivation: Conditional measured dispatch B/Q; production consumption and dispatch need not coincide in the same window; treatment assigned once.

Original collection and normalization context: per reference flow


This waste office printing paper exchange crosses the declared process boundary. Retain the specific object, activity or measured dispatch and its linked collection evidence.

- Selected flow: Waste office printing paper
- Flow property / unit: Mass / kg
- Amount rule: Derived exchange quantity per reference flow
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_transaction_waste`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_paper_waste)
  - Upper: max(H_paper_waste)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for paper_waste
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

##### Elementary flows

### Process: Discharge continuing seller responsibility (`obligations`)

#### Inputs

##### Product flows

###### Residential building defect repair service (`defect_repair`)

Mandatory quantity derivation: Conditional seller-responsibility repair hours over evidenced horizon, observed plus nonoverlapping future model B/Q; replace forecast with actual, never add both.

Original collection and normalization context: per reference flow


This residential building defect repair service exchange crosses the declared process boundary. Retain the specific object, activity or measured dispatch and its linked collection evidence.

- Selected flow: Residential building defect repair service
- Flow property / unit: Time / h
- Amount rule: Derived exchange quantity per reference flow
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_obligations`
- Sources: `rics-wlca-2024`; `ghg-product-2011`

##### Waste flows

##### Elementary flows

#### Outputs

##### Product flows

##### Waste flows

##### Elementary flows

### Process: Shared capital capacity (`capital_support`)

#### Inputs

##### Product flows

###### Office building (`office_building`)

Mandatory quantity derivation: Use capital_remaining to derive target fraction f_target from fixed phase-opening F_p/C_p and actual consumed capacity with its disjoint target assignment; B=A0*f_target is already attributed original office building-equivalent area, then divide by Q once; bypass another native_attribution share; original whole-building supplier R is its original total area, not the attributable office or sold-property area.

Original collection and normalization context: per reference flow


This office building exchange crosses the declared process boundary. Retain the specific object, activity or measured dispatch and its linked collection evidence.

- Selected flow: Office building
- Flow property / unit: Area / m2
- Amount rule: Derived exchange quantity per reference flow
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_capital`
- Sources: `ghg-product-2011`

###### Laptop computer (`laptop_computer`)

Mandatory quantity derivation: Use capital_remaining to derive target fraction f_target from fixed phase-opening F_p/C_p and actual consumed capacity with its disjoint target assignment; B=A0*f_target is already attributed original-equivalent laptop quantity, then divide by Q once; bypass another native_attribution share; supplier R is original complete device count; include manufacture and end of life without default mass or useful life.

Original collection and normalization context: per reference flow


This laptop computer exchange crosses the declared process boundary. Retain the specific object, activity or measured dispatch and its linked collection evidence.

- Selected flow: Laptop computer
- Flow property / unit: Number of items / Item(s)
- Amount rule: Derived exchange quantity per reference flow
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_capital`
- Sources: `ghg-product-2011`

##### Waste flows

##### Elementary flows

#### Outputs

##### Product flows

##### Waste flows

##### Elementary flows

## 7. Allocation and Co-product Handling

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| attribution_first | all inventory rows | Subdivide by object, supplier and task before sharing. Direct or already allocated quantities enter B unchanged. For a genuine shared pool x, allocate native amount by d_target/D_all, where D_all includes all relevant products/beneficiaries, failed work and idle capacity. Failed attempts linked to eventual completion remain with the cohort; unlinked irrecoverable failed work is transparently assigned to the relevant service stratum using measured work/capacity. Never use successful count alone as the denominator of an operational work share. Assign idle driver capacity to benefiting functions using evidenced reserved capacity or another declared causal basis; d_target includes its assigned idle equivalent and the assigned drivers sum to D_all. If no defensible idle assignment exists, retain an explicit unresolved idle pool and do not claim the inventory complete. | ghg-product-2011 |
| mixed_property | property_stock | Separate residential/non-residential and new/retained portions using direct element quantities, then justified physical drivers. For a whole-building dataset V at original R m2, a sold unit's building/common share is derived from measured private and common entitlement and usage, reconciled across all units including unsold units. Native attributed B m2 divided by original R expands the vector once. No full block vector per apartment. | rics-wlca-2024; ghg-product-2011 |
| capital_conservation | office_building; laptop_computer | Keep original A0, original supplier R and full lifecycle vector. At each versioned phase opening fix remaining burden fraction F_p and evidenced positive remaining-capacity C_p in one specified service-capacity unit. Neither changes within that phase; capacity consumption intervals and all-function/idle assignment are non-overlapping. Derive every posted fraction under capital_remaining, never an assumed current fraction. A prospective life revision closes the phase including every current posting, then fixes a new residual and new positive remaining capacity for later intervals only. Alternatively restate ALL prior allocations under a separately versioned basis; never mix methods. At retirement subtract every prior/current posting and assign the residual once using an evidenced positive terminal driver across all benefiting functions. Already attributed asset B bypasses native_attribution sharing. Unknown/zero C_p, missing idle/terminal drivers, over-consumption or negative residual blocks normalisation, not a zero-burden result. Do not amortize the building being sold as own office capital. | ghg-product-2011 |
| cost_and_credits | all inventory rows | Avoid allocation where possible; otherwise establish an underlying physical relationship, then justify any other relationship and sensitivity. Sale price is not a universal physical driver. Keep sale proceeds, deposits, taxes and financing transfers as metadata. No avoided manufacture or recycling credit solely because an existing building is resold; downstream module D, if provided, stays separately reported. | ghg-product-2011; rics-wlca-2024 |

## 8. Foreground Data Collection, Calculation, and Quality Rules

Collection-output contract: Amount rule states the final exchange quantity at the declared reference flow. The mandatory quantity derivation on each flow card and each protocol collection method remain normative, including every condition, calculation-rule link, raw quantity, stock balance and Q normalization. Aggregation rule identifies the delivered result basis, not the raw observation basis. Measurement-basis checks do not verify the arithmetic, empirical inputs, applicability or scientific approval of these derivations.

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_transfer | conveyance | Completed output and cohort | Trading-stock and handover register | object_id; contract_id; stock_entry; legal_transfer; physical_handover; state; rescission; stratum; Q; responsibility_horizon | Reconcile stock ledger, executed conveyance, acceptance and possession records; confirm seller stock rather than fixed assets | Item(s); timestamps | Each event and cohort close | Complete seller cycle and subsequent reversals/obligations | All completed, failed, pending and reversed cases of the declared seller/strata | Unique completed object count Q; retain failed-work and WIP reconciliation; output per reference flow is 1 Item(s) | Signed completion, title/interest and handover evidence; reconciliation to accounts |
| cp_property | property_provision | Building and associated land | Property survey and supplier scope ledger | object_id; new/retained; original supplier R; module scope; measured private/common/plot areas; right fraction; prior burdens; holding intervals; land class change | Inspect surveys, plans, stock-entry condition and supplier original inventory; identify retained/new elements and exact overlap Mandatory derivation and reconciliation before delivery: Reconcile original quantities, disjoint assigned shares and unsold carry; B then B/Q; no monetary conversion Deliver only the derived row-specific exchange quantity per declared reference flow after the mandatory quantity derivation on that row, with complete scope qualifiers and a trace from raw records through attribution and normalization. Q is the actual compatible delivered output defined by this PCR, not receipts, attempts or a new denominator. Raw/native batch quantities and already-normalized results remain distinct; never divide an already-normalized result again. Unknown inputs or Q<=0 cannot produce a complete normalized result; retain the burden and unresolved state. Supplier expansion and carried vectors retain their separate typed paths; this output contract does not authorize another expansion. | Item(s); m2; m2-year | At acquisition, works and transfer | Opening history and complete cohort | Full original building/site plus every shared beneficiary | per reference flow | Survey convention, area map, original reference, inherited-boundary declaration |
| cp_holding_utilities | preparation | Holding/preparation utilities | Meter and supplier invoice ledger | meter_id; carrier; readings; interval; kWh; m3; supplier-contained demand; direct/shared flag; drivers | Read meters; subtract only documented duplicate supplier coverage and reconcile site total; retain losses and unassigned portions Mandatory derivation and reconciliation before delivery: Convert kWh to MJ times 3.6, direct amounts or one disjoint share into B, then B/Q Never import the same full meter total into both process protocols; retain shared event IDs and disjoint attributed components. Deliver only the derived row-specific exchange quantity per declared reference flow after the mandatory quantity derivation on that row, with complete scope qualifiers and a trace from raw records through attribution and normalization. Q is the actual compatible delivered output defined by this PCR, not receipts, attempts or a new denominator. Raw/native batch quantities and already-normalized results remain distinct; never divide an already-normalized result again. Unknown inputs or Q<=0 cannot produce a complete normalized result; retain the burden and unresolved state. Supplier expansion and carried vectors retain their separate typed paths; this output contract does not authorize another expansion. | kWh; MJ; m3 | Meter interval | Complete stock cycle with actual opening/closing readings and clipping | This process only; one raw meter/event ledger with disjoint preparation/conveyance allocations, all other beneficiaries and idle capacity reconciled | per reference flow | Meter calibration, invoices, complete driver denominator and overlap reconciliation |
| cp_transaction_utilities | conveyance | Transaction utilities | Meter and supplier invoice ledger | meter_id; carrier; readings; interval; kWh; m3; supplier-contained demand; direct/shared flag; drivers | Read meters; subtract only documented duplicate supplier coverage and reconcile site total; retain losses and unassigned portions Mandatory derivation and reconciliation before delivery: Convert kWh to MJ times 3.6, direct amounts or one disjoint share into B, then B/Q Never import the same full meter total into both process protocols; retain shared event IDs and disjoint attributed components. Deliver only the derived row-specific exchange quantity per declared reference flow after the mandatory quantity derivation on that row, with complete scope qualifiers and a trace from raw records through attribution and normalization. Q is the actual compatible delivered output defined by this PCR, not receipts, attempts or a new denominator. Raw/native batch quantities and already-normalized results remain distinct; never divide an already-normalized result again. Unknown inputs or Q<=0 cannot produce a complete normalized result; retain the burden and unresolved state. Supplier expansion and carried vectors retain their separate typed paths; this output contract does not authorize another expansion. | kWh; MJ; m3 | Meter interval | Complete stock cycle with actual opening/closing readings and clipping | This process only; one raw meter/event ledger with disjoint preparation/conveyance allocations, all other beneficiaries and idle capacity reconciled | per reference flow | Meter calibration, invoices, complete driver denominator and overlap reconciliation |
| cp_works | preparation | Refurbishment, maintenance and security | Signed work orders and supplier native reference | task_id; object_id; scope; quantities; hours; supplier_R; vector_V; included inputs/wastes; completion/absence | Match work acceptance, bills of quantities and contractor dataset boundary; separate each contracted function Mandatory derivation and reconciliation before delivery: Native converted direct quantities or shared quantities once into B; retain supplier-contained components only in vector; B/Q Deliver only the derived row-specific exchange quantity per declared reference flow after the mandatory quantity derivation on that row, with complete scope qualifiers and a trace from raw records through attribution and normalization. Q is the actual compatible delivered output defined by this PCR, not receipts, attempts or a new denominator. Raw/native batch quantities and already-normalized results remain distinct; never divide an already-normalized result again. Unknown inputs or Q<=0 cannot produce a complete normalized result; retain the burden and unresolved state. Supplier expansion and carried vectors retain their separate typed paths; this output contract does not authorize another expansion. | Item(s); h | Each task | Stock entry to handover | Complete identified property/associated land | per reference flow | Acceptance, absence declaration, material/waste overlap map |
| cp_preparation_waste | preparation | Preparation waste dispatch/treatment | Weighed dispatch and storage ledger | waste_type; generated; opening_store; closing_store; dispatch; treatment_owner; supplier coverage | Measure dispatch; reconcile opening+generation-dispatch=closing with identified corrections, do not correct measured dispatch twice Mandatory derivation and reconciliation before delivery: Measured disjoint dispatch B/Q; treatment expansion once by named owner; stock balance is reconciliation Deliver only the derived row-specific exchange quantity per declared reference flow after the mandatory quantity derivation on that row, with complete scope qualifiers and a trace from raw records through attribution and normalization. Q is the actual compatible delivered output defined by this PCR, not receipts, attempts or a new denominator. Raw/native batch quantities and already-normalized results remain distinct; never divide an already-normalized result again. Unknown inputs or Q<=0 cannot produce a complete normalized result; retain the burden and unresolved state. Supplier expansion and carried vectors retain their separate typed paths; this output contract does not authorize another expansion. | kg; m3 | Each dispatch | Full cohort and clipped storage windows | Waste generated by this process; shared dispatch event IDs carry disjoint process masses/volumes and one treatment owner | per reference flow | Weighbridge/volume evidence, consignment, treatment reference and boundary |
| cp_transaction_waste | conveyance | Transaction waste dispatch/treatment | Weighed dispatch and storage ledger | waste_type; generated; opening_store; closing_store; dispatch; treatment_owner; supplier coverage | Measure dispatch; reconcile opening+generation-dispatch=closing with identified corrections, do not correct measured dispatch twice Mandatory derivation and reconciliation before delivery: Measured disjoint dispatch B/Q; treatment expansion once by named owner; stock balance is reconciliation Deliver only the derived row-specific exchange quantity per declared reference flow after the mandatory quantity derivation on that row, with complete scope qualifiers and a trace from raw records through attribution and normalization. Q is the actual compatible delivered output defined by this PCR, not receipts, attempts or a new denominator. Raw/native batch quantities and already-normalized results remain distinct; never divide an already-normalized result again. Unknown inputs or Q<=0 cannot produce a complete normalized result; retain the burden and unresolved state. Supplier expansion and carried vectors retain their separate typed paths; this output contract does not authorize another expansion. | kg; m3 | Each dispatch | Full cohort and clipped storage windows | Waste generated by this process; shared dispatch event IDs carry disjoint process masses/volumes and one treatment owner | per reference flow | Weighbridge/volume evidence, consignment, treatment reference and boundary |
| cp_transaction | conveyance | Purchased transaction functions, IT and paper | Case, hosting, paper consumption and stock/posting ledger | paper lot ID; direct usage U or stock-derived usage path; separate irreversible unused damage L; opening/receipts/returns/closing/transfers kg; posted/unposted children; original vector/owner; H; service case ID/type/native R/V; hosting configuration/provisioned hours; work outcome | Reconcile contracted services including failed/reversed work; hosting uses original reference and actual provisioned intervals. For paper choose direct measured consumption OR complete stock-derived consumption under paper_consumption; record unused returns as a stock movement, never deduct them from directly measured consumption Mandatory derivation and reconciliation before delivery: Services: convert native units, attribute once and use B/Q. Paper: apply paper_consumption to measured U and separate L, fresh child B and conserved inherited H; no duplicate manufacturing or return credit. Deliver only the derived row-specific exchange quantity per declared reference flow after the mandatory quantity derivation on that row, with complete scope qualifiers and a trace from raw records through attribution and normalization. Q is the actual compatible delivered output defined by this PCR, not receipts, attempts or a new denominator. Raw/native batch quantities and already-normalized results remain distinct; never divide an already-normalized result again. Unknown inputs or Q<=0 cannot produce a complete normalized result; retain the burden and unresolved state. Supplier expansion and carried vectors retain their separate typed paths; this output contract does not authorize another expansion. | Item(s); h; kg | Each case/billing interval and stock movement | Complete cohort, failed work, idle provision and opening/closing stock | All relevant offices, contracts, paper lots and beneficiaries | per reference flow | Supplier boundary, invoices, capacity schedule, exclusive path selection, stock balance, lot transfer and upstream-posting conservation |
| cp_travel | conveyance | Incremental viewing/handover travel | Trip-purpose and occupancy record | trip_id; distance; passengers; occupancy; purpose_share; payer; vehicle/service type; supplier_unit | Collect actual routes and necessary incremental purpose; reconcile multi-purpose journeys and outsourced coverage Mandatory derivation and reconciliation before delivery: Passenger-distance=vehicle-distance times attributable passengers times one purpose share; native conversion before B/Q Deliver only the derived row-specific exchange quantity per declared reference flow after the mandatory quantity derivation on that row, with complete scope qualifiers and a trace from raw records through attribution and normalization. Q is the actual compatible delivered output defined by this PCR, not receipts, attempts or a new denominator. Raw/native batch quantities and already-normalized results remain distinct; never divide an already-normalized result again. Unknown inputs or Q<=0 cannot produce a complete normalized result; retain the burden and unresolved state. Supplier expansion and carried vectors retain their separate typed paths; this output contract does not authorize another expansion. | person-km; vehicle-km | Each trip | All cohort attempts | Seller and necessary attributable participant trips | per reference flow | Trip log, occupancy and purpose evidence; exclusion explanation |
| cp_obligations | obligations | Retained seller duties | Obligation and fulfilment register | origin_object; duty; start; end; hours; materials; supplier_R; actual/modelled status; forecast replacement | Read actual contract/responsibility evidence; collect actual tasks and model remaining tasks from documented scenario without invented defaults Mandatory derivation and reconciliation before delivery: Observed native work plus disjoint unfulfilled forecast into B; remove forecast as actual is posted; B/Q Deliver only the derived row-specific exchange quantity per declared reference flow after the mandatory quantity derivation on that row, with complete scope qualifiers and a trace from raw records through attribution and normalization. Q is the actual compatible delivered output defined by this PCR, not receipts, attempts or a new denominator. Raw/native batch quantities and already-normalized results remain distinct; never divide an already-normalized result again. Unknown inputs or Q<=0 cannot produce a complete normalized result; retain the burden and unresolved state. Supplier expansion and carried vectors retain their separate typed paths; this output contract does not authorize another expansion. | h; dates | Each task and horizon update | Full declared duty horizon beyond handover | Originating transferred cohort | per reference flow | Contract evidence, model basis, uncertainty and actual/forecast reconciliation |
| cp_capital | capital_support | Office and computer lifecycle capacity | Versioned asset-phase capacity and posting ledger | asset_id; A0; original R; lifecycle V; phase_id; phase_start/end; prior_posted_fractions; F_p; C_p; capacity_unit; nonoverlapping interval_id; actual busy capacity by function; actual idle capacity; idle assignment drivers; c_pk; c_ipk; current posted fractions; revision; terminal driver t_i; retirement residual | Verify original asset inventory and capacity evidence; fix phase-opening F_p/C_p; measure actual consumed provisioned capacity including busy and idle in that same unit; assign idle once across all benefiting functions using evidenced reserved/causal drivers; reconcile sum_i c_ipk=c_pk; retain every current posting at revision/retirement Mandatory derivation and reconciliation before delivery: capital_remaining derives delta_f_ipk=F_p*c_ipk/C_p; B_i=A0*f_target is already attributed; divide by Q once and expand only against original R; no second native_attribution share Deliver only the derived row-specific exchange quantity per declared reference flow after the mandatory quantity derivation on that row, with complete scope qualifiers and a trace from raw records through attribution and normalization. Q is the actual compatible delivered output defined by this PCR, not receipts, attempts or a new denominator. Raw/native batch quantities and already-normalized results remain distinct; never divide an already-normalized result again. Unknown inputs or Q<=0 cannot produce a complete normalized result; retain the burden and unresolved state. Supplier expansion and carried vectors retain their separate typed paths; this output contract does not authorize another expansion. | m2; Item(s); declared capacity unit; fraction | Each disjoint interval, phase revision and retirement | Whole asset lifecycle, phase openings and actual cohort intervals | All benefiting functions, failed work and idle capacity | per reference flow | Original references, positive capacity/driver evidence, fixed phase version, interval map and all-phase fraction conservation |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| completed_cohort | residential_transfer | Q=count(unique eligible completed object_ids); eligibility requires both transfer and handover. Reconcile opening stock+entries+returns-completed-closing stock with state changes; rescission corrects originating cohort and retains incurred work. If Q<=0 or unknown, keep unnormalised stock/work ledger and withhold per-transfer inventory. | cp_transfer; object_id; legal_transfer; physical_handover; rescission | Q Item(s) and audited state ledger | unsd-cpc3-2025 |
| native_attribution | all inventory rows | x_native=convert(raw,declared native unit); B=x_direct+sum(x_shared*d_target/D_all). Shared and direct sets are disjoint; D_all>0 covers all beneficiaries, failed work and idle capacity. d_target includes its evidenced assignment of idle capacity; assigned target drivers across all functions reconcile to D_all without erasing an idle remainder. Missing drivers block that attribution. Asset B derived under capital_remaining is already attributed and enters B unchanged; never apply d_target/D_all to it again. | raw; unit_factor; x_direct; x_shared; d_target; D_all; cp_holding_utilities; cp_transaction_utilities; cp_transaction | B in each row native unit | ghg-product-2011 |
| normalize_once | all inventory rows | n=B/Q for Q>0; reference output is 1 Item(s). Every row owns exactly one division by the same cohort Q; no second division inside supplier V. | B; Q; cp_transfer | n per reference flow | ghg-product-2011 |
| supplier_expand | property_stock; refurbishment_service; security_service; maintenance_service; conveyancing_service; broker_service; inspection_service; cloud_service; passenger_travel; defect_repair; office_building; laptop_computer; holding_electricity; holding_water; transaction_electricity; office_paper; wastewater; concrete_waste; paper_waste | I=(B/Q)/R*V; R>0 is original supplier native reference with dimensional compatibility. V is an inventory vector at R, not a monetary price or already normalised service B. A vector per 1000 m2 original building uses 1000 m2 even if only 80 m2 is attributable. Document upstream/downstream treatment ownership and do not expand twice. For office_paper expand only fresh unposted used/damaged B under paper_consumption; add conserved inherited cohort H/Q once without expansion. | B; Q; R; V; cp_property; cp_capital; cp_works; cp_transaction; cp_travel; cp_obligations | Expanded inventory vector per reference flow | ghg-product-2011; rics-wlca-2024 |
| capital_remaining | office_building; laptop_computer | Phase opening: F_p=1-S_before, where S_before sums every previously posted asset fraction; fix F_p>=0 and evidenced C_p>0 for that version. In disjoint interval k measure consumed capacity c_pk (busy+idle), assign c_ipk>=0 to every benefiting function i including its evidenced idle assignment, and require sum_i c_ipk=c_pk. delta_f_ipk=F_p*c_ipk/C_p; delta_f_pk=F_p*c_pk/C_p; f_target=sum(delta_f_target_pk) across the target cohort's disjoint intervals; B=A0*f_target. Require cumulative sum_k c_pk<=C_p and cumulative all-phase fractions<=1; never recompute F_p per interval or share B again via native_attribution. On revision after posting this phase, F_next=F_p-sum_k delta_f_pk=1-sum(all prior/current postings); freeze a new evidenced C_next>0 for future disjoint intervals. At retirement F_ret=1-sum(all prior/current postings); r_i=t_i/sum_j t_j from evidenced nonnegative terminal drivers with positive sum; post f_ret_i=F_ret*r_i once and add the target part to f_target before its one B/Q. Unknown/zero capacity or drivers, unmatched units/intervals, capacity overrun or negative residual blocks the result. A measured c_pk=0 with valid C_p is no phase consumption, not permission to erase remaining/retirement burden. | A0; S_before; F_p; C_p; c_pk; c_ipk; t_i; Q; cp_capital | Derived conserved target fraction and already attributed native asset-equivalent B | ghg-product-2011 |
| land_time | land_occupation | B=sum(disjoint occupied plot share_m2 * occupied days_in_calendar_year / days_in_that_calendar_year); apply [start,end) and 365/366 actual year. Then n=B/Q; no extra duration or area division. | measured_plot_share; holding_intervals; calendar_year; Q; cp_property | m2-year per reference flow | rics-wlca-2024 |
| waste_reconcile | wastewater; concrete_waste; paper_waste | opening_store+generation-dispatch=closing_store after documented corrections. Use measured dispatch for B; balance differences are investigations, not a second subtraction from dispatch. One named owner expands treatment. | opening_store; generation; dispatch; closing_store; cp_preparation_waste; cp_transaction_waste | Reconciled dispatch B and treatment ownership | ghg-product-2011 |
| paper_consumption | office_paper | Select one usage path per lot/window. Direct U=measured document use, with no subtraction of unused returns. Stock-derived U=opening+receipts+transfer_in-unused_returns-transfer_out-closing-L, where L is separately evidenced irreversible unused damage. Reconcile opening+receipts+transfer_in=U+L+unused_returns+transfer_out+closing, all nonnegative kg; unknown residual or inconsistent direct/derived usage blocks completeness, rather than being called use. Fresh attributable B contains only unposted U+L children; posted used/damaged children transfer their conserved original vector H from the prior stock account without new supplier expansion. Preserve posted/unposted status and original vectors for unused closing, returns and transfers; unknown history is a gap. normalize_once and supplier_expand apply once only to fresh B; add attributable cohort H/Q once to the final vector. Do not credit returns twice or substitute waste dispatch/treatment for upstream manufacture. | cp_transaction; U; L; opening; receipts; transfer_in; unused_returns; transfer_out; closing; child posting state; H; Q | Fresh used/damaged child B, inherited H and conserved stock ledger | ghg-product-2011 |
| qa_matched_records | Inventory rows with QA intervals | Divide verified qualifying output by that same positive output to check that the normalized reference equals 1. For each other screened row r, form H_r from at least two verified observations independent of the value under test. Match service profile, process, technology, location, time window, load, material state and allocation boundary. Convert each observation once to the row unit per reference flow using its own positive denominator. Keep record IDs, denominators and versions. Investigate values outside the observed minimum and maximum without clipping or replacing measurements. Insufficient or incompatible observations leave the interval undetermined. Never impute a zero or a default quantity from this screen. | Independent comparable records and qualified output | Row-specific bounds or undetermined status |  |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| class_and_function | reference product | Verify own-account trading-stock status, delivered building/land interest, stratum and all qualifiers; do not treat signed reservation as completion. | Stock ledger, transfer and possession evidence |
| physical_complete | all inventory rows | Cover building and site upstream, current works, holding, utilities, services, capital, necessary incremental travel, waste and retained duties. Each absent candidate needs evidence; add atomic rows for every real unlisted exchange. | Signed process/asset/work completeness and supplier overlap matrix |
| inherited_transparency | property_stock | New production, retained historic manufacture, new refurbishment and transferred history are separate. Record cutoff and provenance; missing history cannot establish complete footprint or be labelled measured zero. | Original supplier modules, retained-start declaration, conserved history ledger |
| timing_and_capacity | all inventory rows | Reconcile whole transfer cycle against observation windows; retain WIP/failed/idle activity. Separate forecast from observed obligations and explain representative sampling and uncertainty. | Timestamped cohort, asset-phase and responsibility ledgers |
| identity_and_units | all inventory rows | Confirm each actual flow identity, official bilingual names, property/unit chain, native supplier R and conversion before operational use. UUID gaps remain explicit; generic count support is not product identity. | Verified official objects and foreground dimensional audit |

## 9. Validation Rules

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| validate_reference | residential_transfer | Require one linked output with 1 Item(s), positive audited Q, complete qualifiers and valid stock status; reject price-to-count/area conversion, double block/flat counting and comparisons across incompatible strata. | unsd-cpc3-2025; ghg-product-2011 |
| validate_stages | all inventory rows | Check raw/native/share/B/Q/vector dimensions and single owners, original R, disjoint shares and all-beneficiary denominators. Unknown Q, R, drivers or unsupported conversion prevents normalisation; do not replace missing data with zero. | ghg-product-2011 |
| validate_property | property_stock; land_occupation | Require building/land scope, new/retained history treatment and actual site/works records; no repeat manufacture at resale, omitted current works or repeated whole-building vectors. Reconcile all sold/unsold common shares and upstream overlap. | rics-wlca-2024 |
| validate_time_assets | all inventory rows | Check cycle/horizon and clipping, WIP/reversal conservation, fixed phase-opening F_p/C_p, measured capacity units and disjoint intervals, all-function/idle assignments, cumulative capacity/fraction caps, revision closeout and retirement residual including current postings. Reject a second use share on already attributed asset B. Check duty forecast replacement and treatment ownership. Quantitative examples test dimensions/conservation only, not measured quantities or full automatic semantic validation. | ghg-product-2011 |
| validate_paper_protocols | office_paper; all inventory rows | Verify exactly one paper-consumption path, direct C unaffected by unused returns, complete stock balance and consumed-child/upstream posting conservation; keep waste dispatch independent. Every parsed protocol process_id must name one real process, and each flow card must bind to a protocol owned by that same process; reject invalid composite process IDs or missing bindings. Check U and separately evidenced L, both measurement paths, complete child posting/vector conservation and no fresh expansion of H. | ghg-product-2011 |
| validate_gaps | all inventory rows | Report performed and skipped checks, findings, completeness, unresolved identities and methodology uncertainty. Automated finite-check manual_review is unresolved review, never a pass or methodology approval. | ghg-product-2011 |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Foreground transfer-cycle inventory of own-account residential trading-stock sale |
| downstream_use | secondary_dataset; background_dataset when source boundary, native reference and stratum match |
| allowed_use | Study declared property-transfer cycles, preserving building/land input scope, current works, all incurred service work and continuing duties |
| excluded_use | Full housing lifetime footprint, whole-building WLCA conformity claim, intermediary commission service, price-based physical normalization, unqualified comparison of new and retained-start existing property |
| required_metadata | Identity/qualifiers; Q/cohort/states; building and land geometry; starting boundary; original supplier R/V/module scope; historical manufacturing treatment; responsibility horizon; allocation/asset version; WIP and reversals |
| required_quality_disclosure | Actual versus forecast, measured versus estimated, missing history and identities, supplier overlap/cutoffs, sensitivity, performed/skipped checks and manual_review status |
| update_trigger | Changed property/rights/condition, revised Q or rescission, new evidence/supplier scope, material works, fulfilled/changed duties, asset-life revision, corrected identity or measured quantities |

## 11. Data Sources

| Source id | Type | Reference | Used for |
| --- | --- | --- | --- |
| unsd-cpc3-2025 | official_guidance | UNSD, CPC Version 3.0 Explanatory Notes, 30 June 2025, PDF pp.394-396; https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf | Own-account trading-stock residential building/associated-land classification, freehold/leasehold and neighbouring exclusions only; no inventory factors |
| ghg-product-2011 | standard | WRI/WBCSD, Product Life Cycle Accounting and Reporting Standard, 2011, PDF pp.30-33,38,44,64-65; https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf | Function/magnitude/duration/quality, transparent partial boundary and allocation hierarchy for product GHG inventories. Category ledgers and formula implementations here are authored accounting rules; no empirical factor or all-impact approval inferred |
| rics-wlca-2024 | standard | RICS, Whole life carbon assessment for the built environment, 2nd edition September 2023, Version 3 August 2024, sections 3.1-3.3, PDF pp.35,37-39; https://www.rics.org/content/dam/ricsglobal/documents/standards/Whole_life_carbon_assessment_PS_Sept23.pdf | Carbon-method support for new assets/site works, strip-out and refurbishment, retained elements versus new manufacture and separately reported modules. Applied here as a declared partial transfer-cycle adaptation; no RICS numerical defaults, prescribed resale formula or full WLCA conformity claimed |
